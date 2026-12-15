"""
Motion-defined "pause to make it disappear" illusion video.

Every single frame is just a field of random colored dashes. A hidden
silhouette is only visible while the video plays, because dashes inside
the silhouette move in the opposite direction to dashes outside it.
Dashes are always drawn whole (never clipped at the outline), so a
paused frame shows no trace of the shape.

Usage:
    python3 make_illusion.py --subject cat --out cat_illusion.mp4
"""
import argparse
import math
import os
import subprocess
from multiprocessing import Pool

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1080, 1920
FPS = 30
SECONDS = 15
N_FRAMES = FPS * SECONDS
N_DASHES = 30000
# One full tile of travel per loop -> seamless loop.
SPEED = H / N_FRAMES  # px per frame

PALETTE = np.array([
    (235, 40, 45),    # red
    (255, 120, 20),   # orange
    (255, 205, 30),   # yellow
    (30, 90, 235),    # blue
    (20, 160, 255),   # sky
    (25, 200, 200),   # teal
    (120, 210, 60),   # green
    (60, 50, 200),    # indigo
], dtype=np.uint8)
PALETTE_WEIGHTS = np.array([16, 10, 9, 22, 14, 8, 6, 15], dtype=float)
PALETTE_WEIGHTS /= PALETTE_WEIGHTS.sum()

FONT_BLACK = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
FONT_FALLBACK = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
EMOJI_FONT = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"


# ---------------------------------------------------------------- silhouettes
def cat_mask():
    m = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(m)
    cx = W // 2
    # haunches / body (sitting cat, front view)
    d.ellipse((cx - 250, 1060, cx + 250, 1560), fill=255)
    d.ellipse((cx - 180, 880, cx + 180, 1320), fill=255)
    # front paws
    d.ellipse((cx - 150, 1490, cx - 30, 1580), fill=255)
    d.ellipse((cx + 30, 1490, cx + 150, 1580), fill=255)
    # head
    d.ellipse((cx - 175, 610, cx + 175, 920), fill=255)
    # cheeks
    d.ellipse((cx - 200, 720, cx - 40, 900), fill=255)
    d.ellipse((cx + 40, 720, cx + 200, 900), fill=255)
    # ears
    d.polygon([(cx - 170, 720), (cx - 160, 480), (cx - 40, 640)], fill=255)
    d.polygon([(cx + 170, 720), (cx + 160, 480), (cx + 40, 640)], fill=255)
    # tail curling up the right side
    pts = []
    for i in range(60):
        t = i / 59
        x = cx + 170 + 160 * math.sin(t * math.pi * 0.75)
        y = 1530 - 620 * t
        pts.append((x, y))
    for i in range(len(pts) - 1):
        r = 46 - 14 * (i / len(pts))
        x, y = pts[i]
        d.ellipse((x - r, y - r, x + r, y + r), fill=255)
    x, y = pts[-1]
    d.ellipse((x - 34, y - 34, x + 34, y + 34), fill=255)
    return m


def heart_mask():
    m = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(m)
    pts = []
    for i in range(400):
        t = 2 * math.pi * i / 400
        x = 16 * math.sin(t) ** 3
        y = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((W / 2 + x * 24, 1080 - y * 24))
    d.polygon(pts, fill=255)
    return m


SUBJECTS = {"cat": cat_mask, "heart": heart_mask}


# ---------------------------------------------------------------- dash layers
def make_layer(rng):
    x = rng.uniform(0, W, N_DASHES)
    y = rng.uniform(0, H, N_DASHES)
    ang = rng.uniform(0, math.pi, N_DASHES)
    length = rng.uniform(14, 30, N_DASHES)
    width = rng.choice([4, 5, 6], N_DASHES)
    col = PALETTE[rng.choice(len(PALETTE), N_DASHES, p=PALETTE_WEIGHTS)]
    # random brightness so it looks like a 3D pile of sprinkles
    shade = rng.uniform(0.7, 1.0, N_DASHES)[:, None]
    col = (col * shade).astype(np.uint8)
    dx = np.cos(ang) * length / 2
    dy = np.sin(ang) * length / 2
    z = rng.random(N_DASHES)  # draw order
    return dict(x=x, y=y, dx=dx, dy=dy, w=width, col=col, z=z)


G = {}


def init_worker(subject, title_lines, highlight, emoji):
    rng = np.random.default_rng(7)
    G["bg"] = make_layer(rng)
    G["fg"] = make_layer(rng)
    mask = SUBJECTS[subject]().filter(ImageFilter.GaussianBlur(1))
    G["mask"] = np.array(mask) > 127
    G["overlay"] = make_overlay(title_lines, highlight, emoji)
    G["vignette"] = make_vignette()


def make_vignette():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = (xx - W / 2) / (W / 2)
    ny = (yy - H / 2) / (H / 2)
    r = np.sqrt(nx ** 2 * 1.0 + ny ** 2 * 0.6)
    v = np.clip(1.2 - 0.45 * r ** 2, 0.45, 1.0)
    return v[..., None]


def make_overlay(lines, highlight, emoji):
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    font_path = FONT_BLACK if os.path.exists(FONT_BLACK) else FONT_FALLBACK
    size = 92
    font = ImageFont.truetype(font_path, size)
    y = 210
    all_lines = [(l, (255, 255, 255)) for l in lines] + [(highlight, (255, 214, 0))]
    for i, (text, color) in enumerate(all_lines):
        # render each line, then squash horizontally for a condensed look
        tmp = Image.new("RGBA", (W * 2, size * 2), (0, 0, 0, 0))
        td = ImageDraw.Draw(tmp)
        td.text((20, 10), text, font=font, fill=color + (255,),
                stroke_width=7, stroke_fill=(0, 0, 0, 255))
        bbox = tmp.getbbox()
        tmp = tmp.crop(bbox)
        tw, th = tmp.size
        tmp = tmp.resize((int(tw * 0.78), th), Image.LANCZOS)
        tw = tmp.size[0]
        emoji_img = None
        if i == len(all_lines) - 1 and emoji:
            try:
                ef = ImageFont.truetype(EMOJI_FONT, 109)
                e = Image.new("RGBA", (160, 160), (0, 0, 0, 0))
                ImageDraw.Draw(e).text((0, 0), emoji, font=ef, embedded_color=True)
                e = e.crop(e.getbbox()).resize((th, th), Image.LANCZOS)
                emoji_img = e
            except Exception:
                emoji_img = None
        total = tw + (emoji_img.size[0] + 16 if emoji_img else 0)
        x0 = (W - total) // 2
        # soft drop shadow
        sh = Image.new("RGBA", ov.size, (0, 0, 0, 0))
        sh.paste((0, 0, 0, 170), (x0 + 6, y + 8), tmp)
        ov = Image.alpha_composite(ov, sh.filter(ImageFilter.GaussianBlur(6)))
        ov.paste(tmp, (x0, y), tmp)
        if emoji_img:
            ov.paste(emoji_img, (x0 + tw + 16, y), emoji_img)
        y += th + 8
    return ov


def draw_layer(draw, layer, offset, keep_inside):
    mask = G["mask"]
    y = (layer["y"] + offset) % H
    x = layer["x"]
    xi = np.clip(x.astype(int), 0, W - 1)
    yi = np.clip(y.astype(int), 0, H - 1)
    inside = mask[yi, xi]
    sel = np.nonzero(inside if keep_inside else ~inside)[0]
    return [(layer["z"][i], x[i], y[i], layer["dx"][i], layer["dy"][i],
             int(layer["w"][i]), tuple(int(c) for c in layer["col"][i])) for i in sel]


def render(frame_idx):
    t = frame_idx
    img = Image.new("RGB", (W, H), (8, 8, 14))
    d = ImageDraw.Draw(img)
    items = draw_layer(d, G["bg"], -SPEED * t, keep_inside=False)   # moves up
    items += draw_layer(d, G["fg"], +SPEED * t, keep_inside=True)   # moves down
    items.sort(key=lambda it: it[0])
    for _, x, y, dx, dy, w, col in items:
        # dark outline under each dash for a sprinkle-pile look
        d.line((x - dx, y - dy, x + dx, y + dy), fill=(0, 0, 0), width=w + 3)
        d.line((x - dx, y - dy, x + dx, y + dy), fill=col, width=w)
    # wrap-around duplicates near top/bottom edge aren't needed: dashes are
    # short and the vignette darkens the edges.
    arr = np.asarray(img, dtype=np.float32) * G["vignette"]
    img = Image.fromarray(arr.clip(0, 255).astype(np.uint8))
    img = img.convert("RGBA")
    img = Image.alpha_composite(img, G["overlay"]).convert("RGB")
    return img.tobytes()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--subject", default="cat", choices=SUBJECTS)
    ap.add_argument("--out", default="cat_illusion.mp4")
    ap.add_argument("--lines", default="PAUSE THE VIDEO|TO MAKE THE CAT")
    ap.add_argument("--highlight", default="DISAPPEAR")
    ap.add_argument("--emoji", default="\U0001F92F")
    ap.add_argument("--frames", type=int, default=N_FRAMES)
    ap.add_argument("--preview", help="save a single still frame PNG and exit")
    args = ap.parse_args()
    initargs = (args.subject, args.lines.split("|"), args.highlight, args.emoji)

    if args.preview:
        init_worker(*initargs)
        Image.frombytes("RGB", (W, H), render(37)).save(args.preview)
        return

    cmd = ["ffmpeg", "-y", "-v", "error",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
           "-shortest", "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-maxrate", "20M", "-bufsize", "40M",
           "-pix_fmt", "yuv420p", "-profile:v", "high", "-movflags", "+faststart",
           "-c:a", "aac", "-b:a", "128k", args.out]
    ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    with Pool(os.cpu_count(), initializer=init_worker, initargs=initargs) as pool:
        for i, buf in enumerate(pool.imap(render, range(args.frames), chunksize=4)):
            ff.stdin.write(buf)
            if i % 50 == 0:
                print(f"frame {i}/{args.frames}", flush=True)
    ff.stdin.close()
    ff.wait()
    print("wrote", args.out)


if __name__ == "__main__":
    main()

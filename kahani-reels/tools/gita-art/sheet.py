# contact sheet with a 4x4 grid (labels 0..1 in quarters) so focal points can be read off
import sys, json, os
from PIL import Image, ImageDraw
d, out, files = sys.argv[1], sys.argv[2], sys.argv[3:]
W = 420; cells = []
for f in files:
    im = Image.open(os.path.join(d, f)).convert("RGB"); im.thumbnail((W, W))
    c = Image.new("RGB", (W, W + 22), (20, 20, 20)); c.paste(im, ((W - im.width) // 2, 22))
    dr = ImageDraw.Draw(c); ox = (W - im.width) // 2
    for q in (1, 2, 3):
        x = ox + im.width * q // 4; y = 22 + im.height * q // 4
        dr.line([(x, 22), (x, 22 + im.height)], fill=(255, 255, 0), width=1); dr.line([(ox, y), (ox + im.width, y)], fill=(255, 255, 0), width=1)
    dr.text((4, 4), f, fill=(255, 255, 255)); cells.append(c)
cols = 4; rows = (len(cells) + cols - 1) // cols
sheet = Image.new("RGB", (cols * W, rows * (W + 22)), (0, 0, 0))
for i, c in enumerate(cells): sheet.paste(c, ((i % cols) * W, (i // cols) * (W + 22)))
sheet.save(out, quality=85)

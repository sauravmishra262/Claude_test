# Turn the downloads into the page's assets: stills (<= 2400 px), blurred backdrops, footage as 30 fps JPEG frames; plus assets.json and CREDITS.md
import json, os, re, subprocess, sys
from PIL import Image
DL = sys.argv[1]; OUT = "/home/user/Claude_test/kahani-reels/assets/gita-art"
STILL = dict(wel="a100", park1="a101", park2="a102", btlP="a103", karna="a104", roer="a105", choose="a106", ms="a107", bhishma="a108", counsel="a109",
  batik="a110", conchK="a111", kangra="a112", bw="a113", despair="a114", demons="a115", envoy="a116", instruct="a117", armies="a118", banyan="a120",
  vidol="a121", relief="a122", kkstatue="a123", vstatue="a124", mura="a125", vbrook="a126", baps="a127", ganga="a128", point="a129", avatar="a130",
  msbattle="a131", sarovar="a133", blue="a134", start="a135", vblue="a136", virat="a137", thali="a139", pearls="a140", everest="a141", shankha="a142",
  panch="a143", peaks="a144", flute="a145", title="a146", wood8="a147", wood43="a148", axe="a149", kashmir="a150")
CLIPTITLE = dict(space="'Home' - 4K Views from Space", candle="027 Lighting And Blowing", sun="Another Sunrise Time Lapse",
  flare="Arching Eruption", flare2="Ring-shaped Prominence", cosmos="Echoes of the Universe", light="Blitze während Tief Lambert", fog="Fog covering mountain",
  him="Beautiful footage of the Himalayas", falls="Athirapally falls", sunset="Golden sunset filmed", galaxy="A Disk Galaxy Forms")
START = dict(candle=27, sun=38, cosmos=48, flare=18)
SPAN = dict(space=72, candle=30, horses=14, sun=32, flare=50, flare2=10, cosmos=12, light=14, fog=16, him=12, falls=12, sunset=20, galaxy=10)
man = json.load(open(os.path.join(DL, "manifest.json")))
byfile = {v["file"].split(".")[0]: (k, v) for k, v in man.items()}
os.makedirs(OUT + "/stills", exist_ok=True); os.makedirs(OUT + "/bg", exist_ok=True); os.makedirs(OUT + "/clips", exist_ok=True)
assets, credits = {}, []
for key, fid in STILL.items():
    if fid not in byfile: print("missing", key); continue
    title, v = byfile[fid]
    im = Image.open(os.path.join(DL, v["file"])).convert("RGB"); im.thumbnail((2400, 2400))
    im.save(f"{OUT}/stills/{key}.jpg", quality=90)
    b = im.copy(); b.thumbnail((240, 240)); b.save(f"{OUT}/bg/{key}.jpg", quality=80)
    assets[key] = dict(src=f"assets/gita-art/stills/{key}.jpg", bg=f"assets/gita-art/bg/{key}.jpg", w=im.width, h=im.height, bw=b.width, bh=b.height)
    credits.append((title, v))
for key, needle in CLIPTITLE.items():
    hit = [(k, v) for k, v in man.items() if needle in k]
    if not hit: print("missing clip", key); continue
    title, v = hit[0]; d = f"{OUT}/clips/{key}"
    if not os.path.exists(d + "/0001.jpg"):
        os.makedirs(d, exist_ok=True)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", str(START.get(key, 0)), "-i", os.path.join(DL, v["file"]), "-t", str(SPAN[key]), "-vf",
            "fps=30,scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900", "-q:v", "4", d + "/%04d.jpg"], check=True)
    n = len([f for f in os.listdir(d) if f.endswith(".jpg")])
    assets[key] = dict(src=f"assets/gita-art/clips/{key}/0001.jpg", w=1600, h=900, clip=dict(dir=f"assets/gita-art/clips/{key}", n=n, fps=30))
    credits.append((title, v)); print(key, n, "frames")
for a, b in (("sunrise2", "sunset"),):
    if b in assets: assets[a] = assets[b]
json.dump(assets, open(OUT + "/assets.json", "w"), indent=1)
lines = ["# Picture credits — Gita 10-minute video (paintings + footage version)", "",
         "All from Wikimedia Commons. Public domain / CC0 works need no credit; CC BY and CC BY-SA works are credited here (paste into the YouTube description).", ""]
for title, v in sorted(credits, key=lambda x: x[1]["license"]):
    who = re.sub(r"\s+", " ", v["artist"] or "unknown")[:120]
    lines.append(f"- {title[5:]} — {who} — {v['license']} — {v['page']}")
open(OUT + "/CREDITS.md", "w").write("\n".join(lines) + "\n")
print(len(assets), "assets")

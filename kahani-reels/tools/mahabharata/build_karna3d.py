#!/usr/bin/env python3
"""Builds mahabharata-karna-3d.html (Karna and Bhishma: the bed of arrows, 3D toon, 9:16, multi-voice):
the shared 3D toon engine from myth-kacha.html + characters/places from tools/hanuman/story.js + tools/mahabharata/karna3d.js."""
import pathlib
root = pathlib.Path(__file__).resolve().parents[2]
src = (root / "myth-kacha.html").read_text(encoding="utf-8").split("\n")
i_mod = next(i for i, l in enumerate(src) if l.startswith('<script type="module">'))
i_end = next(i for i, l in enumerate(src) if l.startswith("// ================================================================== Kacha: people"))
engine = "\n".join(src[i_mod:i_end])
story = (root / "tools/hanuman/story.js").read_text(encoding="utf-8")
story = story[:story.index("// ================================================================== the plan (three parts)")]
story = "function pose(p, n) { if (n === \"gadaUp\") p.userData.arms[0].rotation.set(-0.3, 0, -2.75); }\n" + story
extra = (root / "tools/mahabharata/karna3d.js").read_text(encoding="utf-8")
head = """<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<title>कर्ण और भीष्म: बाणों की शय्या (3D toon, 9:16)</title>
<style>
  @font-face { font-family: "Tiro Devanagari Hindi"; src: url("assets/fonts/TiroDevanagariHindi-Regular.ttf"); }
  html, body { margin: 0; background: #111; }
  body { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
  #stage { width: 540px; height: 960px; position: relative; overflow: hidden; font-family: "Tiro Devanagari Hindi", serif; }
  #stage canvas { position: absolute; inset: 0; width: 540px !important; height: 960px !important; }
  .ov { position: absolute; pointer-events: none; }
  /* the whole line at once, serif, on a soft dark band; dialogue in quotes with a small speaker tag */
  #cap { left: 0; right: 0; top: 640px; text-align: center; padding: 14px 34px 12px; background: linear-gradient(rgba(10,6,12,0), rgba(10,6,12,.55) 25%, rgba(10,6,12,.55) 75%, rgba(10,6,12,0)); opacity: 0; }
  #cap .tx { display: block; color: #fff; font-size: 27px; line-height: 1.38; text-shadow: 0 2px 6px rgba(0,0,0,.85); }
  #cap .who { margin-top: 6px; padding: 2px 10px 0; font-size: 15px; letter-spacing: 1px; color: #ffd98a; background: rgba(20,10,8,.75); border: 1px solid rgba(255,210,130,.5); border-radius: 3px; }
  #topq { left: 0; right: 0; top: 90px; text-align: center; padding: 18px 30px; background: linear-gradient(rgba(10,6,12,.6), rgba(10,6,12,0)); opacity: 0; }
  #topq .tx { color: #fff; font-size: 34px; line-height: 1.3; text-shadow: 0 3px 10px rgba(0,0,0,.9); }
  #topq .sub { margin-top: 8px; color: #ffd98a; font-size: 15px; letter-spacing: 2px; }
  #card { left: 0; right: 0; top: 150px; text-align: center; opacity: 0; color: #ffe8c0; text-shadow: 0 2px 10px rgba(0,0,0,.9); }
  #card .a { font-size: 19px; letter-spacing: 4px; color: #ffd98a; } #card .b { font-size: 30px; margin-top: 4px; }
  #src { left: 0; right: 0; top: 836px; text-align: center; font-size: 14px; letter-spacing: 2px; color: rgba(255,217,138,.85); opacity: 0; }
  #mark { left: 0; right: 0; top: 900px; text-align: center; font-size: 13px; letter-spacing: 2px; color: rgba(255,240,220,.45); }
  #fade { inset: 0; background: #000; opacity: 0; }
</style>
</head>
<body>
<div id="stage">
  <div class="ov" id="topq"><div class="tx">“धनुष में तुम अर्जुन के बराबर हो, कर्ण।”</div><div class="sub">भीष्म, कर्ण से · भीष्म पर्व</div></div>
  <div class="ov" id="card"><div class="a">कुछ क्षण पहले</div><div class="b">बाणों की शय्या</div></div>
  <div class="ov" id="cap"><span class="tx"></span><span class="who"></span></div>
  <div class="ov" id="src">महाभारत · भीष्म पर्व</div>
  <div class="ov" id="mark">· कर्ण की अनसुनी कहानी ·</div>
  <div class="ov" id="fade"></div>
</div>"""
out = head + "\n" + "\n".join(src[i_mod - 3:i_mod]) + "\n" + engine + "\n" + story + "\n" + extra + "\n</script>\n</body>\n</html>\n"
(root / "mahabharata-karna-3d.html").write_text(out, encoding="utf-8")
print("ok", len(out))

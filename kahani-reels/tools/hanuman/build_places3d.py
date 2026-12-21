#!/usr/bin/env python3
"""Builds hanuman-places-3d.html (map reel "5 places where Hanuman's marks remain", 3D toon style, 9:16):
the shared 3D toon engine from myth-kacha.html + the Hanuman characters and places from tools/hanuman/story.js
+ the characters, places and helpers of tools/hanuman/stories3d.js (everything before its story list)
+ the official India outline (assets/hanuman/india-map.json) + tools/hanuman/places3d.js (map, places, shots, overlays)."""
import pathlib
root = pathlib.Path(__file__).resolve().parents[2]
src = (root / "myth-kacha.html").read_text(encoding="utf-8").split("\n")
i_mod = next(i for i, l in enumerate(src) if l.startswith('<script type="module">'))
i_end = next(i for i, l in enumerate(src) if l.startswith("// ================================================================== Kacha: people"))
engine = "\n".join(src[i_mod:i_end])
engine = engine.replace('const C = 256, ey = 240, ex = 74, line = "#1c0c18";',
  'const C = 256, ey = 240, ex = 74, line = "#1c0c18";\n'
  '    if (o.muzzle) { g.fillStyle = o.muzzle; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(C + s * 72, 232, 66, 74, 0, 0, 7); g.fill(); } g.beginPath(); g.ellipse(C, 330, 122, 96, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(C, 268, 60, 50, 0, 0, 7); g.fill();\n'
  '      g.fillStyle = "#4a1a14"; g.beginPath(); g.ellipse(C, 286, 26, 15, 0, 0, 7); g.fill(); }', 1)
assert "o.muzzle" in engine
story = (root / "tools/hanuman/story.js").read_text(encoding="utf-8")
story = story[:story.index("// ================================================================== the plan (three parts)")]
story = "function pose(p, n) { if (n === \"gadaUp\") p.userData.arms[0].rotation.set(-0.3, 0, -2.75); }   // used once while building the Hanuman ghost\n" + story
s3 = (root / "tools/hanuman/stories3d.js").read_text(encoding="utf-8")
s3 = s3[:s3.index("const STORIES = {")]
india = (root / "assets/hanuman/india-map.json").read_text(encoding="utf-8").strip()
extra = (root / "tools/hanuman/places3d.js").read_text(encoding="utf-8")
head = """<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<title>हनुमान: 5 जगहें (3D map reel, 9:16)</title>
<style>
  @font-face { font-family: "Baloo 2"; src: url("assets/Baloo2.ttf"); font-weight: 400 800; }
  html, body { margin: 0; background: #111; }
  body { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
  #stage { width: 540px; height: 960px; position: relative; overflow: hidden; font-family: "Baloo 2", sans-serif; }
  #stage canvas { position: absolute; inset: 0; width: 540px !important; height: 960px !important; }
  .ov { position: absolute; pointer-events: none; }
  /* captions: the whole line shows dimmed, words light up as spoken, key words in gold; on a soft dark band */
  #cap { left: 0; right: 0; top: 650px; display: none; padding: 14px 0 12px; background: linear-gradient(rgba(6,4,14,0), rgba(6,4,14,.58) 22%, rgba(6,4,14,.58) 78%, rgba(6,4,14,0)); }
  #cap .in { margin: 0 auto; max-width: 470px; text-align: center; font-weight: 800; font-size: 33px; line-height: 1.22; color: rgba(255,255,255,.42);
             text-shadow: 0 2px 0 rgba(10,4,18,.85), 0 0 10px rgba(0,0,0,.5); }
  #cap span.on { color: #fff; }
  #cap span.k { color: rgba(255,200,80,.5); }
  #cap span.k.on { color: #ffcc3a; text-shadow: 0 2px 0 rgba(60,20,0,.9), 0 0 14px rgba(255,180,40,.55); }
  /* hook: gold tag + 2 steady outlined lines (same words as the voice) */
  #hookbg { left: 0; right: 0; top: 0; height: 420px; background: linear-gradient(rgba(4,4,14,.8), rgba(4,4,14,.45) 55%, rgba(4,4,14,0)); }
  #hook { left: 0; right: 0; top: 74px; text-align: center; white-space: nowrap; }
  #hook .l0 { position: relative; overflow: hidden; display: inline-block; margin-bottom: 6px; padding: 6px 34px 0; background: linear-gradient(#fff2a8, #ffc21a 55%, #f0a000); color: #8a0a1a; font-weight: 800; font-size: 44px; line-height: 1.15; border-radius: 34px; border: 4px solid #2a1238; box-shadow: 0 5px 0 #2a1238, 0 0 30px rgba(255,210,80,.8); }
  #hook .l0 b { position: relative; z-index: 1; }
  #hook .l0 i { position: absolute; top: -20px; bottom: -20px; width: 40px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.55), rgba(255,255,255,0)); transform: skewX(-20deg); }
  #hook .q { font-weight: 800; font-size: 56px; line-height: 1.12; }
  #hook .q1 { color: #fff; text-shadow: 0 5px 0 #2a1238, 0 -4px 0 #2a1238, 5px 0 0 #2a1238, -5px 0 0 #2a1238, 4px 4px 0 #2a1238, -4px 4px 0 #2a1238, 4px -4px 0 #2a1238, -4px -4px 0 #2a1238, 0 10px 24px rgba(0,0,0,.6); }
  #hook .q2 { color: #ffd84a; text-shadow: 0 5px 0 #8a0a1a, 0 -4px 0 #8a0a1a, 5px 0 0 #8a0a1a, -5px 0 0 #8a0a1a, 4px 4px 0 #8a0a1a, -4px 4px 0 #8a0a1a, 4px -4px 0 #8a0a1a, -4px -4px 0 #8a0a1a, 0 10px 24px rgba(0,0,0,.6), 0 0 34px rgba(255,200,60,.7); }
  /* counter tag, top-left */
  #tag { left: 22px; top: 118px; padding: 7px 16px 3px 14px; background: rgba(8,6,18,.82); border-left: 5px solid #ffc83a; border-radius: 4px; color: #fff; font-weight: 800; font-size: 25px; line-height: 1.1; opacity: 0; }
  #tag b { color: #ffc83a; }
  #tag small { display: block; font-size: 15px; font-weight: 600; color: rgba(255,255,255,.7); padding-bottom: 3px; }
  /* proof card (cream paper, red edge) under the tag */
  #proof { left: 22px; top: 190px; max-width: 300px; padding: 6px 14px 3px; background: #f6ecd6; border-left: 6px solid #a8161e; border-radius: 3px; color: #2a1a10; font-weight: 700; font-size: 19px; line-height: 1.2; box-shadow: 0 4px 12px rgba(0,0,0,.35); opacity: 0; }
  #proof i { display: block; font-style: normal; font-size: 13px; font-weight: 800; color: #a8161e; letter-spacing: 1px; }
  /* big stamp in the middle of the map */
  #stamp { left: 50%; top: 330px; color: #ffcc3a; font-weight: 800; font-size: 86px; white-space: nowrap; opacity: 0;
           text-shadow: 0 5px 0 #3a1200, 0 -3px 0 #3a1200, 4px 0 0 #3a1200, -4px 0 0 #3a1200, 0 0 40px rgba(255,180,40,.8); }
  /* place labels on the map */
  .pl { color: #fff; font-weight: 800; font-size: 20px; line-height: 1; white-space: nowrap; text-shadow: 0 2px 0 rgba(0,0,0,.9), 0 0 8px rgba(0,0,0,.8); opacity: 0; }
  .pl small { display: block; font-size: 13px; font-weight: 600; color: #ffe0a0; margin-top: 2px; }
  .pl.big { font-size: 26px; }
  #flash { inset: 0; background: #fff3d6; opacity: 0; }
</style>
</head>
<body>
<div id="stage">
  <div class="ov" id="flash"></div>
  <div class="ov" id="hookbg"></div>
  <div class="ov" id="hook"><div class="l0"><b>हनुमान</b><i></i></div><div class="q q1">अमर हैं…</div><div class="q q2">तो आज कहाँ हैं? 🤔</div></div>
  <div class="ov" id="tag"></div>
  <div class="ov" id="proof"></div>
  <div class="ov" id="stamp"></div>
  <div class="ov" id="cap"></div>
</div>"""
out = (head + "\n" + "\n".join(src[i_mod - 3:i_mod]) + "\n" + engine + "\n" + story + "\n" + s3 +
       "\nconst INDIA_MAP = " + india + ";\n" + extra + "\n</script>\n</body>\n</html>\n")
(root / "hanuman-places-3d.html").write_text(out, encoding="utf-8")
print("ok", len(out))

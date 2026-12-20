#!/usr/bin/env python3
"""Builds hanuman-stories-3d.html (5 Hanuman story reels, 3D toon style, ?s=1..5):
the shared 3D toon engine from myth-kacha.html + the Hanuman characters and places from tools/hanuman/story.js
(everything before its plan) + tools/hanuman/stories3d.js (new characters, places, shots, clean overlays)."""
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
extra = (root / "tools/hanuman/stories3d.js").read_text(encoding="utf-8")
head = """<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<title>हनुमान: 5 कहानियाँ (3D toon reels, 9:16)</title>
<style>
  @font-face { font-family: "Baloo 2"; src: url("assets/Baloo2.ttf"); font-weight: 400 800; }
  html, body { margin: 0; background: #111; }
  body { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
  #stage { width: 540px; height: 960px; position: relative; overflow: hidden; font-family: "Baloo 2", sans-serif; }
  #stage canvas { position: absolute; inset: 0; width: 540px !important; height: 960px !important; }
  .ov { position: absolute; pointer-events: none; }
  /* captions: 2-3 words on a dark strip, spoken word in gold */
  #cap { left: 50%; transform: translateX(-50%); width: max-content; max-width: 500px; top: 612px; text-align: center; font-weight: 800; font-size: 36px; line-height: 1.15; color: #fff;
         padding: 6px 20px 0; border-radius: 18px; background: rgba(14,6,24,.78); box-shadow: 0 4px 14px rgba(0,0,0,.35); display: none; }
  #cap .on { color: #ffd84a; }
  /* hook: gold name tag + 2 steady outlined lines over a plain dark top */
  #hookbg { left: 0; right: 0; top: 0; height: 420px; background: linear-gradient(rgba(12,4,22,.82), rgba(12,4,22,.5) 55%, rgba(12,4,22,0)); }
  #hook { left: 0; right: 0; top: 70px; text-align: center; white-space: nowrap; }
  #hook .l0 { position: relative; overflow: hidden; display: inline-block; margin-bottom: 6px; padding: 6px 34px 0; background: linear-gradient(#fff2a8, #ffc21a 55%, #f0a000); color: #8a0a1a; font-weight: 800; font-size: 46px; line-height: 1.15; border-radius: 34px; border: 4px solid #2a1238; box-shadow: 0 5px 0 #2a1238, 0 0 30px rgba(255,210,80,.8); }
  #hook .l0 b { position: relative; z-index: 1; }
  #hook .l0 i { position: absolute; top: -20px; bottom: -20px; width: 40px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.55), rgba(255,255,255,0)); transform: skewX(-20deg); }
  #hook .q { font-weight: 800; font-size: 56px; line-height: 1.12; }
  #hook .q1 { color: #fff; text-shadow: 0 5px 0 #2a1238, 0 -4px 0 #2a1238, 5px 0 0 #2a1238, -5px 0 0 #2a1238, 4px 4px 0 #2a1238, -4px 4px 0 #2a1238, 4px -4px 0 #2a1238, -4px -4px 0 #2a1238, 0 10px 24px rgba(0,0,0,.6); }
  #hook .q2 { color: #ffd84a; text-shadow: 0 5px 0 #8a0a1a, 0 -4px 0 #8a0a1a, 5px 0 0 #8a0a1a, -5px 0 0 #8a0a1a, 4px 4px 0 #8a0a1a, -4px 4px 0 #8a0a1a, 4px -4px 0 #8a0a1a, -4px -4px 0 #8a0a1a, 0 10px 24px rgba(0,0,0,.6), 0 0 34px rgba(255,200,60,.7); }
  #flash { inset: 0; background: #fff6e0; opacity: 0; }
</style>
</head>
<body>
<div id="stage">
  <div class="ov" id="flash"></div>
  <div class="ov" id="hookbg"></div>
  <div class="ov" id="hook"><div class="l0"><b>हनुमान</b><i></i></div><div class="q q1"></div><div class="q q2"></div></div>
  <div class="ov" id="cap"></div>
</div>"""
out = head + "\n" + "\n".join(src[i_mod - 3:i_mod]) + "\n" + engine + "\n" + story + "\n" + extra + "\n</script>\n</body>\n</html>\n"
(root / "hanuman-stories-3d.html").write_text(out, encoding="utf-8")
print("ok", len(out))

#!/usr/bin/env python3
"""Builds hanuman-lanka.html: the head of myth-kacha.html (styles), the shared 3D toon engine from it, and tools/hanuman/story.js."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
src = (root / "myth-kacha.html").read_text(encoding="utf-8").split("\n")
i_mod = next(i for i, l in enumerate(src) if l.startswith('<script type="module">'))
i_end = next(i for i, l in enumerate(src) if l.startswith("// ================================================================== Kacha: people"))
head = "\n".join(src[:i_mod - 3])
engine = "\n".join(src[i_mod:i_end])
# monkey / bear muzzle in the face texture
engine = engine.replace('const C = 256, ey = 240, ex = 74, line = "#1c0c18";',
  'const C = 256, ey = 240, ex = 74, line = "#1c0c18";\n'
  '    if (o.muzzle) { g.fillStyle = o.muzzle; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(C + s * 72, 232, 66, 74, 0, 0, 7); g.fill(); } g.beginPath(); g.ellipse(C, 330, 122, 96, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(C, 268, 60, 50, 0, 0, 7); g.fill();\n'
  '      g.fillStyle = "#4a1a14"; g.beginPath(); g.ellipse(C, 286, 26, 15, 0, 0, 7); g.fill(); }', 1)
assert "o.muzzle" in engine
head = re.sub(r"<title>.*?</title>", "<title>हनुमान जी की लंका यात्रा (3D toon reels, 9:16)</title>", head)
head = head.replace('<div class="ov" id="hook"><div class="l0">कच</div><div class="l1">गुरु के पेट से</div><div class="l2">ज़िंदा बाहर! 😳</div></div>',
  '<div class="ov" id="hook"><div class="l0"></div><br><div class="l2"></div></div>\n  <div class="ov" id="endtag"></div>')
head = head.replace('<div class="t1">3 बार मरा…</div><div class="t2">फिर भी जीता! 🙏</div>', '<div class="t1">शक्ति आपके अंदर है 💪</div><div class="t2">जय श्री राम! 🙏</div>')
# a cleaner, bigger hook: name tag + one red line, nothing else
head = head.replace("</style>", """  #hook { top: 118px; }
  #hook .l0 { font-size: 46px; padding: 4px 30px 0; border-radius: 30px; margin-bottom: 10px; }
  #hook .l2 { font-size: 42px; padding: 8px 22px 2px; }
  #endtag { left: 50%; top: 150px; opacity: 0; white-space: nowrap; padding: 6px 26px 2px; border-radius: 16px; background: linear-gradient(#e8343a, #a00a1a); border: 3px solid #ffd84a; box-shadow: 0 5px 0 #2a1238; color: #fff; font-weight: 800; font-size: 38px; }
</style>""")
assert 'id="endtag"' in head
story = (root / "tools/hanuman/story.js").read_text(encoding="utf-8")
out = head + "\n" + "\n".join(src[i_mod - 3:i_mod]) + "\n" + engine + "\n" + story + "\n</script>\n</body>\n</html>\n"
(root / "hanuman-lanka.html").write_text(out, encoding="utf-8")
print("ok", len(out))

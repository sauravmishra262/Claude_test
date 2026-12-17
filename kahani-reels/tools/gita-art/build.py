# Assemble kahani-reels/gita-10min-art.html from the cartoon page's text layer + the picture engine + the shot plan.
import re, sys, pathlib
ROOT = pathlib.Path("/home/user/Claude_test/kahani-reels")
HERE = pathlib.Path(__file__).parent  # engine.js and plan.js live here
src = (ROOT / "gita-10min.html").read_text()
def between(a, b, s=src, incl_b=False):
    i = s.index(a); j = s.index(b, i)
    return s[i:j + (len(b) if incl_b else 0)]
CH = between("const CH = [", "];", incl_b=True)
shots = between("const F = (st, keys", "const CHNAME", incl_b=False)
shots = shots.replace("const F = (st, keys, o = {}) => ({ kind: \"field\", st, keys, ...o });", "const F = (st, keys, o = {}) => ({ ...o });")
shots = shots.replace("const S = (n, keys, o = {}) => ({ kind: \"scene\", n, keys, ...o });", "const S = (n, keys, o = {}) => ({ ...o });")
shots = shots.replace("const SHOTS = [", "const OVER = [")
ui = between("const ui = $(\"ui\");", "// ---------------------------------------------------------------- timeline")
ui = re.sub(r"// Krishna's halo.*?\}\)\(\);\n", "", ui, flags=re.S)
ui = ui.replace("frag(CIN.defs,", "frag($(\"defs0\"),")
uidraw = between("  // screen: darken, flash on cuts", "\n}\nwindow.READY")
uidraw = uidraw.replace("const prev = BEATS[i - 1], cut = prev && (prev.kind !== b.kind || prev.n !== b.n);", "const cut = !!b.bigCut;")
uidraw = uidraw.replace("const sub = b.cutTimes && b.cutTimes.some(c => lt >= c && lt < c + 0.12);", "const sub = false;")
uidraw = uidraw.replace("fade(flashR, (cut ? 0.5 : 0.18) * (1 - seg(lt, 0, cut ? 0.25 : 0.15)) + (sub ? 0.12 : 0) +", "fade(flashR, cutFlash * 0.22 + (cut ? 0.5 * (1 - seg(lt, 0, 0.25)) : 0) +")
assert "cutFlash" in uidraw
engine = (HERE / "engine.js").read_text()
plan = (HERE / "plan.js").read_text()
page = f'''<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<title>भगवद गीता — पूरी कहानी (चित्र + फ़ुटेज, YouTube 16:9)</title>
<style>
  @font-face {{ font-family: "Baloo 2"; src: url("assets/Baloo2.ttf"); font-weight: 400 800; }}
  html, body {{ margin: 0; background: #111; }}
  body {{ display: flex; justify-content: center; align-items: center; min-height: 100vh; }}
  #stage {{ width: 960px; height: 540px; position: relative; overflow: hidden; background: #000; }}
  #plates {{ position: absolute; inset: 0; overflow: hidden; }}
  .slot {{ position: absolute; inset: 0; opacity: 0; }}
  .slot img {{ position: absolute; left: 0; top: 0; transform-origin: 0 0; max-width: none; }}
  .slot img.bg {{ filter: blur(2px) brightness(0.5) saturate(1.2); }}
  svg {{ position: absolute; left: 0; top: 0; display: block; }}
  text {{ font-family: "Baloo 2", "Noto Color Emoji", sans-serif; }}
</style>
</head>
<body>
<!-- The 10-minute Gita video, second version: public-domain and openly licensed paintings and real footage
     (credits: assets/gita-art/CREDITS.md), filmed with camera moves, light and cuts; same voice, timing and text layer
     as gita-10min.html. Built by tools/build_gita_art.py from that page plus scripts/gita-art-plan.js. -->
<div id="stage">
<div id="plates"></div>
<svg id="svg" width="960" height="540" viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg">
  <defs id="defs0">
    <radialGradient id="soulG"><stop offset="0" stop-color="#ffffff"/><stop offset="0.35" stop-color="#fff3b0"/><stop offset="0.7" stop-color="#ffcf4a" stop-opacity="0.5"/><stop offset="1" stop-color="#ff9a1a" stop-opacity="0"/></radialGradient>
    <radialGradient id="moteG"><stop offset="0" stop-color="#fffbe8"/><stop offset="0.4" stop-color="#ffe9a8" stop-opacity="0.7"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient>
    <radialGradient id="emberG"><stop offset="0" stop-color="#fff2c0"/><stop offset="0.35" stop-color="#ffab3a" stop-opacity="0.85"/><stop offset="1" stop-color="#ff4a0a" stop-opacity="0"/></radialGradient>
    <linearGradient id="rayG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d0" stop-opacity="0.9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></linearGradient>
    <linearGradient id="subFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0a0410" stop-opacity="0.62"/></linearGradient>
    <linearGradient id="topFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0410" stop-opacity="0.45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <filter id="rayBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>
  <g id="fx"></g>
  <g id="ui"></g>
</svg>
</div>
<script src="lib/reel-kit.js"></script>
<script src="lib/people.js"></script>
<script>
(function kitDefs() {{ const d = $("defs0"); d.insertAdjacentHTML("beforeend", KIT_DEFS); }})();
{CH}
const CHNAME = CH.map(c => c && c[0]);
// ---------------------------------------------------------------- what is written on screen, per voice paragraph (same as gita-10min.html)
{shots}
{engine}
// ---------------------------------------------------------------- the shot plan
{plan}
// ---------------------------------------------------------------- screen layers: HUD, cards, chips, subtitles
{ui}
// ---------------------------------------------------------------- timeline
let TL = null, BEATS = [];
const READY_TL = Promise.all([
  fetch("voiceover/gita-10min/gita-10min-timeline.json").then(r => r.json()),
  fetch("assets/gita-art/assets.json").then(r => r.json()),
]).then(([d, art]) => {{
  TL = d; ART = art;
  BEATS = d.paras.map((p, i) => ({{ ...OVER[i], plan: PLAN[i], start: p.start, end: i + 1 < d.paras.length ? d.paras[i + 1].start : d.duration + 3, para: p }}));
  BEATS.forEach((b, i) => {{ b.dur = b.end - b.start; b.chapter = b.ch || (i ? BEATS[i - 1].chapter : 0); }});
  let g = 0; BEATS.forEach((b, i) => {{ SHOTNO[i] = g; g += b.plan.shots.length; }});
  window.DURATION = d.duration + 3;
}});
async function render(t) {{
  if (!TL) return;
  let i = BEATS.findIndex(b => t < b.end); if (i < 0) i = BEATS.length - 1;
  const b = BEATS[i], lt = t - b.start, k = clamp(lt / b.dur);
  const {{ jobs, cutFlash }} = await drawPlates(i, b, lt, t);
{uidraw}
  await Promise.all(jobs);
}}
window.READY = Promise.all([document.fonts.load("800 33px 'Baloo 2'"), READY_TL]).then(() => document.fonts.ready);
window.render = render;
if (!location.search.includes("render=1")) {{
  const t0 = performance.now();
  window.READY.then(() => {{ let busy = false; const loop = async () => {{ if (!busy) {{ busy = true; await render(((performance.now() - t0) / 1000) % window.DURATION); busy = false; }} requestAnimationFrame(loop); }}; loop(); }});
}}
</script>
</body>
</html>
'''
(ROOT / "gita-10min-art.html").write_text(page)
print("wrote", len(page))

# Build gita-10min-v3.html from gita-10min.html: a dramatic dusk palette, cinematic insert shots and tears.
import pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
s = (ROOT / "gita-10min.html").read_text()
def rep(a, b, n=1):
    global s
    assert s.count(a) >= 1, a[:80]
    s = s.replace(a, b, n)
# ---- 1. palette: crimson-violet dusk, dark hills, deep ground
rep('<linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a4a"/><stop offset="0.45" stop-color="#ffc07a"/><stop offset="0.7" stop-color="#ffe0aa"/></linearGradient>',
    '<linearGradient id="duskSky" x1="0" y1="-500" x2="0" y2="640" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#12082e"/><stop offset="0.38" stop-color="#4a1458"/><stop offset="0.62" stop-color="#b8264a"/><stop offset="0.82" stop-color="#ff6a2a"/><stop offset="0.97" stop-color="#ffc25a"/></linearGradient>')
rep('<linearGradient id="fieldG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a848"/><stop offset="1" stop-color="#c0661e"/></linearGradient>',
    '<linearGradient id="fieldG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8642a"/><stop offset="0.25" stop-color="#7a2e1a"/><stop offset="1" stop-color="#3a140e"/></linearGradient>')
rep('<linearGradient id="hillG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcf4a"/><stop offset="1" stop-color="#4e9a2a"/></linearGradient>',
    '<linearGradient id="hillG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1a40"/><stop offset="1" stop-color="#2a0e26"/></linearGradient>')
rep('<linearGradient id="hillG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6c86a"/><stop offset="1" stop-color="#7aa04a"/></linearGradient>',
    '<linearGradient id="hillG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a2a52"/><stop offset="1" stop-color="#4a1a3e"/></linearGradient>')
# the big low sun on the horizon
rep('<circle cx="410" cy="250" r="150" fill="url(#sunSmall)" opacity="0.95"/><circle cx="410" cy="250" r="34" fill="#fff6d0"/>',
    '<circle cx="380" cy="540" r="260" fill="url(#sunSmall)" opacity="0.9"/><circle cx="380" cy="540" r="62" fill="#ffe9a8"/><circle cx="380" cy="540" r="62" fill="#ff9a3a" opacity="0.35"/>')
rep('<rect x="-400" y="600" width="1340" height="22" fill="#ffe0aa" opacity="0.5" filter="url(#soft)"/>', '<rect x="-400" y="600" width="1340" height="22" fill="#ff8a3a" opacity="0.55" filter="url(#soft)"/>')
# trees: dark silhouettes with a warm rim
s = s.replace('fill="${i % 2 ? "#3f9a3a" : "#56b84a"}" stroke="#2a6a2a" stroke-width="2"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.45}" r="${r * 0.35}" fill="#8fdc6a" opacity="0.6"/>',
              'fill="${i % 2 ? "#2e1030" : "#3a1438"}" stroke="#ff7a3a" stroke-width="1.5" stroke-opacity="0.55"/>')
rep('svg { display: block; filter: saturate(1.35) contrast(1.06); }', 'svg { display: block; filter: saturate(1.3) contrast(1.12); }')
# warmer, punchier light on the battlefield looks
s = s.replace('const SUN = { x: 410, y: 250, color: "#ffd88a", rays: 0.9, bloom: 0.7 };', 'const SUN = { x: 380, y: 540, color: "#ff9a5a", rays: 0.55, bloom: 0.45 };')
for a, b in (('clouds: "#ffe6c8", haze: [612, "#ffd6a0"]', 'clouds: "#c86a7a", haze: [612, "#b8503a"]'), ('clouds: "#f0d8c8", haze: [612, "#ffd6a0"]', 'clouds: "#c86a7a", haze: [612, "#b8503a"]')):
    s = s.replace(a, b)
# ---- 2. insert shots: full-screen cinematic cut-aways (screen space, above the world, below the text)
rep('  <g id="frontFx"></g>', '  <g id="ins"></g>\n  <g id="frontFx"></g>')
INS = r'''
// ---------------------------------------------------------------- insert shots (full-screen cut-aways)
frag($("defs0") || document.querySelector("defs"), `
  <radialGradient id="insRed" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stop-color="#ff7a2a"/><stop offset="0.45" stop-color="#a0142e"/><stop offset="1" stop-color="#1a0418"/></radialGradient>
  <radialGradient id="shellG" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#ffe9d0"/><stop offset="1" stop-color="#d8a878"/></radialGradient>
  <linearGradient id="insDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14082e"/><stop offset="0.45" stop-color="#7a1648"/><stop offset="0.75" stop-color="#ff5a2a"/><stop offset="1" stop-color="#ffc25a"/></linearGradient>
  <radialGradient id="bigSun"><stop offset="0" stop-color="#fff6d8"/><stop offset="0.25" stop-color="#ffd27a"/><stop offset="0.5" stop-color="#ff8a3a" stop-opacity="0.6"/><stop offset="1" stop-color="#ff4a2a" stop-opacity="0"/></radialGradient>
  <radialGradient id="earthG" cx="0.5" cy="0.2" r="0.8"><stop offset="0" stop-color="#2a4a9a"/><stop offset="0.6" stop-color="#14204a"/><stop offset="1" stop-color="#060a1e"/></radialGradient>
  <radialGradient id="dotG"><stop offset="0" stop-color="#fff6c0"/><stop offset="0.4" stop-color="#ffd24a" stop-opacity="0.8"/><stop offset="1" stop-color="#ff9a1a" stop-opacity="0"/></radialGradient>`);
const insG = $("ins");
const INSV = {};
// conch: a giant shankh blasts, shock rings and dust fly out
(function () {
  const g = el("g", { opacity: 0 }, insG); INSV.conch = g;
  el("rect", { x: -40, y: -40, width: 1040, height: 620, fill: "url(#insRed)" }, g);
  const rings = []; for (let i = 0; i < 5; i++) rings.push(el("ellipse", { cx: 0, cy: 0, fill: "none", stroke: "#ffe9b0", "stroke-width": 6 }, g));
  const dust = []; for (let i = 0; i < 46; i++) dust.push(el("circle", { r: 3, fill: "#ffd8a0" }, g));
  const shell = el("g", {}, g);
  frag(shell, `<g stroke="#5a2a10" stroke-width="5" stroke-linejoin="round">
      <path d="M-250 0 L-170 -46 L-170 46 Z" fill="#f4dcc0"/>
      <path d="M-200 -30 L-150 -62 L-150 62 L-200 30 Z" fill="#fff0de"/><path d="M-160 -60 L-100 -92 L-100 92 L-160 60 Z" fill="#ffe6cc"/>
      <path d="M-110 -90 C-20 -150 120 -130 190 -60 C230 -20 236 30 200 70 C140 130 0 140 -110 90 Z" fill="url(#shellG)"/>
      <path d="M190 -60 C250 -50 290 -10 300 30 C270 20 240 40 200 70 C236 30 230 -20 190 -60 Z" fill="#ff9a6a"/></g>
      <path d="M-60 -110 C20 -60 20 60 -60 110 M10 -126 C90 -60 90 60 10 128 M80 -108 C140 -50 140 50 80 112" stroke="#d8a070" stroke-width="5" fill="none"/>
      <path d="M-110 -90 C-20 -150 120 -130 190 -60" stroke="#ffd24a" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M-110 90 C0 140 140 130 200 70" stroke="#ffd24a" stroke-width="9" fill="none" stroke-linecap="round"/>
      `);
  shell.setAttribute("transform", "");
  g.draw = (lt, t) => {
    const blast = seg(lt, 0.25, 0.45), sh = (1 - seg(lt, 0.3, 1.6)) * 9;
    at(shell, 470 + Math.sin(t * 60) * sh, 280 + Math.cos(t * 53) * sh, lerp(0.75, 1.15, easeOut(seg(lt, 0, 2.6))), -12 + 6 * Math.sin(lt * 2));
    rings.forEach((r, i) => { const u = ((lt - 0.3) * 0.9 - i * 0.22); const v = u - Math.floor(u); const on = lt > 0.3 + i * 0.24 ? 1 : 0;
      r.setAttribute("transform", `translate(${470 - 280},${280})`);
      r.setAttribute("rx", (40 + v * 700).toFixed(1)); r.setAttribute("ry", (30 + v * 520).toFixed(1)); r.setAttribute("opacity", (on * (1 - v) * 0.8).toFixed(3)); r.setAttribute("stroke-width", (10 * (1 - v) + 1).toFixed(1)); });
    dust.forEach((d, i) => { const a = (i * 137.5) * Math.PI / 180, sp = 180 + (i * 53 % 160), u = Math.max(0, lt - 0.3);
      d.setAttribute("cx", (170 + Math.cos(a) * sp * u * 1.6).toFixed(1)); d.setAttribute("cy", (280 + Math.sin(a) * sp * u).toFixed(1));
      d.setAttribute("r", (2 + (i % 4))); d.setAttribute("opacity", (blast * Math.max(0, 1 - u / 2.4) * 0.9).toFixed(3)); });
  };
})();
// archers: silhouettes drawing bows against a giant setting sun
(function () {
  const g = el("g", { opacity: 0 }, insG); INSV.bows = g;
  el("rect", { x: -40, y: -40, width: 1040, height: 620, fill: "url(#insDusk)" }, g);
  const sun = el("g", {}, g); el("circle", { r: 330, fill: "url(#bigSun)" }, sun); el("circle", { r: 120, fill: "#ffe2a0" }, sun);
  const far = el("g", {}, g), near = el("g", {}, g);
  const archer = (p, x, sc, pull) => { const a = el("g", { transform: `translate(${x},0) scale(${sc})` }, p);
    frag(a, `<g fill="#1a0614"><circle cx="0" cy="-150" r="15"/><path d="M-6 -168 l6 -22 l6 22 Z"/><path d="M-16 -134 H16 L20 -60 H-20 Z"/><path d="M-20 -62 L-30 0 H-14 L0 -46 L14 0 H30 L20 -62 Z"/>
      <path d="M14 -128 L92 -118 L92 -108 L14 -114 Z"/><path class="pull" d="M-14 -128 L-60 -120 L-60 -110 L-14 -114 Z"/></g>
      <path d="M96 -196 Q140 -113 96 -30" stroke="#1a0614" stroke-width="5" fill="none"/>
      <path class="str" d="M96 -196 L-58 -115 L96 -30" stroke="#ffcf8a" stroke-width="1.6" fill="none" opacity="0.9"/>
      <path class="arr" d="M-60 -115 L150 -115" stroke="#1a0614" stroke-width="4"/><path class="tip" d="M150 -123 L170 -115 L150 -107 Z" fill="#1a0614"/>`); return a; };
  const A1 = [], A2 = [];
  for (let i = 0; i < 12; i++) A1.push(archer(far, 20 + i * 86, 0.36, 1));
  for (let i = 0; i < 3; i++) A2.push(archer(near, 120 + i * 340, 1.0, 1));
  el("rect", { x: -40, y: 470, width: 1040, height: 120, fill: "#1a0614" }, g);
  g.draw = (lt, t) => {
    at(sun, 480, 470 - lt * 6, 1); at(far, -20 + lt * 6, 470, 1); at(near, -60 - lt * 22, 520, 1);
    const pull = easeOut(seg(lt, 0.2, 1.4));
    [...A1, ...A2].forEach((a, i) => { const p = clamp(pull * 1.2 - (i % 4) * 0.08); const px = lerp(0, -60, p);
      a.querySelector(".pull").setAttribute("transform", `translate(${(px + 46).toFixed(1)},0)`);
      a.querySelector(".str").setAttribute("d", `M96 -196 L${(-12 + px).toFixed(1)} -115 L96 -30`);
      a.querySelector(".arr").setAttribute("d", `M${(-14 + px).toFixed(1)} -115 L${(196 + px).toFixed(1)} -115`);
      a.querySelector(".tip").setAttribute("transform", `translate(${(46 + px).toFixed(1)},0)`); });
  };
})();
// millions: the whole world, lights coming on — people reading the Gita every day
(function () {
  const g = el("g", { opacity: 0 }, insG); INSV.millions = g;
  el("rect", { x: -40, y: -40, width: 1040, height: 620, fill: "#05071a" }, g);
  for (let i = 0; i < 80; i++) el("circle", { cx: (i * 97) % 960, cy: (i * 53) % 260, r: 0.6 + (i % 3) * 0.5, fill: "#fff", opacity: 0.6 }, g);
  const earth = el("g", {}, g); el("circle", { cx: 480, cy: 1180, r: 900, fill: "url(#earthG)" }, earth);
  el("circle", { cx: 480, cy: 1180, r: 905, fill: "none", stroke: "#7ab8ff", "stroke-width": 6, opacity: 0.6, filter: "url(#soft)" }, earth);
  const dots = []; for (let i = 0; i < 160; i++) { const a = -Math.PI / 2 + ((i * 0.618) % 1 - 0.5) * 1.7, rr = 900 - ((i * 37) % 260); dots.push([el("circle", { cx: 480 + Math.cos(a) * rr, cy: 1180 + Math.sin(a) * rr, r: 7, fill: "url(#dotG)", opacity: 0 }, earth), i]); }
  const book = el("g", {}, g);
  frag(book, `<circle r="110" fill="url(#dotG)" opacity="0.8"/><path d="M-70 -30 Q-35 -46 0 -30 V40 Q-35 24 -70 40 Z M70 -30 Q35 -46 0 -30 V40 Q35 24 70 40 Z" fill="#fff6dc" stroke="#7a3a0a" stroke-width="4"/><path d="M-58 -16 H-12 M-58 0 H-12 M-58 16 H-12 M12 -16 H58 M12 0 H58 M12 16 H58" stroke="#c88a3a" stroke-width="3"/>`);
  g.draw = (lt, t) => {
    at(earth, 0, 40 - 30 * easeOut(seg(lt, 0, 3)), 1);
    dots.forEach(([d, i]) => { const on = seg(lt, 0.15 + (i / 160) * 2.2, 0.35 + (i / 160) * 2.2); d.setAttribute("opacity", (on * (0.7 + 0.3 * Math.sin(t * 4 + i))).toFixed(3)); });
    at(book, 480, 190 + 6 * Math.sin(t * 2), 0.7 + 0.3 * backOut(seg(lt, 0.1, 0.6)));
  };
})();
function drawInserts(b, lt, t) {
  let on = null;
  for (const [a, z, name] of b.ins || []) if (lt >= a && lt < z) on = [a, z, name];
  for (const k in INSV) INSV[k].setAttribute("opacity", 0);
  if (!on) return false;
  const g = INSV[on[2]]; g.setAttribute("opacity", 1); g.draw(lt - on[0], t);
  return lt - on[0] < 0.12;   // a flash on the cut
}
'''
rep("// ---------------------------------------------------------------- screen layers: HUD, cards, chips, subtitles", INS + "\n// ---------------------------------------------------------------- screen layers: HUD, cards, chips, subtitles")
s = s.replace('frag($("defs0") || document.querySelector("defs"),', 'frag(document.querySelector("defs"),')
# call it every frame, flash on insert cuts
rep("  // screen: darken, flash on cuts", "  const insCut = drawInserts(b, lt, t);\n  // screen: darken, flash on cuts")
rep("const sub = b.cutTimes && b.cutTimes.some(c => lt >= c && lt < c + 0.12);", "const sub = (b.cutTimes && b.cutTimes.some(c => lt >= c && lt < c + 0.12)) || insCut || (b.ins || []).some(([a, z]) => lt >= z && lt < z + 0.12);")
# ---- 3. tears for Arjun
rep("const fA = makePerson($(\"fieldArjun\"), ARJUN); bowIn(fA.itemB);",
    "const fA = makePerson($(\"fieldArjun\"), ARJUN); bowIn(fA.itemB);\nconst tears = [0, 1].map(i => el(\"path\", { d: \"M0 -3 Q3 1 0 4 Q-3 1 0 -3 Z\", fill: \"#bfe8ff\", stroke: \"#4a8ac0\", \"stroke-width\": 0.6, opacity: 0 }, fA.face));")
rep("  if (sh.grin) K.mouth = \"grin\";",
    "  const cry = st === \"sit\" || (st === \"drop\" && lt > 2.6);\n  tears.forEach((d, i) => { const u = ((t * 0.55 + i * 0.5) % 1); d.setAttribute(\"transform\", `translate(${i ? 25 : 11},${-180 + u * 16}) scale(${1.4 - u * 0.4})`); d.setAttribute(\"opacity\", cry ? (1 - u) * 0.95 : 0); });\n  if (sh.grin) K.mouth = \"grin\";")
# ---- 4. the cold open, re-cut with inserts
rep('F("tense", [[0, "armL"], [0.55, "armR"], [1, "chariot"]], { conch: true }),',
    'F("tense", [[0, "wide"], [0.3, "chariot"], [1, "chariot"]], { conch: true, ins: [[2.4, 5.2, "conch"], [5.2, 8.6, "bows"]] }),')
rep('F("listen", [[0, "two"], [0.65, "krishna"], [1, [350, 545, 3.3]]], { title: { text: "भगवद गीता", f0: 0.72, f1: 1.0 } }),',
    'F("listen", [[0, "two"], [0.3, "krishna"], [0.65, "krishna"], [1, [350, 545, 3.3]]], { title: { text: "भगवद गीता", f0: 0.72, f1: 1.0 }, ins: [[3.3, 6.9, "millions"]] }),')
s = s.replace("<title>भगवद गीता — पूरी कहानी (YouTube, 16:9)</title>", "<title>भगवद गीता — पूरी कहानी (YouTube, 16:9, v3)</title>")
(ROOT / "gita-10min-v3.html").write_text(s)
print("ok")

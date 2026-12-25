// Bhagavad Gita: all 18 chapters (YouTube 16:9, about 14 min). Engine copied from lib/maha18.js; director for gita-15min.html.
// Chapter cards CH(), the owner's AI images I() (assets/gita/ai/gNN.jpg), the code battlefield HOST() for the opening and the ending.
// Shot kinds: I() the owner's AI images with a Ken Burns move and light effects; M() the war-table map of a day (formations, beacons,
// ground arrows, lamps); DAY() the day card; HOST() the two hosts at sunrise; DUSK() a field at dusk with named lamps; GRID() the 18 days;
// SAGE() Jayadratha's father; SURV() the ten survivors. All times come from the voice timeline: A(i) = paragraph i, A(i, f) = a fraction into it.
(() => {
const Q = new URLSearchParams(location.search); window.DEPTHX = +(Q.get("depth") || 1.7);
if (Q.get("clean")) document.getElementById("stage").classList.add("clean");
const IMG = {};
const HD = new URLSearchParams(location.search).get("hd") || "a";
const HOOK = `<div class="ga">भगवद गीता</div><div class="rule"><i></i><b>✦</b><i></i></div><div class="sub">युद्ध के मैदान में दिया गया ज्ञान</div>`;
const HOOKS = {
  o: `<span class="tag">महाभारत</span><div class="l1">दुनिया का</div><div class="l2">सबसे बड़ा युद्ध</div>`,
  a: `<div class="ga">महाभारत</div><div class="rule"><i></i><b>✦</b><i></i></div><div class="sub">दुनिया का सबसे बड़ा युद्ध</div>`,
  b: `<div class="rib">महाभारत</div><div class="yb">दुनिया का सबसे बड़ा युद्ध</div>`,
  c: `<div class="fire">महाभारत</div><div class="plq">दुनिया का सबसे बड़ा युद्ध</div>` };
// brighter armies for this video (owner: "the sand, red and blue look very dull"): crimson + gold Kauravas, royal blue + white Pandavas
Object.assign(K, { foot: [mkSoldier("#d42a1e", "#f6b62a"), mkSoldier("#f04a26", "#c8201a")], ele: mkElephant("#d42a1e"), horse: mkHorse("#f04a26"), wash: "rgba(220,50,30,", ink: "#8a1010", line: "#ffd060", glow: "rgba(255,150,70,A)" });
Object.assign(PD, { foot: [mkSoldier("#1f6fe0", "#f8f4e8"), mkSoldier("#f8f2dc", "#1a5ec8")], ele: mkElephant("#1f6fe0"), horse: mkHorse("#2a7ef0"), wash: "rgba(30,100,230,", ink: "#0a2e7a", line: "#e8f2ff", glow: "rgba(120,180,255,A)" });
// saturation / contrast lift over a finished code-drawn frame, and a lighter paper finish than parchment.js's
function vivid() { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = "saturate(1.3) contrast(1.08) brightness(1.0)"; c.drawImage(cv, 0, 0); c.restore(); }
function finishV(vig) { vivid(); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.28; c.drawImage(paper, 0, 0, W, H); c.restore();
  const g = c.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.5, H * 0.75); g.addColorStop(0, "rgba(40,16,4,0)"); g.addColorStop(1, `rgba(40,16,4,${vig * 0.75})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
const loadImgs = Promise.all(Array.from({ length: 46 }, (_, i) => { const im = new Image(); IMG[i + 1] = im; im.src = `assets/gita/ai/g${String(i + 1).padStart(2, "0")}.jpg`; return im.decode().catch(() => 0); }));
let TL = null;
const loadO2N = fetch("voiceover/gita-15min-v2/old2new.json").then(r => r.json()).catch(() => null); let O2N = null;
const loadTL = fetch(new URLSearchParams(location.search).get("v1") ? "voiceover/gita-15min/gita-15min-timeline.json" : "voiceover/gita-15min-v2/gita-15min-timeline.json").then(r => r.json()).then(j => TL = j);

// ================================================================ formations (metres; Kauravas far side z < -4 facing +z, Pandavas near side z > 0)
const ring = (cx, cz, f, n = 64) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, R = f(a); return [cx + Math.sin(a) * R[0], cz + Math.cos(a) * R[1]]; });
const bump = (a, c0, w) => { let d = Math.abs(((a - c0) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); return Math.exp(-((d / w) ** 2)); };
const scaleK = (P, s) => P.map(([x, z]) => [x * s, (z + 5) * s - 5]);
const toP = P => P.map(([x, z]) => [x, -z * 0.72 - 2.5]);
const FP = {
  BIRD: [[0,-6],[2.2,-8.5],[2.4,-11.5],[6,-14.5],[16,-13.5],[25,-11],[23.5,-15.5],[15,-21],[7.5,-24],[6.5,-29],[9.5,-37],[4.5,-35],[0,-38.5],[-4.5,-35],[-9.5,-37],[-6.5,-29],[-7.5,-24],[-15,-21],[-23.5,-15.5],[-25,-11],[-16,-13.5],[-6,-14.5],[-2.4,-11.5],[-2.2,-8.5]],
  VAJRA: [[0, 1], [4, 5], [8, 8], [3.5, 12.5], [8, 17], [5, 22], [0, 26], [-5, 22], [-8, 17], [-3.5, 12.5], [-8, 8], [-4, 5]],
  GARUDA, ARDHA,
  MAKARA: scaleK([[-5,-4],[0,-9],[5,-4],[4,-11],[6,-14],[12,-13],[13,-16],[7,-18],[6,-24],[11,-25],[12,-28],[5,-29],[3,-34],[1,-40],[-1,-40],[-3,-34],[-5,-29],[-12,-28],[-11,-25],[-6,-24],[-7,-18],[-13,-16],[-12,-13],[-6,-14],[-4,-11]], 1.05),
  SHYENA: [[0,-4],[3,-8],[8,-10],[18,-9],[24,-5],[20,-12],[12,-16],[5,-18],[4,-26],[8,-33],[0,-30],[-8,-33],[-4,-26],[-5,-18],[-12,-16],[-20,-12],[-24,-5],[-18,-9],[-8,-10],[-3,-8]],
  MANDALA: ring(0, -22, () => [16, 15]),
  KURMA: ring(0, -22, a => { const R = 1 + 0.5 * bump(a, 0, 0.16) + 0.32 * (bump(a, 0.85, 0.14) + bump(a, -0.85, 0.14) + bump(a, 2.35, 0.14) + bump(a, -2.35, 0.14)) + 0.2 * bump(a, Math.PI, 0.1); return [12 * R, 11 * R]; }, 96),
  SARVA: [[-15,-7],[-10,-7],[-10,-9],[10,-9],[10,-7],[15,-7],[15,-12],[13,-12],[13,-32],[15,-32],[15,-37],[10,-37],[10,-35],[-10,-35],[-10,-37],[-15,-37],[-15,-32],[-13,-32],[-13,-12],[-15,-12]],
  SHAKATA: [[-1.5,-4],[1.5,-4],[2,-10],[11,-10],[11,-30],[-11,-30],[-11,-10],[-2,-10]],
  PADMA: ring(0, -46, a => { const R = 7 + 7.5 * Math.abs(Math.cos(a * 4)) ** 0.7; return [R, R]; }, 128),
  SUCHI: [[0,-61],[3,-67],[3,-95],[-3,-95],[-3,-67]],
  BLOCK: [[-22,-6],[22,-6],[22,-30],[-22,-30]],
};
FP.KRAUNCHA_P = toP(FP.BIRD); FP.SHYENA_P = toP(FP.SHYENA); FP.MAKARA_P = toP(FP.MAKARA); FP.BLOCK_P = toP(FP.BLOCK);
function fillP(P, side, seed) { const xs = P.map(p => p[0]), zs = P.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), mx = Math.max(-x0, x1), cz = (z0 + z1) / 2, L = [], r = RNG(seed);
  for (let z = z0; z < z1; z += 1.15) for (let x = x0; x <= x1; x += 1.05) { const xx = x + (r() - 0.5) * 0.3, zz = z + (r() - 0.5) * 0.3; if (!inPoly(xx, zz, P)) continue;
    const ax = Math.abs(xx) / mx; L.push([xx, zz, ax > 0.72 ? "horse" : ax < 0.22 && Math.abs(zz - cz) < (z1 - z0) * 0.22 ? "ele" : "foot"]); } return L; }
const ARMY = {}; const army = id => ARMY[id] || (ARMY[id] = fillP(FP[id], /_P$|VAJRA|ARDHA/.test(id) ? PD : K, id.length * 7 + id.charCodeAt(0)));
// the chakravyuh: seven turning rings with one gap each
function chakraList(t, spin = 1, close = 0) { const L = []; for (let k = 0; k < 7; k++) { const R = 3 + k * 3, n = Math.round(R * 2 * Math.PI / 1.1), rot = (k % 2 ? 1 : -1) * t * 0.05 * spin + k * 0.9, gap = 0.5 * (1 - close) / (1 + k * 0.25);
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; if (Math.abs(((a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) < gap) continue; const aa = a + rot; L.push([Math.sin(aa) * R, -24 + Math.cos(aa) * R, k === 0 ? "ele" : k === 6 ? "horse" : "foot"]); } } return L; }
const DAYS = {
  1: { K: "BIRD", P: "VAJRA", kn: "पक्षी व्यूह", pn: "वज्र व्यूह", sub: "पक्षी बनाम वज्र" }, 2: { K: "BLOCK", P: "KRAUNCHA_P", pn: "क्रौंच व्यूह", sub: "भीम बनाम कलिंग" },
  3: { K: "GARUDA", P: "ARDHA", kn: "गरुड़ व्यूह", pn: "अर्धचंद्र व्यूह", sub: "कृष्ण ने चक्र उठाया" }, 4: { K: "BLOCK", P: "BLOCK_P", sub: "भीम का दिन" },
  5: { K: "MAKARA", P: "SHYENA_P", kn: "मकर व्यूह", pn: "श्येन व्यूह", sub: "सात्यकि का दुख" }, 6: { K: "BIRD", P: "MAKARA_P", kn: "क्रौंच व्यूह", pn: "मकर व्यूह", sub: "व्यूह उलट गए" },
  7: { K: "MANDALA", P: "VAJRA", kn: "मंडल व्यूह", pn: "वज्र व्यूह", sub: "विराट का तीसरा बेटा" }, 8: { K: "KURMA", P: "BLOCK_P", kn: "कूर्म व्यूह", sub: "इरावान" },
  9: { K: "SARVA", P: "BLOCK_P", kn: "सर्वतोभद्र व्यूह", sub: "भीष्म का रहस्य" }, 10: { K: "BLOCK", P: "BLOCK_P", sub: "भीष्म का पतन" },
  11: { K: "SHAKATA", P: "BLOCK_P", kn: "शकट व्यूह", sub: "युधिष्ठिर को पकड़ो" }, 12: { K: "BLOCK", P: "BLOCK_P", sub: "संशप्तक" },
  13: { K: "CHAKRA", P: "BLOCK_P", kn: "चक्रव्यूह", sub: "अभिमन्यु" }, 14: { K: "TRIPLE", P: "BLOCK_P", kn: "शकट · पद्म · सूचि", sub: "जयद्रथ वध" },
  15: { K: "BLOCK", P: "BLOCK_P", sub: "द्रोण वध" }, 16: { K: "BLOCK", P: "BLOCK_P", sub: "कर्ण सेनापति" }, 17: { K: "BLOCK", P: "BLOCK_P", sub: "कर्ण वध" }, 18: { K: "BLOCK", P: "BLOCK_P", sub: "अंतिम दिन" } };
const CMD = d => d <= 10 ? "भीष्म" : d <= 15 ? "द्रोण" : d <= 17 ? "कर्ण" : "शल्य";
function armies(d, t, o = {}) { const f = DAYS[d], out = [];
  if (f.K === "CHAKRA") out.push(drawArmy(chakraList(t, 1, o.close || 0), K, t));
  else if (f.K === "TRIPLE") ["SHAKATA", "PADMA", "SUCHI"].forEach(id => out.push(drawArmy(army(id), K, t)));
  else out.push(drawArmy(army(f.K), K, t, { dz: o.kdz || 0, march: o.kmarch }));
  out.push(drawArmy(army(f.P), PD, t, { dz: o.pdz || 0, march: o.pmarch })); return out; }
function washes(d, o = {}) { const f = DAYS[d];
  if (f.K === "TRIPLE") ["SHAKATA", "PADMA", "SUCHI"].forEach(id => wash(FP[id], K)); else if (f.K !== "CHAKRA") wash(FP[f.K], K, 0.28, { dz: o.kdz || 0 });
  wash(FP[f.P], PD, 0.28, { dz: o.pdz || 0 }); }

// ================================================================ map pieces
const COL = { k: "255,120,80", p: "120,240,230", g: "255,214,120", w: "255,250,235", v: "200,140,255" };
function beacon(x, z, col, a = 1, h = 9) { const p0 = proj(x, 0, z), p1 = proj(x, h, z); if (!p0 || !p1) return; const g = c.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
  g.addColorStop(0, `rgba(${col},${0.95 * a})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.globalCompositeOperation = "lighter"; c.strokeStyle = g; c.lineCap = "round";
  c.lineWidth = Math.max(4, p0.k * 0.9); c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.stroke(); c.lineWidth = Math.max(1.5, p0.k * 0.25); c.stroke(); c.restore();
  glow(p0.x, p0.y, Math.max(14, p0.k * 2.4), `rgba(${col},A)`, 0.85 * a); }
function garrow(a, b, col, k, w = 1) { if (k <= 0) return; const N = 30, pts = []; for (let i = 0; i <= N * k; i++) { const s = i / N, x = lerp(a[0], b[0], s), z = lerp(a[1], b[1], s), p = proj(x, 0.2, z); if (p) pts.push(p); } if (pts.length < 2) return;
  c.save(); c.lineCap = "round"; c.lineJoin = "round"; c.globalCompositeOperation = "lighter"; for (const [lw, al] of [[14, 0.18], [7, 0.5], [3, 1]]) { c.strokeStyle = `rgba(${col},${al})`; c.lineWidth = lw * w; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke(); }
  const q = pts[pts.length - 1], q0 = pts[Math.max(0, pts.length - 4)], an = Math.atan2(q.y - q0.y, q.x - q0.x), L = 16 * w; c.fillStyle = `rgba(${col},1)`; c.beginPath(); c.moveTo(q.x + Math.cos(an) * L * 0.6, q.y + Math.sin(an) * L * 0.6);
  c.lineTo(q.x + Math.cos(an + 2.5) * L, q.y + Math.sin(an + 2.5) * L); c.lineTo(q.x + Math.cos(an - 2.5) * L, q.y + Math.sin(an - 2.5) * L); c.fill(); c.restore(); }
function flame(x, y, s, t, a = 1) { if (a <= 0.01) return; glow(x, y - s * 0.6, s * 3.2, "rgba(255,170,70,A)", 0.55 * a); const fl = 1 + 0.12 * Math.sin(t * 13 + x);
  c.save(); c.globalAlpha = a; c.fillStyle = "#ffb43a"; c.beginPath(); c.moveTo(x, y - s * 1.6 * fl); c.quadraticCurveTo(x + s * 0.6, y - s * 0.4, x, y); c.quadraticCurveTo(x - s * 0.6, y - s * 0.4, x, y - s * 1.6 * fl); c.fill();
  c.fillStyle = "#fff2c0"; c.beginPath(); c.ellipse(x, y - s * 0.45, s * 0.2, s * 0.4, 0, 0, 7); c.fill(); c.restore();
  c.fillStyle = "#6a3a1a"; c.beginPath(); c.ellipse(x, y + s * 0.12, s * 0.75, s * 0.28, 0, 0, 7); c.fill(); }
function smokeOut(x, y, s, k) { if (k <= 0 || k >= 1) return; for (let j = 0; j < 4; j++) glow(x + Math.sin(k * 6 + j) * s * 0.5, y - s * (1 + k * 4 + j * 0.8), s * (0.8 + k * 1.5), "rgba(200,190,180,A)", 0.3 * (1 - k)); }
function arrowRain(t, a = 1, n = 40, col = "60,30,14") { const r = RNG(77); c.save(); c.lineCap = "round"; for (let i = 0; i < n; i++) { const sp = 380 + r() * 200, x = ((r() * (W + 400) + t * sp) % (W + 400)) - 200, y = ((r() * H * 0.9 + t * sp * 0.55) % (H * 0.95)) - 40;
    c.strokeStyle = `rgba(${col},${0.8 * a})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 26, y - 15); c.stroke(); c.strokeStyle = `rgba(255,230,180,${0.5 * a})`; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x - 20, y - 11.5); c.lineTo(x - 26, y - 15); c.stroke(); } c.restore(); }
// painted ground: soft field patches, darker earth, small shrubs and stones (so the plain is not a flat colour)
const GD = (() => { const r = RNG(808), P = [], S = []; for (let i = 0; i < 70; i++) P.push([(r() - 0.5) * 220, -190 + r() * 250, 5 + r() * 14, r()]); for (let i = 0; i < 700; i++) S.push([(r() - 0.5) * 140, -120 + r() * 170, r()]); return { P, S }; })();
function groundDetail(lt) { const sq = clamp(Math.abs(CAM.f[1]) * 1.4, 0.25, 1), hz = proj(0, 0, -400), hy = hz ? Math.max(0, hz.y) : 0;
  const eg = c.createLinearGradient(0, hy, 0, H); eg.addColorStop(0, "rgba(255,200,120,.05)"); eg.addColorStop(1, "rgba(200,130,60,.22)"); c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = eg; c.fillRect(0, hy, W, H - hy); c.restore();
  GD.P.forEach(([x, z, R, k]) => { const p = proj(x, 0, z); if (!p || p.y < 0) return; c.save(); c.translate(p.x, p.y); c.scale(1, sq); glow(0, 0, p.k * R, k < 0.45 ? "rgba(100,105,40,A)" : k < 0.75 ? "rgba(110,60,25,A)" : "rgba(255,225,170,A)", k < 0.75 ? 0.38 : 0.22); c.restore(); });
  GD.S.forEach(([x, z, k]) => { const p = proj(x, 0, z); if (!p || p.y < 0 || p.y > H + 10 || p.x < -10 || p.x > W + 10 || p.k < 3) return; const s = p.k * (0.12 + k * 0.12);
    if (k < 0.6) { c.strokeStyle = "rgba(90,90,40,.55)"; c.lineWidth = Math.max(0.8, s * 0.25); c.beginPath(); c.moveTo(p.x - s, p.y); c.lineTo(p.x - s * 0.3, p.y - s * 1.4); c.moveTo(p.x, p.y); c.lineTo(p.x + s * 0.1, p.y - s * 1.8); c.moveTo(p.x + s, p.y); c.lineTo(p.x + s * 0.5, p.y - s * 1.3); c.stroke(); }
    else { c.fillStyle = "rgba(110,80,50,.6)"; c.beginPath(); c.ellipse(p.x, p.y, s * 0.8, s * 0.4, 0, 0, 7); c.fill(); } }); }
// sky over the map, with day / dusk / night moods
const MOOD = { day: { top: "#1650c0", mid: "#4f9ae8", low: "#bfe0f6", sunR: 14, daylight: 1 }, dusk: { top: "#2a1a3a", mid: "#9a3a2a", low: "#f09050", sunR: 20 }, night: { top: "#060a1a", mid: "#16203a", low: "#3a3a5a", sunR: 0 }, divine: { top: "#3b2468", mid: "#d8843a", low: "#ffe2a0", sunR: 26 } };
function nightGrade(a) { c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = `rgba(60,80,150,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
function duskGrade(a) { c.save(); c.globalCompositeOperation = "soft-light"; c.fillStyle = `rgba(200,60,30,${a})`; c.fillRect(0, 0, W, H); c.restore(); }

// ================================================================ shot kinds (each returns fn(lt, u, dur) -> overlay object)
const CAMS = { wide: [[-5, 20, 40, 0, 0, -14], [-1, 19, 36, 0, 0, -14]], k: [[-4, 16, 22, 0, 0, -26], [3, 15, 18, 0, 0, -27]], p: [[5, 13, 40, 0, 0, 4], [-2, 12, 36, 0, 0, 4]],
  low: [[-3, 6, 24, 0, 2.5, -20], [2, 5, 19, 0, 2.5, -22]], top: [[0, 62, 0, 0, 0, -16], [0, 54, -2, 0, 0, -18]], side: [[-48, 18, 4, 0, 0, -10], [-44, 16, -2, 0, 0, -12]],
  kc: [[0, 19, 8, 0, 0, -30, 52], [0, 17, 4, 0, 0, -30, 52]], pk: [[10, 14, 34, 0, 1, -8], [4, 12, 28, 0, 1, -10]] };
function camAt(cm, u) { const [a, b] = Array.isArray(cm) ? cm : CAMS[cm]; camera(...a.map((v, i) => lerp(v, b[i], u)), b[6] || 46); }
function M(day, o = {}) { return (lt, u) => {
  camAt(o.cam || "wide", u); plain(lt); groundDetail(lt); const hy = proj(0, 0, -400) ? proj(0, 0, -400).y : -50, md = MOOD[o.mood || "day"];
  GR.sky(lt, hy, Object.assign({ sx: W * 0.62, sy: hy - 4, sunR: 18 }, md)); GR.hills(hy, lt, md);
  const kdz = o.kdz ? lerp(o.kdz[0], o.kdz[1], ease(seg(u, o.kdz[2] || 0, o.kdz[3] || 1))) : 0;
  washes(day, { kdz }); scene(lt, armies(day, lt, { kdz, kmarch: !!o.kdz, close: o.close ? ease(seg(u, ...o.close)) : 0, pmarch: o.pmarch }));
  for (let i = 0; i < 3; i++) glow(((i * 400 + lt * 20) % (W + 400)) - 200, 150 + i * 140, 240, "rgba(40,20,30,A)", 0.24);
  (o.haze || []).forEach(h => { const k = seg(u, h.at[0], h.at[1]), p = proj(h.x, 0, h.z); if (p && k > 0) { glow(p.x, p.y, p.k * h.r * (0.4 + 0.6 * ease(k)), `rgba(${COL[h.c]},A)`, (h.a || 0.55) * Math.min(1, k * 3) * (h.out ? 1 - seg(u, h.out, 1) : 1)); } });
  (o.arrows || []).forEach(a => garrow(a.from, a.to, COL[a.c], ease(seg(u, a.at[0], a.at[1])), a.w || 1));
  const tags = []; (o.lamps || []).forEach(L => { L.pos.forEach(([x, z], i) => { const p = proj(x, 0, z); if (!p) return; const off = L.off ? L.off[i] : 2, k = seg(u, off, off + 0.06); flame(p.x, p.y, Math.max(5, p.k * 0.9), lt, 1 - k); smokeOut(p.x, p.y, Math.max(5, p.k * 0.9), k);
    if (L.labels && L.labels[i]) tags.push(tag(x, z, 2.2, L.labels[i], "sm" + (k > 0.5 ? " dim" : ""))); }); if (L.count) { const n = L.off.filter(v => u >= v + 0.03).length; if (n) tags.push(tag(L.count[0], L.count[1], 3, `<b class="num">${n + (L.base || 0)}</b>`, "big")); } });
  (o.beacons || []).forEach(b => { const a0 = b.at == null ? null : Array.isArray(b.at) ? b.at[0] : b.at, k = a0 != null ? seg(u, a0, a0 + 0.08) : 1, out = b.off ? 1 - seg(u, b.off, b.off + 0.08) : 1; if (k <= 0) return; const m = b.to ? ease(seg(u, b.mv ? b.mv[0] : 0.1, b.mv ? b.mv[1] : 0.9)) : 0;
    const x = b.to ? lerp(b.x, b.to[0], m) : b.x, z = b.to ? lerp(b.z, b.to[1], m) : b.z, fl = b.flick ? 0.55 + 0.45 * Math.abs(Math.sin(lt * 9)) : 1; beacon(x, z, COL[b.c || "g"], k * out * fl, b.h || 9);
    if (b.label && out > 0.3) tags.push(tag(x, z, (b.h || 9) * 0.92, b.label, b.cls || "")); });
  if (o.rain) arrowRain(lt, seg(u, o.rain[0], o.rain[0] + 0.1) * (1 - seg(u, o.rain[1], o.rain[1] + 0.1)));
  dust(lt, 18); GR.grade({ warm: !o.mood || o.mood === "day" ? 0.12 : 0.35 }); if (o.mood === "night") { nightGrade(0.75); nightGrade(0.4); } if (o.mood === "dusk") duskGrade(0.4); finishV(0.78);
  (o.tags || []).forEach(([x, z, y, h, cls, u0]) => { if (u >= (u0 || 0)) tags.push(tag(x, z, y, h, cls || "big")); });
  if (o.fl) DAYS[day].kn && tags.push(tag(o.fl.k[0], o.fl.k[1], 3, DAYS[day].kn, "big")), DAYS[day].pn && tags.push(tag(o.fl.p[0], o.fl.p[1], 1.5, DAYS[day].pn, "big"));
  return { day, sub: DAYS[day].sub, count: 1, card: o.card || `<i>सेनापति</i><br><span class="k">${CMD(day)}</span> · <span class="p">धृष्टद्युम्न</span>`, tags: tags.join(""), stamp: o.stamp && u > o.stamp[1] ? o.stamp[0] : "" }; }; }
function DAY(day) { return (lt, u) => { camera(0, 70, 44, 0, 0, -6, 46); plain(lt); washes(day); scene(lt, armies(day, lt));
  c.save(); c.filter = "blur(5px) brightness(.62)"; c.drawImage(cv, 0, 0, 1920, 1080, 0, 0, W, H); c.restore(); GR.grade(); finishV(0.85);
  const f = DAYS[day], k = f.kn ? `<div class="k">${CMD(day)}<small>${f.kn}</small></div>` : `<div class="k">${CMD(day)}<small>कौरव सेनापति</small></div>`, p = `<div class="p">धृष्टद्युम्न<small>${f.pn || "पांडव सेनापति"}</small></div>`;
  return { day, sub: f.sub, mini: 1, nocap: 1, daycard: `<div class="d">कुरुक्षेत्र</div><div class="n">दिन ${day}</div><div class="vs">${k}<em>⚔</em>${p}</div><div class="hl">${f.sub}</div>`, dk: Math.min(1, lt * 4) }; }; }
const STARS = (() => { const r = RNG(404), L = []; for (let i = 0; i < 160; i++) L.push([r() * 960, r() * 540, r() * 1.6 + 0.4, r() * 6]); return L; })();
function cosmos(lt) { const g = c.createRadialGradient(W / 2, H * 0.55, 20, W / 2, H * 0.55, W * 0.75); g.addColorStop(0, "#3a1d5c"); g.addColorStop(0.45, "#160c34"); g.addColorStop(1, "#04030c"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  glow(W * 0.2, H * 0.3, 300, "rgba(120,60,200,A)", 0.25); glow(W * 0.85, H * 0.7, 320, "rgba(40,90,200,A)", 0.22); glow(W * 0.5, H * 0.58, 360, "rgba(255,170,70,A)", 0.18);
  STARS.forEach(([x, y, s, p]) => { const a = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(lt * 1.2 + p)); c.fillStyle = `rgba(255,248,230,${a})`; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); }); }
function mandala(cx, cy, R, lt, lit, flash = 0, al = 1) { c.save(); c.globalAlpha = al; glow(cx, cy, R * 1.6, "rgba(255,190,90,A)", 0.35);
  c.translate(cx, cy); c.rotate(lt * 0.05); const r0 = R * 0.56, w = Math.PI / 18 * 0.86;
  for (let i = 0; i < 18; i++) { const th = i * Math.PI * 2 / 18 - Math.PI / 2, on = i < lit, P = (rr, a) => [Math.cos(a) * rr, Math.sin(a) * rr];
    const [bx0, by0] = P(r0, th - w), [bx1, by1] = P(r0, th + w), [tx, ty] = P(R, th), [c0x, c0y] = P(R * 0.86, th - w * 1.15), [c1x, c1y] = P(R * 0.86, th + w * 1.15);
    c.beginPath(); c.moveTo(bx0, by0); c.quadraticCurveTo(c0x, c0y, tx, ty); c.quadraticCurveTo(c1x, c1y, bx1, by1); c.closePath();
    if (on) { const [mx, my] = P(R * 0.8, th), g = c.createRadialGradient(mx, my, 2, mx, my, R * 0.45); g.addColorStop(0, "#fff6c8"); g.addColorStop(0.5, "#f4bf48"); g.addColorStop(1, "#a8661a"); c.fillStyle = g; c.fill(); }
    else { c.fillStyle = "rgba(70,40,90,.55)"; c.fill(); }
    c.lineWidth = 1.6; c.strokeStyle = on ? "#fff0b0" : "rgba(242,193,74,.7)"; c.stroke();
    if (on && i === lit - 1 && flash) { const [mx, my] = P(R * 0.8, th); glow(mx, my, R * 0.5, "rgba(255,240,180,A)", 0.8 * flash); } }
  for (let i = 0; i < 18; i++) { const th = (i + 0.5) * Math.PI * 2 / 18 - Math.PI / 2; c.save(); c.rotate(th); c.beginPath(); c.moveTo(r0 * 0.62, 0); c.quadraticCurveTo(r0 * 0.82, -r0 * 0.13, r0 * 0.98, 0); c.quadraticCurveTo(r0 * 0.82, r0 * 0.13, r0 * 0.62, 0); c.fillStyle = "rgba(242,193,74,.55)"; c.fill(); c.restore(); }
  c.strokeStyle = "#f2c14a"; c.lineWidth = 2.2; c.beginPath(); c.arc(0, 0, r0, 0, 7); c.stroke(); c.lineWidth = 1; c.beginPath(); c.arc(0, 0, r0 * 0.6, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, R * 1.04, 0, 7); c.strokeStyle = "rgba(242,193,74,.5)"; c.stroke();
  c.rotate(-lt * 0.05); const g = c.createRadialGradient(0, 0, 2, 0, 0, r0 * 0.58); g.addColorStop(0, "#fff8dc"); g.addColorStop(0.55, "#f2c14a"); g.addColorStop(1, "#9a5a14"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r0 * 0.56, 0, 7); c.fill();
  c.fillStyle = "#6a2a04"; c.font = `800 ${Math.round(r0 * 0.62)}px 'Baloo 2'`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ॐ", 0, r0 * 0.04); c.restore(); }
// MAND: the mandala in the starry sky. o.lit: petals lit (number or "count" = light up one by one over the shot), o.y / o.R placement
function MAND(o = {}) { return (lt, u) => { cosmos(lt); const lit = o.lit === "count" ? Math.min(18, Math.floor(u * 21)) : o.lit === "rise" ? Math.min(18, Math.floor(lt * 14)) : (o.lit ?? 18);
  const burst = o.burst ? Math.max(0, 1 - lt / 0.9) : 0; if (burst) glow(W / 2, o.y || H * 0.62, 520 * (1 - burst * 0.5), "rgba(255,240,200,A)", burst);
  mandala(W / 2, o.y || H * 0.62, (o.R || 170) * (1 + 0.04 * u), lt, lit, o.lit === "count" ? 1 : 0); FX.mote(lt);
  return Object.assign({ nocap: o.nocap }, o.ui || {}); }; }
function CH(n, name, img) { return (lt, u) => { const v = view(img, [0.5, 0.5, 1.1], [0.5, 0.5, 1.2], u);
  c.save(); c.filter = "blur(7px) brightness(.42) saturate(1.1)"; c.drawImage(v.im, v.x, v.y, v.vw, v.vh, -20, -20, W + 40, H + 40); c.restore();
  mandala(W / 2, H * 0.5, 250, lt, n, Math.max(0, 1 - lt / 1.5), 0.85); FX.mote(lt);
  return { day: n, nocap: 1, daycard: `<div class="d">भगवद गीता</div><div class="n" style="font-size:74px">अध्याय ${n}</div><div class="hl" style="font-size:30px">${name}</div><div class="d" style="font-size:16px;margin-top:6px">${n} / 18</div>`, chn: 0 }; }; }
// GFIELD: the Gita's own battlefield shot. Both armies, and between them one golden chariot (Krishna + Arjuna)
// with a pillar of light, rings of light rolling over the ground and rays in the sky. o.cz: chariot z over u ([from, to]).
// side view sprites: foot soldier in profile facing right (shield and spear forward); horses and elephants already face right
function mkSoldierSide(shield, cloth) { const s = document.createElement("canvas"); s.width = 64; s.height = 140; const g = s.getContext("2d"); g.lineJoin = "round"; g.strokeStyle = INK;
  g.fillStyle = "#5a2e14"; g.save(); g.translate(30, 112); g.rotate(-0.25); g.fillRect(-3, 0, 6, 27); g.restore(); g.save(); g.translate(30, 112); g.rotate(0.25); g.fillRect(-3, 0, 6, 27); g.restore();
  g.fillStyle = cloth; g.beginPath(); g.moveTo(20, 68); g.lineTo(40, 68); g.lineTo(44, 116); g.lineTo(16, 116); g.closePath(); g.fill(); g.lineWidth = 2; g.stroke();
  g.beginPath(); g.moveTo(22, 138); g.lineTo(56, 4); g.strokeStyle = "#6a4a2a"; g.lineWidth = 3; g.stroke();
  g.beginPath(); g.moveTo(57, 0); g.lineTo(51, 12); g.lineTo(60, 14); g.closePath(); g.fillStyle = "#e8dcc0"; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke();
  g.beginPath(); g.arc(30, 50, 10, 0, 7); g.fillStyle = "#8a5430"; g.fill(); g.lineWidth = 2; g.stroke(); g.beginPath(); g.moveTo(39, 48); g.lineTo(44, 53); g.lineTo(39, 55); g.fillStyle = "#8a5430"; g.fill(); g.stroke();
  g.beginPath(); g.arc(34, 48, 1.8, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.ellipse(29, 42, 12, 7, 0, Math.PI, 0); g.fillStyle = cloth; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(46, 88, 7, 20, 0, 0, 7); g.fillStyle = shield; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.4; g.stroke(); return s; }
const KS = { foot: [mkSoldierSide("#d42a1e", "#f6b62a"), mkSoldierSide("#f04a26", "#c8201a")], ele: K.ele, horse: K.horse };
const PS = { foot: [mkSoldierSide("#1f6fe0", "#f8f4e8"), mkSoldierSide("#f8f2dc", "#1a5ec8")], ele: PD.ele, horse: PD.horse };
// side-on chariot, facing right (toward the Kauravas): 4 white horses, Krishna driving, Arjuna with bow, Hanuman flag. Drawn once at 2x.
const CHAR_SIDE = (() => { const cv2 = document.createElement("canvas"); cv2.width = 520; cv2.height = 360; const g = cv2.getContext("2d"); g.scale(2, 2); g.lineJoin = "round"; g.lineCap = "round"; const ink = "#4a2408";
  const horse = (x, y, col) => { g.fillStyle = col; g.strokeStyle = ink; g.lineWidth = 1.6;
    [[-14, 0.2], [-8, -0.15], [14, 0.25], [20, -0.2]].forEach(([lx, r]) => { g.save(); g.translate(x + lx, y + 8); g.rotate(r); g.beginPath(); g.roundRect(-2, 0, 4.5, 22, 2); g.fill(); g.stroke(); g.restore(); });
    g.beginPath(); g.ellipse(x + 3, y, 24, 12, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(x + 18, y - 6); g.quadraticCurveTo(x + 26, y - 24, x + 32, y - 30); g.lineTo(x + 44, y - 22); g.lineTo(x + 42, y - 16); g.lineTo(x + 32, y - 18); g.quadraticCurveTo(x + 30, y - 4, x + 24, y + 6); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(x + 32, y - 30); g.lineTo(x + 30, y - 37); g.lineTo(x + 35, y - 31); g.fill(); g.stroke(); g.fillStyle = ink; g.beginPath(); g.arc(x + 36, y - 25, 1.4, 0, 7); g.fill();
    g.strokeStyle = "#e8c860"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + 22, y - 22); g.quadraticCurveTo(x + 14, y - 14, x + 18, y - 4); g.stroke();
    g.strokeStyle = "#d8a030"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 8, y - 6); g.lineTo(x + 16, y - 6); g.stroke();
    g.strokeStyle = ink; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 20, y - 4); g.quadraticCurveTo(x - 30, y + 4, x - 26, y + 18); g.stroke(); };
  horse(150, 120, "#e4dccc"); horse(162, 126, "#f2ece0"); horse(174, 132, "#ece4d4"); horse(186, 138, "#fffaf0");
  // pole and reins
  g.strokeStyle = "#8a5a20"; g.lineWidth = 3; g.beginPath(); g.moveTo(96, 140); g.lineTo(170, 128); g.stroke();
  g.strokeStyle = "#5a3010"; g.lineWidth = 1; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(98, 92); g.quadraticCurveTo(150, 90 + i * 3, 184 + i * 12, 96 + i * 6); g.stroke(); }
  // flag pole + Hanuman flag
  g.strokeStyle = ink; g.lineWidth = 2.5; g.beginPath(); g.moveTo(38, 124); g.lineTo(38, 8); g.stroke();
  g.fillStyle = "#d8332a"; g.beginPath(); g.moveTo(38, 8); g.quadraticCurveTo(58, 2, 78, 10); g.lineTo(72, 22); g.lineTo(78, 34); g.quadraticCurveTo(58, 28, 38, 34); g.closePath(); g.fill(); g.lineWidth = 1.5; g.stroke();
  g.fillStyle = "#f2c14a"; g.beginPath(); g.arc(56, 20, 6, 0, 7); g.fill();
  // Arjuna standing at the back with his bow
  g.fillStyle = "#e8b860"; g.strokeStyle = ink; g.lineWidth = 1.5; g.beginPath(); g.roundRect(46, 70, 18, 34, 5); g.fill(); g.stroke();
  g.fillStyle = "#c98a5a"; g.beginPath(); g.arc(55, 60, 9, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#f2c14a"; g.beginPath(); g.moveTo(46, 54); g.lineTo(48, 42); g.lineTo(55, 48); g.lineTo(62, 42); g.lineTo(64, 54); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = ink; g.beginPath(); g.arc(59, 59, 1.3, 0, 7); g.fill();
  g.strokeStyle = "#7a3a10"; g.lineWidth = 2.5; g.beginPath(); g.arc(70, 80, 26, -1.25, 1.25); g.stroke(); g.strokeStyle = "#f4ecd8"; g.lineWidth = 0.8; g.beginPath(); g.moveTo(78, 55); g.lineTo(78, 105); g.stroke();
  // Krishna in front, driving: blue skin, yellow robe, crown with peacock feather
  g.fillStyle = "#f4c21e"; g.strokeStyle = ink; g.lineWidth = 1.5; g.beginPath(); g.roundRect(78, 76, 18, 28, 5); g.fill(); g.stroke();
  g.fillStyle = "#3f6eb8"; g.beginPath(); g.arc(88, 66, 9, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#f2c14a"; g.beginPath(); g.moveTo(79, 60); g.lineTo(81, 48); g.lineTo(88, 54); g.lineTo(95, 48); g.lineTo(97, 60); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#1a8a6a"; g.beginPath(); g.ellipse(94, 44, 3, 7, 0.5, 0, 7); g.fill(); g.fillStyle = "#2a4ab8"; g.beginPath(); g.arc(95, 43, 2, 0, 7); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(92, 65, 1.6, 0, 7); g.fill(); g.fillStyle = ink; g.beginPath(); g.arc(92.5, 65, 0.9, 0, 7); g.fill();
  g.strokeStyle = "#3f6eb8"; g.lineWidth = 3.5; g.beginPath(); g.moveTo(92, 82); g.lineTo(100, 92); g.stroke();
  // chariot body and wheel
  const gr = g.createLinearGradient(0, 96, 0, 140); gr.addColorStop(0, "#fff0a0"); gr.addColorStop(1, "#c8861a"); g.fillStyle = gr; g.strokeStyle = ink; g.lineWidth = 2;
  g.beginPath(); g.moveTo(30, 96); g.lineTo(104, 92); g.quadraticCurveTo(110, 110, 100, 136); g.lineTo(32, 138); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#a8661a"; g.lineWidth = 1.2; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(44 + i * 16, 116, 5, 0, 7); g.stroke(); }
  g.fillStyle = "#3a2410"; g.beginPath(); g.arc(60, 146, 22, 0, 7); g.fill(); g.strokeStyle = "#f2c14a"; g.lineWidth = 3; g.beginPath(); g.arc(60, 146, 18, 0, 7); g.stroke();
  g.lineWidth = 1.5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(60, 146); g.lineTo(60 + Math.cos(i * 0.785) * 17, 146 + Math.sin(i * 0.785) * 17); g.stroke(); } g.fillStyle = "#f2c14a"; g.beginPath(); g.arc(60, 146, 4, 0, 7); g.fill();
  return cv2; })();
function chariotSide(x, y, k, lt) { const w = Math.max(40, k * 9), h = w * 360 / 520, b = Math.sin(lt * 4) * w * 0.004; c.drawImage(CHAR_SIDE, x - w * 0.45, y - h * 0.94 + b, w, h); }
// Krishna's chariot seen from behind, facing the Kaurava army: 4 white horses ahead, Arjuna and Krishna, the Hanuman flag
function chariotIcon(x, y, k, lt) { const s = Math.max(0.3, k * 0.085); c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 1.6; c.strokeStyle = "#5a2a04";
  for (let i = 0; i < 4; i++) { const hx = -21 + i * 14, b = Math.sin(lt * 6 + i) * 0.8; c.fillStyle = "#fff6e6"; c.beginPath(); c.ellipse(hx, -30 + b, 6, 8, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(hx, -42 + b, 3, 6, 0, 0, 7); c.fill(); c.stroke(); }
  c.fillStyle = "#3a2410"; c.beginPath(); c.ellipse(-30, -10, 4, 12, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(30, -10, 4, 12, 0, 0, 7); c.fill();
  const g = c.createLinearGradient(0, -40, 0, 0); g.addColorStop(0, "#fff0a8"); g.addColorStop(1, "#d8941e"); c.fillStyle = g; c.beginPath(); c.moveTo(-26, -24); c.lineTo(26, -24); c.lineTo(24, -2); c.lineTo(-24, -2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "#2a5ab8"; c.beginPath(); c.ellipse(-9, -32, 6, 9, 0, 0, 7); c.fill(); c.fillStyle = "#1a1a2a"; c.beginPath(); c.arc(-9, -44, 5, 0, 7); c.fill(); c.fillStyle = "#f2c14a"; c.fillRect(-13, -51, 8, 4);
  c.fillStyle = "#d8d0b8"; c.beginPath(); c.ellipse(10, -33, 7, 10, 0, 0, 7); c.fill(); c.fillStyle = "#1a1a2a"; c.beginPath(); c.arc(10, -47, 5, 0, 7); c.fill(); c.fillStyle = "#f2c14a"; c.fillRect(6, -54, 8, 4);
  c.beginPath(); c.moveTo(22, -24); c.lineTo(22, -80); c.stroke(); c.fillStyle = "#d8332a"; c.beginPath(); c.moveTo(22, -80); c.quadraticCurveTo(34, -76 + Math.sin(lt * 5) * 2, 44, -78); c.lineTo(42, -64); c.quadraticCurveTo(32, -64 + Math.sin(lt * 5 + 1) * 2, 22, -66); c.fill();
  c.fillStyle = "#f2c14a"; c.beginPath(); c.arc(32, -71, 3, 0, 7); c.fill(); c.restore(); }
function GFIELD(o = {}) { return (lt, u) => { camAt(o.cam, u); plain(lt); const hy = proj(0, 0, -400).y, md = MOOD.divine;
  GR.sky(lt, hy, Object.assign({ sx: W * 0.5, sy: hy - 30 }, md)); GR.hills(hy, lt, md);
  GR.farHost(hy, proj(0, 0, -92).y, K, { rows: 16, s0: 0.8, s1: 5, banners: 60, t: lt }); GR.dustCols(lt, hy, 4);
  const SV = !!o.side, cz = o.cz ? lerp(o.cz[0], o.cz[1], ease(Math.min(1, u * 1.25))) : -29, CX = SV ? (o.cx ?? 34) : 0, pc = proj(CX, 0, cz);
  // rays in the sky from above the chariot
  const pt = proj(CX, 26, cz); if (pt) { c.save(); c.globalCompositeOperation = "lighter"; c.translate(pt.x, pt.y); c.rotate(lt * 0.03);
    for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); const g = c.createLinearGradient(0, 0, 0, -620); g.addColorStop(0, "rgba(255,220,140,.32)"); g.addColorStop(1, "rgba(255,220,140,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(-10, 0); c.lineTo(-60, -620); c.lineTo(60, -620); c.lineTo(10, 0); c.fill(); } c.restore(); glow(pt.x, pt.y, 220, "rgba(255,230,160,A)", 0.45); }
  scene(lt, [drawArmy(HOST_K, SV ? KS : K, lt, { march: o.march, flip: SV }), drawArmy(HOST_P, SV ? PS : PD, lt, { fadeNear: SV ? 0 : 10, march: o.march }),
    BANNERS.filter(([x, z, side]) => side === "K" || Math.abs(x) > 12).map(([x, z, side]) => { const p = proj(x, 0, z); if (!p) return null; return { z: p.z - 0.02, f: () => banner(p.x, p.y, p.k, side, lt + x) }; }),
    pc ? [{ z: pc.z - 0.05, f: () => {
      // rings of light rolling out over the ground
      c.save(); c.globalCompositeOperation = "lighter"; for (let j = 0; j < 3; j++) { const ph = ((lt * 0.35 + j / 3) % 1), R = 4 + ph * 46; c.beginPath();
        for (let a = 0; a <= 64; a++) { const q = proj(CX + Math.cos(a / 64 * 6.283) * R, 0.05, cz + Math.sin(a / 64 * 6.283) * R * 0.55); if (!q) continue; a ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }
        c.strokeStyle = `rgba(255,214,120,${0.55 * (1 - ph)})`; c.lineWidth = 2.5; c.stroke(); } c.restore();
      beacon(CX, cz, COL.g, 1, 30); glow(pc.x, pc.y - pc.k * 3, Math.max(40, pc.k * 9), "rgba(255,236,170,A)", 0.7); (SV ? chariotSide : chariotIcon)(pc.x, pc.y, pc.k, lt); } }] : []]);
  tiltShift(0.2, 0.9, 2); dust(lt, 30); GR.grade({ warm: 0.3 }); finishV(0.55); FX.mote(lt);
  if (o.boom) { const f = Math.max(0, 1 - lt / 0.6); if (f) { c.fillStyle = `rgba(255,240,200,${0.6 * f})`; c.fillRect(0, 0, W, H); } }
  OV(o.ov, lt, null); return Object.assign({}, o.ui || {}); }; }
function HOST(o = {}) { return (lt, u) => { camAt(o.cam || [[0, 15, 30, 0, 3, -40], [0, 17, 30, 0, 3, -40]], u); plain(lt); const hy = proj(0, 0, -400).y;
  GR.sky(lt, hy, Object.assign({ sx: W * 0.5, sy: hy - 6 }, MOOD[o.mood || "day"])); GR.hills(hy, lt, MOOD[o.mood || "day"]);
  GR.farHost(hy, proj(0, 0, -92).y, K, { rows: 16, s0: 0.8, s1: 5, banners: 60, t: lt }); GR.dustCols(lt, hy, 5);
  scene(lt, [drawArmy(HOST_K, K, lt, { march: o.march }), drawArmy(HOST_P, PD, lt, { fadeNear: 10, march: o.march }), BANNERS.map(([x, z, side]) => { const p = proj(x, 0, z); if (!p) return null; return { z: p.z - 0.02, f: () => banner(p.x, p.y, p.k, side, lt + x) }; })]);
  tiltShift(0.2, 0.9, 2); const tags = []; (o.beacons || []).forEach(b => { if (u < (b.at || 0)) return; beacon(b.x, b.z, COL[b.c || "g"], Math.min(1, (u - (b.at || 0)) * 8), b.h || 12); if (b.label) tags.push(tag(b.x, b.z, (b.h || 12) * 0.9, b.label, b.cls || "big")); });
  dust(lt, 40); if (o.mood === "dusk") duskGrade(0.3); GR.grade({ warm: o.mood ? 0.35 : 0.12 }); finishV(0.6);
  if (o.shake) { const s = Math.max(0, 1 - lt / 0.8) * 5; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(cv, Math.sin(lt * 70) * s, Math.cos(lt * 53) * s); c.restore(); }
  (o.tags || []).forEach(([x, z, y, h, cls, u0]) => { if (u >= (u0 || 0)) tags.push(tag(x, z, y, h, cls || "big")); });
  return Object.assign({ tags: tags.join("") }, o.ui || {}); }; }
function duskField(lt) { plain(lt); const hy = proj(0, 0, -400).y;
  GR.sky(lt, hy, { sx: W * 0.3, sy: hy + 6, top: "#1a1028", mid: "#7a2e2a", low: "#e0864a", sunR: 22 }); GR.hills(hy, lt);
  const gd = c.createLinearGradient(0, hy, 0, H); gd.addColorStop(0, "rgba(60,24,20,.35)"); gd.addColorStop(1, "rgba(30,10,8,.75)"); c.fillStyle = gd; c.fillRect(0, hy, W, H - hy); wreck(lt); smoke(lt, hy); return hy; }
function DUSK(o = {}) { return (lt, u) => { const cm = o.cam || [[-1, 3.2, 8, 0, 1.4, -30], [0.5, 3, 6.5, 0, 1.4, -30]], [a, b] = cm; camera(...a.map((v, i) => lerp(v, b[i], u)), 44); duskField(lt);
  const tags = []; (o.lamps || []).forEach((L, i) => { const x = L[0] * 0.8, z = L[1] + 3, p = proj(x, 0, z); if (!p) return; const k = seg(u, L[2], L[2] + 0.05), s = Math.max(8, p.k * 0.28); flame(p.x, p.y, s, lt + i, 1 - k); smokeOut(p.x, p.y, s, k);
    if (L[3]) tags.push(`<div class="tg${k > 0.5 ? " dim" : ""}" style="left:${p.x}px;top:${p.y - s * 2.3}px">${L[3]}</div>`); });
  tiltShift(0.15, 0.95, 2); dust(lt, 30, "255,190,140"); GR.grade({ bloom: 0.35 }); if (o.night) { nightGrade(0.75); nightGrade(0.4); } finishV(0.75);
  if (o.count) { const n = o.lamps.filter(L => u >= L[2] + 0.04).length; if (n) tags.push(`<div class="tg big num2" style="left:${W / 2}px;top:120px">${o.count.replace("N", n)}</div>`); }
  return Object.assign({ tags: tags.join("") }, o.ui || {}); }; }
function SURVS(o = {}) { return (lt, u) => { camAt([[-1, 2.8, 6, 0, 1.6, -30], [0.5, 2.8, 5.4, 0, 1.6, -30]], u); duskField(lt);
  SURV.forEach(([x, z, o2]) => { const p = proj(x * 0.62 - 0.6, 0, z); glow(p.x, p.y - p.k * 1.0, p.k * 1.6, "rgba(255,210,120,A)", 0.3); figure(p.x, p.y, p.k * 1.9, Object.assign({ t: lt, sad: 1, rich: 1 }, o2)); });
  tiltShift(0.15, 0.95, 2); dust(lt, 30, "255,190,140"); GR.grade({ bloom: 0.35 }); finishV(0.75); return Object.assign({}, o.ui || {}); }; }
function GRID(o = {}) { return (lt, u) => { camera(0, 15, 30, 0, 3, -40, 44); plain(lt); const hy = proj(0, 0, -400).y; GR.sky(lt, hy, Object.assign({ sx: W * 0.5, sy: hy - 6 }, MOOD.day)); GR.hills(hy, lt, MOOD.day);
  scene(lt, [drawArmy(HOST_K, K, lt), drawArmy(HOST_P, PD, lt, { fadeNear: 10 })]); c.save(); c.filter = "blur(4px) brightness(.5)"; c.drawImage(cv, 0, 0, 1920, 1080, 0, 0, W, H); c.restore();
  const n = o.all ? 18 : Math.min(18, Math.floor(u * 1.25 * 18) + 1);
  for (let i = 0; i < 18; i++) { const x = W / 2 + (i % 9 - 4) * 86, y = 200 + Math.floor(i / 9) * 104, on = i < n, k = on ? Math.min(1, (u * 1.25 * 18 - i) * 1.5) : 0, pop = o.all ? 1 : 1 + 0.25 * Math.max(0, 1 - Math.abs(u * 1.25 * 18 - i - 0.5) * 2);
    if (on) glow(x, y, 46 * pop, "rgba(255,200,100,A)", 0.5 * (o.all ? 1 : k)); c.beginPath(); c.arc(x, y, 32 * pop, 0, 7); c.fillStyle = on ? "#7a1a1a" : "rgba(60,30,20,.7)"; c.fill(); c.lineWidth = 3; c.strokeStyle = on ? "#f2c14a" : "rgba(242,193,74,.4)"; c.stroke();
    c.font = "800 13px 'Baloo 2'"; c.textAlign = "center"; c.fillStyle = on ? "#ffe2a0" : "rgba(255,226,160,.5)"; c.fillText("दिन", x, y - 9); c.font = "800 26px 'Baloo 2'"; c.fillStyle = on ? "#fff4dc" : "rgba(255,244,220,.5)"; c.fillText(i + 1, x, y + 19); }
  GR.grade(); finishV(0.7); return Object.assign({}, o.ui || {}); }; }
function SAGE(o = {}) { return (lt, u) => { camera(0, 1.6, 9 - u * 1.5, 0, 1.4, -10, 44); plain(lt); const hy = proj(0, 0, -400).y;
  GR.sky(lt, hy, { sx: W * 0.7, sy: hy + 10, top: "#1a1028", mid: "#6a2a3a", low: "#d0703a", sunR: 16 }); GR.hills(hy, lt);
  const p = proj(-1, 0, 0); glow(p.x, p.y - p.k * 1.2, p.k * 3, "rgba(255,200,120,A)", 0.25);
  figure(p.x, p.y, p.k * 2.4, { dir: 1, kneel: o.rise ? 1 - ease(seg(u, 0.1, 0.5)) : 1, shut: o.rise ? u < 0.2 : 1, crown: "bun", beard: "#e8e2d6", skin: "#b07a50", dress: "#e8dcc0", lower: "#c89a5a", hair: false, t: lt });
  const ok = o.rise ? seg(u, 0.3, 0.75) : seg(u, 0.2, 0.7), fx = p.x + p.k * 0.9, fy = lerp(-30, p.y - p.k * 0.4, ease(o.rise ? 1 : ok)) + (o.rise ? ease(ok) * p.k * 0.45 : 0);
  glow(fx, fy, 40, "rgba(255,230,150,A)", 0.9); glow(fx, fy, 14, "rgba(255,255,240,A)", 1);
  if (o.rise && ok >= 1) { const fk = seg(u, 0.75, 0.95); c.fillStyle = `rgba(255,250,235,${Math.sin(fk * Math.PI) * 0.9})`; c.fillRect(0, 0, W, H); }
  tiltShift(0.2, 0.95, 2); dust(lt, 20, "255,190,140"); GR.grade({ bloom: 0.3 }); finishV(0.8); return Object.assign({}, o.ui || {}); }; }

// War-Room Style (?style=wr): the same shots drawn like the day-1 war-room reel (lib/maha18-wr.js)
if ((Q.get("style") || "map") === "wr" && window.WRK) { const k = WRK({ FP, DAYS, CMD, chakraList, army, COL, flame, smokeOut, garrow }); M = k.M; DAY = k.DAY; HOST = k.HOST; DUSK = k.DUSK; GRID = k.GRID; }

// ---------------------------------------------------------------- the AI images: Ken Burns + light effects
function view(n, a, b, u, raw) { const im = IMG[n], iw = im.naturalWidth || 1672, ih = im.naturalHeight || 941, z = raw ? lerp(a[2], b[2], u) : Math.min(1.55, 1 + (lerp(a[2], b[2], u) - 1) * (+Q.get("zk") || 0.62)), vw = iw / z, vh = vw * H / W;
  const x = clamp(lerp(a[0], b[0], u) * iw - vw / 2, 0, iw - vw), y = clamp(lerp(a[1], b[1], u) * ih - vh / 2, 0, ih - vh); return { im, x, y, vw, vh, iw, ih }; }
const sp = (v, fx, fy) => [(fx * v.iw - v.x) / v.vw * W, (fy * v.ih - v.y) / v.vh * H];
const FX = {
  mote: (lt) => { const r = RNG(71); c.save(); c.globalCompositeOperation = "lighter"; for (let i = 0; i < 26; i++) { const sp2 = 6 + r() * 12, x = (r() * W + Math.sin(lt * 0.4 + i) * 24) % W, y = H + 30 - ((lt * sp2 + r() * (H + 60)) % (H + 60)), s = 2 + r() * 4, a = 0.35 + 0.25 * Math.sin(lt * 0.8 + i);
    glow(x, y, s * 5, "rgba(255,214,140,A)", 0.22 * a); glow(x, y, s, "rgba(255,240,200,A)", 0.55 * a); } c.restore(); },
  sweep: (lt) => { const x = ((lt * 60) % (W + 600)) - 300; c.save(); c.globalCompositeOperation = "soft-light"; const g = c.createLinearGradient(x - 220, 0, x + 220, H); g.addColorStop(0, "rgba(255,230,170,0)"); g.addColorStop(0.5, "rgba(255,230,170,.35)"); g.addColorStop(1, "rgba(255,230,170,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); },
  dust: lt => dust(lt, 26),
  emb: (lt, v, o, a = 1) => { const r = RNG(31); for (let i = 0; i < 46; i++) { const sp2 = 20 + r() * 40, x = (r() * W + Math.sin(lt * 1.3 + i) * 18) % W, y = H + 20 - ((lt * sp2 + r() * (H + 40)) % (H + 40)), s = 1 + r() * 2.2;
    glow(x, y, s * 4, "rgba(255,150,60,A)", 0.5 * a); c.fillStyle = `rgba(255,220,150,${0.9 * a})`; c.fillRect(x - s / 2, y - s / 2, s, s); } },
  spark: (lt, v, o) => { const r = RNG(13); for (let i = 0; i < 34; i++) { const x = r() * W, y = r() * H * 0.85, tw = Math.max(0, Math.sin(lt * (1.5 + r() * 2) + r() * 9)); if (tw < 0.3) continue; const s = 2 + r() * 5;
    glow(x, y, s * 3, "rgba(255,240,190,A)", 0.5 * tw); c.strokeStyle = `rgba(255,250,230,${tw})`; c.lineWidth = 1; c.beginPath(); c.moveTo(x - s, y); c.lineTo(x + s, y); c.moveTo(x, y - s); c.lineTo(x, y + s); c.stroke(); } },
  petal: (lt, v, o) => { const r = RNG(57); for (let i = 0; i < 40; i++) { const x = (r() * W + Math.sin(lt + i) * 30 + lt * 12) % W, y = ((lt * (30 + r() * 30) + r() * H) % (H + 20)) - 10, a = lt * 2 + i;
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = ["#ff7a3a", "#ffd04a", "#ff9ec0", "#fff0c0"][i % 4]; c.beginPath(); c.ellipse(0, 0, 4.5, 2.2, 0, 0, 7); c.fill(); c.restore(); } },
  fire: (lt, v, o) => { const r = RNG(91); c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round"; for (let i = 0; i < 30; i++) { const s = 300 + r() * 200, x = ((r() * (W + 300) - lt * s * 0.35) % (W + 300) + W + 300) % (W + 300), y = ((r() * H + lt * s) % (H + 80)) - 40;
    const g = c.createLinearGradient(x, y, x + 24, y - 60); g.addColorStop(0, "rgba(255,230,160,.9)"); g.addColorStop(1, "rgba(255,90,20,0)"); c.strokeStyle = g; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 24, y - 60); c.stroke(); } c.restore(); },
  arrows: (lt, v, o) => arrowRain(lt, 1, 26, "40,20,10"),
  mist: (lt) => { for (let i = 0; i < 6; i++) glow(((i * 260 + lt * 25) % (W + 300)) - 150, H * (0.3 + 0.12 * (i % 3)), 200, "rgba(120,60,160,A)", 0.22); },
  stars: (lt) => { const r = RNG(3); for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H * 0.4, tw = 0.4 + 0.6 * Math.abs(Math.sin(lt * 2 + i)); c.fillStyle = `rgba(255,255,255,${0.5 * tw})`; c.fillRect(x, y, 1.4, 1.4); } },
  rays: (lt, v, o) => { const [x, y] = sp(v, o.rp[0], o.rp[1]); c.save(); c.globalCompositeOperation = "lighter"; c.translate(x, y); c.rotate(lt * 0.05); for (let i = 0; i < 14; i++) { c.rotate(Math.PI / 7); const g = c.createLinearGradient(0, 0, 700, 0);
    g.addColorStop(0, `rgba(255,220,150,${0.14 + 0.06 * Math.sin(lt * 1.5 + i)})`); g.addColorStop(1, "rgba(255,220,150,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(700, -40); c.lineTo(700, 40); c.fill(); } c.restore(); },
  glow: (lt, v, o) => { const [x, y] = sp(v, o.gp[0], o.gp[1]); glow(x, y, (o.gp[2] || 120) * (1 + 0.12 * Math.sin(lt * 3)), `rgba(${o.gc || "255,220,140"},A)`, 0.55); },
  streak: (lt, v, o, u) => { const k = seg(u, o.st[4] || 0.15, o.st[5] || 0.5); if (k <= 0 || k >= 1) return; const [x0, y0] = sp(v, o.st[0], o.st[1]), [x1, y1] = sp(v, o.st[2], o.st[3]), x = lerp(x0, x1, ease(k)), y = lerp(y0, y1, ease(k)), an = Math.atan2(y1 - y0, x1 - x0);
    c.save(); c.globalCompositeOperation = "lighter"; const g = c.createLinearGradient(x, y, x - Math.cos(an) * 220, y - Math.sin(an) * 220); g.addColorStop(0, "rgba(255,240,200,1)"); g.addColorStop(1, "rgba(255,170,60,0)");
    c.strokeStyle = g; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(an) * 220, y - Math.sin(an) * 220); c.stroke(); c.restore(); glow(x, y, 36, "rgba(255,230,160,A)", 0.9); },
};
const easeOut = x => 1 - Math.pow(1 - x, 3);
// ---------------------------------------------------------------- India map (relief texture assets/hanuman/map/color.jpg: lon 64..100, lat 2..40)
const MP = { lo0: 64, lo1: 100, la0: 2, la1: 40, img: null, cv: null };
const PLACE = { K: { n: "कुरुक्षेत्र", lo: 76.85, la: 29.97 }, H: { n: "हस्तिनापुर", lo: 78.02, la: 29.17 }, J: { n: "ज्योतिसर", lo: 76.78, la: 29.96 }, G: { n: "गंगा", lo: 78.9, la: 30.99 }, B: { n: "बंगाल की खाड़ी", lo: 88.6, la: 20.6 } };
const GANGA = [[78.9, 30.99], [78.3, 30.1], [78.16, 29.95], [78.13, 29.37], [78.1, 29.1], [78.14, 28.78], [78.9, 27.9], [79.92, 27.05], [80.33, 26.45], [81.88, 25.43], [83.0, 25.32], [85.14, 25.6], [86.98, 25.25], [87.92, 24.8], [88.36, 22.57], [88.1, 21.6]];
const loadMap = (async () => { const ld = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const [col, mask, ind] = await Promise.all([ld("assets/hanuman/map/color.jpg"), ld("assets/hanuman/map/india-mask.png"), fetch("assets/hanuman/india-map.json").then(r => r.json()).catch(() => null)]);
  if (!col) return; const N = 2048, m = document.createElement("canvas"); m.width = m.height = N; const g = m.getContext("2d");
  g.filter = "sepia(.35) saturate(1.5) brightness(1.1) contrast(1.12) hue-rotate(-8deg)"; g.drawImage(col, 0, 0, N, N); g.filter = "none";
  if (mask) { const d = document.createElement("canvas"); d.width = d.height = N; const dg = d.getContext("2d"); dg.fillStyle = "#2e2636"; dg.fillRect(0, 0, N, N); dg.globalCompositeOperation = "lighter"; dg.filter = "blur(5px)"; dg.drawImage(mask, 0, 0, N, N);
    g.globalCompositeOperation = "multiply"; g.drawImage(d, 0, 0); g.globalCompositeOperation = "source-over"; }
  g.globalCompositeOperation = "soft-light"; g.fillStyle = "rgba(255,150,40,.55)"; g.fillRect(0, 0, N, N); g.globalCompositeOperation = "source-over";
  const pxr = (lo, la) => [(lo - MP.lo0) / (MP.lo1 - MP.lo0) * N, (MP.la1 - la) / (MP.la1 - MP.la0) * N];
  // Ganga and Yamuna (Hastinapur stands on the Ganga, Kurukshetra west of the Yamuna)
  const RIV = [[[78.9, 30.99], [78.3, 30.1], [78.16, 29.95], [78.13, 29.37], [78.1, 29.1], [78.14, 28.78], [78.9, 27.9], [79.92, 27.05], [80.33, 26.45], [81.88, 25.43], [83.0, 25.32], [85.14, 25.6], [86.98, 25.25], [87.92, 24.8], [88.36, 22.57], [88.1, 21.6]],
    [[78.46, 31.01], [77.75, 30.45], [77.4, 30.1], [77.2, 29.5], [77.25, 28.62], [77.68, 27.49], [78.02, 27.18], [79.0, 26.78], [80.2, 26.1], [81.88, 25.43]]];
  for (const [lw, bl, st] of [[9, 18, "rgba(90,200,255,.45)"], [3.2, 4, "rgba(200,240,255,.95)"]]) { g.lineWidth = lw; g.shadowBlur = bl; g.shadowColor = "rgba(80,190,255,1)"; g.strokeStyle = st; g.lineJoin = g.lineCap = "round";
    for (const r of RIV) { g.beginPath(); r.forEach(([lo, la], i) => { const [x, y] = pxr(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); } } g.shadowBlur = 0;
  if (ind) { const px = (lo, la) => [(lo - MP.lo0) / (MP.lo1 - MP.lo0) * N, (MP.la1 - la) / (MP.la1 - MP.la0) * N];
    for (const [lw, bl, st] of [[10, 34, "rgba(255,190,90,.55)"], [3.5, 10, "rgba(255,232,170,.95)"]]) { g.lineWidth = lw; g.shadowBlur = bl; g.shadowColor = "rgba(255,180,60,1)"; g.strokeStyle = st; g.lineJoin = "round";
      for (const ring of ind.IN) { g.beginPath(); ring.forEach(([lo, la], i) => { const [x, y] = px(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.stroke(); } } g.shadowBlur = 0; }
  MP.cv = m; MP.ind = ind; })();
// camera [lon, lat, span (degrees across the frame width)] -> screen
const mproj = (cm, lo, la, w = W, h = H, x0 = 0, y0 = 0) => [x0 + w / 2 + (lo - cm[0]) / cm[2] * w, y0 + h / 2 + (cm[1] - la) / cm[2] * w];
function mapDraw(cm, w = W, h = H, x0 = 0, y0 = 0) { if (!MP.cv) return; const N = MP.cv.width, sx = N / (MP.lo1 - MP.lo0), sy = N / (MP.la1 - MP.la0);
  const lo = cm[0] - cm[2] / 2, la = cm[1] + cm[2] / 2 * h / w; c.drawImage(MP.cv, (lo - MP.lo0) * sx, (MP.la1 - la) * sy, cm[2] * sx, cm[2] * h / w * sy, x0, y0, w, h); }
function pinIcon(x, y, kind, s, lt) { glow(x, y, 46 * s, "rgba(255,220,130,A)", 0.55); const rp = (lt * 0.8) % 1; c.strokeStyle = `rgba(255,230,160,${1 - rp})`; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, 14 * s + rp * 34 * s, (14 * s + rp * 34 * s) * 0.45, 0, 0, 7); c.stroke();
  c.save(); c.translate(x, y); c.scale(s, s); c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 6; c.fillStyle = "#ffd257"; c.strokeStyle = "#5a2a06"; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(-11, -18); c.arc(0, -26, 13, Math.PI * 0.8, Math.PI * 0.2); c.closePath(); c.fill(); c.stroke(); c.shadowBlur = 0;
  c.fillStyle = "#7a1e08"; if (kind === "J") { c.fillStyle = "#2f6b1e"; c.fillRect(-1.5, -27, 3, 9); c.beginPath(); c.arc(0, -30, 7, 0, 7); c.arc(-5, -27, 5, 0, 7); c.arc(5, -27, 5, 0, 7); c.fill(); }
  else if (kind === "G" || kind === "B") { c.strokeStyle = "#1f6fe0"; c.lineWidth = 2.2; for (const dy of [-30, -24]) { c.beginPath(); for (let i = -7; i <= 7; i++) c.lineTo(i, dy + Math.sin(i * 0.9 + lt * 3) * 2); c.stroke(); } }
  else if (kind === "H") { c.fillRect(-6, -27, 12, 6); c.beginPath(); c.arc(0, -27, 6, Math.PI, 0); c.fill(); c.fillRect(-0.8, -38, 1.6, 6); }
  else { c.strokeStyle = "#7a1e08"; c.lineWidth = 2; c.beginPath(); c.arc(0, -26, 6.5, 0, 7); c.stroke(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + lt; c.beginPath(); c.moveTo(0, -26); c.lineTo(Math.cos(a) * 6.5, -26 + Math.sin(a) * 6.5); c.stroke(); } }
  c.restore(); }
function pinLabel(x, y, txt, k, size = 26) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.font = `800 ${size}px ${OVF}`; const w = c.measureText(txt).width + 28, yy = y - 62 - (1 - k) * 10;
  c.fillStyle = "rgba(34,12,4,.82)"; rr(x - w / 2, yy - size * 0.95, w, size * 1.35, size * 0.5); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 1.5; c.stroke(); ovText(txt, x, yy, size, "#ffe7a6", 800, "center"); c.restore(); }
function goldLine(a, b, k, lt) { if (k <= 0) return; const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.28;
  const P = i => { const u = i; return [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1]]; };
  c.save(); c.lineCap = "round"; for (const [lw, st] of [[9, "rgba(255,180,60,.35)"], [3.5, "#ffe08a"]]) { c.strokeStyle = st; c.lineWidth = lw; c.setLineDash(lw > 5 ? [] : [10, 7]); c.lineDashOffset = -lt * 30; c.beginPath(); for (let i = 0; i <= 40 * k; i++) { const [x, y] = P(i / 40); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  c.setLineDash([]); const [hx, hy] = P(k); glow(hx, hy, 22, "rgba(255,240,190,A)", 0.9); c.restore(); }
// a full-screen map shot. o.cam: [[lon, lat, span], ...] eased over the shot; o.pins: [{ id, at, lab (label time) }]; o.line: [from, to, at, dur]
function MAPV(o = {}) { return (lt, u) => { const [a, b] = o.cam, k = ease(clamp(o.camT ? lt / o.camT : u)), cm = a.map((x, i) => i === 2 ? a[2] * Math.pow(b[2] / a[2], k) : lerp(x, b[i], k));
  if (o.anchor) { const P = PLACE[o.anchor], f = cm[2] / a[2], fe = b[2] / a[2]; [P.lo, P.la].forEach((pv, i) => { cm[i] = pv + (a[i] - pv) * f + (b[i] - (pv + (a[i] - pv) * fe)) * k; }); }
  const g0 = c.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, W * 0.7); g0.addColorStop(0, "#2a1a3c"); g0.addColorStop(1, "#08040e"); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  const r = RNG(5); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H, tw = 0.4 + 0.6 * Math.abs(Math.sin(lt * 1.5 + i)); c.fillStyle = `rgba(255,240,220,${0.5 * tw})`; c.fillRect(x, y, 1.5, 1.5); }
  mapDraw(cm); const sc = clamp(0.75 + 3 / cm[2], 0.75, 1.15);
  const pos = id => mproj(cm, PLACE[id].lo, PLACE[id].la);
  if (o.river) { const [at, d] = o.river, kr = ease(clamp((lt - at) / d)), n = GANGA.length - 1, m = kr * n; c.save(); c.lineCap = c.lineJoin = "round";
    for (const [lw, st] of [[16, "rgba(120,220,255,.35)"], [5, "#e8fbff"]]) { c.strokeStyle = st; c.lineWidth = lw; c.beginPath(); for (let i = 0; i <= Math.floor(m); i++) { const [x, y] = mproj(cm, ...GANGA[i]); i ? c.lineTo(x, y) : c.moveTo(x, y); }
      const i0 = Math.floor(m), f2 = m - i0; if (i0 < n) { const A3 = mproj(cm, ...GANGA[i0]), B3 = mproj(cm, ...GANGA[i0 + 1]); c.lineTo(lerp(A3[0], B3[0], f2), lerp(A3[1], B3[1], f2)); } c.stroke(); }
    c.restore(); }
  if (o.line) { const [f, t2, at, d] = o.line; goldLine(pos(f), pos(t2), ease(clamp((lt - at) / d)), lt); }
  if (o.dist && lt > o.dist.at) { const [f, t2] = o.line, A2 = pos(f), B2 = pos(t2), k3 = easeOut(clamp((lt - o.dist.at) / 0.35)); c.save(); c.globalAlpha = k3; const mx = (A2[0] + B2[0]) / 2, my = Math.max(A2[1], B2[1]) + 70;
    c.font = `800 30px ${OVF}`; const w = c.measureText(o.dist.txt).width + 30; c.fillStyle = "rgba(34,12,4,.85)"; rr(mx - w / 2, my - 30, w, 42, 21); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 1.8; c.stroke(); ovText(o.dist.txt, mx, my + 2, 30, "#ffe08a", 800, "center"); c.restore(); }
  (o.pins || []).forEach(p => { if (lt < (p.at || 0)) return; const [x, y] = pos(p.id), kk = clamp((lt - (p.at || 0)) / 0.25); const drop = (1 - easeOut(kk)) * 40;
    pinIcon(x, y - drop, p.id, sc * (0.6 + 0.4 * kk), lt); pinLabel(x, y - drop, p.sw && lt > p.sw[0] ? p.sw[1] : p.n || PLACE[p.id].n, clamp((lt - (p.lab ?? p.at ?? 0)) / 0.25), 24); });
  GR.grade({ bloom: 0.25 }); const vg = c.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(6,2,10,.6)"); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  FX.mote(lt); return Object.assign({}, o.ui || {}); }; }
// the first map moment: the Earth turns to India and dives in, then becomes the flat relief map (o.flat = MAPV options, its times count from o.x)
function GLOBEMAP(o = {}) { const flat = MAPV(o.flat); return (lt, u) => { const x = o.x || 2, xf = 0.5;
  if (o.globeOnly && window.GGLOBE) { const T = o.globeOnly, ks = ease(clamp(lt / (T * 0.55))), lon = lerp(o.from[0], 79, ks), lat = lerp(o.from[1], o.lat ?? 24, ks), zk = ease(clamp((lt - T * 0.3) / (T * 0.7))), R = 430 * Math.pow(1500 / 430, zk);
    const g = GGLOBE.draw(lon, lat, R, lt); if (g) c.drawImage(g, 0, 0, g.width, g.height, 0, 0, W, H);
    const ka = clamp((lt - T * 0.45) / 0.8); if (ka > 0 && MP.ind) { c.save(); c.lineJoin = "round"; for (const [lw, st] of [[7, `rgba(255,190,80,${0.35 * ka})`], [2.2, `rgba(255,232,160,${0.95 * ka})`]]) { c.strokeStyle = st; c.lineWidth = lw; c.shadowColor = "rgba(255,180,60,.9)"; c.shadowBlur = 10;
      for (const ring of MP.ind.IN) { if (ring.length < 40) continue; c.beginPath(); ring.forEach(([lo2, la2], i) => { const [px, py] = GGLOBE.proj(lo2, la2, lon, lat, R); i ? c.lineTo(px / 2, py / 2) : c.moveTo(px / 2, py / 2); }); c.closePath(); c.stroke(); } } c.restore(); }
    return lt < T * 0.5 ? Object.assign({}, o.ui || {}) : { nocap: 1 }; }
  if (lt >= x) flat(lt - x, 0); if (lt < x + xf && window.GGLOBE) { const k = o.spin ? clamp(lt / (x * 0.4)) * (2 - clamp(lt / (x * 0.4))) : ease(clamp(lt / x)), lon = lerp(o.from?.[0] ?? 30, 78, k), lat = lerp(o.from?.[1] ?? 8, o.lat ?? 24, k), zs = o.spin ? clamp((lt - x * 0.3) / (x * 0.7 + xf)) : clamp(lt / (x + xf)), R = 430 * Math.pow(2116 / 430, Math.pow(zs, 1.6));
    const g = GGLOBE.draw(lon, lat, R, lt); if (g) { c.save(); c.globalAlpha = lt < x ? 1 : 1 - (lt - x) / xf; c.drawImage(g, 0, 0, g.width, g.height, 0, 0, W, H);
      (o.pins || []).forEach(p => { if (lt < p.at) return; const [px, py, vis] = GGLOBE.proj(PLACE[p.id].lo, PLACE[p.id].la, lon, lat, R); if (!vis) return; pinIcon(px / 2, py / 2, p.id, 0.8, lt); pinLabel(px / 2, py / 2, PLACE[p.id].n, clamp((lt - p.at) / 0.25), 24); });
      c.restore(); } }
  return lt < x + 0.1 ? Object.assign({}, o.ui || {}) : { nocap: 1 }; }; }
// the small map in a corner (top-left) with both places and the gold line
function miniMap(a, lt) { const w = 250, h = 150, x0 = W - 16 - 250 * OVS * 0.9, y0 = 16, e = easeOut(clamp(a / 0.4)); c.save(); c.translate(x0, y0); c.scale(OVS * 0.9 * (0.9 + 0.1 * e), OVS * 0.9 * (0.9 + 0.1 * e)); c.translate(-x0, -y0);
  c.fillStyle = "rgba(20,8,4,.85)"; rr(x0 - 4, y0 - 4, w + 8, h + 8, 14); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 2; c.stroke();
  c.save(); rr(x0, y0, w, h, 10); c.clip(); const cm = [77.4, 29.55, 4.2]; mapDraw(cm, w, h, x0, y0);
  const P = id => mproj(cm, PLACE[id].lo, PLACE[id].la, w, h, x0, y0); goldLine(P("K"), P("H"), ease(clamp((a - 0.3) / 1.0)), lt);
  for (const id of ["K", "H"]) { const [x, y] = P(id); pinIcon(x, y, id, 0.55, lt); c.font = `800 13px ${OVF}`; ovText(PLACE[id].n, x, y + 16, 14, "#ffe7a6", 800, "center"); } c.restore(); c.restore(); }
// ---------------------------------------------------------------- animated overlays on the AI images (owner: "images look blank: no boxes, text, animation")
// Each adds something the voice doesn't already show; all stay off faces (positions set by hand) and away from the caption / chapter box.
// o.ov: [{ k, at (s into the shot), dur, ... }]. k: tag (name on a leader line to a person), ring (gold circle round an object + label),
// fact (info box top-left/top-right: icon, title, line), loc (place chip with a pin), stamp (big gold word that lands with a flash), ask (open-loop "?" box)
const OVF = "'Baloo 2'", OVS = 1.4;
function rr(x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function ovText(t, x, y, size, col, wgt = 800, al = "left") { c.font = `${wgt} ${size}px ${OVF}`; c.textAlign = al; c.textBaseline = "alphabetic"; c.lineJoin = "round"; c.strokeStyle = "rgba(30,10,2,.85)"; c.lineWidth = size * 0.16; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); }
let NOW = 0;
function OV(items, lt, v) { (items || []).forEach(o => { const a = o.T !== undefined ? NOW - o.T : lt - (o.at || 0), d = o.dur || 4.5; if (a < 0 || a > d) return; const kin = clamp(a / 0.45), kout = clamp((d - a) / 0.4), al = Math.min(kin, kout), e = 1 - Math.pow(1 - kin, 3);
  c.save(); c.globalAlpha = al;
  if (o.k === "tag") { const [px, py] = sp(v, o.p[0], o.p[1]), lx = px + o.dx, ly = py + o.dy, ln = clamp(a / 0.35);
    glow(px, py, 14, "rgba(255,220,140,A)", 0.8); c.fillStyle = "#fff4d0"; c.beginPath(); c.arc(px, py, 3.5 + Math.sin(lt * 5) * 0.6, 0, 7); c.fill();
    c.strokeStyle = "rgba(255,226,150,.95)"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(px, py); c.lineTo(lerp(px, lx, ln), lerp(py, ly, ln)); c.stroke();
    if (ln >= 1) { const k2 = clamp((a - 0.35) / 0.3); c.font = `800 19px ${OVF}`; const w1 = c.measureText(o.txt).width; c.font = `600 12px ${OVF}`; const w2 = o.sub ? c.measureText(o.sub).width : 0, w = Math.max(w1, w2) + 22, h = o.sub ? 46 : 30, bx = o.dx < 0 ? lx - w : lx, by = ly - h / 2;
      c.translate(lx, ly); c.scale(OVS, OVS); c.translate(-lx, -ly);
      c.globalAlpha = al * k2; c.fillStyle = "rgba(36,14,4,.78)"; rr(bx, by, w, h, 8); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 1.4; c.stroke();
      c.fillStyle = "#e8b84a"; c.fillRect(o.dx < 0 ? bx + w - 4 : bx, by + 6, 4, h - 12);
      ovText(o.txt, bx + 11, by + 22, 19, "#ffe7a6"); if (o.sub) { c.font = `600 12px ${OVF}`; c.fillStyle = "#f3dcc0"; c.textAlign = "left"; c.fillText(o.sub, bx + 11, by + 39); } } }
  if (o.k === "ring") { const [px, py] = sp(v, o.p[0], o.p[1]), r = o.r || 40, sw = clamp(a / 0.6);
    glow(px, py, r * 1.4, "rgba(255,210,120,A)", 0.25 * (0.7 + 0.3 * Math.sin(lt * 4)));
    c.strokeStyle = "#ffd970"; c.lineWidth = 2.6; c.shadowColor = "rgba(255,200,90,.9)"; c.shadowBlur = 10; c.beginPath(); c.ellipse(px, py, r, r * (o.ry || 0.8), -0.2, -Math.PI / 2, -Math.PI / 2 + sw * Math.PI * 2); c.stroke(); c.shadowBlur = 0;
    if (o.txt && sw >= 1) { const lx = px + (o.dx || r + 18), ly = py + (o.dy || -r * 0.6); c.globalAlpha = al * clamp((a - 0.6) / 0.3); ovText(o.txt, lx, ly, o.size || 30, "#ffe08a", 800, o.dx < 0 ? "right" : "left");
      if (o.sub) { c.font = `700 17px ${OVF}`; c.fillStyle = "#fff0d8"; c.textAlign = o.dx < 0 ? "right" : "left"; c.strokeStyle = "rgba(30,10,2,.85)"; c.lineWidth = 4; c.strokeText(o.sub, lx, ly + 23); c.fillText(o.sub, lx, ly + 23); } } }
  if (o.k === "fact") { const w = o.w || 250, h = o.body2 ? 92 : 74, ax = o.pos === "tr" ? W - 16 : 16; c.translate(ax, 16); c.scale(OVS, OVS); c.translate(-ax, -16);
    const x = o.pos === "tr" ? W - w - 16 + (1 - e) * 40 : 16 - (1 - e) * 40, y = 16;
    c.fillStyle = "rgba(34,12,4,.8)"; rr(x, y, w, h, 12); c.fill(); c.strokeStyle = "rgba(232,184,74,.9)"; c.lineWidth = 1.5; c.stroke();
    const sx = x + ((lt * 90) % (w + 120)) - 60; c.save(); rr(x, y, w, h, 12); c.clip(); const g = c.createLinearGradient(sx - 40, 0, sx + 40, 0); g.addColorStop(0, "rgba(255,230,160,0)"); g.addColorStop(0.5, "rgba(255,230,160,.12)"); g.addColorStop(1, "rgba(255,230,160,0)"); c.fillStyle = g; c.fillRect(x, y, w, h); c.restore();
    c.fillStyle = "#e8b84a"; c.beginPath(); c.arc(x + 30, y + 30, 18, 0, 7); c.fill(); c.font = `800 22px ${OVF}`; c.textAlign = "center"; c.fillStyle = "#3a1404"; c.fillText(o.icon || "!", x + 30, y + 38);
    c.font = `800 13px ${OVF}`; c.textAlign = "left"; c.fillStyle = "#e8b84a"; c.fillText(o.head || "क्या आप जानते हैं?", x + 58, y + 22);
    ovText(o.title, x + 58, y + 45, 20, "#fff1cc"); c.font = `600 13px ${OVF}`; c.fillStyle = "#f0dcc4"; c.textAlign = "left"; c.fillText(o.body || "", x + 14, y + 66); if (o.body2) c.fillText(o.body2, x + 14, y + 83); }
  if (o.k === "loc") { c.translate(16, 16); c.scale(OVS, OVS); c.translate(-16, -16); c.font = `800 18px ${OVF}`; const w = c.measureText(o.txt).width + 52, x = 16 - (1 - e) * 30, y = 16;
    c.fillStyle = "rgba(34,12,4,.78)"; rr(x, y, w, 34, 17); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = "#e0302a"; c.beginPath(); c.arc(x + 20, y + 14, 7, Math.PI, 0); c.lineTo(x + 20, y + 27); c.closePath(); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x + 20, y + 14, 2.6, 0, 7); c.fill();
    ovText(o.txt, x + 36, y + 24, 18, "#ffe7a6"); }
  if (o.k === "stamp") { const k = clamp(a / 0.18), sc = 1 + (1 - k) * 1.4, x = o.x || W / 2, y = o.y || H * 0.3;
    if (a < 0.4) glow(x, y, 220 * (1 - a / 0.4) + 40, "rgba(255,230,160,A)", 0.5 * (1 - a / 0.4));
    c.translate(x, y); c.scale(sc, sc); c.globalAlpha = al * k; c.shadowColor = "rgba(255,190,80,.8)"; c.shadowBlur = 18;
    const g = c.createLinearGradient(0, -(o.size || 54), 0, 6); g.addColorStop(0, "#fff6c8"); g.addColorStop(0.5, "#ffd257"); g.addColorStop(1, "#d88a1c");
    c.font = `800 ${o.size || 54}px ${OVF}`; c.textAlign = "center"; c.lineJoin = "round"; c.strokeStyle = "rgba(40,12,2,.95)"; c.lineWidth = (o.size || 54) * 0.14; c.strokeText(o.txt, 0, 0); c.shadowBlur = 0; c.fillStyle = g; c.fillText(o.txt, 0, 0);
    if (o.sub) { c.font = `700 ${Math.round((o.size || 54) * 0.36)}px ${OVF}`; c.lineWidth = 4; c.strokeText(o.sub, 0, (o.size || 54) * 0.55); c.fillStyle = "#fff3dc"; c.fillText(o.sub, 0, (o.size || 54) * 0.55); } }
  if (o.k === "spot") { const [px, py] = sp(v, o.p[0], o.p[1]);
    if (o.txt) { const lx = px + (o.dx || 0), ly = py + (o.dy || 0), k = easeOut(clamp(a / 0.3)); c.globalAlpha = al * k; c.font = `800 30px ${OVF}`; const w = c.measureText(o.txt).width + 30;
      c.fillStyle = "rgba(34,12,4,.8)"; rr(lx - w / 2, ly - 30, w, 42, 21); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 1.8; c.stroke(); ovText(o.txt, lx, ly + 2, 30, "#ffe7a6", 800, "center"); } }
  if (o.k === "waves") { const [px, py] = sp(v, o.p[0], o.p[1]); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
    for (let i = 0; i < 6; i++) { const ph = ((a * 0.9 + i / 6) % 1), R = 16 + ph * (o.R || 170); c.strokeStyle = `rgba(255,226,150,${(1 - ph) * 0.85})`; c.lineWidth = 4 - ph * 2.5; c.beginPath(); c.arc(px, py, R, (o.ang || 0) - 0.7, (o.ang || 0) + 0.7); c.stroke(); }
    c.globalCompositeOperation = "source-over"; if (o.txt) { const k = easeOut(clamp(a / 0.3)); c.globalAlpha = al * k; ovText(o.txt, px + (o.dx || 0), py + (o.dy || 0), 30, "#ffe08a", 800, "center"); } }
  if (o.k === "trail") { const P = o.pts.map(q => sp(v, q[0], q[1])), k = clamp(a / 1.1); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
    for (const [lw, st] of [[12, "rgba(255,190,80,.35)"], [4, "rgba(255,240,190,.95)"]]) { c.strokeStyle = st; c.lineWidth = lw; c.beginPath(); const n = 30; for (let i = 0; i <= n * k; i++) { const f = i / n * (P.length - 1), j = Math.min(P.length - 2, Math.floor(f)), u2 = f - j; const x = lerp(P[j][0], P[j + 1][0], u2), y = lerp(P[j][1], P[j + 1][1], u2); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    c.globalCompositeOperation = "source-over"; if (o.txt) { const [lx, ly] = P[Math.floor(P.length / 2)]; c.globalAlpha = al * easeOut(clamp(a / 0.3)); ovText(o.txt, lx + (o.dx || 0), ly + (o.dy || -30), 32, "#ffe08a", 800, "center"); } }
  if (o.k === "beam") { const [x0, y0] = sp(v, o.p[0], o.p[1]), [x1, y1] = sp(v, o.q[0], o.q[1]), k = easeOut(clamp(a / 0.5)); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
    const xe = lerp(x0, x1, k), ye = lerp(y0, y1, k); for (const [lw, al2] of [[16, 0.18], [6, 0.4], [2, 0.95]]) { const g = c.createLinearGradient(x0, y0, xe, ye); g.addColorStop(0, `rgba(255,230,160,${al2 * 0.3})`); g.addColorStop(1, `rgba(255,240,200,${al2})`); c.strokeStyle = g; c.lineWidth = lw; c.beginPath(); c.moveTo(x0, y0); c.lineTo(xe, ye); c.stroke(); }
    glow(xe, ye, 40, "rgba(255,230,160,A)", 0.6 + 0.2 * Math.sin(lt * 6)); c.globalCompositeOperation = "source-over"; if (o.txt) { c.globalAlpha = al * clamp((a - 0.4) / 0.3); ovText(o.txt, xe + (o.dx || 0), ye + (o.dy || 0), 30, "#ffe08a", 800, "center"); } }
  if (o.k === "tick") { const [px, py] = sp(v, o.p[0], o.p[1]), R = (o.r || 0.04) * W * (v.iw / v.vw); const an = -Math.PI / 2 + Math.floor(a * 1) * Math.PI / 30 + Math.min(1, (a % 1) * 8) * Math.PI / 30;
    c.strokeStyle = "#c81e1e"; c.lineWidth = 2; c.lineCap = "round"; c.beginPath(); c.moveTo(px - Math.cos(an) * R * 0.15, py - Math.sin(an) * R * 0.15); c.lineTo(px + Math.cos(an) * R * 0.85, py + Math.sin(an) * R * 0.85); c.stroke(); c.fillStyle = "#c81e1e"; c.beginPath(); c.arc(px, py, 2.5, 0, 7); c.fill(); }
  if (o.k === "mini") miniMap(a, lt);
  if (o.k === "banners") { const k = clamp(a / (o.sp || 1.4)); const row = (n, col, x0, dir, lab) => { for (let i = 0; i < n; i++) { const kk = clamp(k * n - i); if (kk <= 0) continue; const x = x0 + dir * i * 38, y = 60, s2 = easeOut(kk);
        c.save(); c.translate(x, y + (1 - s2) * -30); c.scale(1.5, 1.5); c.globalAlpha = al * s2; c.strokeStyle = "#3a1a08"; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 40); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(22, 5 + Math.sin(lt * 4 + i) * 2); c.lineTo(0, 16); c.fill(); c.strokeStyle = "#ffd970"; c.lineWidth = 1; c.stroke(); c.restore(); }
      c.globalAlpha = al * clamp(k * 2 - 1); ovText(lab, x0 + dir * (n - 1) * 19, 175, 64, "#ffe08a", 800, "center"); };
    if (o.side !== "P") row(11, "#d42a1e", W - 40, -1, "11"); if (o.side !== "K") row(7, "#1f6fe0", 40, 1, "7"); }
  if (o.k === "ask") { const w = 230, h = 70, ax = o.pos === "tl" ? 16 : W - 16; c.translate(ax, 16); c.scale(OVS, OVS); c.translate(-ax, -16); const x = o.pos === "tl" ? 16 : W - w - 16, y = 16, pul = 1 + 0.06 * Math.sin(lt * 4);
    c.fillStyle = "rgba(34,12,4,.82)"; rr(x, y, w, h, 12); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 1.5; c.stroke();
    c.save(); c.translate(x + 34, y + 35); c.scale(pul, pul); glow(0, 0, 30, "rgba(255,200,90,A)", 0.5); c.fillStyle = "#b0201e"; c.beginPath(); c.arc(0, 0, 21, 0, 7); c.fill(); c.strokeStyle = "#ffd970"; c.lineWidth = 2; c.stroke(); ovText("?", 0, 11, 30, "#fff4d0", 800, "center"); c.restore();
    ovText(o.title, x + 64, y + 33, 20, "#fff1cc"); if (!o.bodyT || NOW >= o.bodyT) ovText(o.body, x + 64, y + 58, 18, "#ffd970"); }
  c.restore(); }); }
function I(n, a, b, o = {}) { return (lt, u) => {
  // a person being named: the camera glides toward them (spot items: p = person, z = extra zoom)
  const ue = u * u * (3 - 2 * u); let cur = a.map((x, i) => lerp(x, b[i], ue));
  // o.path: [[time, x, y, zoom], ...] in video time; the camera glides between the keys (eased, no jumps)
  if (o.path) { const P2 = o.path; let j = 0; while (j < P2.length - 2 && NOW >= P2[j + 1][0]) j++; const A4 = P2[j], B4 = P2[j + 1] || A4, kk = A4 === B4 ? 0 : ease(clamp((NOW - A4[0]) / (B4[0] - A4[0])));
    cur = [lerp(A4[1], B4[1], kk), lerp(A4[2], B4[2], kk), lerp(A4[3], B4[3], kk)]; if (NOW < P2[0][0]) cur = P2[0].slice(1); } (o.ov || []).filter(q => q.k === "spot" && q.T !== undefined && NOW >= q.T && Q.get("push")).forEach(q => { const k = ease(clamp((NOW - q.T) / 1.4)); cur = [lerp(cur[0], q.p[0], k * 0.75), lerp(cur[1], q.p[1] - 0.05, k * 0.75), cur[2] + (q.z ?? 0.4) * k]; });
  const v = view(n, cur, cur, 0, !!o.path), sh = o.shake ? Math.max(0, 1 - lt / 0.7) * 6 : 0; c.save(); c.filter = "saturate(1.12) contrast(1.06) brightness(1.03)"; if (o.mem) c.filter = "sepia(.85) brightness(.82) contrast(1.05)"; else if (o.night) c.filter = "brightness(.72) saturate(.8)";
  // living image (lib/gita-live.js): depth parallax, halo, rays, gold sweep, depth-tested particles; plain Ken Burns with ?live=0
  const lv = window.GLIVE && !GLIVE.off ? GLIVE.draw(n, v.im, v, lt, u, { rp: (o.fx || []).includes("rays") ? o.rp : null, vert: Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]) * 1.5 && Math.abs(b[1] - a[1]) > 0.03 }) : null;
  if (lv) c.drawImage(lv, 0, 0, lv.width, lv.height, Math.sin(lt * 70) * sh - sh, Math.cos(lt * 53) * sh - sh, W + 2 * sh, H + 2 * sh);
  else c.drawImage(v.im, v.x, v.y, v.vw, v.vh, Math.sin(lt * 70) * sh - sh, Math.cos(lt * 53) * sh - sh, W + 2 * sh, H + 2 * sh); c.restore();
  if (o.night) nightGrade(0.35); if (o.dusk) duskGrade(0.35); if (o.dim) { c.fillStyle = `rgba(10,4,2,${o.dim * ease(u)})`; c.fillRect(0, 0, W, H); }
  if (o.spot) { const [xa] = sp(v, o.spot[0], 0), [xb] = sp(v, o.spot[1], 0), k = Math.min(1, lt * 2) * 0.62; c.fillStyle = `rgba(8,4,2,${k})`; c.fillRect(0, 0, Math.max(0, xa), H); c.fillRect(xb, 0, W - xb, H); }
  (o.fx || []).filter(f => f !== "spark" && !(lv && (f === "rays" || f === "dust"))).forEach(f => FX[f](lt, v, o, u)); if (!lv) { FX.mote(lt); FX.sweep(lt); }
  if (o.flash) { const k = Math.max(0, 1 - lt / 0.35); if (k > 0) { c.fillStyle = `rgba(255,250,235,${k * 0.85})`; c.fillRect(0, 0, W, H); } }
  const g = c.createLinearGradient(0, H * 0.7, 0, H); g.addColorStop(0, "rgba(20,8,2,0)"); g.addColorStop(1, "rgba(20,8,2,.55)"); c.fillStyle = g; c.fillRect(0, H * 0.7, W, H * 0.3);
  const vg = c.createRadialGradient(W / 2, H * 0.48, H * 0.35, W / 2, H * 0.5, H * 0.85); vg.addColorStop(0, "rgba(30,10,2,0)"); vg.addColorStop(1, "rgba(30,10,2,.45)"); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  OV(o.ov, lt, v);
  return { kb: o.kb, card: o.card ? `<i>${o.card[0]}</i><br>${o.card[1]}` : "", tags: o.mem ? `<div class="tg memo" style="left:${W - 80}px;top:60px">याद</div>` : "", title: o.title || "", nocap: o.nocap || !!o.shl, shl: o.shl }; }; }

// ================================================================ the director
let SHOTS = [], DUR = 10, CAPS = [], GOV = [];
function build() {
  // v2 voice: the shot list below still names v1 paragraphs (old numbers); O2N maps them to v2. New v2 lines use AN() / WTN().
  const PN = TL.paras, useMap = O2N && !new URLSearchParams(location.search).get("v1"), P = useMap ? O2N.map(k => PN[k]) : PN, S = i => P[i].start, E = i => P[i].end;
  const AN = (k, f = 0) => f ? PN[k].start + (PN[k].end - PN[k].start) * f : Math.max(0, PN[k].start - 0.15), WTN = (k, a, w) => PN[k].subs[a].words[w];
  const A = (i, f = 0) => f ? S(i) + (E(i) - S(i)) * f : Math.max(0, S(i) - 0.15);
  const L = []; const X = (i, f, fn, ch) => L.push([typeof i === "number" ? A(i, f) : i, fn, ch]);
  const XT = (t, fn, ch) => L.push([t, fn, ch]); const WT = (i, k, w) => P[i].subs[k].words[w];
  // Wd = wide slow push; F = framing on a point [fx, fy] (zoom is eased and capped in view(), so whole faces stay in frame)
  const Wd = (n, o = {}) => I(n, [0.5, 0.5, 1.0], [o.x || 0.5, o.y || 0.48, o.z || 1.25], o);
  const F = (n, fx, fy, z0, z1, o = {}) => I(n, [fx, fy + 0.04, z0], [fx, fy, z1], o);
  const R = (x, y) => ({ fx: ["rays"], rp: [x, y] }), B = { fx: ["dust"] };
  const k = (a, b, o = {}) => Object.assign({ kb: [a, b] }, o);
  const V = (tag, sk, mean, o = {}) => Object.assign({ shl: [tag, sk, mean] }, o);
  // ---------- opening: the 18-petal lotus (one petal per chapter) in the starry sky
  // ---------- opening (v2 voice, new paragraph numbers via XT/AN/WTN)
  const KB = (fn, a, b) => (lt, u, d) => { const r = fn(lt, u, d) || {}; return r.title ? r : Object.assign(r, { kb: [a, b] }); };
  const sp2 = (T, p, txt, dx, dy, z) => ({ k: "spot", T, dur: 30, p, txt, dx, dy, z });
  // the Earth spins, turns to Bharat and dives in (title on the globe), then the armies, then the map zooms to Kurukshetra and Hastinapur
  XT(0, KB(GLOBEMAP({ x: 2.2, globeOnly: WTN(1, 0, 3) + 0.05, from: [30, 20], lat: 22, spin: 1, flat: { cam: [[80.5, 26, 36], [80.5, 24, 33]], camT: 1 }, ui: { title: HOOK, hook: 1, nocap: 1 } }), "भारत", "जहाँ गीता कही गई"));
  XT(WTN(1, 0, 3) + 0.05, KB(GFIELD({ boom: 1, side: 1, cam: [[95, 7, -29, 0, 6, -29, 40], [82, 16, -12, 0, 2, -30, 44]] }), "कुरुक्षेत्र", "दो सेनाएँ आमने-सामने"));
  { const t0 = AN(2); XT(t0, KB(MAPV({ cam: [[80.5, 24, 33], [77.5, 29.4, 8]], camT: 3.0, anchor: "K", pins: [{ id: "K", at: WTN(2, 0, 2) - t0 }, { id: "H", at: WTN(3, 1, 0) - t0, lab: WTN(3, 1, 3) - t0 }], line: ["K", "H", WTN(3, 0, 2) - t0, 1.2], dist: { at: WTN(3, 0, 5) - t0, txt: "150 किमी" } }), "कुरुक्षेत्र, हरियाणा", "जहाँ युद्ध हुआ")); }
  XT(AN(4), KB(MAND({ lit: "count", y: H * 0.5, R: 200 }), "भगवद गीता", "700 श्लोक · 18 अध्याय"));
  XT(AN(5), KB(F(4, 0.6, 0.35, 1.3, 1.6, R(0.6, 0.2)), "भगवद गीता", "महाभारत, भीष्म पर्व"));
  XT(AN(6), Wd(25, Object.assign({ ov: [sp2(WTN(6, 0, 3), [0.19, 0.42], "अर्जुन", 40, 120, 0.3)] }, B)));
  XT(AN(6, 0.45), F(25, 0.3, 0.4, 1.3, 1.5, Object.assign({ ov: [sp2(WTN(6, 2, 2), [0.47, 0.3], "कृष्ण", 30, 150, 0.3)] }, B)));
  XT(AN(7), KB(Wd(1, { path: [[AN(7), 0.5, 0.5, 1.05], [WTN(7, 1, 2) + 0.3, 0.3, 0.42, 1.4], [WTN(7, 3, 5), 0.34, 0.42, 1.45], [AN(8) + 0.3, 0.5, 0.42, 1.4]], ov: [sp2(WTN(7, 1, 2), [0.27, 0.38], "धृतराष्ट्र", 30, 150, 0.25), sp2(WTN(7, 1, 4), [0.5, 0.42], "संजय", 40, 140, 0.25)] }), "हस्तिनापुर का महल", "धृतराष्ट्र का सवाल"));
  XT(AN(8), KB(F(1, 0.45, 0.38, 1.3, 1.6, { path: [[AN(8), 0.5, 0.42, 1.4], [WTN(8, 0, 5), 0.56, 0.38, 1.5], [WTN(8, 0, 8) + 0.6, 0.66, 0.32, 1.45]], ov: [{ k: "beam", T: WTN(8, 0, 5), dur: 30, p: [0.575, 0.31], q: [0.72, 0.3], txt: "दिव्य दृष्टि", dx: 0, dy: 80 }] }), "संजय की दिव्य दृष्टि", "महर्षि व्यास की देन"));
  // Sanjay sees 150 km away: on the map a beam runs from the palace to the battlefield
  { const t1 = WTN(8, 1, 0) - 0.12; XT(t1, MAPV({ cam: [[77.6, 29.7, 6], [77.45, 29.6, 5.0]], pins: [{ id: "H", at: 0 }, { id: "K", at: 0 }], line: ["H", "K", WTN(8, 2, 1) - t1 - 0.2, 1.1], dist: { at: WTN(8, 2, 2) - t1, txt: "150 किमी" } })); }
  XT(AN(9), KB(F(1, 0.8, 0.35, 1.6, 1.9, { path: [[AN(9), 0.62, 0.3, 1.5], [AN(10) - 0.2, 0.8, 0.3, 1.85]] }), "संजय ने जो देखा", "वही है गीता"));
  XT(AN(10), CH(1, "अर्जुन का विषाद", 39), 1);
  XT(AN(11), GFIELD({ side: 1, cam: [[90, 16, -6, 0, 2, -30, 44], [80, 13, -20, 0, 2, -30, 44]], ov: [{ k: "banners", side: "K", T: WTN(11, 0, 4), dur: 30 }, { k: "banners", side: "P", T: WTN(11, 1, 1), dur: 30, sp: 0.7 }] }));
  XT(AN(12) + 0.45, KB(F(2, 0.38, 0.35, 1.2, 1.45, Object.assign(R(0.45, 0.2), { ov: [{ k: "waves", T: WTN(12, 0, 2), dur: 30, p: [0.6, 0.21], ang: -0.25, R: 180, txt: "पांचजन्य", dx: 150, dy: -50 }, { k: "waves", T: WTN(12, 1, 1), dur: 30, p: [0.355, 0.36], ang: -1.57, R: 110, txt: "देवदत्त", dx: -30, dy: 120 }] })), "युद्ध का आरंभ", "शंखनाद"));
  XT(AN(13), KB(GFIELD({ side: 1, cz: [-19, -29], cam: [[80, 10, -14, 0, 3, -16, 42], [70, 8, -29, 0, 4, -29, 42]] }), "अर्जुन", "रथ को बीच में ले चलो"));
  XT(AN(14), Wd(40, B)); XT(WTN(14, 1, 4) - 0.3, KB(F(40, 0.5, 0.35, 1.2, 1.3, Object.assign({ ov: [sp2(WTN(14, 1, 5), [0.44, 0.3], "भीष्म", -10, 150, 0.3), sp2(WTN(14, 2, 6), [0.68, 0.36], "द्रोण", 0, 130, 0.3)] }, B)), "सामने अपने ही लोग", "पितामह · गुरु · भाई"));
  XT(AN(15), KB(F(25, 0.4, 0.5, 1.2, 1.5, Object.assign({ ov: [{ k: "trail", T: WTN(15, 0, 4), dur: 30, pts: [[0.36, 0.76], [0.43, 0.84], [0.5, 0.9], [0.58, 0.96]], txt: "गांडीव", dx: 60, dy: -130 }] }, B)), "अर्जुन काँप उठे", "गांडीव हाथ से फिसला"));
  XT(AN(16), KB(F(3, 0.5, 0.38, 1.3, 1.6, Object.assign({ ov: [sp2(WTN(16, 0, 5), [0.15, 0.3], "कृष्ण", 0, 85, 0.3)] }, B)), "अर्जुन", "अपनों को मारकर कैसी जीत?"));
  XT(AN(17), KB(Wd(3, Object.assign({ ov: [sp2(WTN(17, 0, 5), [0.56, 0.32], null, 0, 0, 0.35)] }, B)), "दुनिया का सबसे बड़ा धनुर्धर", "रथ पर बैठकर रो पड़ा"));
  // later map beats (v2 lines): the Ganga from the Himalaya past Hastinapur to the sea; Sanjay also saw the Vishwaroop; the ending
  { const t2 = AN(77); XT(t2, MAPV({ cam: [[79.8, 28.6, 13], [85, 25.6, 20]], camT: WTN(77, 3, 6) - t2 + 0.3, pins: [{ id: "G", at: 0.1 }, { id: "H", at: WTN(77, 1, 4) - t2 }, { id: "B", at: WTN(77, 3, 3) - t2 }], river: [0.2, WTN(77, 3, 6) - t2] })); }
  XT(AN(86), Wd(1, { ov: [sp2(WTN(86, 2, 5), [0.5, 0.42], "संजय", 40, 140, 0.25)] }));
  { const t3 = AN(143) + 0.02; XT(t3, MAPV({ cam: [[77.4, 29.6, 5.4], [77.6, 29.5, 4.6]], pins: [{ id: "K", at: 0 }, { id: "H", at: 0.2 }], line: ["K", "H", 0.3, 1.0], dist: { at: WTN(143, 0, 2) - t3, txt: "150 किमी" } })); XT(WTN(143, 1, 2) - 0.1, Wd(1, {})); }
  { const t4 = AN(145) + 0.02; XT(t4, MAPV({ cam: [[77.4, 29.6, 5.4], [77.0, 29.8, 3.2]], camT: WTN(145, 0, 4) - t4, anchor: "J", pins: [{ id: "J", at: 0.1, n: "कुरुक्षेत्र", sw: [WTN(145, 0, 4) - t4, "ज्योतिसर"] }] })); }
  XT(AN(18), KB(Wd(27, { ov: [{ k: "tick", p: [0.84, 0.14], r: 0.04, dur: 60 }] }), "आज का कुरुक्षेत्र", "इम्तिहान · इंटरव्यू")); XT(AN(18, 0.5), F(27, 0.55, 0.4, 1.4, 1.7, { ov: [{ k: "tick", p: [0.84, 0.14], r: 0.04, dur: 60 }] }));
  X(15, 0, CH(2, "आत्मा का ज्ञान", 41), 2);
  X(16, 0, F(4, 0.6, 0.32, 1.15, 1.45, k("ऐसे समय में भी", "कृष्ण मुस्कुराए", R(0.6, 0.15))));
  X(17, 0, Wd(41, k("कृष्ण", "रोने की ज़रूरत नहीं")));
  X(18, 0, Wd(5, k("आत्मा", "न जन्म, न मृत्यु"))); X(18, 0.5, F(5, 0.5, 0.4, 1.4, 1.7, k("जैसे कपड़े बदलना", "पुराना शरीर, नया शरीर")));
  X(19, 0, I(5, [0.5, 0.45, 1.6], [0.5, 0.5, 1.0], k("आत्मा", "शस्त्र · आग · पानी से परे")));
  X(20, 0, Wd(42, k("गीता का", "सबसे प्रसिद्ध वाक्य")));
  X(21, 0, F(42, 0.42, 0.38, 1.2, 1.45, V("गीता 2.47", "कर्मण्येवाधिकारस्ते, मा फलेषु कदाचन", "तुम्हारा अधिकार सिर्फ़ कर्म पर है, फल पर नहीं")));
  X(22, 0, F(42, 0.25, 0.3, 1.4, 1.6, k("कर्म पर", "फल पर नहीं", { fx: ["glow"], gp: [0.12, 0.2, 110] })));
  X(23, 0, Wd(28, k("रोज़ मिट्टी खोदी", "तो पौधा नहीं उगेगा"))); X(23, 0.5, F(28, 0.45, 0.4, 1.4, 1.7, k("फल की चिंता", "कर्म को कमज़ोर करती है")));
  X(24, 0, CH(3, "कर्म योग", 6), 3);
  X(25, 0, F(6, 0.28, 0.35, 1.3, 1.6, k("अर्जुन का सवाल", "युद्ध क्यों?")));
  X(26, 0, Wd(6, k("कोई भी", "बिना कर्म के नहीं रह सकता")));
  X(27, 0, F(6, 0.65, 0.4, 1.3, 1.55, k("सूरज · बारिश · धरती", "सब काम कर रहे हैं", R(0.73, 0.15))));
  X(28, 0, F(6, 0.45, 0.65, 1.4, 1.6, k("सबके लिए किया काम", "यज्ञ", { fx: ["emb"] })));
  X(29, 0, F(41, 0.62, 0.35, 1.3, 1.55, k("अपना धर्म", "ही श्रेष्ठ है")));
  X(30, 0, Wd(29, k("कर्म योग", "माँ का रोज़ का यज्ञ"))); X(30, 0.5, F(29, 0.5, 0.35, 1.4, 1.7, k("बिना धन्यवाद", "बिना तनख़्वाह")));
  X(31, 0, CH(4, "ज्ञान और अवतार", 8), 4);
  X(32, 0, Wd(7, k("यह ज्ञान सबसे पहले", "सूर्य देव को", R(0.75, 0.2))));
  X(33, 0, F(7, 0.72, 0.35, 1.4, 1.6, k("अर्जुन हैरान", "सूर्य को कैसे?")));
  X(34, 0, F(7, 0.3, 0.35, 1.4, 1.6, k("कृष्ण", "मुझे सब जन्म याद हैं")));
  X(35, 0, Wd(8, V("गीता 4.7", "यदा यदा हि धर्मस्य, ग्लानिर्भवति भारत", "जब-जब धर्म घटता है, तब-तब मैं आता हूँ", R(0.45, 0.3))));
  X(36, 0, F(8, 0.45, 0.4, 1.3, 1.55, k("अधर्म बढ़ा", "तब-तब अवतार")));
  X(37, 0, F(8, 0.5, 0.3, 1.2, 1.45, k("हर युग में", "दस अवतार")));
  X(38, 0, Wd(4, k("ज्ञान की नाव", "पाप का समुद्र पार", R(0.6, 0.2)))); X(38, 0.5, F(4, 0.6, 0.35, 1.3, 1.6));
  X(39, 0, CH(5, "संन्यास या कर्म?", 9), 5);
  X(40, 0, F(11, 0.32, 0.38, 1.2, 1.5, k("अर्जुन उलझे", "छोड़ूँ या करूँ?", B)));
  X(41, 0, F(11, 0.72, 0.35, 1.3, 1.6, k("कृष्ण", "काम करते हुए छोड़ना")));
  X(42, 0, Wd(9, k("कमल का पत्ता", "पानी में, पर गीला नहीं")));
  X(43, 0, I(9, [0.58, 0.5, 1.6], [0.55, 0.5, 1.1], k("दुनिया में रहो", "दुनिया तुम में न रहे")));
  X(44, 0, Wd(33, k("ज्ञानी के लिए", "सब बराबर"))); X(44, 0.5, F(33, 0.55, 0.45, 1.4, 1.7, k("विद्वान · गाय · हाथी · कुत्ता", "एक ही आत्मा")));
  X(45, 0, CH(6, "मन को जीतना", 10), 6);
  X(46, 0, Wd(10, k("सबसे अच्छा दोस्त", "और सबसे बड़ा दुश्मन")));
  X(47, 0, F(10, 0.5, 0.3, 1.3, 1.6, k("जिसने मन जीता", "उसका मन दोस्त")));
  X(48, 0, Wd(11, k("अर्जुन", "मन तो हवा जैसा है", B)));
  X(49, 0, F(11, 0.75, 0.35, 1.4, 1.65, k("अभ्यास", "और वैराग्य")));
  X(50, 0, Wd(30, k("5000 साल पुरानी बात", "और आज की"))); X(50, 0.55, F(30, 0.6, 0.5, 1.4, 1.65, k("पाँच मिनट में", "हाथ फ़ोन पर")));
  X(51, 0, F(10, 0.5, 0.42, 1.25, 1.5, k("योगी का मन", "बिना हवा का दीपक", { fx: ["glow"], gp: [0.5, 0.65, 90] })));
  X(52, 0, CH(7, "सब कुछ मुझमें", 12), 7);
  X(53, 0, Wd(12, k("धागे में मोती", "संसार मुझमें पिरोया")));
  X(54, 0, F(12, 0.66, 0.45, 1.3, 1.6, k("पानी में स्वाद", "सूरज-चाँद की रोशनी")));
  X(55, 0, F(12, 0.35, 0.4, 1.3, 1.55, k("चार तरह के भक्त", "ज्ञानी सबसे प्रिय", R(0.3, 0.2))));
  X(57, 0, CH(8, "आख़िरी पल", 13), 8);
  X(58, 0, F(13, 0.38, 0.4, 1.2, 1.5, k("अर्जुन का सवाल", "मृत्यु के समय?", B)));
  X(59, 0, F(13, 0.68, 0.3, 1.3, 1.6, k("आख़िरी पल में", "जो याद, वही बनते हैं", R(0.72, 0.2))));
  X(60, 0, Wd(13, k("वही याद आता है", "जो ज़िंदगी भर याद किया", B)));
  X(61, 0, Wd(31, k("अचानक कोई आ जाए", "पैर ब्रेक पर"))); X(61, 0.5, F(31, 0.25, 0.72, 1.15, 1.35, k("जो रोज़ किया", "वही उस पल में होता है")));
  X(62, 0, F(13, 0.42, 0.4, 1.3, 1.6, k("हर पल याद करो", "और लड़ो", B)));
  X(63, 0, CH(9, "सबसे गुप्त ज्ञान", 14), 9);
  X(64, 0, F(34, 0.32, 0.32, 1.25, 1.5, k("कृष्ण", "सबसे गुप्त ज्ञान")));
  X(65, 0, Wd(14, k("प्रेम से दिया", "पत्ता · फूल · पानी"))); X(65, 0.5, F(14, 0.5, 0.45, 1.3, 1.6));
  X(66, 0, F(14, 0.47, 0.45, 1.4, 1.6, V("गीता 9.26", "पत्रं पुष्पं फलं तोयं", "एक पत्ता, एक फूल, एक फल, थोड़ा सा पानी")));
  X(67, 0, F(14, 0.35, 0.4, 1.3, 1.6, k("भगवान को", "सिर्फ़ प्रेम चाहिए")));
  X(68, 0, Wd(34, k("जो मेरी शरण में आता है", "उसकी रक्षा मैं करता हूँ"))); X(68, 0.55, F(34, 0.6, 0.55, 1.3, 1.6));
  X(69, 0, CH(10, "विभूति", 15), 10);
  X(70, 0, F(15, 0.47, 0.35, 1.3, 1.6, k("अर्जुन", "आपको कहाँ-कहाँ देखूँ?")));
  X(72, 0, Wd(15, k("पहाड़ों में हिमालय", "नदियों में गंगा"))); X(72, 0.5, I(15, [0.25, 0.4, 1.5], [0.75, 0.4, 1.5], k("पेड़ों में पीपल", "रोशनी में सूरज")));
  X(73, 0, F(15, 0.47, 0.3, 1.4, 1.6, k("अक्षरों में 'अ'", "मौसमों में वसंत", R(0.6, 0.3))));
  X(74, 0, Wd(35, k("छल करने वालों में", "जुआ मैं हूँ"))); X(74, 0.55, F(35, 0.6, 0.5, 1.4, 1.65, { fx: ["glow"], gp: [0.67, 0.6, 100] }));
  X(75, 0, F(15, 0.5, 0.4, 1.0, 1.3, k("जहाँ भी चरम है", "वहाँ कृष्ण की शक्ति", R(0.5, 0.2))));
  X(76, 0, CH(11, "विराट रूप", 26), 11);
  X(77, 0, F(16, 0.45, 0.35, 1.2, 1.5, k("अर्जुन", "असली रूप दिखाइए")));
  X(78, 0, F(43, 0.5, 0.4, 1.1, 1.4, k("कृष्ण ने दीं", "दिव्य आँखें")));
  X(79, 0, Wd(26, Object.assign(k("विराट रूप", "हज़ारों सूरज की रोशनी", { flash: 1 }), R(0.5, 0.15))));
  X(80, 0, F(26, 0.5, 0.3, 1.3, 1.6, k("अनगिनत मुख", "अनगिनत भुजाएँ")));
  X(81, 0, F(26, 0.5, 0.7, 1.4, 1.65, k("भीष्म · द्रोण · कर्ण", "काल के मुख की ओर")));
  X(82, 0, F(26, 0.5, 0.3, 1.5, 1.7, V("गीता 11.32", "कालोऽस्मि लोकक्षयकृत्प्रवृद्धो", "मैं काल हूँ। तुम सिर्फ़ निमित्त बनो", { fx: ["glow"], gp: [0.5, 0.2, 160] })));
  X(83, 0, F(16, 0.45, 0.35, 1.4, 1.65, k("अर्जुन काँप उठे", "बस प्रभु!")));
  X(84, 0, Wd(44, k("फिर से", "वही सौम्य रूप", R(0.6, 0.15))));
  X(85, 0, CH(12, "भक्ति", 17), 12);
  X(86, 0, Wd(36, k("साकार या निराकार?", "कौन बेहतर?")));
  X(87, 0, F(36, 0.5, 0.4, 1.3, 1.6, k("कृष्ण", "प्रेम का रास्ता आसान")));
  X(88, 0, Wd(17, k("कृष्ण को प्रिय", "ऐसा भक्त", { fx: ["petal"] }))); X(89, 0, F(17, 0.5, 0.35, 1.3, 1.6, k("जो किसी से", "नफ़रत नहीं करता", { fx: ["petal"] })));
  X(90, 0, F(17, 0.3, 0.4, 1.4, 1.65, k("सुख और दुख में", "एक जैसा", { fx: ["petal"] }))); X(91, 0, F(17, 0.5, 0.35, 1.5, 1.7, { fx: ["petal"] }));
  X(92, 0, CH(13, "खेत और किसान", 18), 13);
  X(93, 0, Wd(18, k("शरीर एक खेत", "आत्मा उसका किसान"))); X(94, 0, F(18, 0.2, 0.4, 1.4, 1.65, k("तुम शरीर नहीं", "तुम देखने वाले हो")));
  X(95, 0, F(18, 0.7, 0.3, 1.3, 1.6, k("एक सूरज", "सारी दुनिया रोशन", R(0.72, 0.18)))); X(96, 0, I(18, [0.5, 0.5, 1.4], [0.5, 0.5, 1.0], k("हर शरीर में", "एक ही आत्मा")));
  X(97, 0, CH(14, "तीन गुण", 37), 14);
  X(98, 0, Wd(37, k("तीन धागे", "सत्व · रज · तम")));
  X(99, 0, F(37, 0.72, 0.4, 1.3, 1.55, k("सत्व", "रोशनी · शांति · ज्ञान"))); X(100, 0, F(37, 0.68, 0.45, 1.4, 1.6, k("रज", "दौड़ · लालच"))); X(101, 0, F(37, 0.58, 0.4, 1.15, 1.35, k("तम", "आलस · अंधेरा")));
  X(102, 0, Wd(19, k("एक ही दिन में", "तीनों गुण"))); X(102, 0.24, F(19, 0.25, 0.45, 1.2, 1.35, k("सुबह की चाय", "सत्व", { spot: [0, 0.34] }))); X(102, 0.49, F(19, 0.5, 0.45, 1.2, 1.35, k("दोपहर की भागदौड़", "रज", { spot: [0.33, 0.67] }))); X(102, 0.7, F(19, 0.75, 0.45, 1.2, 1.35, k("रात 2 बजे फ़ोन", "तम", { spot: [0.66, 1] })));
  X(103, 0, F(37, 0.35, 0.35, 1.3, 1.55, k("सत्व भी", "एक बंधन"))); X(104, 0, F(37, 0.72, 0.45, 1.2, 1.45, k("तीनों के पार", "वही मुक्त", R(0.75, 0.4))));
  X(105, 0, CH(15, "उल्टा पेड़", 20), 15);
  X(106, 0, Wd(20, k("कृष्ण ने बताया", "एक अजीब पेड़"))); X(107, 0, F(20, 0.65, 0.3, 1.3, 1.55, k("जड़ें ऊपर", "शाखाएँ नीचे", R(0.65, 0.05))));
  X(108, 0, F(20, 0.68, 0.5, 1.35, 1.6, k("यही संसार", "पत्ते वेद हैं"))); X(109, 0, F(20, 0.3, 0.5, 1.35, 1.6, k("काटने की कुल्हाड़ी", "वैराग्य"))); X(110, 0, F(20, 0.32, 0.3, 1.3, 1.55, k("पेड़ के पार", "पुरुषोत्तम", R(0.3, 0.15))));
  X(111, 0, CH(16, "दो तरह के लोग", 21), 16);
  X(112, 0, Wd(21, k("दो स्वभाव", "दैवी और आसुरी"))); X(113, 0, F(21, 0.25, 0.4, 1.5, 1.7, k("दैवी", "निडरता · दया · सच")));
  X(114, 0, F(21, 0.78, 0.4, 1.5, 1.7, k("आसुरी", "घमंड · गुस्सा", { fx: ["emb"] }))); X(114, 0.5, F(21, 0.72, 0.55, 1.5, 1.7, k("आज ये पाया", "कल वो पाऊँगा", { fx: ["emb"] })));
  X(115, 0, F(21, 0.75, 0.3, 1.5, 1.7, k("नरक के तीन दरवाज़े", "काम · क्रोध · लोभ", { fx: ["emb"] })));
  X(116, 0, Wd(38, k("चिंता मत करो", "तुम दैवी स्वभाव के हो")));
  X(117, 0, CH(17, "श्रद्धा", 22), 17);
  X(118, 0, Wd(22, k("जैसी श्रद्धा", "वैसा इंसान")));
  X(119, 0, F(22, 0.2, 0.55, 1.6, 1.75, k("सात्विक", "ताज़ा · सादा"))); X(120, 0, F(22, 0.5, 0.5, 1.6, 1.75, k("राजसी", "तीखा · खट्टा", { fx: ["emb"] }))); X(121, 0, F(22, 0.8, 0.55, 1.6, 1.75, k("तामसी", "बासी · बचा हुआ")));
  X(122, 0, Wd(32, k("माँ के हाथ की दाल-रोटी", "या आधी रात का जंक"))); X(122, 0.5, F(32, 0.32, 0.4, 1.4, 1.65, k("गीता ने बताया", "5000 साल पहले")));
  X(123, 0, F(14, 0.5, 0.4, 1.2, 1.5, k("सबसे ऊँचा दान", "जो बदले में कुछ न चाहे")));
  X(124, 0, CH(18, "मोक्ष", 23), 18);
  X(125, 0, Wd(41, k("आख़िरी अध्याय", "सब कुछ एक साथ"))); X(126, 0, F(41, 0.62, 0.35, 1.3, 1.6, k("असली त्याग", "फल का मोह छोड़ो")));
  X(127, 0, Wd(23, k("गीता का", "सबसे बड़ा वचन", R(0.6, 0.15))));
  X(128, 0, F(23, 0.55, 0.38, 1.2, 1.45, V("गीता 18.66", "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज", "सब छोड़कर मेरी शरण में आ जाओ")));
  X(129, 0, F(23, 0.6, 0.3, 1.3, 1.55, k("मैं तुम्हें", "हर पाप से मुक्त करूँगा")));
  X(130, 0, Wd(38, k("भगवान ने", "आदेश नहीं दिया"))); X(131, 0, F(38, 0.3, 0.35, 1.3, 1.6, k("सोचो", "फिर जो चाहो, करो")));
  X(132, 0, Wd(45, k("कृष्ण का सवाल", "क्या मोह मिटा?"))); X(133, 0, F(45, 0.35, 0.38, 1.4, 1.65, k("अब वो वाक्य", "जिसके लिए गीता कही गई")));
  X(134, 0, Wd(24, k("अर्जुन उठे", "गांडीव उठाया", B)));
  X(135, 0, F(24, 0.35, 0.3, 1.3, 1.55, V("गीता 18.73", "नष्टो मोहः स्मृतिर्लब्धा", "मेरा मोह नष्ट हो गया", R(0.6, 0.1))));
  X(136, 0, F(24, 0.45, 0.38, 1.15, 1.4, k("अर्जुन", "अब वही करूँगा जो आप कहेंगे", B))); X(136, 0.5, F(46, 0.42, 0.35, 1.2, 1.45, B));
  X(137, 0, F(1, 0.45, 0.38, 1.3, 1.6, k("संजय ने", "धृतराष्ट्र से कहा")));
  X(138, 0, Wd(46, Object.assign(V("गीता 18.78", "यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः", "जहाँ कृष्ण और अर्जुन हैं, वहीं जीत है"), R(0.45, 0.2))));
  // ---------- ending: the lotus again, all 18 petals lit
  X(139, 0, GFIELD({ side: 1, cam: [[72, 6, -29, 0, 6, -29, 40], [105, 12, -29, 0, 6, -29, 40]] }));
  X(140, 0, MAND({ lit: 18, y: H * 0.68, R: 150, ui: { title: `<div class="sub">कर्म करो · फल छोड़ो</div><div class="rule"><i></i><b>✦</b><i></i></div><div class="ga">भरोसा रखो</div>`, hook: 1, nocap: 1 } }));
  X(141, 0, MAND({ lit: 18, y: H * 0.7, R: 140, ui: { title: `<div class="sub">आपका पसंदीदा अध्याय कौन सा?</div><div class="rule"><i></i><b>✦</b><i></i></div><div class="ga">कमेंट करें</div><div class="q2">सब्सक्राइब करें 🔔</div>`, hook: 1, nocap: 1 } }));
  // boxes that must be read (fact, place, mystery, gold word) live on a global layer: long holds, across cuts, one per corner at a time
  const G = (i, f, o) => GOV.push(Object.assign({}, o, { at: A(i, f) + (o.at || 0) }));
  GOV.push({ k: "ask", pos: "tr", title: "आख़िरी वाक्य?", body: "अंत में", bodyT: WTN(6, 2, 8), T: WTN(6, 1, 2), dur: AN(7) - WTN(6, 1, 2) - 0.1 });
  GOV.push({ k: "stamp", txt: "हर ज़िंदगी में एक कुरुक्षेत्र", x: 300, y: 120, size: 40, T: WTN(18, 3, 0), dur: 3.3 });
  L.sort((a, b) => a[0] - b[0]); SHOTS = L; DUR = TL.duration + 2.5;
  // day of each shot: the last day card so far
  let d = 0; SHOTS.forEach(s => { if (s[2]) d = s[2]; s[3] = d; });
  // captions: 2-3 words at a time, the spoken word in gold (as in the Jyotirlinga video)
  P.forEach(p => p.subs.forEach(s => { const w = s.text.split(/\s+/), tm = s.words; let g = [];
    const flush = () => { if (g.length) CAPS.push({ w: g.map(i => w[i]), t: g.map(i => tm[i]) }); g = []; };
    w.forEach((x, i) => { g.push(i); const left = w.length - 1 - i; if (g.length === 3 && left !== 1 || g.length === 2 && left === 2 || /[…,।?!]$/.test(x) && g.length >= 2 && left !== 1 || left === 0) flush(); }); flush(); }));
  CAPS.forEach((cp, i) => { const nx = CAPS[i + 1], last = cp.t[cp.t.length - 1]; cp.a = cp.t[0]; cp.b = nx && nx.a - last < 1.2 ? nx.a : last + 0.75; });
  window.DURATION = DUR; window.SHOTS = SHOTS;
}
function capAt(t) { const cp = CAPS.find(x => t >= x.a - 0.05 && t < x.b); if (!cp) return ""; let on = 0; cp.t.forEach((x, i) => { if (t >= x - 0.02) on = i; });
  return cp.w.map((w, i) => { w = w.replace(/[।,]$/, "").replace(/[“”"]/g, ""); return i === on ? `<b>${w}</b>` : w; }).join(" "); }

// ================================================================ render
const buf = document.createElement("canvas"); buf.width = 1920; buf.height = 1080; const bg = buf.getContext("2d");
const XF = 0.4;
function drawShot(i, t) { const s = SHOTS[i], nx = SHOTS[i + 1], dur = (nx ? nx[0] : DUR) - s[0], lt = t - s[0];
  c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.filter = "none"; c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  const r = s[1](lt, clamp(lt / dur), dur) || {}; r._kba = clamp(Math.min((lt - 0.5) / 0.5, (dur - lt) / 0.4)); return r; }
function render(t) { NOW = t;
  let i = 0; for (let j = 0; j < SHOTS.length; j++) if (t >= SHOTS[j][0]) i = j;
  const lt = t - SHOTS[i][0]; let o;
  if (i > 0 && lt < XF) { drawShot(i - 1, t); bg.setTransform(1, 0, 0, 1, 0, 0); bg.clearRect(0, 0, 1920, 1080); bg.drawImage(cv, 0, 0);
    o = drawShot(i, t); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1 - ease(lt / XF); c.drawImage(buf, 0, 0); c.globalAlpha = 1; }
  else o = drawShot(i, t);
  c.save(); c.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); OV(GOV, t, null); c.restore();
  const day = SHOTS[i][3];
  ui({ kb: Q.get("kb") === "0" ? null : o.kb, kba: o._kba, day: o.count ? day : 0, sub: o.sub, card: o.card, cap: o.nocap || !Q.get("cap") ? "" : capAt(t), title: o.title || "", daycard: o.daycard, tags: o.tags || "", t, miniOn: day && !o.title && !o.daycard ? 1 : 0, miniDay: day });
  const NM = ["", "अर्जुन का विषाद", "आत्मा का ज्ञान", "कर्म योग", "ज्ञान और अवतार", "संन्यास या कर्म?", "मन को जीतना", "सब कुछ मुझमें", "आख़िरी पल", "सबसे गुप्त ज्ञान", "विभूति", "विराट रूप", "भक्ति", "खेत और किसान", "तीन गुण", "उल्टा पेड़", "दो तरह के लोग", "श्रद्धा", "मोक्ष"];
  $("chp").innerHTML = 0 ? `<b>अध्याय ${day}</b> · ${NM[day]}` : "";
  $("shl").innerHTML = o.shl ? `<span class="vt">${o.shl[0]}</span><div class="sk">${o.shl[1]}</div><div class="mn">${o.shl[2]}</div>` : ""; $("shl").style.opacity = o.shl ? Math.min(1, lt * 2.5) : 0;
  $("daycard").style.opacity = o.daycard ? Math.min(1, lt * 4) : 0;
  const tl = $("title"); tl.classList.toggle("hk", !!o.hook); if (o.hook) { tl.style.setProperty("--sh", (((lt * 0.5) % 1.4) * 140 - 60) + "%"); tl.style.setProperty("--gl", (6 + 6 * Math.sin(lt * 3)) + "px"); }
  $("stamp").innerHTML = o.stamp ? `<span>${o.stamp}</span>` : ""; }
window.render = render;
window.READY = Promise.all([document.fonts.ready, loadImgs, loadTL, loadMap, loadO2N.then(j => O2N = j), window.GGLOBE ? GGLOBE.ready : 0, window.GLIVE ? GLIVE.ready : 0]).then(build);
})();

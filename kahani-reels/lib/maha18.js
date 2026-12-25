// Mahabharata: all 18 days (YouTube 16:9, about 18 min). Engine + director for mahabharata-18days.html.
// Shot kinds: I() the owner's AI images with a Ken Burns move and light effects; M() the war-table map of a day (formations, beacons,
// ground arrows, lamps); DAY() the day card; HOST() the two hosts at sunrise; DUSK() a field at dusk with named lamps; GRID() the 18 days;
// SAGE() Jayadratha's father; SURV() the ten survivors. All times come from the voice timeline: A(i) = paragraph i, A(i, f) = a fraction into it.
(() => {
const Q = new URLSearchParams(location.search);
if (Q.get("clean")) document.getElementById("stage").classList.add("clean");
const IMG = {};
const HD = new URLSearchParams(location.search).get("hd") || "a";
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
const loadImgs = Promise.all(Array.from({ length: 31 }, (_, i) => { const im = new Image(); IMG[i + 1] = im; im.src = `assets/mahabharata/ai/${String(i + 1).padStart(2, "0")}.jpg`; return im.decode().catch(() => 0); }));
let TL = null;
const loadTL = fetch("voiceover/mahabharata-18days/mahabharata-18days-timeline.json").then(r => r.json()).then(j => TL = j);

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
const MOOD = { day: { top: "#1650c0", mid: "#4f9ae8", low: "#bfe0f6", sunR: 14, daylight: 1 }, dusk: { top: "#2a1a3a", mid: "#9a3a2a", low: "#f09050", sunR: 20 }, night: { top: "#060a1a", mid: "#16203a", low: "#3a3a5a", sunR: 0 } };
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
function view(n, a, b, u) { const im = IMG[n], iw = im.naturalWidth || 1672, ih = im.naturalHeight || 941, z = 1 + (lerp(a[2], b[2], u) - 1) * 0.6, vw = iw / z, vh = vw * H / W;
  const x = clamp(lerp(a[0], b[0], u) * iw - vw / 2, 0, iw - vw), y = clamp(lerp(a[1], b[1], u) * ih - vh / 2, 0, ih - vh); return { im, x, y, vw, vh, iw, ih }; }
const sp = (v, fx, fy) => [(fx * v.iw - v.x) / v.vw * W, (fy * v.ih - v.y) / v.vh * H];
const FX = {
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
function I(n, a, b, o = {}) { return (lt, u) => {
  const v = view(n, a, b, u), sh = o.shake ? Math.max(0, 1 - lt / 0.7) * 6 : 0; c.save(); if (o.mem) c.filter = "sepia(.85) brightness(.82) contrast(1.05)"; else if (o.night) c.filter = "brightness(.72) saturate(.8)";
  c.drawImage(v.im, v.x, v.y, v.vw, v.vh, Math.sin(lt * 70) * sh - sh, Math.cos(lt * 53) * sh - sh, W + 2 * sh, H + 2 * sh); c.restore();
  if (o.night) nightGrade(0.35); if (o.dusk) duskGrade(0.35); if (o.dim) { c.fillStyle = `rgba(10,4,2,${o.dim * ease(u)})`; c.fillRect(0, 0, W, H); }
  (o.fx || []).forEach(f => FX[f](lt, v, o, u));
  if (o.flash) { const k = Math.max(0, 1 - lt / 0.35); if (k > 0) { c.fillStyle = `rgba(255,250,235,${k * 0.85})`; c.fillRect(0, 0, W, H); } }
  const g = c.createLinearGradient(0, H * 0.7, 0, H); g.addColorStop(0, "rgba(20,8,2,0)"); g.addColorStop(1, "rgba(20,8,2,.55)"); c.fillStyle = g; c.fillRect(0, H * 0.7, W, H * 0.3);
  const vg = c.createRadialGradient(W / 2, H * 0.48, H * 0.35, W / 2, H * 0.5, H * 0.85); vg.addColorStop(0, "rgba(30,10,2,0)"); vg.addColorStop(1, "rgba(30,10,2,.45)"); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  return { card: o.card ? `<i>${o.card[0]}</i><br>${o.card[1]}` : "", tags: o.mem ? `<div class="tg memo" style="left:${W - 80}px;top:60px">याद</div>` : "", title: o.title || "", nocap: o.nocap }; }; }

// ================================================================ the director
let SHOTS = [], DUR = 10, CAPS = [];
function build() {
  const P = TL.paras, S = i => P[i].start, E = i => P[i].end;
  const A = (i, f = 0) => f ? S(i) + (E(i) - S(i)) * f : Math.max(0, S(i) - 0.15);
  const L = []; const X = (i, f, fn, day) => L.push([typeof i === "number" ? A(i, f) : i, fn, day]);
  const C = (a, b) => [a, b];
  // ---------- opening: the topic, then brothers, guru, God as charioteer
  const WT = (i, k, w) => P[i].subs[k].words[w], OPEN = window.MOPEN && Q.get("open") !== "0";
  if (OPEN) X(0, 0, MOPEN.GLOBEMAP({ globeOnly: S(1) - 0.1, from: [30, 20], lat: 22, ui: { title: HOOKS[HD] || HOOKS.o, hook: 1, nocap: 1 } }));
  else X(0, 0, HOST({ cam: [[0, 15, 30, 0, 3, -40], [0, 17, 27, 0, 3, -40]], ui: { title: HOOKS[HD] || HOOKS.o, hook: 1, nocap: 1 } }));
  X(1, 0, I(19, [0.5, 0.45, 1.15], [0.5, 0.4, 1.35], { fx: ["dust"], card: ["भाई बनाम भाई", "भीम · दुर्योधन"] }));
  X(2, 0, I(21, [0.5, 0.4, 1.1], [0.55, 0.35, 1.3], { fx: ["dust"], card: ["शिष्य बनाम गुरु", "अर्जुन · भीष्म"] }));
  X(3, 0, I(18, [0.2, 0.25, 2.2], [0.18, 0.22, 2.6], { fx: ["spark"], card: ["सारथी", "श्रीकृष्ण"] }));
  X(4, 0, GRID({}));
  X(5, 0, M(3, { cam: "wide", fl: { k: [0, -34], p: [-21, 10] } }), 0);
  X(5, 0.55, I(4, [0.5, 0.4, 1.1], [0.5, 0.3, 1.35], { fx: ["spark"] }));
  // the Bharat map zooms to Kurukshetra (kept in frame), then both capitals send their armies to it
  if (OPEN) { const t0 = WT(5, 3, 1) - 0.1, rel = t => t - t0; L.push([t0, MOPEN.MAPV({ cam: [[80.5, 24, 33], [77.3, 29.1, 7]], camT: rel(WT(6, 0, 0)) - 0.1, anchor: "K",
    pins: [{ id: "K", at: rel(WT(6, 0, 0)) - 0.2 }, { id: "H", at: rel(WT(6, 0, 0)) + 0.3 }, { id: "I", at: rel(WT(6, 0, 0)) + 0.55 }], lines: [["H", "K", rel(WT(6, 0, 0)) + 0.5, 0.9], ["I", "K", rel(WT(6, 0, 0)) + 0.75, 0.9]],
    ui: { card: "<i>युद्ध का मैदान</i><br>कुरुक्षेत्र, हरियाणा" } })]); L.push([WT(6, 1, 0) - 0.1, HOST({ cam: [[-8, 24, 4, 0, 0, -56], [6, 22, 0, 0, 0, -56]], tags: [[0, -62, 10, "कौरव<small>11 अक्षौहिणी</small>", "big k"]] })]);
  } else X(6, 0, HOST({ cam: [[-8, 24, 4, 0, 0, -56], [6, 22, 0, 0, 0, -56]], tags: [[0, -62, 10, "कौरव<small>11 अक्षौहिणी</small>", "big k"]] }));
  X(7, 0, HOST({ cam: [[8, 26, 22, 0, 0, -26], [-4, 24, 20, 0, 0, -26]], tags: [[0, -14, 4, "पांडव<small>सिर्फ़ 7 अक्षौहिणी</small>", "big p"]] }));
  X(8, 0, I(21, [0.78, 0.35, 2.2], [0.78, 0.3, 2.5], { fx: ["dust"], card: ["कौरव सेनापति", "पितामह भीष्म"] }));
  X(9, 0, HOST({ cam: [[4, 20, 18, 0, 0, -22], [0, 19, 16, 0, 0, -22]], beacons: [{ x: 0, z: -12, c: "p", label: "धृष्टद्युम्न<small>पांडव सेनापति</small>", h: 7 }] }));
  X(10, 0, I(1, [0.22, 0.55, 1.9], [0.2, 0.55, 2.2], { fx: ["dust"], card: ["युद्ध से ठीक पहले", "अर्जुन"] }));
  X(11, 0, HOST({ cam: [[0, 22, 14, 0, 0, -50], [0, 20, 10, 0, 0, -50]], beacons: [{ x: -14, z: -40, c: "k", label: "गुरु द्रोण", at: 0.05 }, { x: 0, z: -42, c: "k", label: "पितामह भीष्म", at: 0.3 }, { x: 14, z: -40, c: "k", label: "भाई", at: 0.6 }] }));
  X(12, 0, I(1, [0.5, 0.5, 1.0], [0.52, 0.36, 1.45], { fx: ["rays", "spark"], rp: [0.75, 0.2], card: ["भगवद गीता", "श्रीकृष्ण · अर्जुन"] }));
  X(13, 0, I(31, [0.5, 0.4, 1.25], [0.5, 0.35, 1.45], { fx: ["spark", "rays"], rp: [0.5, 0.15], flash: 1, card: ["विराट रूप", "श्रीकृष्ण"] }));
  X(14, 0, I(31, [0.5, 0.25, 1.8], [0.5, 0.3, 2.1], { fx: ["spark"] }));
  X(14, 0.5, I(31, [0.5, 0.55, 2.0], [0.5, 0.5, 1.6], { fx: ["spark", "glow"], gp: [0.5, 0.5, 160] }));
  X(15, 0, I(31, [0.5, 0.85, 2.4], [0.5, 0.8, 2.0], { fx: ["spark"], card: ["अर्जुन ने देखा", "विराट रूप"] }));
  X(15, 0.5, I(31, [0.5, 0.48, 1.6], [0.5, 0.5, 2.2], { fx: ["glow", "spark"], gp: [0.5, 0.5, 200], gc: "255,200,120" }));
  X(16, 0, I(31, [0.5, 0.2, 2.6], [0.5, 0.2, 3.0], { fx: ["spark", "rays"], rp: [0.5, 0.12] }));
  X(17, 0, HOST({ shake: 1, march: 1, cam: [[0, 15, 30, 0, 3, -40], [0, 13, 24, 0, 3, -40]] }));
  // ---------- day 1
  X(18, 0, DAY(1), 1);
  X(19, 0, M(1, { cam: "k", tags: [[0, -38, 4, "पक्षी व्यूह<small>भीष्म</small>"]] }), 1);
  X(20, 0, M(1, { cam: "wide", tags: [[0, -38, 4, "पक्षी व्यूह"], [-12, 14, 2, "वज्र व्यूह<small>अर्जुन</small>", "big p"]], beacons: [{ x: 0, z: 1.5, c: "p", label: "भीम", at: 0.45 }] }), 1);
  X(21, 0, M(1, { cam: "pk", beacons: [{ x: 0, z: -10, to: [3, 8], c: "k", label: "भीष्म" }], arrows: [{ from: [0, -8], to: [3, 8], c: "k", at: [0.05, 0.6] }] }), 1);
  X(22, 0, I(2, [0.4, 0.4, 1.4], [0.55, 0.35, 1.6], { fx: ["dust"], card: ["16 साल का", "अभिमन्यु"] }));
  X(22, 0.55, I(2, [0.62, 0.2, 2.4], [0.62, 0.25, 2.0], { fx: ["dust"], card: ["भीष्म का", "ताड़ वाला झंडा"] }));
  X(23, 0, DUSK({ lamps: [[-1.6, -6, 0.55, "उत्तर"], [1.6, -6, 0.75, "श्वेत"]], ui: { card: `<i>दिन 1 की शाम</i><br>विराट के दो बेटे` } }), 1);
  X(24, 0, M(1, { cam: [[-6, 19, 44, 0, 0, -14, 46], [-8, 23, 50, 0, 0, -14, 46]], mood: "dusk", tags: [[0, -20, 6, "दिन 1 · कौरवों के नाम", "big k", 0.2]] }), 1);
  // ---------- day 2
  X(25, 0, DAY(2), 2);
  X(26, 0, M(2, { cam: "p", tags: [[0, 20, 2, "क्रौंच व्यूह<small>धृष्टद्युम्न</small>", "big p"]] }), 2);
  X(27, 0, I(21, [0.5, 0.45, 1.05], [0.5, 0.4, 1.25], { fx: ["dust", "glow"], gp: [0.5, 0.3, 90], card: ["आमने-सामने", "अर्जुन · भीष्म"] }));
  X(28, 0, I(3, [0.65, 0.45, 1.6], [0.6, 0.45, 1.9], { fx: ["dust"], card: ["कलिंग की सेना", "हाथियों की दीवार"] }));
  X(29, 0, I(3, [0.3, 0.35, 1.9], [0.25, 0.3, 2.3], { fx: ["dust"], shake: 1, card: ["गदा लेकर", "भीम"] }));
  X(30, 0, I(3, [0.5, 0.45, 1.5], [0.5, 0.5, 1.05], { fx: ["dust"], card: ["कलिंग राज", "श्रुतायु"] }));
  X(31, 0, M(2, { cam: [[-6, 19, 44, 0, 0, -14, 46], [-8, 23, 50, 0, 0, -14, 46]], mood: "dusk", tags: [[0, 0, 6, "दिन 2 · पांडवों के नाम", "big p", 0.2]] }), 2);
  // ---------- day 3
  X(32, 0, DAY(3), 3);
  X(33, 0, M(3, { cam: "wide", fl: { k: [0, -34], p: [-21, 10] } }), 3);
  X(34, 0, M(3, { cam: "kc", beacons: [{ x: 0, z: -14, c: "k", label: "दुर्योधन", flick: 1 }], arrows: [{ from: [0, 6], to: [0, -13], c: "p", at: [0.05, 0.35] }] }), 3);
  X(35, 0, M(3, { cam: "wide", kdz: [0, -16, 0.1, 0.95], tags: [[0, -30, 5, "कौरव सेना भागी", "big k", 0.3]] }), 3);
  X(36, 0, I(21, [0.8, 0.35, 2.6], [0.8, 0.3, 3.0], { fx: ["dust"], card: ["दुर्योधन का ताना", "“आप पांडवों से प्रेम करते हैं”"] }));
  X(37, 0, I(21, [0.75, 0.4, 1.8], [0.78, 0.35, 2.3], { fx: ["emb"], dusk: 1, card: ["दिन 3", "भीष्म आग बन गए"] }));
  X(38, 0, I(21, [0.22, 0.38, 2.1], [0.2, 0.33, 2.5], { fx: ["dust"] }));
  X(39, 0, I(4, [0.5, 0.5, 1.0], [0.5, 0.45, 1.2], { fx: ["dust", "spark"], card: ["कसम तोड़ी", "श्रीकृष्ण"] }));
  X(40, 0, I(4, [0.45, 0.2, 2.2], [0.6, 0.25, 1.8], { fx: ["glow", "spark"], gp: [0.48, 0.06, 90] }));
  X(41, 0, I(4, [0.85, 0.35, 2.4], [0.86, 0.3, 2.8], { fx: ["dust"], card: ["भीष्म", "“आइए प्रभु”"] }));
  X(42, 0, I(4, [0.35, 0.45, 1.45], [0.35, 0.42, 1.7], { fx: ["dust"] }));
  X(43, 0, I(21, [0.25, 0.4, 1.7], [0.3, 0.35, 2.0], { fx: ["dust"], card: ["अर्जुन का वचन", "पूरी ताकत से"] }));
  // ---------- day 4
  X(44, 0, DAY(4), 4);
  X(45, 0, I(3, [0.3, 0.3, 2.1], [0.27, 0.28, 2.5], { fx: ["dust"], card: ["दिन 4", "भीम का दिन"] }));
  X(46, 0, M(4, { cam: "kc", lamps: [{ pos: Array.from({ length: 8 }, (_, i) => [-10.5 + i * 3, -9]), off: Array.from({ length: 8 }, (_, i) => 0.12 + i * 0.09), count: [0, -14], labels: [] }], tags: [[0, -20, 5, "दुर्योधन के भाई", "big k"]] }), 4);
  X(47, 0, M(4, { cam: "p", beacons: [{ x: 0, z: 2, c: "p", label: "भीम", flick: 1 }], arrows: [{ from: [0, -8], to: [0, 1.5], c: "k", at: [0, 0.3] }] }), 4);
  X(48, 0, I(5, [0.45, 0.4, 1.1], [0.45, 0.3, 1.45], { fx: ["mist", "dust"], flash: 1, card: ["भीम का बेटा", "घटोत्कच"] }));
  X(49, 0, I(5, [0.5, 0.75, 1.9], [0.45, 0.7, 2.2], { fx: ["mist"] }));
  X(50, 0, I(6, [0.8, 0.4, 2.0], [0.8, 0.35, 2.3], { fx: ["dust"], night: 1, card: ["उस रात", "दुर्योधन का सवाल"] }));
  X(51, 0, I(6, [0.47, 0.4, 2.0], [0.47, 0.35, 2.5], { fx: ["glow", "spark"], gp: [0.47, 0.3, 110] }));
  // ---------- day 5
  X(52, 0, DAY(5), 5);
  X(53, 0, M(5, { cam: "k", tags: [[0, -40, 4, "मकर व्यूह<small>मगरमच्छ</small>"]] }), 5);
  X(54, 0, M(5, { cam: "p", tags: [[0, -40, 4, "मकर व्यूह"], [0, 22, 2, "श्येन व्यूह<small>बाज़</small>", "big p"]] }), 5);
  X(55, 0, I(22, [0.5, 0.5, 1.05], [0.45, 0.45, 1.25], { fx: ["dust"], card: ["दिन 5", "सात्यकि"] }));
  X(56, 0, DUSK({ count: "N बेटे", lamps: Array.from({ length: 10 }, (_, i) => [-3.6 + i * 0.8, -6 - (i % 2) * 0.6, 0.1 + i * 0.075]), ui: { card: `<i>भूरिश्रवा</i><br>सात्यकि के दस बेटे` } }), 5);
  X(57, 0, I(22, [0.25, 0.35, 2.0], [0.22, 0.32, 2.4], { fx: ["dust"] }));
  X(58, 0, I(22, [0.72, 0.22, 2.4], [0.72, 0.2, 2.8], { fx: ["dust"], card: ["दुश्मनी", "सात्यकि · भूरिश्रवा"] }));
  // ---------- day 6
  X(59, 0, DAY(6), 6);
  X(60, 0, M(6, { cam: "wide", fl: { k: [0, -38], p: [-14, 20] } }), 6);
  X(61, 0, M(6, { cam: "kc", beacons: [{ x: 0, z: 2, to: [0, -18], c: "p", label: "भीम", mv: [0.05, 0.85] }] }), 6);
  X(62, 0, M(6, { cam: "wide", beacons: [{ x: 6, z: 4, c: "p", label: "धृष्टद्युम्न" }], haze: [{ x: 0, z: -22, r: 26, c: "v", at: [0.45, 1], a: 0.7 }], tags: [[-14, -38, 6, "प्रमोहन अस्त्र", "big", 0.45]] }), 6);
  X(63, 0, M(6, { cam: "kc", haze: [{ x: 0, z: -22, r: 22, c: "v", at: [0, 0.2], a: 0.85 }], tags: [[0, -30, 5, "कौरव बेहोश", "big k"]] }), 6);
  X(64, 0, M(6, { cam: "kc", haze: [{ x: 0, z: -22, r: 22, c: "v", at: [0, 0.01], a: 0.85, out: 0.4 }, { x: 0, z: -30, r: 30, c: "g", at: [0.3, 0.7], a: 0.6 }], beacons: [{ x: 0, z: -34, c: "g", label: "द्रोण", at: 0.1 }], tags: [[10, -34, 6, "प्रज्ञा अस्त्र", "big", 0.35]] }), 6);
  X(65, 0, I(19, [0.65, 0.35, 1.6], [0.6, 0.35, 1.9], { fx: ["dust"], card: ["दिन 6", "दुर्योधन फिर हारा"] }));
  // ---------- day 7
  X(66, 0, DAY(7), 7);
  X(67, 0, M(7, { cam: "kc", tags: [[0, -38, 4, "मंडल व्यूह<small>गोल किला</small>"]] }), 7);
  X(68, 0, M(7, { cam: "wide", fl: { k: [0, -38], p: [-12, 14] } }), 7);
  X(69, 0, DUSK({ lamps: [[-2, -6, -1, "उत्तर"], [0, -6, -1, "श्वेत"], [2, -6, 0.55, "शंख"]], ui: { card: `<i>द्रोण के हाथों</i><br>विराट का तीसरा बेटा` } }), 7);
  X(70, 0, DUSK({ cam: [[0.5, 3, 6.5, 0, 1.4, -30], [0.5, 4, 9, 0, 1.4, -30]], lamps: [[-2, -6, -1, "उत्तर"], [0, -6, -1, "श्वेत"], [2, -6, -1, "शंख"]], ui: { card: `<i>सात दिन में</i><br>विराट के तीनों बेटे` } }), 7);
  // ---------- day 8
  X(71, 0, DAY(8), 8);
  X(72, 0, M(8, { cam: "k", tags: [[0, -40, 4, "कूर्म व्यूह<small>कछुआ</small>"]] }), 8);
  X(73, 0, I(23, [0.5, 0.4, 1.1], [0.48, 0.35, 1.4], { fx: ["dust"], card: ["अर्जुन का बेटा", "इरावान"] }));
  X(74, 0, I(23, [0.75, 0.3, 1.8], [0.8, 0.25, 2.1], { fx: ["mist"], card: ["राक्षस", "अलंबुष"] }));
  X(75, 0, I(5, [0.42, 0.3, 1.9], [0.45, 0.25, 2.4], { fx: ["mist", "emb"], card: ["गुस्से में", "घटोत्कच"] }));
  X(76, 0, M(8, { cam: "kc", lamps: [{ pos: Array.from({ length: 8 }, (_, i) => [-10.5 + i * 3, -9]), off: Array.from({ length: 8 }, (_, i) => 0.1 + i * 0.09), count: [0, -14], base: 8 }], tags: [[0, -20, 5, "दुर्योधन के भाई", "big k"]] }), 8);
  // ---------- day 9
  X(77, 0, DAY(9), 9);
  X(78, 0, M(9, { cam: "kc", tags: [[0, -40, 4, "सर्वतोभद्र व्यूह<small>हर तरफ़ से बंद</small>"]] }), 9);
  X(79, 0, M(9, { cam: "p", rain: [0.05, 0.95], beacons: [{ x: 0, z: -10, to: [0, 6], c: "k", label: "भीष्म" }] }), 9);
  X(80, 0, I(4, [0.55, 0.4, 1.6], [0.6, 0.35, 1.9], { fx: ["spark"], card: ["फिर एक बार", "श्रीकृष्ण"] }));
  X(81, 0, I(4, [0.25, 0.55, 1.7], [0.22, 0.5, 2.0], { fx: ["dust"] }));
  X(82, 0, I(6, [0.5, 0.5, 1.0], [0.5, 0.45, 1.2], { fx: ["dust"], night: 1, card: ["दिन 9 की रात", "भीष्म का शिविर"] }));
  X(83, 0, I(6, [0.22, 0.45, 2.0], [0.25, 0.4, 2.3], { fx: ["dust"], night: 1, card: ["युधिष्ठिर", "“आपको कैसे हराएँ?”"] }));
  X(84, 0, I(6, [0.8, 0.32, 1.9], [0.82, 0.3, 2.3], { fx: ["dust"], night: 1 }));
  X(85, 0, I(6, [0.82, 0.26, 2.4], [0.83, 0.24, 2.8], { night: 1, fx: ["glow"], gp: [0.9, 0.7, 80] }));
  X(86, 0, I(7, [0.38, 0.4, 2.0], [0.36, 0.35, 2.4], { fx: ["dust"], card: ["भीष्म का रहस्य", "शिखंडी"] }));
  // ---------- day 10
  X(87, 0, DAY(10), 10);
  X(88, 0, I(7, [0.5, 0.5, 1.0], [0.45, 0.45, 1.2], { fx: ["dust"], card: ["अर्जुन के आगे", "शिखंडी"] }));
  X(89, 0, I(7, [0.8, 0.35, 2.2], [0.8, 0.32, 2.6], { fx: ["dust"] }));
  X(90, 0, I(7, [0.3, 0.35, 1.6], [0.45, 0.3, 1.8], { fx: ["arrows"] }));
  X(91, 0, I(7, [0.78, 0.3, 2.6], [0.8, 0.28, 3.0], { fx: ["arrows"], card: ["भीष्म", "“ये मेरे अर्जुन के बाण हैं”"] }));
  X(92, 0, I(8, [0.5, 0.5, 1.0], [0.55, 0.45, 1.15], { fx: ["dust"], shake: 1, card: ["दिन 10", "भीष्म गिरे"] }));
  X(93, 0, I(8, [0.55, 0.5, 1.6], [0.75, 0.45, 1.8], { fx: ["dust"], card: ["बाणों की", "शय्या"] }));
  X(94, 0, I(8, [0.78, 0.3, 2.2], [0.8, 0.25, 2.5], { fx: ["rays"], rp: [0.82, 0.08], card: ["वरदान", "इच्छा-मृत्यु"] }));
  X(95, 0, I(8, [0.65, 0.2, 2.0], [0.75, 0.15, 2.3], { fx: ["rays"], rp: [0.82, 0.08], card: ["इंतज़ार", "सूर्य उत्तरायण का"] }));
  X(96, 0, I(8, [0.82, 0.42, 2.6], [0.85, 0.4, 3.0], { fx: ["dust"], card: ["तीन बाणों का", "तकिया"] }));
  X(97, 0, I(8, [0.28, 0.6, 2.0], [0.3, 0.55, 2.4], { fx: ["spark"], card: ["धरती से", "गंगा की धारा"] }));
  X(98, 0, I(8, [0.55, 0.45, 1.5], [0.5, 0.5, 1.0], { dusk: 1, fx: ["dust"] }));
  // ---------- day 11
  X(99, 0, DAY(11), 11);
  X(100, 0, I(24, [0.25, 0.35, 2.0], [0.22, 0.32, 2.4], { fx: ["dust"], card: ["नए सेनापति", "गुरु द्रोणाचार्य"] }));
  X(101, 0, M(11, { cam: "kc", beacons: [{ x: 0, z: -34, to: [0, -14], c: "g", label: "कर्ण<small>पहली बार युद्ध में</small>", mv: [0.05, 0.9] }] }), 11);
  X(102, 0, I(14, [0.38, 0.4, 2.1], [0.36, 0.35, 2.5], { fx: ["dust"], card: ["दुर्योधन की माँग", "युधिष्ठिर ज़िंदा"] }));
  X(103, 0, I(29, [0.55, 0.65, 2.0], [0.55, 0.6, 2.4], { fx: ["dust"], card: ["यानी फिर से", "जुआ · वनवास"] }));
  X(104, 0, M(11, { cam: "k", tags: [[0, -32, 4, "शकट व्यूह<small>बैलगाड़ी</small>"]] }), 11);
  X(105, 0, M(11, { cam: "pk", beacons: [{ x: 0, z: -6, to: [0, 6], c: "k", label: "द्रोण", mv: [0, 0.5] }, { x: 0, z: 12, c: "p", label: "युधिष्ठिर" }, { x: 8, z: 14, to: [6.5, 9], c: "p", label: "अर्जुन", at: 0.45, mv: [0.45, 0.8] }] }), 11);
  X(106, 0, M(11, { cam: [[4, 12, 28, 0, 1, -10], [3, 11, 25, 0, 1, -10]], beacons: [{ x: 0, z: 6, c: "k", label: "द्रोण" }, { x: 0, z: 12, c: "p" }, { x: 1.5, z: 8, c: "p", label: "अर्जुन" }], stamp: ["योजना फेल", 0.1] }), 11);
  // ---------- day 12
  X(107, 0, DAY(12), 12);
  X(108, 0, I(24, [0.5, 0.5, 1.0], [0.45, 0.45, 1.2], { fx: ["dust"], card: ["दिन 12", "बड़ी योजना"] }));
  X(109, 0, M(12, { cam: "k", lamps: [{ pos: Array.from({ length: 9 }, (_, i) => [-16 + i * 4, -8]), off: Array(9).fill(2) }], tags: [[0, -14, 4, "त्रिगर्त योद्धा<small>मारेंगे या मरेंगे</small>", "big k"]] }), 12);
  X(110, 0, M(12, { cam: "kc", lamps: [{ pos: Array.from({ length: 9 }, (_, i) => [-16 + i * 4, -8]), off: Array(9).fill(2) }], tags: [[0, -14, 5, "संशप्तक", "big k"]] }), 12);
  X(111, 0, M(12, { cam: "wide", beacons: [{ x: 0, z: 4, to: [-24, -8], c: "p", label: "अर्जुन", mv: [0.15, 0.9] }, { x: -14, z: -8, to: [-28, -12], c: "k", label: "संशप्तक", mv: [0.05, 0.85] }] }), 12);
  X(112, 0, M(12, { cam: "pk", beacons: [{ x: 0, z: -6, to: [0, 8], c: "k", label: "द्रोण" }, { x: 0, z: 12, c: "p", label: "युधिष्ठिर" }], arrows: [{ from: [0, -5], to: [0, 9], c: "k", at: [0, 0.6] }] }), 12);
  X(113, 0, I(10, [0.5, 0.5, 1.0], [0.6, 0.4, 1.25], { fx: ["dust"], shake: 1, card: ["भगदत्त", "हाथी सुप्रतीक"] }));
  X(114, 0, I(9, [0.6, 0.4, 1.3], [0.55, 0.38, 1.5], { fx: ["streak"], st: [1.05, 0.15, 0.4, 0.4, 0.05, 0.7], card: ["भगदत्त का", "वैष्णव अस्त्र"] }));
  X(115, 0, I(9, [0.35, 0.35, 1.8], [0.35, 0.3, 2.2], { fx: ["glow", "spark"], gp: [0.35, 0.45, 120], card: ["अस्त्र अपनी छाती पर", "श्रीकृष्ण"] }));
  X(116, 0, I(9, [0.35, 0.4, 2.2], [0.35, 0.4, 2.6], { fx: ["petal", "glow"], gp: [0.35, 0.45, 140], card: ["अस्त्र बना", "फूलों की माला"] }));
  X(117, 0, I(10, [0.6, 0.4, 1.7], [0.6, 0.45, 1.3], { fx: ["dust"], shake: 1, dim: 0.3 }));
  // ---------- day 13
  X(118, 0, DAY(13), 13);
  X(119, 0, M(13, { cam: "wide", beacons: [{ x: 0, z: 6, to: [-24, -6], c: "p", label: "अर्जुन", mv: [0.1, 0.9] }] }), 13);
  X(120, 0, M(13, { cam: "kc", tags: [[0, -42, 4, "चक्रव्यूह"]] }), 13);
  X(121, 0, M(13, { cam: [[0, 26, -10, 0, 0, -24, 46], [0, 22, -14, 0, 0, -24, 46]], tags: [[0, -44, 3, "घूमते घेरे · भूलभुलैया"]] }), 13);
  X(122, 0, I(24, [0.4, 0.65, 2.0], [0.4, 0.62, 2.4], { fx: ["dust"], card: ["तोड़ना जानते थे", "अर्जुन… और एक और"] }));
  X(123, 0, I(2, [0.32, 0.25, 2.6], [0.32, 0.22, 3.0], { fx: ["spark"], card: ["16 साल का", "अभिमन्यु"] }));
  X(124, 0, M(13, { cam: "kc", arrows: [{ from: [0, 4], to: [0, -18], c: "g", at: [0.05, 0.55] }], tags: [[-14, -8, 2, "अंदर जाना ✓", "big p", 0.3], [14, -8, 2, "बाहर निकलना ✗", "big k", 0.65]] }), 13);
  X(125, 0, M(13, { cam: "pk", beacons: [{ x: 0, z: 3, c: "g", label: "अभिमन्यु" }, { x: -3, z: 9, c: "p", label: "भीम" }, { x: 3, z: 10, c: "p", label: "पांडव" }] }), 13);
  X(126, 0, M(13, { cam: "kc", beacons: [{ x: 0, z: 3, to: [0, -21], c: "g", label: "अभिमन्यु", mv: [0.05, 0.95] }] }), 13);
  X(127, 0, M(13, { cam: "kc", beacons: [{ x: 0, z: -21, c: "g", label: "अभिमन्यु" }, { x: 0, z: -2, c: "k", label: "जयद्रथ", at: 0.15 }] }), 13);
  X(128, 0, M(13, { cam: "pk", close: [0.1, 0.6], beacons: [{ x: 0, z: -2, c: "k", label: "जयद्रथ<small>शिव का वरदान</small>" }, { x: -3, z: 6, c: "p", label: "पांडव" }, { x: 3, z: 6, c: "p" }], arrows: [{ from: [-3, 6], to: [-1, 0], c: "p", at: [0.2, 0.5] }] }), 13);
  X(129, 0, I(11, [0.5, 0.5, 1.0], [0.48, 0.45, 1.25], { fx: ["dust"], card: ["चक्रव्यूह में", "अभिमन्यु अकेला"] }));
  X(130, 0, I(11, [0.5, 0.5, 1.5], [0.5, 0.5, 1.05], { fx: ["arrows"], card: ["सात महारथी", "एक अभिमन्यु"] }));
  X(131, 0, I(11, [0.2, 0.55, 1.9], [0.22, 0.5, 2.2], { fx: ["dust"], card: ["पीछे से", "कर्ण"] }));
  X(132, 0, I(11, [0.48, 0.35, 2.0], [0.48, 0.32, 2.5], { fx: ["dust", "glow"], gp: [0.47, 0.25, 100], card: ["आखिरी हथियार", "रथ का पहिया"] }));
  X(133, 0, I(11, [0.48, 0.4, 1.6], [0.48, 0.45, 1.2], { fx: ["dust"], dim: 0.55 }));
  X(134, 0, I(1, [0.2, 0.55, 2.0], [0.2, 0.52, 2.4], { dusk: 1, fx: ["dust"], card: ["शाम को", "अर्जुन लौटे"] }));
  X(135, 0, I(18, [0.18, 0.2, 2.2], [0.2, 0.18, 2.6], { fx: ["emb"], dusk: 1, card: ["अर्जुन की कसम", "कल सूरज ढलने तक"] }));
  // ---------- day 14
  X(136, 0, DAY(14), 14);
  X(137, 0, M(14, { cam: [[-10, 14, 16, 0, 0, -22, 46], [-6, 18, -50, 0, 0, -100, 46]], tags: [[0, -30, 4, "शकट"], [0, -60, 5, "पद्म", "big", 0.3], [0, -95, 6, "सूचि", "big", 0.6]] }), 14);
  X(138, 0, M(14, { cam: [[-8, 16, -56, 0, 0, -104, 46], [-4, 12, -78, 0, 0, -106, 46]], beacons: [{ x: 0, z: -104, c: "k", label: "जयद्रथ<small>मीलों दूर</small>" }] }), 14);
  X(139, 0, M(14, { cam: [[-14, 20, 20, 0, 0, -30, 46], [-14, 24, -12, 0, 0, -70, 46]], arrows: [{ from: [0, 6], to: [0, -62], c: "g", at: [0.05, 0.95], w: 1.3 }], beacons: [{ x: 0, z: 6, to: [0, -62], c: "g", label: "अर्जुन", mv: [0.05, 0.95] }] }), 14);
  X(140, 0, I(25, [0.5, 0.5, 1.0], [0.45, 0.45, 1.2], { fx: ["arrows"], card: ["बाणों का घेरा", "थके घोड़े"] }));
  X(140, 0.5, I(25, [0.4, 0.6, 1.8], [0.45, 0.55, 2.1], { fx: ["spark"], card: ["बाण से निकला", "पानी"] }));
  X(141, 0, M(14, { cam: [[-14, 20, 20, 0, 0, -30, 46], [-12, 20, 10, 0, 0, -40, 46]], beacons: [{ x: 0, z: -62, c: "g", label: "अर्जुन" }, { x: -3, z: 8, to: [-2, -30], c: "p", label: "सात्यकि" }, { x: 3, z: 8, to: [3, -28], c: "p", label: "भीम" }] }), 14);
  X(142, 0, I(26, [0.5, 0.5, 1.0], [0.5, 0.45, 1.2], { fx: ["dust"], card: ["सात्यकि बनाम", "भूरिश्रवा"] }));
  X(143, 0, I(26, [0.45, 0.3, 1.8], [0.4, 0.25, 2.1], { fx: ["streak"], st: [1.0, 0.25, 0.62, 0.3, 0.05, 0.4], card: ["अर्जुन का बाण", "भूरिश्रवा का हाथ"] }));
  X(144, 0, I(26, [0.5, 0.4, 1.5], [0.5, 0.42, 1.15], { fx: ["dust"], dim: 0.5 }));
  X(145, 0, M(14, { mood: "dusk", cam: [[-8, 16, -56, 0, 0, -104, 46], [-6, 18, -46, 0, 0, -104, 46]], beacons: [{ x: 0, z: -104, c: "k", label: "जयद्रथ" }, { x: 0, z: -62, c: "g", label: "अर्जुन" }] }), 14);
  X(146, 0, I(12, [0.6, 0.3, 1.5], [0.7, 0.25, 1.9], { fx: ["glow"], gp: [0.75, 0.15, 120], gc: "255,190,90", card: ["कृष्ण की माया", "सूरज ढका"] }));
  X(147, 0, I(12, [0.82, 0.4, 2.4], [0.8, 0.38, 2.8], { fx: ["dust"], card: ["बाहर आया", "जयद्रथ"] }));
  X(148, 0, I(12, [0.3, 0.25, 2.0], [0.32, 0.2, 2.4], { fx: ["spark"] }));
  X(149, 0, I(12, [0.5, 0.4, 1.3], [0.55, 0.35, 1.5], { fx: ["streak", "spark"], st: [0.15, 0.3, 0.85, 0.3, 0.1, 0.5], card: ["एक बाण", "अर्जुन"] }));
  X(150, 0, I(12, [0.75, 0.22, 2.2], [0.75, 0.18, 2.6], { fx: ["glow", "spark"], gp: [0.75, 0.15, 110], gc: "255,190,90", card: ["जयद्रथ के पिता का", "वरदान"] }));
  X(151, 0, I(12, [0.6, 0.35, 1.6], [0.5, 0.45, 1.1], { fx: ["rays", "spark"], rp: [0.75, 0.15], card: ["वरदान", "उन्हीं पर लौटा"] }));
  X(152, 0, M(14, { mood: "night", cam: "wide", lamps: [{ pos: Array.from({ length: 14 }, (_, i) => [-26 + i * 4, -4 - (i % 3)]), off: Array(14).fill(2) }, { pos: Array.from({ length: 12 }, (_, i) => [-22 + i * 4, 0 + (i % 2)]), off: Array(12).fill(2) }], tags: [[0, -20, 6, "दिन 14 की रात", "big"]] }), 14);
  X(153, 0, I(5, [0.45, 0.35, 1.2], [0.45, 0.3, 1.5], { night: 1, fx: ["mist", "stars"], card: ["रात में", "घटोत्कच"] }));
  X(153, 0.5, I(5, [0.5, 0.75, 1.8], [0.5, 0.7, 2.1], { night: 1, fx: ["mist"] }));
  X(154, 0, I(13, [0.25, 0.4, 2.0], [0.25, 0.35, 2.3], { fx: ["glow"], gp: [0.32, 0.38, 100], card: ["कर्ण की", "वासवी शक्ति"] }));
  X(155, 0, I(13, [0.38, 0.4, 2.4], [0.4, 0.38, 2.8], { fx: ["glow", "spark"], gp: [0.4, 0.38, 130], card: ["अर्जुन के लिए", "बचाकर रखी थी"] }));
  X(156, 0, I(13, [0.62, 0.3, 1.8], [0.6, 0.3, 1.4], { flash: 1, shake: 1, fx: ["spark"] }));
  X(157, 0, I(13, [0.55, 0.5, 1.3], [0.5, 0.5, 1.0], { shake: 1, fx: ["dust"], card: ["गिरते-गिरते", "विशाल शरीर"] }));
  X(158, 0, I(6, [0.47, 0.35, 2.4], [0.47, 0.32, 2.8], { night: 1, fx: ["glow"], gp: [0.47, 0.3, 90], card: ["उस रात", "कृष्ण मुस्कुराए"] }));
  // ---------- day 15
  X(159, 0, DAY(15), 15);
  X(160, 0, I(14, [0.72, 0.35, 2.2], [0.72, 0.3, 2.6], { fx: ["dust"], card: ["अजेय", "गुरु द्रोण"] }));
  X(161, 0, I(30, [0.5, 0.4, 1.8], [0.5, 0.38, 2.2], { night: 0, fx: ["stars"], card: ["द्रोण की कमज़ोरी", "बेटा अश्वत्थामा"] }));
  X(162, 0, I(14, [0.5, 0.45, 1.15], [0.5, 0.45, 1.45], { fx: ["dust"], card: ["हाथी का नाम", "अश्वत्थामा"] }));
  X(163, 0, I(3, [0.28, 0.3, 2.3], [0.28, 0.28, 2.7], { shake: 1, fx: ["dust"], card: ["भीम", "“अश्वत्थामा मारा गया!”"] }));
  X(164, 0, I(14, [0.5, 0.5, 1.0], [0.5, 0.45, 1.2], { fx: ["dust"], card: ["जो कभी झूठ नहीं बोलते", "युधिष्ठिर"] }));
  X(165, 0, I(14, [0.36, 0.35, 2.4], [0.36, 0.3, 2.9], { fx: ["dust"], card: ["युधिष्ठिर", "“नर या हाथी…”"] }));
  X(166, 0, I(14, [0.72, 0.32, 2.4], [0.72, 0.3, 2.8], { fx: ["dust"] }));
  X(167, 0, I(14, [0.2, 0.7, 2.2], [0.2, 0.7, 2.6], { fx: ["glow"], gp: [0.13, 0.82, 90], card: ["धर्मराज का रथ", "ज़मीन से ऊपर"] }));
  X(168, 0, I(15, [0.45, 0.4, 1.2], [0.42, 0.35, 1.5], { fx: ["dust"], card: ["हथियार रखे", "द्रोण ध्यान में"] }));
  X(169, 0, I(15, [0.65, 0.4, 1.5], [0.72, 0.38, 2.0], { fx: ["dust"], dim: 0.4, card: ["तलवार लेकर", "धृष्टद्युम्न"] }));
  X(170, 0, I(30, [0.5, 0.45, 1.3], [0.5, 0.4, 1.6], { fx: ["emb"], card: ["अश्वत्थामा का", "नारायण अस्त्र"] }));
  X(171, 0, I(16, [0.5, 0.25, 1.6], [0.5, 0.35, 1.2], { fx: ["fire"], shake: 1 }));
  X(172, 0, I(16, [0.35, 0.3, 2.0], [0.35, 0.28, 2.4], { fx: ["fire"], card: ["कृष्ण", "“झुक जाओ!”"] }));
  X(173, 0, I(16, [0.45, 0.7, 1.8], [0.45, 0.65, 2.1], { fx: ["fire"] }));
  X(174, 0, I(16, [0.8, 0.4, 2.0], [0.78, 0.35, 2.4], { fx: ["fire"], card: ["अड़े रहे", "भीम"] }));
  // ---------- day 16
  X(175, 0, DAY(16), 16);
  X(176, 0, M(16, { cam: "kc", beacons: [{ x: 0, z: -12, c: "g", label: "कर्ण<small>कौरव सेनापति</small>", h: 12 }], haze: [{ x: 0, z: -12, r: 10, c: "g", at: [0, 0.3] }] }), 16);
  X(177, 0, M(16, { cam: "pk", beacons: [{ x: -2, z: -4, to: [-1, 2], c: "g", label: "कर्ण" }, { x: 1, z: 6, c: "p", label: "नकुल", flick: 1 }] }), 16);
  X(178, 0, DUSK({ lamps: ["युधिष्ठिर", "भीम", "अर्जुन", "नकुल", "सहदेव"].map((n, i) => [-2.6 + i * 1.3, -6, 2, n]), ui: { card: `<i>माँ कुंती को वचन</i><br>“तुम्हारे पाँच पुत्र रहेंगे”` } }), 16);
  X(179, 0, I(18, [0.4, 0.3, 1.3], [0.45, 0.3, 1.5], { fx: ["dust"], dusk: 1, card: ["आमने-सामने", "कर्ण · अर्जुन"] }));
  X(180, 0, I(18, [0.72, 0.25, 2.2], [0.72, 0.28, 2.6], { fx: ["rays"], rp: [0.72, 0.25], card: ["असली लड़ाई", "कल"] }));
  // ---------- day 17
  X(181, 0, DAY(17), 17);
  X(182, 0, M(17, { cam: "kc", beacons: [{ x: -1.5, z: -10, c: "g", label: "कर्ण" }, { x: 1.5, z: -9, c: "k", label: "शल्य<small>सारथी · पांडवों के मामा</small>", at: 0.3 }] }), 17);
  X(183, 0, M(17, { cam: [[0, 14, 8, 0, 0, -14, 46], [0, 12, 4, 0, 0, -14, 46]], beacons: [{ x: -1.5, z: -10, c: "g", label: "कर्ण", flick: 1 }, { x: 1.5, z: -9, c: "k", label: "शल्य" }] }), 17);
  X(184, 0, I(17, [0.45, 0.5, 1.1], [0.4, 0.45, 1.35], { fx: ["dust"], card: ["भीम बनाम", "दुशासन"] }));
  X(185, 0, I(17, [0.72, 0.25, 2.4], [0.72, 0.22, 2.8], { mem: 1, card: ["भरी सभा", "द्रौपदी"] }));
  X(186, 0, I(17, [0.25, 0.3, 1.8], [0.25, 0.25, 2.2], { shake: 1, fx: ["dust"], card: ["भीम की", "कसम पूरी"] }));
  X(187, 0, I(18, [0.5, 0.5, 1.0], [0.5, 0.45, 1.2], { fx: ["dust"], card: ["आखिरी मुकाबला", "कर्ण बनाम अर्जुन"] }));
  X(188, 0, I(27, [0.6, 0.35, 1.3], [0.5, 0.35, 1.5], { fx: ["streak"], st: [1.0, 0.1, 0.45, 0.1, 0.05, 0.5], card: ["नाग अस्त्र", "अश्वसेन"] }));
  X(189, 0, I(27, [0.25, 0.4, 1.8], [0.25, 0.4, 2.1], { shake: 1, fx: ["dust"] }));
  X(189, 0.55, I(27, [0.4, 0.2, 2.4], [0.42, 0.15, 2.8], { fx: ["spark"], card: ["बाण ले गया", "सिर्फ़ मुकुट"] }));
  X(190, 0, I(18, [0.62, 0.65, 2.0], [0.62, 0.6, 2.4], { fx: ["dust"], card: ["धँस गया", "कर्ण का पहिया"] }));
  X(191, 0, I(18, [0.66, 0.33, 2.2], [0.66, 0.3, 2.6], { fx: ["dust"], card: ["पुराना श्राप", "सच हुआ"] }));
  X(192, 0, I(18, [0.64, 0.4, 1.5], [0.64, 0.36, 1.8], { fx: ["dust"], card: ["कर्ण", "“धर्म से लड़ो”"] }));
  X(193, 0, I(18, [0.14, 0.15, 2.6], [0.14, 0.15, 3.0], { fx: ["spark"], card: ["कृष्ण", "“धर्म?”"] }));
  X(193, 0.33, I(17, [0.72, 0.25, 2.2], [0.72, 0.22, 2.6], { mem: 1, card: ["जब द्रौपदी को", "सभा में घसीटा गया"] }));
  X(193, 0.66, I(11, [0.48, 0.35, 2.0], [0.48, 0.32, 2.4], { mem: 1, card: ["जब अभिमन्यु को", "घेरकर मारा"] }));
  X(194, 0, I(18, [0.25, 0.15, 2.4], [0.28, 0.12, 2.8], { fx: ["glow"], gp: [0.4, 0.12, 80], card: ["अर्जुन का", "अंजलिक बाण"] }));
  X(195, 0, I(18, [0.65, 0.35, 1.5], [0.68, 0.3, 1.9], { dusk: 1, dim: 0.5, fx: ["rays"], rp: [0.72, 0.25], card: ["सूर्यपुत्र", "कर्ण"] }));
  // ---------- day 18
  X(196, 0, DAY(18), 18);
  X(197, 0, I(28, [0.85, 0.35, 2.4], [0.86, 0.3, 2.8], { fx: ["dust"], card: ["आखिरी सेनापति", "शल्य"] }));
  X(198, 0, I(28, [0.3, 0.4, 1.8], [0.3, 0.35, 2.2], { fx: ["dust"], card: ["शांत युधिष्ठिर", "भाला"] }));
  X(199, 0, I(28, [0.5, 0.4, 1.3], [0.7, 0.35, 1.6], { fx: ["streak"], st: [0.45, 0.2, 0.9, 0.25, 0.0, 0.4], flash: 0 }));
  X(200, 0, I(29, [0.78, 0.4, 2.0], [0.8, 0.38, 2.4], { fx: ["dust"], card: ["जिसने सब शुरू किया", "शकुनि"] }));
  X(200, 0.5, I(29, [0.5, 0.5, 1.0], [0.45, 0.45, 1.2], { fx: ["dust"], card: ["सहदेव बनाम", "शकुनि"] }));
  X(201, 0, I(29, [0.4, 0.3, 2.0], [0.4, 0.28, 2.4], { flash: 1, fx: ["dust"] }));
  X(202, 0, DUSK({ cam: [[0, 3.2, 8, 0, 1.4, -30], [0, 4, 11, 0, 1.4, -30]], lamps: [[0, -6, 2, "दुर्योधन"]], ui: { card: `<i>दिन 18</i><br>दुर्योधन अकेला` } }));
  X(203, 0, I(19, [0.5, 0.15, 1.8], [0.4, 0.18, 2.1], { fx: ["dust"], card: ["छिपा", "झील के नीचे"] }));
  X(204, 0, I(19, [0.2, 0.25, 2.2], [0.22, 0.22, 2.6], { fx: ["dust"] }));
  X(205, 0, I(19, [0.12, 0.3, 2.6], [0.14, 0.28, 3.0], { fx: ["dust"], card: ["युधिष्ठिर", "“किसी एक से लड़ो”"] }));
  X(206, 0, I(19, [0.5, 0.45, 1.2], [0.5, 0.4, 1.45], { fx: ["dust"], card: ["गदा युद्ध", "भीम · दुर्योधन"] }));
  X(207, 0, I(19, [0.88, 0.3, 2.4], [0.9, 0.25, 2.8], { fx: ["dust"], card: ["दोनों के गदा-गुरु", "बलराम"] }));
  X(208, 0, I(19, [0.5, 0.2, 2.0], [0.5, 0.18, 2.4], { fx: ["spark", "glow"], gp: [0.5, 0.1, 90], shake: 1 }));
  X(209, 0, I(19, [0.15, 0.25, 2.6], [0.16, 0.22, 3.0], { fx: ["dust"], card: ["कृष्ण का", "इशारा"] }));
  X(210, 0, I(17, [0.72, 0.25, 2.0], [0.72, 0.22, 2.4], { mem: 1, card: ["जुए की सभा", "भीम की कसम"] }));
  X(211, 0, I(19, [0.28, 0.4, 1.9], [0.3, 0.38, 2.3], { shake: 1, flash: 1, fx: ["dust"] }));
  X(212, 0, I(19, [0.7, 0.4, 1.6], [0.7, 0.45, 1.3], { dim: 0.55, dusk: 1 }));
  X(213, 0, I(30, [0.5, 0.5, 1.0], [0.5, 0.45, 1.15], { fx: ["stars"], card: ["उस रात", "अश्वत्थामा"] }));
  X(214, 0, I(30, [0.2, 0.4, 1.8], [0.25, 0.38, 2.1], { fx: ["stars", "emb"], card: ["सोता हुआ शिविर", "अश्वत्थामा · कृप · कृतवर्मा"] }));
  X(215, 0, DUSK({ night: 1, lamps: [[-3, -6, 0.12, "धृष्टद्युम्न"], [-1.5, -6, 0.3, "शिखंडी"], ...Array.from({ length: 5 }, (_, i) => [0 + i * 0.75, -6, 0.5 + i * 0.08, i === 2 ? "द्रौपदी के पाँच बेटे" : ""])], ui: { card: `<i>रात का हमला</i><br>सोते हुए योद्धा` } }));
  X(216, 0, I(30, [0.8, 0.35, 2.0], [0.78, 0.3, 2.3], { fx: ["stars", "emb"], card: ["पांडव", "शिविर में नहीं थे"] }));
  X(217, 0, I(19, [0.75, 0.4, 2.0], [0.75, 0.45, 1.6], { dim: 0.6, dusk: 1, card: ["सुबह से पहले", "दुर्योधन का अंत"] }));
  // ---------- the end
  X(218, 0, GRID({ all: 1 }));
  X(219, 0, I(20, [0.22, 0.35, 1.9], [0.24, 0.32, 2.2], { fx: ["dust"], card: ["पांडवों की तरफ़", "7"] }));
  X(220, 0, I(20, [0.82, 0.35, 2.2], [0.82, 0.32, 2.6], { fx: ["dust"], card: ["कौरवों की तरफ़", "3"] }));
  X(221, 0, I(20, [0.5, 0.5, 1.15], [0.5, 0.5, 1.0], { fx: ["dust", "emb"], card: ["40 लाख में से", "सिर्फ़ 10"] }));
  X(222, 0, I(20, [0.5, 0.45, 1.3], [0.5, 0.5, 1.02], { dusk: 1, fx: ["dust", "emb"], card: ["राजा बने", "युधिष्ठिर"] }));
  X(223, 0, HOST({ mood: "dusk", cam: [[0, 13, 30, 0, 3, -40], [0, 12, 26, 0, 3, -40]], ui: { title: `<div class="sub">इस युद्ध का असली विजेता</div><div class="rule"><i></i><b>✦</b><i></i></div><div class="ga">कौन था?</div>`, hook: 1, nocap: 1 } }));
  X(224, 0, HOST({ mood: "dusk", cam: [[0, 12, 26, 0, 3, -40], [0, 11, 22, 0, 3, -40]], ui: { title: `<div class="sub">कमेंट में लिखिए</div><div class="rule"><i></i><b>✦</b><i></i></div><div class="ga">आपका जवाब</div><div class="q2">सब्सक्राइब करें 🔔</div>`, hook: 1, nocap: 1 } }));
  L.sort((a, b) => a[0] - b[0]); SHOTS = L; DUR = TL.duration + 2.5;
  // day of each shot: the last day card so far
  let d = 0; SHOTS.forEach(s => { if (s[2]) d = s[2]; s[3] = s[0] < A(18) ? 0 : d; });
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
  return s[1](lt, clamp(lt / dur), dur) || {}; }
function render(t) {
  let i = 0; for (let j = 0; j < SHOTS.length; j++) if (t >= SHOTS[j][0]) i = j;
  const lt = t - SHOTS[i][0]; let o;
  if (i > 0 && lt < XF) { drawShot(i - 1, t); bg.setTransform(1, 0, 0, 1, 0, 0); bg.clearRect(0, 0, 1920, 1080); bg.drawImage(cv, 0, 0);
    o = drawShot(i, t); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1 - ease(lt / XF); c.drawImage(buf, 0, 0); c.globalAlpha = 1; }
  else o = drawShot(i, t);
  const day = SHOTS[i][3];
  ui({ day: o.count ? day : 0, sub: o.sub, card: o.card, cap: o.nocap ? "" : capAt(t), title: o.title || "", daycard: o.daycard, tags: o.tags || "", t, miniOn: day && !o.title ? 1 : 0, miniDay: day });
  $("daycard").style.opacity = o.daycard ? Math.min(1, lt * 4) : 0;
  const tl = $("title"); tl.classList.toggle("hk", !!o.hook); if (o.hook) { tl.style.setProperty("--sh", (((lt * 0.5) % 1.4) * 140 - 60) + "%"); tl.style.setProperty("--gl", (6 + 6 * Math.sin(lt * 3)) + "px"); }
  $("stamp").innerHTML = o.stamp ? `<span>${o.stamp}</span>` : ""; }
window.render = render;
window.READY = Promise.all([document.fonts.ready, loadImgs, loadTL, window.MOPEN ? MOPEN.ready : 0, window.GGLOBE ? GGLOBE.ready : 0]).then(build);
})();

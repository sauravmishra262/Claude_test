PAL = __import__('os').environ.get('PAL', '')
import re
s = open("mahabharata-day1-3d.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:80], c); s = s.replace(a, b)
def RB(start, end, new):   # replace a block from start marker up to (not incl.) end marker
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]

R("Mahabharata Day 1, war-camera style in 3D", "Mahabharata Day 2 (Kaurava arrowhead vs Pandava crane), war-camera style in 3D")
# ---- HUD text
R('<div id="day">पहला दिन</div>', '<div id="day">दूसरा दिन</div>')
R('<div id="dn">दिन 1 / 18</div>', '<div id="dn">दिन 2 / 18</div>')
R('<div class="num" id="nk">24,05,700</div>', '<div class="num" id="nk">23,84,300</div>')
R('<div class="num" id="np">15,30,900</div>', '<div class="num" id="np">14,78,100</div>')
R('document.getElementById("nk").textContent = fmtIN(2405700 - lk - yv); document.getElementById("np").textContent = fmtIN(1530900 - lp + yv);',
  'document.getElementById("nk").textContent = fmtIN(2384300 - lk - yv); document.getElementById("np").textContent = fmtIN(1478100 - lp + yv);')
# ---- titles / timeline
RB("const TITLES = [", "const CON = ", '''const TITLES = ["पांडवों का क्रौंच व्यूह", "कौरवों का बाण व्यूह", "भीष्म बनाम अर्जुन", "बराबरी की टक्कर", "द्रोण बनाम धृष्टद्युम्न", "कलिंग की हाथी सेना",
  "भीम की गदा", "भीष्म का रथ भागा", "अर्जुन का पलटवार", "दूसरा दिन, पांडवों के नाम"];
''')
R("const CON = () => WD(1, 1) - 0.2;", "const CON = () => WD(2, 0) - 0.1;")
R('fetch(Q.get("vo") || "voiceover/day1-scope/day1s-timeline.json")', 'fetch(Q.get("vo") || "voiceover/day2-3d/day2-timeline.json").catch(() => null).then(r => r && r.ok ? r : fetch("voiceover/day2-3d/day2-plan-timeline.json"))')

# ---- formations: always shaped; Kaurava arrowhead (tip down), Pandava crane (beak up)
RB("const VY = Q.get", "window.COUNTS", r'''const VY = true;
{ SOL.length = 0;
  const wmask = draw => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const m = c.getContext("2d"); m.translate(60, -300); m.fillStyle = "#fff"; m.strokeStyle = "#fff"; m.lineJoin = "round"; draw(m); return m.getImageData(0, 0, 1200, 1200).data; };
  const inW = (M, x, y) => { const ix = Math.round(x + 60), iy = Math.round(y - 300); return ix >= 0 && iy >= 0 && ix < 1200 && iy < 1200 && M[(iy * 1200 + ix) * 4] > 128; };
  // Kaurava बाण (arrowhead): tip at the front, two barbs, shaft running back
  const AR = [[540, 872], [960, 512], [712, 592], [712, 360], [368, 360], [368, 592], [120, 512]];
  const MA = wmask(m => { m.beginPath(); AR.forEach(([x, y], i) => i ? m.lineTo(x, y) : m.moveTo(x, y)); m.closePath(); m.fill(); });
  const MS = wmask(m => { m.fillRect(368, 300, 344, 300); }); // shaft (the rear)
  // Pandava क्रौंच (crane): the same outline as the gold crane at the end of the Day 1 reel, beak toward the Kauravas
  const MC = wmask(m => { m.translate(540, CRY); m.scale(CRS, CRS); m.beginPath(); CR.pts.forEach(([x, y], i) => i ? m.lineTo(x, y) : m.moveTo(x, y)); m.closePath(); m.fill(); m.lineWidth = 40; m.stroke(); });
  const MN = wmask(m => { m.translate(540, CRY); m.scale(CRS, CRS); m.beginPath(); m.ellipse(0, -255, 62, 105, 0, 0, 7); m.fill(); }); // beak + head
  const MWg = wmask(m => { m.translate(540, CRY); m.scale(CRS, CRS); m.fillRect(-420, -260, 330, 300); m.fillRect(90, -260, 330, 300); }); // wings
  // edge of each army facing the enemy, per column
  const kEdge = x => 872 - 360 * Math.min(1, Math.abs(x - 540) / 420), pEdge = {};
  for (let x = -40; x < 1120; x += 4) { let y = 900; while (y < 1500 && !inW(MC, x, y)) y += 3; pEdge[x >> 2] = y; }
  const pE = x => pEdge[Math.round(x) >> 2] ?? 1500;
  let r = 0; for (let y = 330; y < 1490; y += STEP * 0.87, r++) for (let x = -40 + (r & 1 ? STEP / 2 : 0); x < 1120; x += STEP) { const xx = x + (rnd() - 0.5) * 4.2, yy = y + (rnd() - 0.5) * 4.2;
    if (inW(MA, xx, yy)) { const sh = inW(MS, xx, yy), grp = sh ? 2 : (kEdge(xx) - yy < 60 ? 0 : 1), front = sh ? 0 : clamp(1 - (kEdge(xx) - yy) / 150);
      SOL.push({ x: xx, y: yy, a: "K", grp, front, v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: xx > 712 ? 1 : xx < 368 ? -1 : 0, kal: xx > 745 && yy < 640 ? 1 : 0 }); }
    else if (inW(MC, xx, yy)) { const head = inW(MN, xx, yy), wing = !head && inW(MWg, xx, yy) ? Math.sign(xx - 540) : 0, d = yy - pE(xx);
      const grp = head || d < 50 ? 0 : yy > CRY + 40 ? 2 : 1;
      SOL.push({ x: xx, y: yy, a: "P", grp, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing }); } } }
''')
# the crane outline (from the look-B reel), shared by the formation and the gold outline at the end
R("const SOL = []; //", '''const CR = (() => { const R = [[0, -340], [10, -262], [24, -246], [17, -214], [14, -122], [42, -96], [140, -142], [262, -192], [362, -214], [330, -172], [352, -150], [300, -122], [322, -96], [250, -72], [266, -46], [182, -30], [118, -8], [62, 22], [42, 92], [74, 172], [30, 150], [0, 192]];
  const pts = [...R, ...R.slice(1, -1).reverse().map(([x, y]) => [-x, y])]; let L = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); } return { pts, L }; })();
const KALC = ["#c9c6c0", "#b5b2ac", "#d6d3cd", "#aaa7a1", "#c0bdb7"], COL = s => s.kal ? KALC[s.v % 5] : ARMY[s.a].col[s.v % 5];
let KALT = null; // Bhima's path, set by setupHeroes: the grey Kalinga division charges at him
const CRS = 0.82, CRY = 1008 + 340 * 0.82; // crane scale; its centre (beak tip at y 1008)
const SOL = []; //''')
R("for (const s of SOL) { s.mix = rnd(); s.rear = s.grp === 2 ? 1 : 0; s.cav = s.a === \"K\" && (VY ? Math.abs(s.x - 540) > 400 : s.grp === 2 && Math.abs(s.x - 540) > 300) ? Math.sign(s.x - 540) : 0; if (s.cav) s.rear = 0; }",
  "for (const s of SOL) { s.mix = rnd(); s.rear = s.grp === 2 ? 1 : 0; s.cav = 0; } { const top = {}; for (const s of SOL) if (s.a === \"P\" && s.wing) { const c = s.x >> 3; top[c] = Math.min(top[c] ?? 1e9, s.y); } for (const s of SOL) if (s.a === \"P\" && s.wing) s.wf = clamp(1 - (s.y - top[s.x >> 3]) / 70); }")

# ---- motion over the day
RB("const KF0 = () =>", "function assignDeaths()", r'''const KF0 = () => 872, PF0 = () => 1008; // front edges at rest (arrow tip, crane beak)
const MEET = 2.6; // the tip and the beak clash here
const STRIKE = () => WD(2, 5);                 // "भीष्म के बाण": Bhishma's volley
const HIT_GADA = () => WD(6, 2), HIT_SATYAKI = () => WD(7, 3), PUSH = () => WD(8, 5);
function advP(t) { return 46 * (1 - Math.pow(1 - seg(t, 0, MEET), 2)); }
function advK(t) { const meet = PF0() - 46 - KF0(); return meet * (1 - Math.pow(1 - seg(t, 0, MEET), 2)); }
const MST = 130, mk = t => 1 - Math.pow(1 - seg(t, 0, MEET), 2); // ?m: whole armies start further apart and march in together
function retreat(t) { return 40 * ease(seg(t, B(9), B(9) + 2.5)); }
function warAmt(t) { return ease(seg(t, MEET - 0.6, MEET + 0.4)) * (1 - 0.7 * ease(seg(t, B(9), B(9) + 2.2))); }
// shape of the front line (positive = pushed toward the Pandavas)
function front(x, t) { const dx = x - 540;
  const c = 70 * ease(seg(t, STRIKE() - 0.3, E(2) + 0.6)) - 40 * ease(seg(t, B(3), E(3)));              // Bhishma drives into the beak; Arjuna holds it
  const r = 40 * ease(seg(t, B(4), E(4) + 0.4)) * sstep(560, 760, x) - 120 * ease(seg(t, HIT_GADA() - 0.2, E(6) + 0.4)) * sstep(560, 800, x); // Drona presses the right; Bhima smashes the Kalinga side back
  const G = -150 * ease(seg(t, PUSH() - 0.4, E(8) + 1.0));                                                   // Arjuna's arrows push the whole Kaurava army back
  const sway = 12 * Math.sin(t * 0.45 + x * 0.0045) * warAmt(t);
  return c * gauss(dx / 170) + r + G + sway; }
const bulge = front;
function reinf(t) { return ease(seg(t, MEET, B(4))) * (1 - 0.6 * ease(seg(t, B(9), E(9)))); }
function pincer(t) { return 0; }
// the crane's wings close in on the arrow's flanks as the Pandavas win the day
function wings(t) { return 0.8 * ease(seg(t, WE ? 0.5 : CON() + 0.2, WE ? MEET + 0.1 : CON() + 3.0)) + 0.12 * ease(seg(t, HIT_GADA() - 0.3, E(6) + 0.6)) + 0.15 * ease(seg(t, PUSH() - 0.3, E(8) + 1.2)); }
let BSF = null, WCN = {};
// after the conch the whole Kaurava army leans in, the reserves close up behind both front lines
function press(t) { return ease(seg(t, CON(), CON() + 2.4)) * (1 - 0.5 * ease(seg(t, PUSH() - 0.4, E(8) + 1))); }
function solPos(s, t) { let x = s.x, y = s.y; const F = front(s.x, t), w = warAmt(t);
  if (s.a === "K" && s.kal && KALT) { const ch = ease(seg(t, WD(5, 9) - 1.2, E(5) + 0.6)); if (ch > 0) { const [bx, by] = KALT(Math.min(t, E(5) + 0.6)); x = lerp(x, bx + 40 + (s.x - 850) * 0.62, ch); y = lerp(y, by - 112 + (s.y - 590) * 0.62, ch); }
    const th = easeOut(seg(t, HIT_GADA(), HIT_GADA() + 0.45)); if (th > 0) { const [gx, gy] = KALT(HIT_GADA()), dx = x - gx, dy = y - gy - 40, r = Math.hypot(dx, dy) || 1; x += dx / r * 95 * th * (1 - 0.5 * clamp(r / 260)); y += dy / r * 95 * th * (1 - 0.5 * clamp(r / 260)); } }
  if (s.a === "K" && s.v !== undefined && BSF && t > HIT_SATYAKI() + 0.4) { const kk = ease(seg(t, HIT_SATYAKI() + 0.4, E(7) + 0.8)), b = BSF(t), ks = (b[1] - (y + advK(t) + 40)) / 430;
    if (ks >= -0.05 && ks <= kk) { const q = Math.max(0, ks), cx = b[0] + 150 * Math.sin(q * 2.4) * q, dx = x - cx; if (Math.abs(dx) < 30) x += Math.sign(dx || 1) * (30 - Math.abs(dx)) * clamp((kk - ks) * 6) * (1 - ease(seg(t, E(7) + 1.2, PUSH()))); } }
  if (s.a === "K") { y += (MV ? advK(t) - MST * (1 - mk(t)) : advK(t) * (0.35 + 0.65 * s.front)) + F * (0.75 + 0.25 * s.front) + 60 * press(t) * (0.6 + 0.4 * s.front) + (85 * (s.rear || 0) + 45 * (1 - s.front)) * reinf(t) - 40 * ease(seg(t, B(9), B(9) + 2.5));
    if (s.wing === 1 && !s.kal) y -= 30 * ease(seg(t, HIT_GADA(), E(6) + 0.6)); }       // the Kalinga barb reels back
  else { y += (MV ? -advP(t) + MST * (1 - mk(t)) : -advP(t) * (0.4 + 0.6 * s.front)) + F * (0.8 + 0.2 * s.front) + retreat(t) - (85 * (s.rear || 0) + 45 * (1 - s.front)) * reinf(t);
    if (s.wing) { const k = wings(t), px = 540 + s.wing * 80, py = 1180, th = -s.wing * 0.55 * k, c = Math.cos(th), sn = Math.sin(th), rx = s.x - px, ry = s.y - py;   // the wing swings up round the shoulder as one block and marches into the arrow's side
      x += px + rx * c - ry * sn - s.x - s.wing * 12 * k; y += py + rx * sn + ry * c - s.y - 195 * k;
      const wf = s.wf || 0, kk = clamp((k - 0.55) / 0.3); if (wf > 0 && kk > 0) { const mz = 0.55 + 0.45 * Math.sin(s.y * 0.03 + t * 0.4), m = (8 + 48 * Math.pow(s.mix || 0, 1.4) * mz) * wf * kk;   // front ranks of the wing push into the enemy
        x += -s.wing * 0.65 * m + Math.sin(t * 2.4 + s.ph) * 1.3 * wf * kk; y += -0.76 * m + Math.cos(t * 2.1 + s.ph) * 1.3 * wf * kk; } } }
  if (w > 0 && s.front > 0.3 && !s.wing) { const f = (s.front - 0.3) / 0.7 * w, mz = 0.55 + 0.45 * Math.sin(s.x * 0.021 + t * 0.35) * Math.sin(s.x * 0.007 - t * 0.2);
    y += (s.a === "K" ? 1 : -1) * (14 + 78 * Math.pow(s.mix || 0, 1.4) * mz) * f; x += Math.sin(t * 2.4 + s.ph) * 1.3 * f; y += Math.cos(t * 2.1 + s.ph) * 1.3 * f; }
  return [x, y]; }
''')
RB("function assignDeaths()", "// heroes: path keys", r'''function assignDeaths() {
  const Z = [["P", 420, 660, STRIKE(), E(3), 0.6, 0.7],                    // Bhishma's arrows into the beak
    ["P", 600, 900, B(4), E(4) + 0.6, 0.45, 0.6],                            // Drona presses the right wing
    ["K", 600, 1080, HIT_GADA() - 0.1, E(6) + 0.4, 0.8, 0.85],                // Bhima smashes the Kalinga barb
    ["K", 240, 840, PUSH() - 0.2, E(8) + 0.6, 0.85, 0.9],                       // Arjuna's arrows clear the Kaurava front
    ["P", 0, 360, (WE ? MEET + 0.4 : CON() + 2.2), E(8), 0.4, 0.65], ["P", 720, 1080, (WE ? MEET + 0.4 : CON() + 2.2), E(8), 0.4, 0.65], ["K", 0, 400, (WE ? MEET + 0.4 : CON() + 2.2), E(8), 0.45, 0.65], ["K", 680, 1080, (WE ? MEET + 0.4 : CON() + 2.2), E(8), 0.35, 0.6], // the wing fights
    ["K", 0, 1080, MEET + 0.2, E(8), 0.15, 0.4], ["P", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4]];
  for (const s of SOL) { if (s.kal) { const u = rnd(); if (u < 0.7) s.dieT = HIT_GADA() + 0.08 + rnd() * 0.3; else if (u < 0.88) s.dieT = HIT_GADA() + 0.5 + rnd() * (E(6) - HIT_GADA()); continue; } if (s.grp === 2) continue;
    for (const [a, x0, x1, t0, t1, ch, dep] of Z) { if (s.a !== a || s.x < x0 || s.x > x1) continue; const d = 1 - s.front; if (d > dep) continue;
      if (rnd() < ch * (1 - d / dep * 0.5)) { const dt = t0 + (d / dep) * (t1 - t0) * 0.85 + rnd() * 0.6; if (dt < s.dieT) s.dieT = dt; } } } }
function losses(t) { const k = ease(seg(t, MEET, E(8) + 0.5)); return [Math.round(lerp(0, 61200, Math.pow(k, 1.3)) / 10) * 10, Math.round(lerp(0, 18600, Math.pow(k, 0.8)) / 10) * 10]; }

''')
# ---- heroes
RB("let HEROES = [];", "// all names are shown", r'''let HEROES = [];
function setupHeroes() {
  const hk = (a, p, grp = 1) => { const wing = a === "P" ? (Math.abs(p[0] - 540) > 120 ? Math.sign(p[0] - 540) : 0) : (p[0] > 712 ? 1 : 0); return t => solPos({ x: p[0], y: p[1], a, grp, front: 0, ph: 0, wing }, t); };
  const D = [ // id, army, kind, name, place, label side, size
    ["bhishma", "K", "chariot", "भीष्म", [540, 812], [-1, -1], 1.25],
    ["duryo", "K", "chariot", "दुर्योधन", [540, 520], [1, -1]],
    ["drona", "K", "chariot", "द्रोण", [660, 690], [1, -1]],
    ["shrutayu", "K", "elephant", "श्रुतायु (कलिंग)", [830, 585], [-1, -1]],
    ["kripa", "K", "chariot", "कृप", [250, 575], [-1, -1]],
    ["arjuna", "P", "chariot", "अर्जुन", [540, 1060], [1, 1], 1.15],
    ["drupada", "P", "chariot", "द्रुपद", [540, 1150], [-1, 1]],
    ["bhima", "P", "chariot", "भीम", [330, 1165], [-1, 1], 1.05],
    ["dhrishta", "P", "chariot", "धृष्टद्युम्न", [750, 1165], [1, 1]],
    ["satyaki", "P", "chariot", "सात्यकि", [590, 1290], [1, 1]],
    ["yudhi", "P", "chariot", "युधिष्ठिर", [540, 1400], [1, 1]]];
  const F = {}; for (const d of D) F[d[0]] = hk(d[1], d[4]);
  // Bhima rides across to save Dhrishtadyumna, then stays on that wing and meets the Kalinga charge
  const bhK = t => { const p0 = F.bhima(t), q = F.dhrishta(t); const k = ease(seg(t, WD(4, 7) - 0.2, E(4) + 0.4)); const o = ease(seg(t, B(5) - 0.2, WD(5, 9))) * (1 - ease(seg(t, E(6) + 0.3, E(6) + 2))); return [lerp(p0[0], q[0] - 40, k) + 120 * o, lerp(p0[1], q[1] - 60, k) - 30 * o - 40 * ease(seg(t, HIT_GADA() - 0.3, HIT_GADA() + 0.3))]; };
  // Bhishma's charioteer falls: the horses bolt and carry his chariot right out of the fight
  const bsK = t => { const p = F.bhishma(t), k = ease(seg(t, HIT_SATYAKI() + 0.4, E(7) + 0.8)); return [p[0] + 150 * Math.sin(k * 2.4) * k, p[1] - 430 * k]; };
  const SHOW = { bhishma: t => (t > B(2) - 0.3 && t < E(3) + 0.3) || (t > B(7) - 0.2 && t < E(7) + 0.4), arjuna: t => (t > B(2) - 0.3 && t < E(3) + 0.3) || (t > B(8) - 0.2 && t < E(8) + 0.4),
    drona: t => t > B(4) - 0.3 && t < E(4) + 0.3, dhrishta: t => t > B(4) - 0.3 && t < E(4) + 0.3, bhima: t => t > WD(4, 7) - 0.3 && t < E(6) + 0.4,
    shrutayu: t => t > B(5) - 0.3 && t < E(6) + 0.4, satyaki: t => t > B(7) - 0.3 && t < E(7) + 0.3 };
  const MOVE = { bhima: bhK, bhishma: bsK, shrutayu: t => { const p0 = F.shrutayu(t), q = bhK(t), k = ease(seg(t, WD(5, 5), E(5) + 0.2)); return [lerp(p0[0], q[0] + 30, k), lerp(p0[1], q[1] - 34, k)]; } };
  const DIE = { shrutayu: () => WD(6, 4) }; KALT = bhK; BSF = F.bhishma;
  HEROES = D.map(d => ({ id: d[0], a: d[1], kind: d[2], nm: d[3], lab: d[5], big: d[6] || 1, at: MOVE[d[0]] || F[d[0]], show: SHOW[d[0]] || (t => false), dieT: DIE[d[0]] }));
}
// Kalinga elephant herd: waits on the Kaurava right barb, charges at Bhima on "टूटा", falls under the gada
const ELE = Array.from({ length: 0 }, (_, i) => ({ x: 765 + (i % 5) * 42 + (rnd() - 0.5) * 14, y: 540 + Math.floor(i / 5) * 46 + (rnd() - 0.5) * 10, ph: rnd() * 6, fall: rnd(), side: rnd() < 0.5 ? -1 : 1 }));
function eleAt(e, t) { const ch = ease(seg(t, WD(5, 9) - 1.2, E(5) + 0.6)), b = HEROES.find(h => h.id === "bhima").at(Math.min(t, E(5) + 0.6));
  const tx = b[0] + (e.x - 845) * 0.9, ty = b[1] - 110 - (e.y - 590) * 0.6; const [x0, y0] = solPos({ x: e.x, y: e.y, a: "K", grp: 1, front: 0.2, ph: 0, wing: 1 }, t);
  return [lerp(x0, tx, ch), lerp(y0, ty, ch), ch]; }
''')
R("const ROSTER = t => COVER ? 1 : clamp((t - 2.7) / 0.3) * clamp((E(1) + 0.3 - t) / 0.4);", "const ROSTER = t => COVER ? 1 : clamp((t - B(1) - 0.2) / 0.3) * clamp((E(1) + 0.3 - t) / 0.4);")
# ---- arrows: duel streaks per beat
RB("  const pw = VY ? pincer(t)", "function ring(", r'''  const HB = id => HEROES.find(h => h.id === id).at(t);
  const duel = (a, b, t0, t1, col, n, lw = 2.3) => { if (t < t0 || t > t1) return; const A = HB(a), Bp = HB(b); for (let i = 0; i < n; i++) { const [p1, p2, c, d] = ARW[i]; const p = (t * 1.4 + d) % 1;
    streak(A[0] + (p1 - 0.5) * 30, A[1], Bp[0] + (p2 - 0.5) * 60, Bp[1] + (c - 0.5) * 40, p, 50, col, lw); } };
  duel("bhishma", "arjuna", B(2) - 0.1, E(3) + 0.2, "rgba(255,214,90,.95)", 16); duel("arjuna", "bhishma", B(3) - 0.1, E(3) + 0.2, "rgba(170,255,240,.95)", 16);
  duel("drona", "dhrishta", B(4) - 0.1, E(4) + 0.2, "rgba(255,214,90,.95)", 12);
  { const HS = HIT_SATYAKI(); if (t > HS - 0.8 && t < HS + 0.6) { const A = HB("satyaki"), Bp = HEROES[0].at(HS), p = seg(t, HS - 0.8, HS);
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; const P = q => PJ(lerp(A[0], Bp[0], q), lerp(A[1], Bp[1], q), 12 + Math.sin(q * Math.PI) * 140);
    if (t < HS) { for (let j = 0; j < 14; j++) { const q0 = p - j * 0.025, q1 = q0 - 0.025; if (q1 < 0) break; const a = P(q0), b = P(q1), f = 1 - j / 14;
        g.strokeStyle = `rgba(255,${200 + 55 * f | 0},${120 + 135 * f | 0},${0.9 * f})`; g.lineWidth = 2 + 7 * f; g.shadowBlur = 18; g.shadowColor = "#ffe08a"; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      const h = P(p); g.fillStyle = "#fff"; g.beginPath(); g.arc(h[0], h[1], 7, 0, 7); g.fill(); }
    else { const u = (t - HS) / 0.6, [sx, sy, k] = PJ(Bp[0], Bp[1], 6); g.fillStyle = `rgba(255,240,200,${0.8 * (1 - u)})`; g.beginPath(); g.arc(sx, sy, (12 + 60 * u) * k, 0, 7); g.fill(); }
    g.restore(); } }
  if (t > PUSH() - 0.6 && t < E(8) + 0.8) { const A = HB("arjuna"), w = clamp((E(8) + 0.8 - t) / 0.6); for (let i = 0; i < 140; i++) { const Q = ARW[i % ARW.length], o = (i / ARW.length | 0) * 0.37, a = (Q[0] + o) % 1, b = Q[1], c = Q[2], d = (Q[3] + o * 1.7) % 1; const p = (t * (1.2 + c * 0.5) + d) % 1;
    const tx = 240 + a * 600, ty = KF0() + advK(t) + front(tx, t) - 40 - b * 220; streak(A[0] + (c - 0.5) * 60, A[1] - 10, tx, ty, p, 110, `rgba(255,226,120,${0.95 * w})`, 2.6); } } }
''')
# ---- render tweaks
R("for (const [h0, amp] of [[MEET, 5], [STRIKE(), 11]])", "for (const [h0, amp] of [[MEET, 6], [CON(), 5], [HIT_GADA(), 12], [HIT_SATYAKI(), 7], [PUSH(), 9]])")
R("  if (!COVER) cy += 60 * ease(seg(t, STRIKE(), STRIKE() + 4)); // follow the fight as it rolls toward the Pandavas\n", "")
R("const sun = ease(seg(t, B(8) - 0.3, E(8) + 0.6));", "const sun = ease(seg(t, B(9) - 0.3, B(9) + 2.0));")
R("const w = warAmt(t), hit = Math.max(0, 1 - Math.abs(t - STRIKE() - 0.3) / 1.2)", "const w = warAmt(t), hit = Math.max(0, 1 - Math.abs(t - HIT_GADA() - 0.3) / 1.2, 1 - Math.abs(t - PUSH() - 0.3) / 1.2)")
R("const xx = 60 + a * 960 +", "const xx = 260 + a * 560 +")
# remove the Day 1 flag fall on Bhishma
i = s.index('    if (h.id === "bhishma") { const fk = easeOut('); j = s.index("    const beat = h.show(t)", i); s = s[:i] + s[j:]
R('  const HB = id => HEROES.find(h => h.id === id).at(t); ring(...HB("bhishma"), t, CON(), "255,230,170"); ring(...HB("arjuna"), t, CON() + 0.25, "200,255,245");',
  '  { const HB = id => HEROES.find(h => h.id === id).at(t); ring(...HB("bhishma"), t, CON(), "255,230,170"); ring(...HB("arjuna"), t, CON() + 0.25, "200,255,245"); ring(...HB("bhima"), t, HIT_GADA(), "255,220,150", 2); }\n  elephants(t); craneGlow(t);')
R("const f = Math.max(0, 1 - (t - STRIKE()) / 0.35); if (t >= STRIKE() && f > 0)", "const f = Math.max(0, 1 - (t - HIT_GADA()) / 0.35); if (t >= HIT_GADA() && f > 0)")
R('armyTag(A[0], A[1], "कौरव सेना", VY ? "पक्षी व्यूह" : "11 अक्षौहिणी", ARMY.K.ui, ta); armyTag(P[0], P[1], "पांडव सेना", VY ? "वज्र व्यूह" : "7 अक्षौहिणी", ARMY.P.ui, ta); }',
  'armyTag(A[0], A[1], "कौरव सेना", "बाण व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "क्रौंच व्यूह", ARMY.P.ui, tp); }')
R("const ta = COVER ? 1 : clamp((3.0 - t) / 0.3);\n  if (ta > 0) { const A = PJ(540, VY ? 500 : 548, 20), P = PJ(540, (VY ? 1300 : 1165) + bulge(540, t) + retreat(t), 20);",
  "const tp = COVER ? 1 : clamp((t - WD(0, 9)) / 0.25) * clamp((E(1) + 0.5 - t) / 0.4), tk = COVER ? 1 : clamp((t - B(1) - 0.1) / 0.25) * clamp((E(1) + 0.5 - t) / 0.4), ta = Math.max(tp, tk);\n  if (ta > 0) { const A = PJ(540, 470, 20), P = PJ(540, 1300 + retreat(t), 20);")
# extra drawing: elephants, crane glow, the day-3 teaser
R("// ---------- render ----------", r'''const eleFall = e => HIT_GADA() + 0.15 + e.fall * (E(6) - HIT_GADA() + 0.3);
function dustFront(t) { const w = warAmt(t); if (w <= 0 || MV) return; g.save();
  for (let i = 0; i < 26; i++) { const u = i / 25, x = 130 + u * 820, yk = KF0() + advK(t) + front(x, t) - 360 * Math.max(0, Math.abs(x - 540) / 420 - 0.12) * (1 - 0.5 * wings(t)), dr = Math.sin(t * 0.35 + i * 1.7);
    const [sx, sy, k] = PJ(x + dr * 18, yk + 10, 14 + 10 * (0.5 + 0.5 * Math.sin(t * 0.5 + i))), r = (55 + 30 * Math.sin(i * 2.3 + t * 0.2)) * k;
    const gr = g.createRadialGradient(sx, sy, 0, sx, sy, r); gr.addColorStop(0, `rgba(226,196,150,${0.22 * w})`); gr.addColorStop(1, "rgba(226,196,150,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, r, 0, 7); g.fill(); } g.restore(); }
function fxExtra(t) { dustFront(t); if (!KALT) return;
  const G0 = HIT_GADA(), u = (t - G0) / 0.9; if (u > 0 && u < 1) { const [gx, gy] = KALT(G0), [sx, sy, k] = PJ(gx, gy - 40, 2), r = (20 + 230 * easeOut(u)) * k;
    g.fillStyle = `rgba(214,180,128,${0.5 * (1 - u)})`; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill();
    g.strokeStyle = `rgba(255,236,190,${0.95 * (1 - u)})`; g.lineWidth = 6 * (1 - u) + 1.5; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.stroke(); }
  const HS = HIT_SATYAKI(), kk = ease(seg(t, HS + 0.4, E(7) + 0.8)), fade = clamp((E(7) + 3 - t) / 1.5); if (kk > 0 && fade > 0 && BSF) { const b = BSF(Math.min(t, E(7) + 0.8));
    for (let q = 0; q <= kk; q += 0.025) { const age = (kk - q) * 3, x = b[0] + 150 * Math.sin(q * 2.4) * q, y = b[1] - 430 * q, [sx, sy, k] = PJ(x, y, 4), r = (10 + 26 * Math.min(age, 1)) * k;
      g.fillStyle = `rgba(222,190,140,${0.42 * fade * (1 - Math.min(age, 1) * 0.55)})`; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill(); } } }
function elephants(t) { fxExtra(t); for (const e of ELE) { const ft = eleFall(e); if (t < ft || t > ft + 0.6) continue; const [x, y] = eleAt(e, ft), [sx, sy, k] = PJ(x, y, 3), u = (t - ft) / 0.6;
  g.fillStyle = `rgba(205,172,124,${0.55 * (1 - u)})`; g.beginPath(); g.ellipse(sx, sy, (14 + 46 * u) * k, (14 + 46 * u) * k * SQ, 0, 0, 7); g.fill(); } }
// the end: the crane outline lights up in gold over the Pandava army, then the day-3 Garuda question
// Garuda (eagle) outline, beak toward the Pandavas: right half, mirrored
const GA = (() => { const R = [[0, 236], [14, 222], [24, 196], [40, 176], [46, 150], [36, 124], [30, 108], [70, 96], [170, 118], [280, 110], [370, 80], [440, 30], [472, -10], [430, -2], [456, -46], [410, -30], [424, -76], [378, -54], [384, -96], [330, -70], [250, -70], [160, -60], [90, -40], [56, -70], [70, -150], [92, -212], [50, -196], [34, -234], [0, -216]];
  const pts = [...R, ...R.slice(1, -1).reverse().map(([x, y]) => [-x, y])]; let L = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); } return { pts, L }; })();
function craneGlow(t) { if (COVER || CV) return; const t0 = WD(9, 7) - 0.1, k = ease(seg(t, t0, t0 + 1.6)), dk = seg(t, t0 - 0.4, t0 + 0.3); if (dk <= 0) return;
  // darken the Kaurava half so the gold lines read
  const gr = g.createLinearGradient(0, 380, 0, 1350); gr.addColorStop(0, `rgba(8,4,2,${0.7 * dk})`); gr.addColorStop(0.8, `rgba(8,4,2,${0.55 * dk})`); gr.addColorStop(1, "rgba(8,4,2,0)"); g.fillStyle = gr; g.fillRect(0, 380, 1080, 970);
  const { pts, L } = GA; g.save(); g.translate(540, 980); g.scale(0.92, 0.92); g.lineJoin = "round"; g.lineCap = "round"; g.setLineDash([L * k, 99999]);
  for (const [lw, col, bl] of [[16, "rgba(255,190,60,.35)", 24], [7, "rgba(255,214,90,.95)", 12], [2.6, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.stroke(); }
  g.setLineDash([]); if (k > 0.95) { g.fillStyle = "#fff6d0"; g.beginPath(); g.arc(-18, 160, 5, 0, 7); g.arc(18, 160, 5, 0, 7); g.fill(); } g.restore();
  const q = clamp((t - WD(9, 9) + 0.1) / 0.25); if (q > 0) { g.save(); g.globalAlpha = q; g.translate(540, 600); const sc = 1 + 1.2 * (1 - easeOut(clamp((t - WD(9, 9) + 0.1) / 0.18))); g.scale(sc, sc); g.textAlign = "center";
    g.font = '800 40px "Baloo 2"'; g.lineWidth = 9; g.strokeStyle = "#000"; g.strokeText("कल · तीसरा दिन", 0, -62); g.fillStyle = "#ffd23a"; g.fillText("कल · तीसरा दिन", 0, -62);
    g.font = '800 96px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#5a0a06"; g.strokeText("गरुड़ व्यूह?", 0, 30); g.fillStyle = "#fff"; g.fillText("गरुड़ व्यूह?", 0, 30); g.restore(); } }
// ---------- render ----------''')
R("const x0 = (up ? 160 + a * 760 : 90 + a * 900)", "const x0 = 150 + a * 780")
# cover text
R("if (CV && !VY) {", "if (false) {")
R("if (t >= s.dieT) { [x, y] = solPos(s, s.dieT); const f = easeOut(clamp((t - s.dieT) / 0.35));", "if (t >= s.dieT) { [x, y] = solPos(s, s.kal ? Math.max(s.dieT, HIT_GADA() + 0.45) : s.dieT); const f = easeOut(clamp((t - s.dieT) / 0.35)); if (s.kal) lift = 26 * Math.sin(Math.PI * clamp((t - HIT_GADA()) / 0.45));")
R("let R3, SC, CAM, SUN, HEMI, MB, MG, MF;", "let R3, SC, CAM, SUN, HEMI, MB, MG, MF, ME;")
R("  for (const m of [MB, MG, MF]) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; SC.add(m); }\n}",
  """  for (const m of [MB, MG, MF]) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; SC.add(m); }
  // Kalinga war elephants: simple low-poly 3D elephants lit like the soldiers (grey body, ears, trunk, white tusks, red-gold howdah)
  const EGR = "#8f8a84", EGD = "#77726c";
  const sph = (r, sx, sy, sz, col, x, y, z) => { const q = new THREE.SphereGeometry(r, 12, 9); q.scale(sx, sy, sz); q.translate(x, y, z); return colGeo(q, col); };
  const legs = [[-3.6, -4.6], [3.6, -4.6], [-3.6, 4.4], [3.6, 4.4]].map(([x, z]) => PART(new THREE.CylinderGeometry(1.9, 1.7, 7, 8), EGD, x, 3.5, z));
  const eg = BGU.mergeGeometries([...legs, sph(1, 6.2, 5.6, 9.6, EGR, 0, 10, 0), sph(4.3, 1, 1, 1, EGR, 0, 12, 9.2), sph(1, 0.9, 4.2, 3.6, EGD, -4.4, 12, 8.2), sph(1, 0.9, 4.2, 3.6, EGD, 4.4, 12, 8.2),
    PART(new THREE.CylinderGeometry(0.9, 1.5, 9, 8), EGR, 0, 6.5, 12.6, 0.15), PART(new THREE.ConeGeometry(0.75, 5, 6), "#f6f1e4", -2, 8.4, 13, 1.25), PART(new THREE.ConeGeometry(0.75, 5, 6), "#f6f1e4", 2, 8.4, 13, 1.25),
    PART(new THREE.BoxGeometry(7.2, 3.4, 6.4), "#b8321e", 0, 16.6, -0.5), PART(new THREE.BoxGeometry(7.8, 0.9, 7), "#e8b84a", 0, 18.6, -0.5), PART(new THREE.BoxGeometry(9, 0.5, 11), "#c8402a", 0, 15.2, -0.5)]);
  ME = new THREE.InstancedMesh(eg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), ELE.length); ME.castShadow = ME.receiveShadow = true; ME.frustumCulled = false;
  for (let i = 0; i < ELE.length; i++) ME.setColorAt(i, Cc.set("#ffffff")); SC.add(ME);
}""")
R("  MF.count = fi; MB.instanceMatrix.needsUpdate", """  for (let i = 0; i < ELE.length; i++) { const e = ELE[i], ft = eleFall(e), dead = t >= ft, tt = Math.min(t, ft); const [x, y, ch] = eleAt(e, tt), [px, py] = eleAt(e, tt - 0.15);
    const mv = Math.hypot(x - px, y - py); let yaw = 0; if (mv > 0.4) yaw = Math.atan2(x - px, y - py) * clamp(mv / 3);
    const f = dead ? easeOut(clamp((t - ft) / 0.4)) : 0, bob = !dead && ch > 0 && ch < 1 ? Math.abs(Math.sin(t * 9 + e.ph)) * 1.5 : 0;
    _M.compose(_P.set(x, bob, y), _Q.setFromEuler(_E.set(0, yaw + Math.sin(t * 0.8 + e.ph) * 0.08, e.side * 1.45 * f, "YXZ")), _S.setScalar(SOLSC * 1.65)); ME.setMatrixAt(i, _M);
    ME.setColorAt(i, _C.set("#ffffff").multiplyScalar(dead ? 0.6 : 1)); }
  ME.instanceMatrix.needsUpdate = true; if (ME.instanceColor) ME.instanceColor.needsUpdate = true;
  MF.count = fi; MB.instanceMatrix.needsUpdate""")
s = s.replace("let MB,", "let ME, MB,") if "let MB," in s else s
s = s.replace("ARMY[s.a].col[s.v % 5]", "COL(s)").replace("const KALC = [\"#c9c6c0\", \"#b5b2ac\", \"#d6d3cd\", \"#aaa7a1\", \"#c0bdb7\"], COL = s => s.kal ? KALC[s.v % 5] : COL(s);", "const KALC = [\"#c9c6c0\", \"#b5b2ac\", \"#d6d3cd\", \"#aaa7a1\", \"#c0bdb7\"], COL = s => s.kal ? KALC[s.v % 5] : ARMY[s.a].col[s.v % 5];")
R("  const K = [[0, [540, 950, 1.0]], [DURATION, [540, 955, 1.03]]];", "  const BM = MV ? [790, 940] : HEROES.find(h => h.id === \"bhima\").at(E(5)); const K = [[0, [540, 925, MV ? 0.66 : 0.8]], [MEET + 0.2, [540, 935, 0.84]], [B(2) - 0.2, [540, 940, 0.85]], [B(2) + 1.2, [540, 955, 0.95]], [E(3) - 0.1, [540, 955, 0.96]], [B(4) + 1.0, [630, 950, 0.93]], [E(4), [640, 945, 0.94]], [B(5) + 1.0, MV ? [740, 880, 0.94] : [BM[0] - 50, BM[1] - 30, 1.02]], [E(6) - 0.1, MV ? [740, 880, 0.96] : [BM[0] - 50, BM[1] - 30, 1.04]], [B(7) + 0.7, [560, 870, 0.9]], [E(7) + 0.4, [560, 840, 0.9]], [B(8) + 0.6, [540, 920, 0.84]], [WD(9, 6) - 0.2, [540, 930, 0.83]], [WD(9, 6) + 1.2, [540, 640, 0.86]], [DURATION + 1, [540, 640, 0.87]]];")
# ---- cinematic camera: tilt + yaw vary over time
R("function camSet(cx, cy, z) { const d = 2450 / z; CAM.position.set(cx, d * Math.cos(TILT), cy + d * Math.sin(TILT)); CAM.lookAt(cx, 0, cy); CAM.updateMatrixWorld(); }",
  "let CT = TILT, CY = 0; function camSet(cx, cy, z, t) { if (t !== undefined) { CT = tiltAt(t); CY = yawAt(t); SQ = Math.cos(CT); } const d = 2450 / z; CAM.position.set(cx + d * Math.sin(CT) * Math.sin(CY), d * Math.cos(CT), cy + d * Math.sin(CT) * Math.cos(CY)); CAM.lookAt(cx, 0, cy); CAM.updateMatrixWorld(); }\nconst TQ = +(Q.get(\"tilt\") || 0), YQ = +(Q.get(\"yaw\") || 0); const CK = () => [[0, 0.6, 0], [E(1) - 0.2, 0.62, 0], [B(2) + 1.4, 0.95, 0.3], [E(3), 1.0, 0.12], [B(4) + 1.2, 0.95, -0.3], [E(4), 0.95, -0.22], [B(5) + 1.0, 1.02, 0.38], [E(6), 1.05, 0.3], [B(7) + 0.8, 0.88, -0.22], [E(7) + 0.4, 0.86, -0.16], [B(8) + 0.8, 0.98, 0.18], [B(9) + 1.0, 0.9, 0.08], [WD(9, 6) - 0.3, 0.62, 0], [99, 0.6, 0]];\nfunction camK(t, j) { const K = CK(); if (t <= K[0][0]) return K[0][j]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][j], K[i][j], ease(seg(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][j]; }\nfunction tiltAt(t) { return TQ || (COVER || MV ? TILT : camK(t, 1)); } function yawAt(t) { return YQ || (COVER || MV ? 0 : camK(t, 2)); }")
R("  camSet(cx, cy, z);", "  camSet(cx, cy, z, t);")
R("const SQ = Math.cos(TILT);", "let SQ = Math.cos(TILT);")
# ---- army colour palettes (?pal=a|b|c to compare)
R('  P: { col: ["#1f9c8a", "#198a7a", "#28ab98", "#147c6c", "#30b8a4"], light: "#9ff0de", dark: "#06302a", helm: ["#a8a290", "#989280", "#b8b2a0"], flag: "#1fbfa8", ui: "#34d3bf" } };',
  """  P: { col: ["#1f9c8a", "#198a7a", "#28ab98", "#147c6c", "#30b8a4"], light: "#9ff0de", dark: "#06302a", helm: ["#a8a290", "#989280", "#b8b2a0"], flag: "#1fbfa8", ui: "#34d3bf" } };
{ const PALS = {
    a: [{ col: ["#d0202c", "#b81a24", "#e02c36", "#a8141e", "#ea3a40"], light: "#ff9a9a", dark: "#4a0608", flag: "#ffd23a", ui: "#ff4a50" }, { col: ["#2456d6", "#1c48c0", "#2e64e8", "#183ca8", "#3a72f2"], light: "#a8c4ff", dark: "#061848", flag: "#ffffff", ui: "#5a8cff" }],
    b: [{ col: ["#5a2a8a", "#4c2278", "#683498", "#40196a", "#7440a6"], light: "#c8a0f0", dark: "#1c0830", flag: "#c8a0f0", ui: "#a874e0" }, { col: ["#f08a1c", "#e07812", "#f89a2c", "#d06a0c", "#ffa83a"], light: "#ffd8a0", dark: "#4a2204", flag: "#ffe24a", ui: "#ff9a2a" }],
    c: [{ col: ["#2a2a30", "#222228", "#34343a", "#1c1c22", "#3c3c44"], light: "#ff8a6a", dark: "#0c0c10", flag: "#e0281c", ui: "#ff5a3a" }, { col: ["#e8b830", "#d8a822", "#f2c640", "#c89818", "#f8d050"], light: "#fff0a0", dark: "#4a3606", flag: "#ffffff", ui: "#ffd23a" }] };
  const pl = PALS[Q.get("pal") || "__PAL__"]; if (pl) { Object.assign(ARMY.K, pl[0]); Object.assign(ARMY.P, pl[1]); } }""")
# ---- cover (?cv=1): day 2 text
R('<div class="tag">महाभारत · पहला दिन</div><div class="l1" id="cvl1">भीष्म का पक्षी व्यूह</div><div class="l2" id="cvl2">पांडवों पर टूट पड़ा!</div>', '<div class="tag">महाभारत · दूसरा दिन</div><div class="l1" id="cvl1">भीष्म बनाम अर्जुन</div><div class="l2" id="cvl2">कौन पीछे हटा?</div>')
R('<div class="red">24 लाख vs 15 लाख 😳</div><div class="bot" id="cvb"><b>कौरव</b> &nbsp;पक्षी व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;वज्र व्यूह</div>', '<div class="red">बाण व्यूह vs क्रौंच व्यूह 😳</div><div class="bot" id="cvb"><b>कौरव</b> &nbsp;बाण व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;क्रौंच व्यूह</div>')
s = s.replace("__PAL__", PAL)
s = s.replace('const Q = new URLSearchParams(location.search),', 'const MV = __MV__, WE = __WE__; const Q = new URLSearchParams(location.search),', 1)
open("mahabharata-day2-3d-m.html", "w").write(s.replace("__MV__", "true").replace("__WE__", "false"))
open("mahabharata-day2-3d-w.html", "w").write(s.replace("__MV__", "true").replace("__WE__", "true").replace('id="cvl1">भीष्म बनाम अर्जुन', 'id="cvl1">क्रौंच के पंखों ने').replace('id="cvl2">कौन पीछे हटा?', 'id="cvl2">बाण व्यूह को घेरा!').replace('<div class="red">बाण व्यूह vs क्रौंच व्यूह 😳', '<div class="red">23 लाख vs 14 लाख 😳'))
s = s.replace("__WE__", "false")
s = s.replace("__MV__", "false")
# orange Kauravas vs royal blue Pandavas (the Day 1 look-B colours), everywhere: armies, glows, tags, score bars
import re as _re
b = open("mahabharata-day1-3d-b.html").read(); i = b.index("const ARMY = {"); j = b.index("} };", i) + 4
s = s.replace(s[s.index("const ARMY = {"):s.index("} };", s.index("const ARMY = {")) + 4], b[i:j])
for a_, b_ in [("#34d3bf", "#5a92ff"), ("#e0463a", "#ff8a2a"), ("#1fbfa8", "#f4f0e6"), ("#9ff0de", "#a8c4ff"), ("52,211,191", "90,146,255"), ("170,255,240", "170,200,255"), ("200,255,245", "200,220,255"), ("255,110,86", "255,150,60"), ("110,240,220", "120,170,255"), ("190,255,240", "190,215,255")]:
    s = s.replace(a_, b_)
open("mahabharata-day2-3d.html", "w").write(s)
print("ok")

# Mahabharata Day 3 (3D war-camera): Kaurava Garuda vs Pandava half-moon (Ardhachandra).
# Built on the Day 2 "wings" reel that did well (mahabharata-day2-3d-w.html): whole armies march in from frame 1
# and collide at 2.6 s, the Garuda's wings swing down and strike the half-moon's horns, then the Day 3 story:
# Bhima's arrow knocks Duryodhana out, the Kauravas flee, the taunt, Bhishma's arrow storm, Krishna runs at
# Bhishma with the Sudarshana and Arjuna stops him, Arjuna's volley pushes the Kauravas back, gold gada teaser.
# Run from kahani-reels/: python3 tools/mk_mahabharata_day3_3d.py   (rebuild mahabharata-day2-3d-w.html first if Day 2 changed)
s = open("mahabharata-day2-3d-w.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
def RB(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]

R("Mahabharata Day 2 (Kaurava arrowhead vs Pandava crane)", "Mahabharata Day 3 (Kaurava Garuda vs Pandava half-moon)")
# ---- HUD: the day-2 end counts carry over
R('<div id="day">दूसरा दिन</div>', '<div id="day">तीसरा दिन</div>')
R('<div id="dn">दिन 2 / 18</div>', '<div id="dn">दिन 3 / 18</div>')
R('<div class="num" id="nk">23,84,300</div>', '<div class="num" id="nk">23,23,100</div>')
R('<div class="num" id="np">14,78,100</div>', '<div class="num" id="np">14,59,500</div>')
R("fmtIN(2384300 - lk - yv)", "fmtIN(2323100 - lk - yv)"); R("fmtIN(1478100 - lp + yv)", "fmtIN(1459500 - lp + yv)")
RB("const TITLES = [", "const CON = ", '''const TITLES = ["कौरवों का गरुड़ व्यूह", "पांडवों का अर्धचंद्र व्यूह", "गरुड़ के पंख टूट पड़े", "भीम का बाण, दुर्योधन बेहोश", "कौरव सेना भागी",
  "दुर्योधन का ताना", "भीष्म का क्रोध", "कृष्ण ने उठाया सुदर्शन", "अर्जुन का वचन", "तीसरा दिन, पांडवों के नाम"];
''')
R('voiceover/day2-3d/day2-timeline.json', 'voiceover/day3-3d/day3-timeline.json')
R('voiceover/day2-3d/day2-plan-timeline.json', 'voiceover/day3-3d/day3-timeline.json')

# ---- formations: Kaurava Garuda (beak toward the Pandavas), Pandava half-moon with the horns toward the Kauravas
RB("const VY = true;", "window.COUNTS", r'''const VY = true;
const GWG = { R: [[630, 510], [720, 468], [820, 428], [920, 392], [1032, 366], [1008, 416], [1040, 440], [988, 466], [1010, 500], [948, 516], [960, 556], [888, 568], [898, 610], [828, 618], [830, 660], [760, 656], [742, 700], [660, 700]] };
const HC = { ox: 540, oy: 1060, oR: 420, ix: 540, iy: 960, iR: 360 }; // half-moon = outer disc minus inner disc
{ SOL.length = 0;
  const wmask = draw => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const m = c.getContext("2d"); m.translate(60, -300); m.fillStyle = "#fff"; m.strokeStyle = "#fff"; m.lineJoin = "round"; draw(m); return m.getImageData(0, 0, 1200, 1200).data; };
  const inW = (M, x, y) => { const ix = Math.round(x + 60), iy = Math.round(y - 300); return ix >= 0 && iy >= 0 && ix < 1200 && iy < 1200 && M[(iy * 1200 + ix) * 4] > 128; };
  const poly = (m, P) => { m.beginPath(); P.forEach(([x, y], i) => i ? m.lineTo(x, y) : m.moveTo(x, y)); m.closePath(); m.fill(); };
  const wingL = GWG.R.map(([x, y]) => [1080 - x, y]);
  const MWR = wmask(m => poly(m, GWG.R)), MWL = wmask(m => poly(m, wingL));
  const MG = wmask(m => { poly(m, GWG.R); poly(m, wingL);
    m.beginPath(); m.ellipse(540, 600, 132, 190, 0, 0, 7); m.fill();                       // body
    m.beginPath(); m.ellipse(540, 800, 66, 78, 0, 0, 7); m.fill();                         // head
    poly(m, [[500, 850], [580, 850], [540, 905]]);                                          // beak
    poly(m, [[492, 430], [588, 430], [622, 318], [590, 336], [562, 296], [540, 326], [518, 296], [490, 336], [458, 318]]); }); // tail fan
  const MT = wmask(m => poly(m, [[492, 430], [588, 430], [622, 318], [590, 336], [562, 296], [540, 326], [518, 296], [490, 336], [458, 318]]));
  const MH = wmask(m => { m.globalCompositeOperation = "source-over"; m.beginPath(); m.arc(HC.ox, HC.oy, HC.oR, 0, 7); m.fill(); m.globalCompositeOperation = "destination-out"; m.beginPath(); m.arc(HC.ix, HC.iy, HC.iR, 0, 7); m.fill(); });
  // edge of each army facing the enemy, per column
  const kEdge = {}, pEdge = {};
  for (let x = -40; x < 1120; x += 4) { let y = 920; while (y > 300 && !inW(MG, x, y)) y -= 3; kEdge[x >> 2] = y; y = 600; while (y < 1500 && !inW(MH, x, y)) y += 3; pEdge[x >> 2] = y; }
  const kE = x => kEdge[Math.round(x) >> 2] ?? 300, pE = x => pEdge[Math.round(x) >> 2] ?? 1500;
  let r = 0; for (let y = 310; y < 1490; y += STEP * 0.87, r++) for (let x = -40 + (r & 1 ? STEP / 2 : 0); x < 1120; x += STEP) { const xx = x + (rnd() - 0.5) * 4.2, yy = y + (rnd() - 0.5) * 4.2;
    if (inW(MG, xx, yy)) { const wing = inW(MWR, xx, yy) && xx > 650 ? 1 : inW(MWL, xx, yy) && xx < 430 ? -1 : 0, tail = inW(MT, xx, yy), d = kE(xx) - yy;
      SOL.push({ x: xx, y: yy, a: "K", grp: tail ? 2 : d < 50 ? 0 : 1, front: tail ? 0 : clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing, kal: 0 }); }
    else if (inW(MH, xx, yy)) { const d = yy - pE(xx), horn = Math.abs(xx - 540) > 290 ? Math.sign(xx - 540) : 0;
      SOL.push({ x: xx, y: yy, a: "P", grp: d < 50 ? 0 : yy > 1380 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, horn }); } } }
''')
R("for (const s of SOL) { s.mix = rnd(); s.rear = s.grp === 2 ? 1 : 0; s.cav = 0; } { const top = {}; for (const s of SOL) if (s.a === \"P\" && s.wing) { const c = s.x >> 3; top[c] = Math.min(top[c] ?? 1e9, s.y); } for (const s of SOL) if (s.a === \"P\" && s.wing) s.wf = clamp(1 - (s.y - top[s.x >> 3]) / 70); }",
  "for (const s of SOL) { s.mix = rnd(); s.rear = s.grp === 2 ? 1 : 0; s.cav = 0; } { const bot = {}; for (const s of SOL) if (s.a === \"K\" && s.wing) { const c = s.x >> 3; bot[c] = Math.max(bot[c] ?? -1e9, s.y); } for (const s of SOL) if (s.a === \"K\" && s.wing) s.wf = clamp(1 - (bot[s.x >> 3] - s.y) / 70); }")

# ---- motion over the day
RB("const KF0 = () =>", "function assignDeaths()", r'''const KF0 = () => 905, PF0 = () => 1320; // front edges at rest (Garuda beak tip, bottom of the half-moon's mouth)
const MEET = 2.6;                                  // the wings meet the horns here
const STRIKE = () => WD(2, 8);                     // "टूट पड़े": the wings strike
const HIT_GADA = STRIKE, HIT_SATYAKI = () => WD(3, 5), PUSH = () => WD(8, 10);   // (names kept from Day 2) wing strike, Bhima's arrow, Arjuna's push
const FLEE = () => B(4), RALLY = () => B(6), STORM = () => WD(6, 1);
const MST = 130, mk = t => 1 - Math.pow(1 - seg(t, 0, MEET), 2); // whole armies start further apart and march in together
function advP(t) { return 30 * mk(t); }
function advK(t) { return 60 * mk(t); }
function retreat(t) { return 40 * ease(seg(t, B(9), B(9) + 2.5)); }
function warAmt(t) { return ease(seg(t, MEET - 0.6, MEET + 0.4)) * (1 - 0.7 * ease(seg(t, B(9), B(9) + 2.2))); }
function flee(t) { return ease(seg(t, FLEE() - 0.1, E(4) + 0.4)) * (1 - ease(seg(t, RALLY() - 0.6, STORM() + 0.3))); }
// shape of the Kaurava front (positive = pushed toward the Pandavas)
function front(x, t) { const dx = x - 540;
  const beak = 150 * ease(seg(t, STRIKE() - 0.3, E(2) + 0.6)) * (1 - ease(seg(t, FLEE(), E(4)))) + 170 * ease(seg(t, STORM() - 0.2, E(6) + 0.4));  // Bhishma drives into the half-moon's mouth
  const G = -130 * flee(t) - 150 * ease(seg(t, PUSH() - 0.4, E(8) + 1.0));                                                   // the Kauravas flee; Arjuna pushes them back
  const sway = 12 * Math.sin(t * 0.45 + x * 0.0045) * warAmt(t);
  return beak * gauss(dx / 120) + G + sway; }
const bulge = front;
function reinf(t) { return ease(seg(t, MEET, B(3))) * (1 - 0.6 * ease(seg(t, B(9), E(9)))); }
function pincer(t) { return 0; }
// the Garuda's wings: swing forward as the armies meet, then strike the horns on "टूट पड़े"; they fall back with the army
// wing beats: each one pulls the wings back, then slams them down hard on the horns (with overshoot)
const FLAPS = () => [1.4, MEET, STRIKE(), STRIKE() + 0.95];
function flap(t) { let v = 0; for (const T of FLAPS()) { const u = t - T; if (u < -0.6 || u > 0.3) continue;
    v += u < -0.15 ? -0.6 * ease((u + 0.6) / 0.45) : u < 0 ? -0.6 + 0.9 * Math.pow((u + 0.15) / 0.15, 2) : 0.3 * (1 - ease(u / 0.3)); } return v; }
function wings(t) { return ((0.45 * ease(seg(t, 0.5, MEET + 0.1)) + 0.55 * ease(seg(t, STRIKE() - 0.45, STRIKE() + 0.1))) + 0.65 * flap(t)) * (1 - 0.6 * flee(t)) * (1 - 0.5 * ease(seg(t, PUSH() - 0.4, E(8) + 1))); }
function wingPt(sd, t) { return solPos({ x: 540 + sd * 330, y: 600, a: "K", grp: 1, front: 0.5, ph: 0, wing: sd, wf: 0, mix: 0.5 }, t); }
let BSF = null, WCN = {};
function press(t) { return ease(seg(t, CON(), CON() + 2.4)) * (1 - 0.5 * ease(seg(t, PUSH() - 0.4, E(8) + 1))); }
// Pandavas: the horns curl in on the Garuda after the strike; the army scatters under Bhishma's storm; they chase when the Kauravas flee
function hornIn(t) { return ease(seg(t, STRIKE() + 0.2, E(3))) * (1 - 0.5 * ease(seg(t, STORM(), E(6)))) + 0.4 * ease(seg(t, PUSH(), E(8) + 1)); }
function scatter(t) { return ease(seg(t, STORM() - 0.1, E(6) + 0.2)) * (1 - ease(seg(t, B(8), E(8)))); }
function solPos(s, t) { let x = s.x, y = s.y; const F = front(s.x, t), w = warAmt(t);
  if (s.a === "K") { y += advK(t) - MST * (1 - mk(t)) + F * (0.75 + 0.25 * s.front) + 50 * press(t) * (0.6 + 0.4 * s.front) + (85 * (s.rear || 0) + 45 * (1 - s.front)) * reinf(t) - 40 * ease(seg(t, B(9), B(9) + 2.5));
    if (s.wing) { const k = wings(t), px = 540 + s.wing * 100, py = 560, th = s.wing * 0.86 * k, c = Math.cos(th), sn = Math.sin(th), rx = s.x - px, ry = s.y - py;   // the wing swings down round the shoulder as one block
      x += px + rx * c - ry * sn - s.x - s.wing * 30 * k; y += py + rx * sn + ry * c - s.y + 60 * k;
      const wf = s.wf || 0, kk = clamp((k - 0.4) / 0.3); if (wf > 0 && kk > 0) { const mz = 0.55 + 0.45 * Math.sin(s.x * 0.03 + t * 0.4), m = (8 + 48 * Math.pow(s.mix || 0, 1.4) * mz) * wf * kk;
        x += -s.wing * 0.35 * m + Math.sin(t * 2.4 + s.ph) * 1.3 * wf * kk; y += 0.9 * m + Math.cos(t * 2.1 + s.ph) * 1.3 * wf * kk; } } }
  else { y += -advP(t) + MST * (1 - mk(t)) + retreat(t) - (85 * (s.rear || 0) + 45 * (1 - s.front)) * reinf(t) - 50 * flee(t);
    if (s.horn) { const k = hornIn(t), px = 540 + s.horn * 300, py = 1150, th = s.horn * 0.32 * k, c = Math.cos(th), sn = Math.sin(th), rx = s.x - px, ry = s.y - py; x += px + rx * c - ry * sn - s.x; y += py + rx * sn + ry * c - s.y; }
    const sc = scatter(t); if (sc > 0) { const dx = s.x - 540, dy = s.y - 900, d = Math.hypot(dx, dy) || 1; x += dx / d * 36 * sc * (0.4 + s.mix) + Math.sin(s.ph * 3) * 14 * sc; y += dy / d * 36 * sc * (0.4 + s.mix); } }
  if (w > 0 && s.front > 0.3 && !s.wing) { const f = (s.front - 0.3) / 0.7 * w, mz = 0.55 + 0.45 * Math.sin(s.x * 0.021 + t * 0.35) * Math.sin(s.x * 0.007 - t * 0.2);
    y += (s.a === "K" ? 1 : -1) * (10 + 50 * Math.pow(s.mix || 0, 1.4) * mz) * f; x += Math.sin(t * 2.4 + s.ph) * 1.3 * f; y += Math.cos(t * 2.1 + s.ph) * 1.3 * f; }
  return [x, y]; }
''')
RB("function assignDeaths()", "// heroes: path keys", r'''function assignDeaths() {
  const Z = [["P", 0, 330, STRIKE() - 0.1, E(3), 0.6, 0.75], ["P", 750, 1080, STRIKE() - 0.1, E(3), 0.6, 0.75],   // the wings smash the horns
    ["K", 0, 400, MEET + 0.3, E(8), 0.4, 0.6], ["K", 680, 1080, MEET + 0.3, E(8), 0.4, 0.6],                       // the wing tips are cut down too
    ["K", 380, 700, FLEE() - 0.2, E(4) + 0.4, 0.35, 0.5],                                                            // routed as they flee
    ["P", 120, 960, STORM() - 0.1, E(6) + 0.6, 0.55, 0.8],                                                           // Bhishma's arrow storm
    ["K", 200, 880, PUSH() - 0.2, E(8) + 0.6, 0.85, 0.9],                                                           // Arjuna's arrows clear the Kaurava front
    ["K", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4], ["P", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4]];
  for (const s of SOL) { if (s.grp === 2) continue;
    for (const [a, x0, x1, t0, t1, ch, dep] of Z) { if (s.a !== a || s.x < x0 || s.x > x1) continue; const d = 1 - s.front; if (d > dep) continue;
      if (rnd() < ch * (1 - d / dep * 0.5)) { const dt = t0 + (d / dep) * (t1 - t0) * 0.85 + rnd() * 0.6; if (dt < s.dieT) s.dieT = dt; } } } }
function losses(t) { const k = ease(seg(t, MEET, E(8) + 0.5)); return [Math.round(lerp(0, 58400, Math.pow(k, 1.3)) / 10) * 10, Math.round(lerp(0, 31200, Math.pow(k, 0.8)) / 10) * 10]; }

''')
# ---- heroes
RB("let HEROES = [];", "// Kalinga elephant herd", r'''let HEROES = [];
let KRI = null; // Krishna's run: t -> [x, y, k] (k = how far, 0 = on the chariot)
function setupHeroes() {
  const hk = (a, p, grp = 1) => { const wing = 0, horn = a === "P" && Math.abs(p[0] - 540) > 290 ? Math.sign(p[0] - 540) : 0; return t => solPos({ x: p[0], y: p[1], a, grp, front: 0, ph: 0, wing, horn, mix: 0.5 }, t); };
  const D = [ // id, army, kind, name, place, label side, size
    ["bhishma", "K", "chariot", "भीष्म", [540, 850], [-1, -1], 1.25],
    ["drona", "K", "chariot", "द्रोण", [540, 740], [1, -1]],
    ["duryo", "K", "chariot", "दुर्योधन", [540, 560], [1, -1], 1.1],
    ["kripa", "K", "chariot", "कृप", [400, 520], [-1, -1]],
    ["shalya", "K", "chariot", "शल्य", [680, 520], [1, -1]],
    ["arjuna", "P", "chariot", "अर्जुन", [168, 1010], [-1, 1], 1.15],
    ["bhima", "P", "chariot", "भीम", [912, 1010], [1, 1], 1.1],
    ["dhrishta", "P", "chariot", "धृष्टद्युम्न", [330, 1350], [-1, 1]],
    ["satyaki", "P", "chariot", "सात्यकि", [750, 1350], [1, 1]],
    ["yudhi", "P", "chariot", "युधिष्ठिर", [540, 1410], [1, 1]]];
  const F = {}; for (const d of D) F[d[0]] = hk(d[1], d[4]);
  // Duryodhana: hit by Bhima's arrow, his charioteer drives him out of the fight; back to Bhishma to taunt him
  const duK = t => { const p = F.duryo(t), o = ease(seg(t, HIT_SATYAKI() + 0.25, E(3) + 0.9)) * (1 - ease(seg(t, B(5) - 0.3, WD(5, 4)))), q = F.bhishma(t), tn = ease(seg(t, B(5) - 0.3, WD(5, 4))) * (1 - ease(seg(t, E(6), E(6) + 1.5)));
    return [p[0] + 90 * o + (q[0] + 70 - p[0]) * tn, p[1] - 220 * o + (q[1] - 80 - p[1]) * tn]; };
  // Krishna runs from Arjuna's chariot at Bhishma; Arjuna runs after him and holds his feet
  const K0 = WD(7, 10), K1 = WD(8, 3), BK = t => F.bhishma(t);
  KRI = t => { const A = F.arjuna(t), Bh = BK(t), k = 0.72 * ease(seg(t, K0 + 0.15, K1)), back = ease(seg(t, WD(8, 5), WD(8, 9) + 0.3)), kk = k * (1 - back); return [lerp(A[0], Bh[0], kk), lerp(A[1] - 20, Bh[1] + 40, kk), kk]; };
  const arK = t => { const A = F.arjuna(t), c = ease(seg(t, WD(7, 14), K1)) * (1 - ease(seg(t, WD(8, 5), WD(8, 9) + 0.3))), q = KRI(Math.min(t, K1)); return [lerp(A[0], q[0] - 30, c), lerp(A[1], q[1] + 34, c)]; };
  const SHOW = { bhishma: t => CV || t < B(1) + 0.2 || (t > WD(5, 8) + 0.6 && t < E(6) + 0.3), duryo: t => (t > B(3) + 0.3 && t < E(4) + 0.2) || (t > B(5) - 0.2 && t < WD(5, 8) + 0.6),
    bhima: t => (t > WD(1, 7) - 0.1 && t < WD(1, 9) - 0.1) || (t > B(3) - 0.2 && t < HIT_SATYAKI() - 0.1), arjuna: t => (t > WD(1, 9) - 0.1 && t < E(1) + 0.4) || (t > WD(8, 0) - 0.2 && t < E(8) + 0.4) };
  const MOVE = { duryo: duK, arjuna: arK };
  HEROES = D.map(d => ({ id: d[0], a: d[1], kind: d[2], nm: d[3], lab: d[5], big: d[6] || 1, at: MOVE[d[0]] || F[d[0]], show: SHOW[d[0]] || (t => false) }));
}
''')
R("function eleAt(e, t) { const ch = ease(seg(t, WD(5, 9) - 1.2, E(5) + 0.6)), b = HEROES.find(h => h.id === \"bhima\").at(Math.min(t, E(5) + 0.6));", "function eleAt(e, t) { const ch = 0, b = [0, 0];")
# ---- arrows
RB("  const HB = id => HEROES.find(h => h.id === id).at(t);\n  const duel", "function ring(", r'''  const HB = id => HEROES.find(h => h.id === id).at(t);
  const glowArrow = (A, Bp, HS, dur, arc) => { if (t < HS - dur || t > HS + 0.6) return; const p = seg(t, HS - dur, HS);
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; const P = q => PJ(lerp(A[0], Bp[0], q), lerp(A[1], Bp[1], q), 12 + Math.sin(q * Math.PI) * arc);
    if (t < HS) { for (let j = 0; j < 14; j++) { const q0 = p - j * 0.025, q1 = q0 - 0.025; if (q1 < 0) break; const a = P(q0), b = P(q1), f = 1 - j / 14;
        g.strokeStyle = `rgba(200,${235 + 20 * f | 0},255,${0.9 * f})`; g.lineWidth = 3 + 11 * f; g.shadowBlur = 24; g.shadowColor = "#bff4ff"; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      const h = P(p); g.fillStyle = "#fff"; g.beginPath(); g.arc(h[0], h[1], 11, 0, 7); g.fill(); }
    else { const u = (t - HS) / 0.6, [sx, sy, k] = PJ(Bp[0], Bp[1], 6); g.fillStyle = `rgba(230,250,255,${0.8 * (1 - u)})`; g.beginPath(); g.arc(sx, sy, (12 + 60 * u) * k, 0, 7); g.fill(); }
    g.restore(); };
  { const HS = HIT_SATYAKI(); glowArrow(HB("bhima"), HEROES.find(h => h.id === "duryo").at(HS), HS, 1.2, 140); }   // Bhima's arrow at Duryodhana
  if (t > STORM() - 0.3 && t < E(6) + 0.5) { const A = HB("bhishma"), w = clamp((E(6) + 0.5 - t) / 0.5) * clamp((t - STORM() + 0.3) / 0.3);   // Bhishma's arrow storm over the half-moon
    for (let i = 0; i < 150; i++) { const Q = ARW[i % ARW.length], o = (i / ARW.length | 0) * 0.41, a = (Q[0] + o) % 1, b = Q[1], c = Q[2], d = (Q[3] + o * 1.3) % 1; const p = (t * (1.3 + c * 0.5) + d) % 1;
      const ang = Math.PI * (0.08 + 0.84 * a), tx = 540 - Math.cos(ang) * (300 + b * 110), ty = 1060 + Math.sin(ang) * (300 + b * 110) - 60; streak(A[0] + (c - 0.5) * 40, A[1] + 10, tx, ty, p, 120, `rgba(255,214,90,${0.95 * w})`, 2.5); } }
  if (t > PUSH() - 0.6 && t < E(8) + 0.8) { const A = HB("arjuna"), w = clamp((E(8) + 0.8 - t) / 0.6); for (let i = 0; i < 140; i++) { const Q = ARW[i % ARW.length], o = (i / ARW.length | 0) * 0.37, a = (Q[0] + o) % 1, b = Q[1], c = Q[2], d = (Q[3] + o * 1.7) % 1; const p = (t * (1.2 + c * 0.5) + d) % 1;
    const tx = 240 + a * 600, ty = 760 + advK(t) + front(tx, t) - b * 260; streak(A[0] + (c - 0.5) * 60, A[1] - 10, tx, ty, p, 110, `rgba(170,255,240,${0.95 * w})`, 2.6); } } }
''')
R("const x0 = 150 + a * 780, x1 = x0 + (b - 0.5) * 160;", "const x0 = 120 + a * 840, x1 = x0 + (b - 0.5) * 160;")
R("const fx = front(x0, t), s0 = up ? PF0() - advP(t) + fx + retreat(t) + 10 : KF0() + advK(t) + fx - 10, s1 = up ? KF0() + advK(t) + fx - 60 : PF0() - advP(t) + fx + retreat(t) + 60;",
  "const fx = front(x0, t), ky = 720 + advK(t) + fx * gauss((x0 - 540) / 300), py = 980 - advP(t) + retreat(t) + 120 * gauss((x0 - 540) / 250), s0 = up ? py + 10 : ky - 10, s1 = up ? ky - 60 : py + 60;")
# ---- rings: Bhishma from frame 1 (like the Day 1 beak), then one at a time on the hero of each beat
R('ring(...HB("bhishma"), t, CON(), "255,230,170"); ring(...HB("arjuna"), t, CON() + 0.25, "200,255,245"); ring(...HB("bhima"), t, HIT_GADA(), "255,220,150", 2); }',
  'ring(...HB("bhishma"), t, CON(), "255,230,170"); ring(...HB("duryo"), t, HIT_SATYAKI(), "200,240,255", 2); ring(...HB("bhishma"), t, STORM() - 0.1, "255,150,110"); ring(...HB("arjuna"), t, WD(8, 3), "200,255,245", 2); ring(...HB("arjuna"), t, PUSH(), "200,255,245"); for (const T of FLAPS().filter(T => T >= MEET)) for (const sd of [-1, 1]) { const w = wingPt(sd, T); ring(w[0], w[1] + 60, t, T, "240,205,150", 2); } }')
# Krishna (gold light with the spinning Sudarshana) and the gold gada at the end, in place of the Day 2 crane glow
RB("const GA = (() =>", "// ---------- render ----------", r'''function krishna(t) { if (COVER || !KRI) return; const t0 = WD(7, 10) - 0.15, t1 = WD(8, 9) + 0.6; if (t < t0 || t > t1) return; const a = clamp((t - t0) / 0.25) * clamp((t1 - t) / 0.4);
  const [x, y, k] = KRI(t), [sx, sy, pk0] = PJ(x, y, 24), pk = pk0 * (CV ? 2.3 : 1);
  g.save(); g.globalAlpha = a;
  for (let i = 1; i <= 9; i++) { const q = KRI(t - i * 0.12); if (q[2] < 0.01) break; const [fx, fy, fk] = PJ(q[0], q[1], 2); g.fillStyle = `rgba(255,220,120,${0.35 * (1 - i / 10)})`; g.beginPath(); g.ellipse(fx, fy, 9 * fk, 9 * fk * SQ, 0, 0, 7); g.fill(); }  // glowing steps
  const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 120 * pk); gr.addColorStop(0, "rgba(255,236,160,.85)"); gr.addColorStop(0.35, "rgba(255,200,80,.35)"); gr.addColorStop(1, "rgba(255,180,60,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 120 * pk, 0, 7); g.fill();
  g.fillStyle = "#2a3c8a"; g.strokeStyle = "#ffe9a0"; g.lineWidth = 3; g.beginPath(); g.arc(sx, sy, 14 * pk0 * (CV ? 1.4 : 1), 0, 7); g.fill(); g.stroke();                                   // Krishna's token (blue)
  const cx = sx, cy = sy - 46 * pk, R0 = 26 * pk, sp = t * 14; g.save(); g.translate(cx, cy); g.rotate(sp); g.shadowBlur = 22; g.shadowColor = "#ffcc40";        // the Sudarshana, spinning
  g.strokeStyle = "#fff3c0"; g.lineWidth = 4 * pk; g.beginPath(); g.arc(0, 0, R0, 0, 7); g.stroke(); g.lineWidth = 2 * pk; g.beginPath(); g.arc(0, 0, R0 * 0.45, 0, 7); g.stroke();
  for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; g.beginPath(); g.moveTo(Math.cos(an) * R0 * 0.45, Math.sin(an) * R0 * 0.45); g.lineTo(Math.cos(an) * R0, Math.sin(an) * R0); g.stroke();
    g.fillStyle = "#ffd23a"; g.beginPath(); g.moveTo(Math.cos(an) * R0, Math.sin(an) * R0); g.lineTo(Math.cos(an + 0.13) * R0 * 1.28, Math.sin(an + 0.13) * R0 * 1.28); g.lineTo(Math.cos(an + 0.26) * R0, Math.sin(an + 0.26) * R0); g.fill(); }
  g.restore();
  const ly = CV ? sy + 18 : sy + 52 * pk0; g.font = CV ? '800 54px "Baloo 2"' : '800 30px "Baloo 2"'; g.textAlign = CV ? "left" : "center"; const lx = CV ? sx + 46 : sx; g.lineWidth = CV ? 11 : 7; g.strokeStyle = "rgba(0,0,0,.85)"; g.strokeText("कृष्ण", lx, ly); g.fillStyle = "#ffe08a"; g.fillText("कृष्ण", lx, ly); g.restore(); }
// the end: a gold gada draws itself over the Kaurava army, then the day-4 question
function craneGlow(t) { krishna(t); if (COVER || CV) return; const t0 = WD(9, 9) - 0.1, k = ease(seg(t, t0, t0 + 1.3)), dk = seg(t, t0 - 0.4, t0 + 0.3); if (dk <= 0) return;
  const gr = g.createLinearGradient(0, 380, 0, 1350); gr.addColorStop(0, `rgba(8,4,2,${0.7 * dk})`); gr.addColorStop(0.8, `rgba(8,4,2,${0.55 * dk})`); gr.addColorStop(1, "rgba(8,4,2,0)"); g.fillStyle = gr; g.fillRect(0, 380, 1080, 970);
  // the gada: ridged round head with a spike, a banded shaft, drawn line by line
  const P = new Path2D(); P.ellipse(0, -120, 104, 124, 0, 0, Math.PI * 2);
  for (const rx of [52]) { P.moveTo(0, -244); P.ellipse(0, -120, rx, 124, 0, -Math.PI / 2, Math.PI / 2); P.moveTo(0, -244); P.ellipse(0, -120, rx, 124, 0, -Math.PI / 2, Math.PI / 2, true); }
  P.moveTo(-12, -244); P.lineTo(0, -290); P.lineTo(12, -244);
  P.moveTo(-15, 2); P.lineTo(-15, 330); P.lineTo(15, 330); P.lineTo(15, 2); for (const y of [40, 240, 290]) { P.moveTo(-22, y); P.lineTo(22, y); }
  P.moveTo(-30, 330); P.lineTo(30, 330); P.lineTo(0, 362); P.closePath();
  g.save(); g.translate(560, 940); g.rotate(-0.38); g.lineJoin = "round"; g.lineCap = "round"; g.setLineDash([3400 * k, 99999]);
  for (const [lw, col, bl] of [[16, "rgba(255,190,60,.35)", 24], [7, "rgba(255,214,90,.95)", 12], [2.6, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.stroke(P); }
  g.setLineDash([]); if (k > 0.9) { const f = clamp((k - 0.9) / 0.1), hg = g.createRadialGradient(-30, -160, 10, 0, -120, 130); hg.addColorStop(0, `rgba(255,240,170,${0.55 * f})`); hg.addColorStop(1, `rgba(220,150,30,${0.3 * f})`);
    g.fillStyle = hg; g.beginPath(); g.ellipse(0, -120, 104, 124, 0, 0, 7); g.fill(); g.fillStyle = `rgba(230,170,50,${0.35 * f})`; g.fillRect(-15, 2, 30, 328); } g.restore();
  const q = clamp((t - WD(9, 15) + 0.1) / 0.25); if (q > 0) { g.save(); g.globalAlpha = q; g.translate(540, 500); const sc = 1 + 1.2 * (1 - easeOut(clamp((t - WD(9, 15) + 0.1) / 0.18))); g.scale(sc, sc); g.textAlign = "center";
    g.font = '800 40px "Baloo 2"'; g.lineWidth = 9; g.strokeStyle = "#000"; g.strokeText("कल · चौथा दिन", 0, -62); g.fillStyle = "#ffd23a"; g.fillText("कल · चौथा दिन", 0, -62);
    g.font = '800 92px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#5a0a06"; g.strokeText("कितने बचेंगे?", 0, 30); g.fillStyle = "#fff"; g.fillText("कितने बचेंगे?", 0, 30); g.restore(); } }
''')
# ---- camera: top-down glide between the beats (the camera the owner liked)
i = s.index("  const BM = MV ? [790, 940]"); j = s.index("\n", i)
s = s[:i] + "  const K = [[0, [540, 905, 0.64]], [MEET + 0.2, [540, 920, 0.78]], [B(1) + 0.2, [540, 930, 0.76]], [B(2) + 0.4, [540, 890, 0.72]], [B(3) + 0.1, [640, 810, 0.76]], [B(4) + 0.1, [560, 790, 0.74]], [B(5) + 0.2, [560, 760, 0.95]], [B(6) + 0.1, [540, 960, 0.82]], [B(7) + 0.6, [380, 930, 0.9]], [B(8) + 1.1, [500, 900, 0.86]], [PUSH() - 0.2, [540, 880, 0.82]], [WD(9, 7) - 0.2, [540, 900, 0.8]], [WD(9, 7) + 1.2, [540, 700, 0.84]], [DURATION + 1, [540, 700, 0.85]]];" + s[j:]
R("for (const [h0, amp] of [[MEET, 6], [CON(), 5], [HIT_GADA(), 12], [HIT_SATYAKI(), 7], [PUSH(), 9]])", "for (const [h0, amp] of [[MEET, 6], [CON(), 5], [HIT_GADA(), 12], [HIT_SATYAKI(), 7], [STORM(), 8], [PUSH(), 9], ...FLAPS().filter(T => T !== MEET && T !== STRIKE()).map(T => [T, T < MEET ? 4 : 7])])")
# ---- army tags
R('armyTag(A[0], A[1], "कौरव सेना", "बाण व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "क्रौंच व्यूह", ARMY.P.ui, tp); }',
  'armyTag(A[0], A[1], "कौरव सेना", "गरुड़ व्यूह", ARMY.K.ui, tp); armyTag(P[0], P[1], "पांडव सेना", "अर्धचंद्र व्यूह", ARMY.P.ui, tk); }')
R("const A = PJ(540, 470, 20), P = PJ(540, 1300 + retreat(t), 20);", "const A = PJ(540, 400 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1420 - advP(t) + MST * (1 - mk(t)), 20);")
# ---- cover (?cv=1)
R('<div class="tag">महाभारत · दूसरा दिन</div>', '<div class="tag">महाभारत · तीसरा दिन</div>')
R('id="cvl1">क्रौंच के पंखों ने', 'id="cvl1">कृष्ण ने तोड़ी कसम')
R('id="cvl2">बाण व्यूह को घेरा!', 'id="cvl2">उठाया सुदर्शन चक्र!')
R('<div class="red">23 लाख vs 14 लाख 😳', '<div class="red">गरुड़ vs अर्धचंद्र 😳')
R("<b>कौरव</b> &nbsp;बाण व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;क्रौंच व्यूह", "<b>कौरव</b> &nbsp;गरुड़ व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;अर्धचंद्र व्यूह")

# ---- cover (?cv=1): the wings hitting the half-moon, clean formations with gold outlines, Krishna fixed on screen
R("function warAmt(t) { return ", "function warAmt(t) { if (CV) return 0; return ")
R("kk = clamp((k - 0.4) / 0.3);", "kk = CV ? 0 : clamp((k - 0.4) / 0.3);")
R("assignDeaths(); setupHeroes();", "assignDeaths(); if (CV) for (const s of SOL) s.dieT = 1e9; setupHeroes();")
R("function arrows(t) { ", "function arrows(t) { if (CV) return; ")
R("  { const HB = id => HEROES.find(h => h.id === id).at(t); ring(", "  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring(")
R("function wings(t) { return", "function wings(t) { if (CV) return 1; return")
R("if (t < t0 || t > t1) return; const a = clamp((t - t0) / 0.25) * clamp((t1 - t) / 0.4);", "if (!CV && (t < t0 || t > t1)) return; const a = CV ? 1 : clamp((t - t0) / 0.25) * clamp((t1 - t) / 0.4);")
R("const [x, y, k] = KRI(t), [sx, sy, pk0] = PJ(x, y, 24),", "const [x, y, k] = KRI(t), [sx, sy, pk0] = CV ? CVK : PJ(x, y, 24),")
R("CV ? [540, VY ? 845 : 930, 1.08]", "CV ? CVCAM")
R("  for (const h of HEROES) { const dT", r"""  if (CV) armyOutline(t);
  for (const h of HEROES) { const dT""")
R("function craneGlow(t) {", r"""const CVCAM = (Q.get("cvcam") || "540,900,0.8").split(",").map(Number), CVK = (Q.get("cvk") || "337,1280,1.75").split(",").map(Number);
let OLM = null, OLR = null;
function armyOutline(t) { if (!OLM) { OLM = document.createElement("canvas"); OLM.width = 1080; OLM.height = 1920; OLR = document.createElement("canvas"); OLR.width = 1080; OLR.height = 1920; }
  const m = OLM.getContext("2d"), r = OLR.getContext("2d");
  for (const a of ["K", "P"]) { m.clearRect(0, 0, 1080, 1920); m.fillStyle = "#fff"; m.beginPath();
    for (const s of SOL) { if (s.a !== a) continue; const [x, y] = solPos(s, t), [sx, sy, k] = PJ(x, y, 0), rr = 7 * k; m.moveTo(sx + rr, sy); m.arc(sx, sy, rr, 0, 7); } m.fill();
    r.globalCompositeOperation = "source-over"; r.clearRect(0, 0, 1080, 1920); for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2; r.drawImage(OLM, Math.cos(an) * 7, Math.sin(an) * 7); }
    r.globalCompositeOperation = "source-in"; r.fillStyle = "#ffd75a"; r.fillRect(0, 0, 1080, 1920); r.globalCompositeOperation = "destination-out"; r.drawImage(OLM, 0, 0);
    g.save(); g.shadowBlur = 22; g.shadowColor = "#ffb22e"; g.drawImage(OLR, 0, 0); g.shadowBlur = 0; g.drawImage(OLR, 0, 0); g.restore(); } }
function craneGlow(t) {""")
open("mahabharata-day3-3d.html", "w").write(s)
print("ok")

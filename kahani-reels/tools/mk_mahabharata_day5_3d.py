# Mahabharata Day 5 (3D war-camera, built on the Day 4 version-B page): Bhishma's Makara (crocodile) vs the Pandava
# Shyena (hawk). Bhima dives into the crocodile's open mouth, the jaws snap shut, Arjuna's arrows break them; Bhishma
# turns away from Shikhandi; Bhurishrava kills Satyaki's ten sons (counter 1-10); Bhima pulls Satyaki away; Arjuna's
# evening volley (25,000 rathis); gold crocodile over the Pandava half teases Day 6 (the Pandavas take the Makara).
# Run from kahani-reels/: python3 tools/mk_mahabharata_day5_3d.py   (needs mahabharata-day4-3d.html, from mk_mahabharata_day4_3d.py)
s = open("mahabharata-day4-3d.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
def RB(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]
def RL(start, new):
    global s
    i = s.index(start); j = s.index("\n", i); s = s[:i] + new + s[j:]

R("Mahabharata Day 4 (the Kaurava wave, Bhima and Ghatotkacha)", "Mahabharata Day 5 (Makara vs Shyena)")
R('<div id="day">चौथा दिन</div>', '<div id="day">पाँचवाँ दिन</div>')
R('<div id="dn">दिन 4 / 18</div><div id="src">कुरुक्षेत्र</div>', '<div id="dn">दिन 5 / 18</div><div id="src">कुरुक्षेत्र</div>')
R('<div class="num" id="nk">22,64,700</div>', '<div class="num" id="nk">22,02,900</div>')
R('<div class="num" id="np">14,28,300</div>', '<div class="num" id="np">14,03,700</div>')
R("fmtIN(2264700 - lk - yv)", "fmtIN(2202900 - lk - yv)"); R("fmtIN(1428300 - lp + yv)", "fmtIN(1403700 - lp + yv)")
RB("const TITLES = [", "const CON = ", '''const TITLES = ["भीष्म का मकर व्यूह", "पांडवों का श्येन व्यूह", "भीम मगरमच्छ के मुँह में", "जबड़े में कैद भीम", "अर्जुन ने चीरा जबड़ा",
  "शिखंडी के सामने भीष्म", "सात्यकि के दस बेटे", "भीम ने बचाए सात्यकि", "अर्जुन: 25,000 रथी", "कल · छठा दिन"];
''')
R('fetch(Q.get("vo") || "voiceover/day4-3d/day4-timeline.json")', 'fetch(Q.get("vo") || "voiceover/day5-3d/day5-timeline.json")')
R('fetch("voiceover/day4-3d/day4-timeline.json")', 'fetch("voiceover/day5-3d/day5-timeline.json")')

# ---- formations: Kaurava Makara (snout down, jaws open) and Pandava Shyena (beak up, swept wings)
RB("const VY = true;", "window.COUNTS", r'''const VY = true;
const KWAVE = x => KFR[clamp((x + 40) >> 3, 0, 150)] || 760;
let KFR = [], PFR = [];
{ SOL.length = 0;
  const wmask = draw => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const m = c.getContext("2d"); m.translate(60, -260); m.fillStyle = "#fff"; m.strokeStyle = "#fff"; m.lineJoin = "round"; draw(m); return m.getImageData(0, 0, 1200, 1200).data; };
  const inW = (M, x, y) => { const ix = Math.round(x + 60), iy = Math.round(y - 260); return ix >= 0 && iy >= 0 && ix < 1200 && iy < 1200 && M[(iy * 1200 + ix) * 4] > 128; };
  const poly = (m, P, mir) => { m.beginPath(); P.forEach(([x, y], i) => { const X = mir ? 1080 - x : x; i ? m.lineTo(X, y) : m.moveTo(X, y); }); m.closePath(); m.fill(); };
  const JL = [[481, 663], [534, 705], [446, 859], [425, 866], [445, 785]], JR = JL.map(([x, y]) => [1080 - x, y]);
  const LEGF = [[440, 598], [320, 600], [268, 652], [282, 700], [330, 662], [446, 662]], LEGR = [[434, 470], [318, 458], [262, 400], [240, 430], [300, 512], [430, 528]];
  const MK = wmask(m => { poly(m, [[534, 262], [546, 262], [604, 440], [476, 440]]); m.beginPath(); m.ellipse(540, 535, 165, 150, 0, 0, 7); m.fill(); poly(m, [[466, 610], [614, 610], [610, 694], [470, 694]]);
    for (const mir of [0, 1]) { poly(m, LEGF, mir); poly(m, LEGR, mir); } });
  const MJ = wmask(m => { poly(m, JL); poly(m, JR); });
  const WL = [[466, 936], [330, 880], [190, 820], [112, 776], [102, 820], [130, 900], [296, 984], [462, 1044]];
  const MP = wmask(m => { poly(m, [[540, 846], [510, 906], [570, 906]]); m.beginPath(); m.ellipse(540, 936, 64, 50, 0, 0, 7); m.fill(); m.beginPath(); m.ellipse(540, 1010, 104, 84, 0, 0, 7); m.fill();
    poly(m, WL); poly(m, WL, 1); poly(m, [[482, 1068], [598, 1068], [650, 1160], [430, 1160]]); });
  const kE = x => { let y = 880; while (y > 262 && !inW(MK, x, y) && !inW(MJ, x, y)) y -= 3; return y; }, pE = x => { let y = 800; while (y < 1200 && !inW(MP, x, y)) y += 3; return y; };
  for (let c = 0; c <= 150; c++) { const x = c * 8 - 40; KFR[c] = kE(x); PFR[c] = pE(x); }
  let r = 0; for (let y = 262; y < 1200; y += STEP * 0.87, r++) for (let x = -40 + (r & 1 ? STEP / 2 : 0); x < 1120; x += STEP) { const xx = x + (rnd() - 0.5) * 4.2, yy = y + (rnd() - 0.5) * 4.2;
    const jw = inW(MJ, xx, yy);
    if (jw || inW(MK, xx, yy)) { const d = KFR[clamp((xx + 40) >> 3, 0, 150)] - yy, leg = yy > 590 && Math.abs(xx - 540) > 165 ? Math.sign(xx - 540) : 0;
      const ax = Math.abs(xx - 540), back = !jw && yy < 640 && !leg && (yy > 400 ? ax < 112 : ax < 8 + (yy - 262) * 0.2);
      SOL.push({ sc: back ? (ax < 10 ? 2 : (((yy - 262) % 36) < 11 && ax > 18) ? 1 : 0) : 0, x: xx, y: yy, a: "K", grp: d < 50 ? 0 : yy < 440 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, jaw: jw ? Math.sign(xx - 540) : 0, leg, kal: 0, mix: Math.pow(rnd(), 0.7) }); }
    else if (inW(MP, xx, yy)) { const d = yy - PFR[clamp((xx + 40) >> 3, 0, 150)], pw = Math.abs(xx - 540) > 100 && yy < 1040 ? Math.sign(xx - 540) : 0;
      SOL.push({ x: xx, y: yy, a: "P", grp: d < 50 ? 0 : yy > 1080 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, pw, horn: 0, mix: Math.pow(rnd(), 0.7) }); } } }
''')

# ---- motion over the day
RB("const KF0 = () =>", "function assignDeaths()", r'''const KF0 = () => 770, PF0 = () => 850;
const MEET = 2.6;                                     // the fronts meet here
const STRIKE = () => WD(1, 4);                        // "बाज़": the hawk's wings strike the crocodile's legs
const DIVE0 = () => WD(2, 3), DIVE = () => WD(2, 10); // "भीम ... कूद पड़े": Bhima dives into the open mouth
const SNAP = () => WD(3, 1);                          // "जबड़ा बंद!"
const BREAK = () => WD(4, 10);                        // "चीर डाला": Arjuna's arrows tear the jaw open
const TURN = () => WD(5, 6), WHY = () => WD(5, 9);    // Bhishma turns away from Shikhandi; "क्यों?"
const SON = k => lerp(WD(6, 3), WD(6, 10) + 0.2, k / 9); // Satyaki's ten sons fall one after another
const PULL = () => WD(7, 3);                          // "भीम": Bhima cuts in and pulls Satyaki away
const VOLLEY = () => WD(8, 3), RATHI = () => WD(8, 5); // Arjuna's evening volley; "पच्चीस हज़ार"
const HIT_GADA = () => 1e9, GLAND = () => 1e9, FLEE = () => 1e9, HIT_BH = () => 1e9, BURST = BREAK, KILL = SON;
const HIT_SATYAKI = () => 1e9, PUSH = BREAK, STORM = () => 1e9;
const LUNGES = () => [STRIKE(), DIVE(), SNAP(), WD(6, 2), PULL()];
const FLAPS = () => [MEET, STRIKE(), WD(2, 1)];
function flap(t) { let v = 0; for (const T of FLAPS()) { const u = t - T; if (u < -0.6 || u > 0.3) continue;
    v += u < -0.15 ? -0.6 * ease((u + 0.6) / 0.45) : u < 0 ? -0.6 + 0.9 * Math.pow((u + 0.15) / 0.15, 2) : 0.3 * (1 - ease(u / 0.3)); } return v; }
const MST = 130, mk = t => 1 - Math.pow(1 - seg(t, 0, MEET), 2);
function advP(t) { return 30 * mk(t); }
function advK(t) { return 60 * mk(t); }
function retreat(t) { return 0; }
function warAmt(t) { if (CV) return 0; return ease(seg(t, MEET - 0.6, MEET + 0.4)) * (1 - 0.7 * ease(seg(t, B(9), B(9) + 2.2))); }
function flee(t) { return 0; }
function backK(t) { return ease(seg(t, RATHI(), E(8) + 0.8)); }                  // the crocodile pulls back under Arjuna's volley
function front(x, t) { return 12 * Math.sin(t * 0.45 + x * 0.0045) * warAmt(t) - 80 * backK(t); }
const bulge = front;
function reinf(t) { return ease(seg(t, MEET, B(3))) * (1 - 0.6 * ease(seg(t, B(9), E(9)))); }
function pincer(t) { return 0; }
function wings(t) { if (CV) return 1; if (CVB && Q.has("cvw")) return +Q.get("cvw"); return 0.75 * Math.sin(Math.PI * 2 * t / 0.85) * ease(seg(t, 0.05, 0.3)) * (1 - ease(seg(t, MEET - 0.5, MEET - 0.05))) + 0.5 * ease(seg(t, 0.5, MEET + 0.1)) + 0.9 * ease(seg(t, STRIKE() - 0.45, STRIKE() + 0.1)) + 0.65 * flap(t) + 0.14 * Math.sin(Math.PI * 2 * t / 1.5) * ease(seg(t, MEET + 0.4, MEET + 1.2)) - 0.8 * ease(seg(t, B(9), E(9))); }
function wingHit(t) { if (CV) return 0; return ease(seg(t, STRIKE() - 0.25, STRIKE() + 0.35)) * (1 - ease(seg(t, B(9), E(9)))); }
// the jaws: gape wider as Bhima dives in, snap shut on "बंद", are torn open by Arjuna, then settle
function chomp(t) { if (CV) return 0; const a = Math.pow(Math.sin(Math.PI * t / 0.9), 2) * 0.85 * ease(seg(t, 0.1, 0.4)) * (1 - ease(seg(t, MEET + 0.3, MEET + 1.1)));
  const b = Math.pow(Math.sin(Math.PI * (t - MEET) / 1.5), 2) * 0.5 * ease(seg(t, MEET + 0.9, MEET + 1.6)) * (1 - ease(seg(t, B(2) - 1.2, B(2) - 0.3))); return a + b; }
function jaw(t) { if (CV) return 0; if (CVB && Q.has("cvj")) return +Q.get("cvj"); return chomp(t) - 0.38 * ease(seg(t, DIVE0(), DIVE() - 0.2)) * (1 - ease(seg(t, SNAP() - 0.3, SNAP()))) + ease(seg(t, SNAP() - 0.3, SNAP())) * (1 - 1.35 * ease(seg(t, BREAK() - 0.15, BREAK() + 0.25))) + 0.35 * ease(seg(t, BREAK() + 0.25, BREAK() + 1.6)); }
const THR = () => [[STRIKE() + 0.05, 0.2], [SNAP(), 0.12], [BREAK(), 0.16], [SON(5), 0.1], [VOLLEY() + 0.4, 0.14], [RATHI() + 0.2, 0.16]];
function wingPt(sd, t) { return solPos({ hero: 1, x: 540 + sd * 330, y: 905, a: "P", grp: 1, front: 0.5, ph: 0, pw: sd, mix: 0.5 }, t); }
let BSF = null, WCN = {};
function press(t) { return ease(seg(t, CON(), CON() + 2.4)) * (1 - backK(t)); }
const VV = Q.get("v") || "b", ENH = VV === "a" || VV === "b", SLOWV = VV === "b", DIMV = VV === "b";
// arenas: while a big fight is on, the soldiers round the hero step back and leave a ring of open sand
const ARENAS = () => [["satyaki", B(6) - 0.2, WD(6, 2), E(7) - 0.2, B(8) + 0.4, 125]];
let ARC = { t: -1, a: [] };
function arenasAt(t) { if (ARC.t === t) return ARC.a; const a = [];
  for (const [id, t0, t1, t2, t3, R] of ARENAS()) { const k = ease(seg(t, t0, t1)) * (1 - ease(seg(t, t2, t3))); if (k <= 0) continue; const h = HEROES.find(q => q.id === id); if (!h) continue; const [x, y] = h.home ? h.home(t) : h.at(t); a.push([x, y - 30, R * k]); }
  ARC = { t, a }; return a; }
const GHC = [600, 830];
function solPos(s, t) { let [x, y] = solPos0(s, t); if (!ENH || s.hero || CV) return [x, y];
  for (const [cx, cy, R] of arenasAt(t)) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) + 1e-6; if (d < R * 1.6) { const nd = d + R * Math.pow(1 - d / (R * 1.6), 1.3) * 1.0; x = cx + dx / d * nd; y = cy + dy / d * nd; } }
  return [x, y]; }
const rot = (x, y, px, py, th) => { const c = Math.cos(th), sn = Math.sin(th), rx = x - px, ry = y - py; return [px + rx * c - ry * sn, py + rx * sn + ry * c]; };
function solPos0(s, t) { let x = s.x, y = s.y; const w = warAmt(t);
  if (s.a === "K" && s.so && !CV && !CVB) { const [T0, tx, ty] = s.so, k = ease(seg(t, T0, T0 + 1.3)); if (k > 0) { x = lerp(x, tx, k); y = lerp(y, ty, k);
      x += k * 3 * Math.sin(t * 3.1 + s.ph); y += k * 3 * Math.cos(t * 2.7 + s.ph) + 3 * Math.sin(t * 9 + s.ph) * (k < 1 ? 1 : 0); } }
  if (s.a === "K") { if (s.jaw) { [x, y] = rot(x, y, 540 + s.jaw * 40, 690, s.jaw * 0.52 * jaw(t)); }
    { const m = 0.5 + 0.5 * (1 - ease(seg(t, MEET - 0.2, MEET + 0.4))), sd = Math.sign(s.x - 540); if (s.leg) y += 13 * Math.sin(t * 7 + (sd > 0 ? 0 : 3.14)) * m;
      if (!s.leg && s.y > 400 && s.y < 560 && Math.abs(s.x - 540) > 140) y += 13 * Math.sin(t * 7 + (sd > 0 ? 3.14 : 0)) * m;
      if (s.y < 440) x += (14 * m + 6) * Math.sin(t * 2.6) * Math.pow((440 - s.y) / 170, 1.4);
      // the whole body ripples like a swimming crocodile (stronger toward the tail), and lunges at every big blow
      for (const T of LUNGES()) { const u = t - T; if (u > -0.25 && u < 1.6) y += 20 * (u < 0 ? ease((u + 0.25) / 0.25) : 1 - ease(u / 1.6)) * clamp((s.y - 300) / 300); } }
    if (Math.abs(s.x - 540) > 120 && s.y > 440) { const h = wingHit(t) * (s.mix || 0) * clamp((Math.abs(s.x - 540) - 120) / 160); x += Math.sign(s.x - 540) * 26 * h; y += 18 * h; }
    if (s.leg && s.y > 600) y += 22 * ease(seg(t, 0.8, MEET + 0.2)) * (1 - backK(t));   // the front legs reach forward into the hawk's wings
    y += advK(t) - MST * (1 - mk(t)) + front(s.x, t) * (0.75 + 0.25 * s.front) + 28 * press(t) * (0.6 + 0.4 * s.front) + (85 * (s.rear || 0) + 45 * (1 - s.front)) * reinf(t); }
  else { if (s.pw) { const k = wings(t), bb = clamp((Math.abs(s.x - 540) - 100) / 200); [x, y] = rot(x, y, 540 + s.pw * 95, 960, -s.pw * 0.4 * k * bb);
      const h = wingHit(t) * bb * (0.35 + 0.65 * (s.mix || 0)); x -= s.pw * 46 * h; y -= 52 * h; }   // the wing tips drive into the crocodile's flanks and mix with it
    if (Math.abs(s.x - 540) < 90 && s.y < 960) y += 60 * ease(seg(t, MEET - 0.6, MEET + 0.4)) * (1 - ease(seg(t, B(9), E(9))));
    y += -advP(t) + MST * (1 - mk(t)) - (85 * (s.rear || 0) + 45 * (1 - s.front)) * reinf(t); }
  if (w > 0 && s.front > 0.3 && !s.jaw) { const f = (s.front - 0.3) / 0.7 * w, mz = 0.55 + 0.45 * Math.sin(s.x * 0.021 + t * 0.35) * Math.sin(s.x * 0.007 - t * 0.2);
    y += (s.a === "K" ? 1 : -1) * (10 + 50 * Math.pow(s.mix || 0, 1.4) * mz) * f * (Math.abs(s.x - 540) < 120 ? 0.3 : 1); x += Math.sin(t * 2.4 + s.ph) * 1.3 * f; y += Math.cos(t * 2.1 + s.ph) * 1.3 * f; }
  return [x, y]; }
''')
RB("function assignDeaths()", "// heroes: path keys", r'''function assignDeaths() {
  const Z = [["P", 100, 340, STRIKE() - 0.1, E(3), 0.5, 0.6], ["P", 740, 990, STRIKE() - 0.1, E(3), 0.5, 0.6],   // the hawk's wing tips on the crocodile's legs
    ["K", 160, 400, MEET + 0.3, E(8), 0.35, 0.6], ["K", 680, 920, MEET + 0.3, E(8), 0.35, 0.6],
    ["P", 480, 600, WD(3, 4), E(3) + 0.3, 0.4, 0.5],                                                           // Bhishma's arrows on the beak
    ["K", 140, 940, VOLLEY(), E(8) + 0.4, 0.62, 0.75],                                                          // Arjuna's evening volley
    ["K", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4], ["P", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4]];
  const SO = [ // when, who (base positions), target centre, spread
    [STRIKE() + 0.15, q => Math.abs(q.x - 540) > 75 && q.y > 545 && q.y < 690, q => [540 + Math.sign(q.x - 540) * 250, 700], 0.42],
    [SNAP() - 0.4, q => Math.abs(q.x - 540) < 75 && q.y > 560 && q.y < 690, q => [540, 770], 0.35],
    [WD(4, 6), q => Math.abs(q.x - 540) > 70 && q.y > 440 && q.y < 545, q => [540 + Math.sign(q.x - 540) * 230, 660], 0.42],
    [SON(0) - 0.6, q => q.x > 600 && q.y > 400 && q.y < 640, q => [790, 770], 0.35]];
  for (const [T, who, tgt, sp] of SO) { const C = SOL.filter(q => q.a === "K" && !q.jaw && !q.leg && q.sc !== 2 && !q.so && who(q) && rnd() < 0.6); if (!C.length) continue;
    const cx = C.reduce((a, q) => a + q.x, 0) / C.length, cy = C.reduce((a, q) => a + q.y, 0) / C.length;
    for (const q of C) { const [tx, ty] = tgt(q), d = Math.hypot(q.x - tx, q.y - ty); q.so = [T + clamp((d - 120) / 260) * 0.9 + rnd() * 0.15, tx + (q.x - cx) * sp + (rnd() - 0.5) * 20, ty + (q.y - cy) * sp * 0.8 + (rnd() - 0.5) * 20];
      if (rnd() < 0.3) q.dieT = Math.min(q.dieT, q.so[0] + 1.5 + rnd() * 6); } }
  for (const s of SOL) { if (s.jaw < 0 && rnd() < 0.55) { s.dieT = BREAK() - 0.15 + rnd() * 0.55; continue; } if (s.grp === 2) continue;
    for (const [a, x0, x1, t0, t1, ch, dep] of Z) { if (s.a !== a || s.x < x0 || s.x > x1) continue; const d = 1 - s.front; if (d > dep) continue;
      if (rnd() < ch * (1 - d / dep * 0.5)) { const dt = t0 + (d / dep) * (t1 - t0) * 0.85 + rnd() * 0.6; if (dt < s.dieT) s.dieT = dt; } } } }
function losses(t) { const k = ease(seg(t, MEET, E(8) + 0.5)); return [Math.round(lerp(0, 52400, Math.pow(k, 1.2)) / 10) * 10, Math.round(lerp(0, 31800, Math.pow(k, 0.8)) / 10) * 10]; }

''')
# ---- heroes
RB("let HEROES = [];", "// Kalinga elephant herd", r'''let HEROES = [];
function setupHeroes() {
  const hk = (a, p, jw = 0) => t => solPos({ hero: 1, x: p[0], y: p[1], a, grp: 1, front: 0, ph: 0, wing: 0, horn: 0, jaw: jw, mix: 0.5 }, t);
  const D = [ // id, army, kind, name, place, label side, size
    ["bhishma", "K", "chariot", "भीष्म", [540, 640], [-1, -1], 1.25],
    ["duryo", "K", "chariot", "दुर्योधन", [540, 470], [1, -1], 1.1],
    ["drona", "K", "chariot", "द्रोण", [440, 520], [-1, -1]],
    ["bhuri", "K", "chariot", "भूरिश्रवा", [770, 700], [1, -1], 1.1],
    ["ashva", "K", "chariot", "अश्वत्थामा", [310, 700], [-1, -1]],
    ["bhima", "P", "chariot", "भीम", [540, 890], [1, 1], 1.15],
    ["arjuna", "P", "chariot", "अर्जुन", [300, 920], [-1, 1], 1.15],
    ["shikh", "P", "chariot", "शिखंडी", [470, 1000], [-1, 1]],
    ["satyaki", "P", "chariot", "सात्यकि", [800, 920], [1, 1], 1.05],
    ["dhrishta", "P", "chariot", "धृष्टद्युम्न", [540, 1010], [1, 1]],
    ["yudhi", "P", "chariot", "युधिष्ठिर", [540, 1100], [1, 1]]];
  const F = {}; for (const d of D) F[d[0]] = hk(d[1], d[4]);
  const MOUTH = t => solPos({ hero: 1, x: 540, y: 716, a: "K", grp: 1, front: 0.6, ph: 0, jaw: 1e-4, mix: 0.5 }, t);
  F.bhima = t => solPos({ hero: 1, x: 540, y: 890, a: "P", grp: 1, front: 1, ph: 0, wing: 0, horn: 0, mix: 0 }, t);
  // Satyaki lunges at Bhurishrava and is pulled back by Bhima
  const satK = t => { const p = F.satyaki(t), b = F.bhuri(t), o = 0.55 * ease(seg(t, B(7) - 0.05, WD(7, 2))) * (1 - ease(seg(t, PULL() + 0.1, WD(7, 9)))); return [lerp(p[0], b[0], o), lerp(p[1], b[1], o)]; };
  // Bhima: into the jaws, out again when Arjuna tears them open, then to Satyaki and back
  const bhK = t => { let p = F.bhima(t); const m = MOUTH(t), o = ease(seg(t, DIVE0(), DIVE())) * (1 - ease(seg(t, BREAK() + 0.1, BREAK() + 0.9)));
    p = [lerp(p[0], m[0], o), lerp(p[1], m[1], o)]; const S = satK(t), q = ease(seg(t, PULL() - 0.35, PULL() + 0.25)) * (1 - ease(seg(t, WD(7, 10), E(7) + 1.2)));
    return [lerp(p[0], S[0] - 34, q), lerp(p[1], S[1] + 22, q)]; };
  // Bhurishrava steps out toward Satyaki's sons
  const buK = t => { const p = F.bhuri(t), S = F.satyaki(t), o = 0.45 * ease(seg(t, B(6) - 0.2, WD(6, 3))) * (1 - ease(seg(t, E(7), E(7) + 1.5))); return [lerp(p[0], S[0], o), lerp(p[1], S[1], o)]; };
  // Shikhandi rides up to face Bhishma, then goes back
  const shK = t => { const p = F.shikh(t), b = F.bhishma(t), o = 0.8 * ease(seg(t, B(5) - 0.4, WD(5, 3))) * (1 - ease(seg(t, E(5) + 0.4, E(5) + 1.4))); return [lerp(p[0], b[0], o), lerp(p[1], b[1] + 40, o)]; };
  const SHOW = { bhishma: t => !CV && (t < B(1) + 0.2 || (t > WD(3, 2) - 0.2 && t < E(3)) || (t > B(5) - 0.2 && t < E(5) + 0.3)), bhima: t => CV || (t > WD(1, 9) - 0.1 && t < E(4) + 0.3) || (t > PULL() - 0.2 && t < E(7) + 0.2),
    arjuna: t => (t > B(4) - 0.2 && t < E(4) + 0.3) || (t > B(8) - 0.2 && t < E(8) + 0.3), shikh: t => t > B(5) - 0.3 && t < E(5) + 0.4,
    bhuri: t => t > B(6) - 0.2 && t < E(7), satyaki: t => t > B(6) - 0.2 && t < E(7) + 0.2 };
  const MOVE = { bhima: bhK, satyaki: satK, bhuri: buK, shikh: shK };
  HEROES = D.map(d => ({ id: d[0], a: d[1], kind: d[2], nm: d[3], lab: d[5], big: d[6] || 1, at: MOVE[d[0]] || F[d[0]], home: F[d[0]], show: SHOW[d[0]] || (t => false),
    faint: d[0] === "bhishma" ? (t => t > TURN() && t < E(5) + 0.5) : null }));
}
''')
# ---- camera
i = s.index("  const K = [[0, [540, 830, 0.64]]"); j = s.index("\n", i)
s = s[:i] + "  const K = [[0, [540, 800, 0.64]], [MEET + 0.2, [540, 800, 0.7]], [B(2), [540, 770, 0.76]], [E(4), [530, 760, 0.76]], [B(5) + 0.2, [540, 740, 0.74]], [E(5), [560, 750, 0.74]], [B(6) + 0.3, [700, 770, 0.76]], [E(7), [680, 780, 0.74]], [B(8) + 0.3, [470, 820, 0.74]], [RATHI() - 0.1, [480, 812, 0.77]], [RATHI() + 1.0, [540, 790, 0.64]], [WD(9, 3) - 0.2, [540, 800, 0.66]], [WD(9, 3) + 1.2, [540, 980, 0.8]], [DURATION + 1, [540, 980, 0.82]]];" + s[j:]
i = s.index("for (const [h0, amp] of ["); j = s.index("]) {", i)
s = s[:i] + "for (const [h0, amp] of [[MEET, 6], [STRIKE(), 9], [SNAP(), 12], [BREAK(), 10], [SON(9), 7], [PULL(), 6], [RATHI(), 8]" + s[j:]
# ---- arrows: front lines, Bhishma's arrows on Bhima in the jaws, Arjuna's arrows tearing the jaw, Bhurishrava's arrows, the evening volley
R("const fx = front(x0, t), ky = KWAVE(x0) + advK(t) + fx, py = 850 - advP(t), s0 = up ? py + 10 : ky - 10, s1 = up ? ky - 60 : py + 60;",
  "const fx = front(x0, t), ky = KWAVE(x0) + advK(t) + fx, py = PFR[clamp((x0 + 40) >> 3, 0, 150)] - advP(t), s0 = up ? py + 10 : ky - 10, s1 = up ? ky - 60 : py + 60;")
RB("  const HB = id => HEROES.find(h => h.id === id).at(t);\n  const glowArrow", "function ring(", r'''  const HB = id => HEROES.find(h => h.id === id).at(t);
  const volley = (A, T, t0, t1, n, sp, col, lw, arc = 100) => { if (t < t0 || t > t1) return; const w = clamp((t - t0) / 0.2) * clamp((t1 - t) / 0.3);
    for (let i = 0; i < n; i++) { const Q = ARW[i % ARW.length], a = Q[0], c = Q[2], d = Q[3]; const p = (t * (1.4 + c * 0.6) + d) % 1, an = a * Math.PI * 2;
      streak(A[0] + (c - 0.5) * 40, A[1] - 10, T[0] + Math.cos(an) * sp, T[1] + Math.sin(an) * sp * 0.8, p, arc, `rgba(${col},${0.95 * w})`, lw); } };
  volley(HB("bhishma"), HB("bhima"), WD(3, 2) - 0.1, E(3) + 0.2, 60, 34, "255,214,170", 2.4, 70);          // Bhishma's arrows rain on Bhima in the jaws
  volley(HB("arjuna"), [520, KWAVE(500) + advK(t) - 40], WD(4, 1), BREAK() + 0.4, 80, 50, "170,255,240", 2.8, 120);   // Gandiva: Arjuna's arrows on the left jaw
  volley(HB("bhuri"), HB("satyaki"), WD(6, 2), SON(9) + 0.2, 40, 70, "255,190,150", 2.2, 60);             // Bhurishrava's arrows on Satyaki's sons
}
''')
i = s.index('  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring('); j = s.index("\n", i); j = s.index("\n", j + 1)
s = s[:i] + '''  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring(...HB("bhishma"), t, MEET, "255,230,170"); ring(...HB("bhima"), t, SNAP(), "255,150,110", 2); ring(...HB("bhima"), t, BREAK(), "200,255,245");
    ring(...HB("satyaki"), t, PULL(), "200,255,245", 2); for (const sd of [-1, 1]) { const w = wingPt(sd, STRIKE()); ring(w[0], w[1] - 40, t, STRIKE(), "240,205,150", 2); } }''' + s[j:]
# ---- Day 5 events and the end teaser
RB("function brothers(t)", "const CVCAM", r'''const hh = i => { const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };
let BVW = null;
function bvInit() { if (BVW) return; BVW = []; const W = []; for (let T = MEET + 0.9; T < B(8) - 0.4; T += 1.55) W.push(T);
  const KB = SOL.filter(q => q.a === "K" && !q.jaw && !q.leg && q.y > 400 && q.y < 680 && Math.abs(q.x - 540) < 150 && q.sc !== 2), PT = SOL.filter(q => q.a === "P" && q.front > 0.35 && q.y < 1060);
  let n = 0; for (const T of W) for (let i = 0; i < 38; i++, n++) { const a = KB[(hh(n) * KB.length) | 0], b = PT[(hh(n + 7.3) * PT.length) | 0], t0 = T + hh(n + 3.1) * 0.25, T1 = t0 + 0.7 + hh(n + 1.7) * 0.15;
    if (hh(n + 5.5) < 0.3 && b.dieT > T1) b.dieT = T1; BVW.push([a, b, t0, T1, hh(n + 9.9)]); } BVW.W = W; }
function bodyFx(t) { bvInit(); if (CV || CVB || COVER) return; const dimEnd = 1 - ease(seg(t, B(9) - 0.5, B(9)));
  for (const T of BVW.W) { const u = (t - (T - 0.55)) / 0.6; if (u < 0 || u > 1.15) continue;   // gold pulse down the back, tail to body
    const y = lerp(270, 600, clamp(u)), [x1, y1] = solPos({ hero: 1, x: 540, y, a: "K", grp: 1, front: 0, ph: 0, jaw: 0, mix: 0.5 }, t), [sx, sy, k] = PJ(x1, y1, 12), al = (u > 1 ? 1 - (u - 1) / 0.15 : 1) * dimEnd;
    const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 90 * k); gr.addColorStop(0, `rgba(255,236,150,${0.95 * al})`); gr.addColorStop(0.4, `rgba(255,180,60,${0.35 * al})`); gr.addColorStop(1, "rgba(255,150,40,0)"); g.fillStyle = gr; g.beginPath(); g.ellipse(sx, sy, 90 * k, 90 * k * SQ + 14, 0, 0, 7); g.fill(); }
  g.lineCap = "round";
  for (const [a, b, t0, T1, c] of BVW) { const p = (t - t0) / (T1 - t0); if (p < -0.05 || t - T1 > 0.35) continue; const [ax, ay] = solPos(a, t0), [bx, by] = solPos(b, T1);
    if (p < 0) continue;
    if (p < 0.12) { const [sx, sy, k] = PJ(ax, ay, 8); g.fillStyle = `rgba(255,220,150,${0.9 * (1 - p / 0.12)})`; g.beginPath(); g.arc(sx, sy, 10 * k, 0, 7); g.fill(); }
    if (p < 1) { streak(ax, ay, bx, by, p, 170 + 60 * c, "rgba(255,150,60,.35)", 10); streak(ax, ay, bx, by, p, 170 + 60 * c, "rgba(255,240,210,1)", 3.4); }
    else { const u = (t - T1) / 0.35, [sx, sy, k] = PJ(bx, by, 4); g.strokeStyle = `rgba(255,210,150,${0.9 * (1 - u)})`; g.lineWidth = 2; g.beginPath(); g.ellipse(sx, sy, (4 + 16 * u) * k, (4 + 16 * u) * k * SQ, 0, 0, 7); g.stroke(); } } }
function sons(t) { if (CV || CVB) return; const t0 = B(6) - 0.1, t1 = E(7) + 0.8; if (t < t0 || t > t1) return; const S = HEROES.find(h => h.id === "satyaki").home(t), al = clamp((t - t0) / 0.3) * clamp((t1 - t) / 0.5);
  g.save(); g.globalAlpha = al;
  for (let k = 0; k < 10; k++) { const a = Math.PI * (1.12 + k * 0.085), x = S[0] + Math.cos(a) * 92 + 20, y = S[1] + Math.sin(a) * 62 - 20, [sx, sy, kk] = PJ(x, y, 14), T = SON(k);
    if (t < T) { g.fillStyle = "rgba(8,32,30,.9)"; g.strokeStyle = "#6ef0dc"; g.lineWidth = 2.6; g.beginPath(); g.arc(sx, sy, 13 * kk, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#e8fffb"; g.beginPath(); g.arc(sx, sy, 4.5 * kk, 0, 7); g.fill(); }
    else { const u = Math.min(1, (t - T) / 0.7); if (u < 1) { g.strokeStyle = `rgba(255,170,120,${1 - u})`; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, (10 + 36 * u) * kk, 0, 7); g.stroke(); }
      g.globalAlpha = al * 0.75; g.strokeStyle = "#ffdfcc"; g.lineWidth = 3.4; const q = 8 * kk; g.beginPath(); g.moveTo(sx - q, sy - q); g.lineTo(sx + q, sy + q); g.moveTo(sx + q, sy - q); g.lineTo(sx - q, sy + q); g.stroke(); g.globalAlpha = al; } }
  g.restore();
  const n = [...Array(10).keys()].filter(k => t >= SON(k)).length, cal = clamp((t - SON(0) + 0.05) / 0.15) * clamp((E(6) + 1.0 - t) / 0.4); if (n === 0 || cal <= 0) return;
  const pop = 1 + 0.9 * (1 - easeOut(clamp((t - SON(n - 1)) / 0.16))); g.save(); g.globalAlpha = cal; g.translate(430, 560); g.textAlign = "center";
  g.font = '800 34px "Baloo 2"'; g.lineWidth = 8; g.strokeStyle = "#000"; g.strokeText("सात्यकि के बेटे", 0, -100); g.fillStyle = "#fff"; g.fillText("सात्यकि के बेटे", 0, -100);
  g.scale(pop, pop); g.font = '800 120px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#5a0a06"; g.strokeText(`${n} / 10`, 0, 30); g.fillStyle = "#ffd23a"; g.fillText(`${n} / 10`, 0, 30); g.restore(); }
function why(t) { if (CV || CVB) return; const t0 = WHY() - 0.05, t1 = E(5) + 0.7; if (t < t0 || t > t1) return; const b = HEROES.find(h => h.id === "bhishma").at(t), [sx, sy, k] = PJ(b[0] + 70, b[1] - 20, 40);
  const pop = 1 + 1.4 * (1 - easeOut(clamp((t - t0) / 0.18))), al = clamp((t1 - t) / 0.3); g.save(); g.globalAlpha = al; g.translate(sx, sy); g.scale(pop, pop); g.textAlign = "center";
  g.font = '800 96px "Baloo 2"'; g.lineWidth = 12; g.strokeStyle = "#5a0a06"; g.strokeText("?", 0, 0); g.fillStyle = "#ffd23a"; g.fillText("?", 0, 0); g.restore(); }
const NGV = 330, WAVES = () => [VOLLEY() - 0.35, VOLLEY() + 0.3, RATHI() - 0.12];
let GVT = null;   // every arrow of the evening volley is aimed at a real Kaurava soldier, who falls when it lands
function gvInit() { if (GVT) return; const W = WAVES(), C = SOL.filter(s => s.a === "K" && !s.jaw && s.grp !== 2 && s.y > 380 && s.dieT > VOLLEY()); for (let i = C.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [C[i], C[j]] = [C[j], C[i]]; }
  GVT = []; for (let i = 0; i < NGV && i < C.length; i++) { const t0 = W[i % 3] + (i / NGV) * 0.5, T = t0 + 0.62 + rnd() * 0.12; C[i].dieT = Math.min(C[i].dieT, T); GVT.push([C[i], t0, T, rnd()]); } }
function gvolley(t) { gvInit(); if (CV || CVB) return; const W = WAVES(); if (t < W[0] - 0.4 || t > E(8) + 1) return; const A = HEROES.find(h => h.id === "arjuna").at(t);
  const dk = ease(seg(t, W[0] - 0.4, W[0])) * (1 - ease(seg(t, E(8) + 0.2, E(8) + 1))); g.fillStyle = `rgba(6,10,20,${0.32 * dk})`; g.fillRect(0, 0, 1080, 1920);   // the sky darkens under the arrows
  { const k = dk, [gx, gy, gk] = PJ(A[0], A[1], 1); g.save(); g.translate(gx, gy); g.scale(gk, gk * SQ); heroLight(0, 0, "110,240,220", k, 0, t, 1.55 + 0.15 * Math.sin(t * 9)); g.restore();
    const [sx, sy] = PJ(A[0], A[1], 16), gr = g.createRadialGradient(sx, sy, 0, sx, sy, 150); gr.addColorStop(0, `rgba(170,255,240,${0.5 * k})`); gr.addColorStop(1, "rgba(170,255,240,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 150, 0, 7); g.fill(); }
  g.lineCap = "round";
  for (const [s, t0, T, c] of GVT) { const p = (t - t0) / (T - t0), [tx, ty] = solPos(s, T);
    if (p > 0 && p < 1) { const x0 = A[0] + (c - 0.5) * 30, y0 = A[1] - 10; streak(x0, y0, tx, ty, p, 300, "rgba(120,255,235,.3)", 9); streak(x0, y0, tx, ty, p, 300, "rgba(240,255,252,.98)", 3); }
    else if (p >= 1 && t - T < 0.5) { const u = (t - T) / 0.5, [sx, sy, k] = PJ(tx, ty, 6); g.fillStyle = `rgba(200,255,245,${0.8 * (1 - u)})`; g.beginPath(); g.arc(sx, sy, (6 + 26 * u) * k, 0, 7); g.fill();
      g.strokeStyle = `rgba(255,255,255,${1 - u})`; g.lineWidth = 2; for (let r = 0; r < 4; r++) { const an = r * 1.57 + c * 3; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(an) * 20 * k * (0.4 + u), sy + Math.sin(an) * 20 * k * (0.4 + u) * SQ); g.stroke(); } } }
  for (const w of W) ring(A[0], A[1], t, w, "170,255,240", 3);
  const f = Math.max(0, 1 - (t - RATHI()) / 0.4); if (t >= RATHI() && f > 0) { g.fillStyle = `rgba(190,255,240,${0.18 * f})`; g.fillRect(0, 0, 1080, 1920); } }
function rathi(t) { if (CV || CVB) return; const t0 = RATHI() - 0.05, t1 = E(8) + 0.9; if (t < t0 || t > t1) return; const pop = 1 + 1.2 * (1 - easeOut(clamp((t - t0) / 0.16))), al = clamp((t1 - t) / 0.35);
  g.save(); g.globalAlpha = al; g.translate(400, 540); g.textAlign = "center"; g.font = '800 34px "Baloo 2"'; g.lineWidth = 8; g.strokeStyle = "#000"; g.strokeText("अर्जुन के बाण", 0, -92); g.fillStyle = "#fff"; g.fillText("अर्जुन के बाण", 0, -92);
  const nn = (Math.round(25000 * easeOut(clamp((t - t0) / 0.55)) / 100) * 100).toLocaleString("en-IN") + " रथी"; g.scale(pop, pop); g.font = '800 112px "Baloo 2"'; g.lineWidth = 15; g.strokeStyle = "#5a0a06"; g.strokeText(nn, 0, 26); g.fillStyle = "#ffd23a"; g.fillText(nn, 0, 26); g.restore(); }
function jawLines(t) { const t0 = DIVE0() - 0.2, t1 = BREAK() + 0.9; const al = Math.max(clamp((t - t0) / 0.3) * clamp((t1 - t) / 0.5), 0.85 * clamp((MEET + 1.8 - t) / 0.6)); if (al <= 0) return; const hot = Math.max(0, 1 - Math.abs(t - SNAP()) / 0.6);
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  for (const sd of [-1, 1]) { if (sd < 0 && t > BREAK()) continue; const P = []; for (let q = 0; q <= 1.0001; q += 0.125) { const [x, y] = solPos({ hero: 1, x: lerp(540 + sd * 13, 540 + sd * 111, q), y: lerp(717, 862, q), a: "K", grp: 1, front: 0.7, ph: 0, jaw: sd, mix: 0.5 }, t); P.push(PJ(x, y, 16)); }
    for (const [lw, col, bl] of [[14, `rgba(255,190,60,${0.3 * al})`, 18], [5 + 3 * hot, `rgba(255,214,90,${0.95 * al})`, 10], [2, `rgba(255,246,208,${al})`, 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
    g.shadowBlur = 0; g.strokeStyle = `rgba(255,236,190,${0.9 * al})`; g.lineWidth = 2.4; for (let i = 2; i < P.length; i += 1) { const [x, y] = P[i], [px, py] = P[i - 1], nx = -(y - py), ny = x - px, L = Math.hypot(nx, ny) || 1, d = -sd * 11; g.beginPath(); g.moveTo(x, y); g.lineTo(x + nx / L * d, y + ny / L * d); g.stroke(); } }
  g.restore(); }
function bhimaTrail(t) { const H = HEROES.find(h => h.id === "bhima"); for (const [a, b] of [[DIVE0() - 0.1, DIVE() + 0.3], [BREAK(), BREAK() + 1.1], [PULL() - 0.4, PULL() + 0.5]]) { if (t < a || t > b) continue;
    const al = clamp((b - t) / 0.3); g.lineCap = "round"; for (const [lw, c] of [[26, "110,240,220,.18"], [12, "150,255,240,.45"], [4, "235,255,252,.95"]]) { g.strokeStyle = `rgba(${c.split(",").slice(0, 3)},${+c.split(",")[3] * al})`; g.lineWidth = lw; g.beginPath();
      for (let k = 0; k <= 12; k++) { const tt = Math.max(a, t - 0.45 * (1 - k / 12)), [x, y] = H.at(tt), [sx, sy] = PJ(x, y, 16); k ? g.lineTo(sx, sy) : g.moveTo(sx, sy); } g.stroke(); } } }
function crocEyes(t) { if (CV || COVER) return; const al = 1 - ease(seg(t, B(9), B(9) + 1)); if (al <= 0) return;
  for (const sd of [-1, 1]) { const [x, y] = solPos({ hero: 1, x: 540 + sd * 38, y: 650, a: "K", grp: 1, front: 0.6, ph: 0, jaw: 1e-4, mix: 0.5 }, t), [sx, sy, k] = PJ(x, y, 18), pu = 0.8 + 0.2 * Math.sin(t * 3);
    const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 26 * k); gr.addColorStop(0, `rgba(255,200,60,${0.85 * al * pu})`); gr.addColorStop(1, "rgba(255,140,30,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 26 * k, 0, 7); g.fill();
    g.fillStyle = `rgba(255,236,150,${al})`; g.beginPath(); g.ellipse(sx, sy, 7 * k, 4.6 * k, 0, 0, 7); g.fill(); g.fillStyle = `rgba(30,10,0,${al})`; g.beginPath(); g.ellipse(sx, sy, 1.6 * k, 4.2 * k, 0, 0, 7); g.fill(); } }
const _R = new THREE.Vector3();
function groundAt(px, py) { _R.set(px / 540 - 1, 1 - py / 960, 0.5).unproject(CAM).sub(CAM.position).normalize(); const k = -CAM.position.y / _R.y; return [CAM.position.x + _R.x * k, CAM.position.z + _R.z * k]; }
function srcSand(t) { if (CV || CVB || COVER) return; const [wx, wy] = groundAt(1012, 452), O = PJ(wx, wy, 0), X = PJ(wx + 100, wy, 0), Y = PJ(wx, wy + 100, 0);
  g.save(); g.globalAlpha = (1 - ease(seg(t, WD(9, 10) - 0.6, WD(9, 10) - 0.1))) * (1 - ease(seg(t, RATHI() - 0.5, RATHI() - 0.1))); g.setTransform(1, 0, 0, 1, 1030, 468); g.textAlign = "right"; g.textBaseline = "top";
  const L = [['800 44px "Baloo 2"', "स्रोत: महाभारत, भीष्म पर्व"], ['800 40px "Baloo 2"', "(दिन 5)"]]; let y = 0;
  for (const [f, tx] of L) { g.font = f; g.lineJoin = "round"; g.lineWidth = 7; g.strokeStyle = "rgba(30,16,4,.7)"; g.strokeText(tx, 0, y); g.fillStyle = "rgba(30,16,4,.5)"; g.fillText(tx, 2.5, y + 3); g.fillStyle = "#fff"; g.fillText(tx, 0, y); y += parseInt(f.split(" ")[1]) + 6; } g.restore(); }
function jawFx(t) { if (CV || CVB) return; jawLines(t); bhimaTrail(t); const u = (t - SNAP()) / 0.8; if (u > 0 && u < 1) { const m = HEROES.find(h => h.id === "bhima").at(SNAP()), [sx, sy, k] = PJ(m[0], m[1], 2), r = (20 + 170 * easeOut(u)) * k;
    g.fillStyle = `rgba(214,180,128,${0.45 * (1 - u)})`; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill(); g.strokeStyle = `rgba(255,236,190,${0.9 * (1 - u)})`; g.lineWidth = 6 * (1 - u) + 1.5; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.stroke(); }
  const f = Math.max(0, 1 - (t - SNAP()) / 0.3), f2 = Math.max(0, 1 - (t - BREAK()) / 0.3); if (t >= SNAP() && f > 0) { g.fillStyle = `rgba(255,190,110,${0.28 * f})`; g.fillRect(0, 0, 1080, 1920); } if (t >= BREAK() && f2 > 0) { g.fillStyle = `rgba(190,255,240,${0.2 * f2})`; g.fillRect(0, 0, 1080, 1920); } }
''')
RB("function craneGlow(t) {", "// ---------- render ----------", r'''function craneGlow(t) { gvolley(t); sons(t); why(t); rathi(t); jawFx(t); if (COVER || CV || CVB) return; const t0 = WD(9, 3) + 0.4, k = ease(seg(t, t0, t0 + 1.4)), dk = seg(t, t0 - 0.4, t0 + 0.3); if (dk <= 0) return;
  const gr = g.createLinearGradient(0, 600, 0, 1500); gr.addColorStop(0, "rgba(8,4,2,0)"); gr.addColorStop(0.2, `rgba(8,4,2,${0.55 * dk})`); gr.addColorStop(1, `rgba(8,4,2,${0.7 * dk})`); g.fillStyle = gr; g.fillRect(0, 600, 1080, 900);
  // the same Makara, now gold over the PANDAVA half with its snout toward the Kauravas (tomorrow the Pandavas take it)
  const RH = [[0, 330], [22, 300], [34, 220], [48, 160], [72, 118], [76, 70], [58, 40], [92, 10], [178, 52], [196, 30], [118, -20], [116, -120], [118, -190], [196, -232], [184, -258], [100, -246], [70, -300], [44, -380], [26, -460], [0, -540]];
  const P = new Path2D(); RH.forEach(([x, y], i) => i ? P.lineTo(x, y) : P.moveTo(x, y)); for (let i = RH.length - 1; i >= 0; i--) P.lineTo(-RH[i][0], RH[i][1]);
  for (const sd of [-1, 1]) { P.moveTo(sd * 30 + 7, 128); P.arc(sd * 30, 128, 7, 0, 7); }
  for (let y = -60; y > -470; y -= 46) { const w = y > -240 ? 60 : 40 * (1 + y / 560); P.moveTo(-w, y); P.lineTo(0, y - 18); P.lineTo(w, y); }
  const [ox, oy, ok] = PJ(540, 975, 0); g.save(); g.translate(ox, oy); g.scale(0.66 * ok, -0.66 * ok * SQ); g.lineJoin = "round"; g.lineCap = "round"; g.setLineDash([5200 * k, 99999]);
  for (const [lw, col, bl] of [[16, "rgba(255,190,60,.35)", 24], [7, "rgba(255,214,90,.95)", 12], [2.6, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.stroke(P); }
  g.setLineDash([]); g.restore();
  const q = clamp((t - WD(9, 10) + 0.1) / 0.25); if (q > 0) { g.save(); g.globalAlpha = q; g.translate(540, 540); const sc = 1 + 1.2 * (1 - easeOut(clamp((t - WD(9, 10) + 0.1) / 0.18))); g.scale(sc, sc); g.textAlign = "center";
    g.font = '800 40px "Baloo 2"'; g.lineWidth = 9; g.strokeStyle = "#000"; g.strokeText("कल · छठा दिन", 0, -62); g.fillStyle = "#ffd23a"; g.fillText("कल · छठा दिन", 0, -62);
    g.font = '800 92px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#5a0a06"; g.strokeText("उल्टा दाँव?", 0, 30); g.fillStyle = "#fff"; g.fillText("उल्टा दाँव?", 0, 30); g.restore(); } }
''')
R("const SLOWT = () => [HIT_GADA(), KILL(7), HIT_BH()];", "const SLOWT = () => [SNAP(), BREAK(), SON(9), RATHI()];")
R('armyTag(A[0], A[1], "कौरव सेना", "सेनापति भीष्म", ARMY.K.ui, tp); armyTag(P[0], P[1], "पांडव सेना", "सेनापति धृष्टद्युम्न", ARMY.P.ui, tk); }',
  'armyTag(A[0], A[1], "कौरव सेना", "मकर व्यूह", ARMY.K.ui, tp); armyTag(P[0], P[1], "पांडव सेना", "श्येन व्यूह", ARMY.P.ui, tk); }')
R("const A = PJ(540, 450 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1200 - advP(t) + MST * (1 - mk(t)), 20);", "const A = PJ(540, 400 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1180 - advP(t) + MST * (1 - mk(t)), 20);")
R("const tp = COVER ? 1 : clamp((t - WD(0, 9)) / 0.25)", "const tp = COVER ? 1 : clamp((t - WD(0, 8)) / 0.25)")
# cover
R('<div class="tag">महाभारत · चौथा दिन</div>', '<div class="tag">महाभारत · पाँचवाँ दिन</div>')
R('id="cvl1">भीम ने मारे', 'id="cvl1">मगरमच्छ के मुँह')
R('id="cvl2">दुर्योधन के 8 भाई!', 'id="cvl2">में कूदे भीम!')
R('<div class="red">फिर आया घटोत्कच 😳', '<div class="red">मकर vs श्येन 😳')
R("<b>कौरव</b> &nbsp;भीष्म &nbsp;·&nbsp; <i>पांडव</i> &nbsp;धृष्टद्युम्न", "<b>कौरव</b> &nbsp;मकर व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;श्येन व्यूह")
R('if (Q.get("cvt") === "2") addEventListener("DOMContentLoaded", () => { document.getElementById("cvl1").textContent = "आसमान से उतरा"; document.getElementById("cvl2").textContent = "घटोत्कच!"; document.querySelector("#cv .red").textContent = "भाग खड़ी हुई कौरव सेना 😳"; });', '')
R("  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920);\n", "  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 1920); crocEyes(t);\n")
R("  for (const [x, y, h, dead, a, small] of labs) label(", "  srcSand(t); for (const [x, y, h, dead, a, small] of labs) label(")
R('COL = s => s.kal ? KALC[s.v % 5] : ARMY[s.a].col[s.v % 5];', 'COL = s => s.kal ? KALC[s.v % 5] : s.sc === 2 ? ["#d9a640", "#c8922e", "#e6b954", "#cf9c38", "#deaf4a"][s.v % 5] : s.sc === 1 ? ["#3c120b", "#4a170e", "#331009", "#451510", "#2e0e08"][s.v % 5] : ARMY[s.a].col[s.v % 5];')
s = s.replace("</script></body></html>", 'if (Q.get("cvt") === "3") addEventListener("DOMContentLoaded", () => { document.getElementById("cvl1").textContent = "मगरमच्छ vs बाज़!"; document.getElementById("cvl2").textContent = "कौन किसे निगलेगा?"; document.querySelector("#cv .red").textContent = "भीष्म का मकर व्यूह 🐊"; });\n</script></body></html>')
open("mahabharata-day5-3d.html", "w").write(s)
print("ok")

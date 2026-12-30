# Mahabharata Day 6 (3D war-camera, built on the Day 5 page): the Pandavas take the Makara (crocodile, snout up),
# Bhishma answers with the Krauncha (crane, beak down, wide wings). Bhima jumps from his chariot and runs alone deep into
# the Kauravas; Duryodhana's brothers ring him; Dhrishtadyumna's Pramohana weapon makes the ring faint (soldiers sink),
# Drona's Prajna weapon wakes them; Abhimanyu leads 12 rathis in a needle and breaks the ring; at sunset Bhima knocks
# Duryodhana out with one blow and Kripa carries him away; a gold Mandala (circle) over the Kauravas teases Day 7.
# Run from kahani-reels/: python3 tools/mk_mahabharata_day6_3d.py   (needs mahabharata-day5-3d.html)
s = open("mahabharata-day5-3d.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
def RB(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]

R("Mahabharata Day 5 (Makara vs Shyena)", "Mahabharata Day 6 (Makara vs Krauncha)")
R('<div id="day">पाँचवाँ दिन</div>', '<div id="day">छठा दिन</div>')
R('<div id="dn">दिन 5 / 18</div>', '<div id="dn">दिन 6 / 18</div>')
R('<div class="num" id="nk">22,02,900</div>', '<div class="num" id="nk">21,50,500</div>')
R('<div class="num" id="np">14,03,700</div>', '<div class="num" id="np">13,71,900</div>')
R("fmtIN(2202900 - lk - yv)", "fmtIN(2150500 - lk - yv)"); R("fmtIN(1403700 - lp + yv)", "fmtIN(1371900 - lp + yv)")
RB("const TITLES = [", "const CON = ", '''const TITLES = ["पांडवों का मकर व्यूह", "भीष्म का क्रौंच व्यूह", "अकेले घुसे भीम", "भीम चारों ओर से घिरे", "प्रमोहन अस्त्र",
  "द्रोण का प्रज्ञा अस्त्र", "अभिमन्यु की सुई", "भीम vs दुर्योधन", "कृपाचार्य ले भागे", "कल · सातवाँ दिन"];
''')
R('fetch(Q.get("vo") || "voiceover/day5-3d/day5-timeline.json")', 'fetch(Q.get("vo") || "voiceover/day6-3d/day6-timeline.json")')
R('fetch("voiceover/day5-3d/day5-timeline.json")', 'fetch("voiceover/day6-3d/day6-timeline.json")')

# ---- formations: Kaurava Krauncha (top, beak down, wide forward-swept wings) and Pandava Makara (bottom, snout up)
RB("const VY = true;", "window.COUNTS", r'''const VY = true;
const KWAVE = x => KFR[clamp((x + 40) >> 3, 0, 150)] || 760;
let KFR = [], PFR = [];
// the Day 5 crocodile, flipped (snout up) and made smaller: day-5 space (X, Y) -> field (x, y)
const CSX = 0.86, CSY = 0.62, CY0 = 1185, cT = (X, Y) => [540 + (X - 540) * CSX, CY0 - (Y - 262) * CSY], cI = (x, y) => [540 + (x - 540) / CSX, 262 + (CY0 - y) / CSY];
{ SOL.length = 0;
  const wmask = draw => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const m = c.getContext("2d"); m.translate(60, -260); m.fillStyle = "#fff"; m.strokeStyle = "#fff"; m.lineJoin = "round"; draw(m); return m.getImageData(0, 0, 1200, 1200).data; };
  const inW = (M, x, y) => { const ix = Math.round(x + 60), iy = Math.round(y - 260); return ix >= 0 && iy >= 0 && ix < 1200 && iy < 1200 && M[(iy * 1200 + ix) * 4] > 128; };
  const poly = (m, P, mir, T) => { m.beginPath(); P.forEach(([x, y], i) => { let X = mir ? 1080 - x : x, Y = y; if (T) [X, Y] = T(X, Y); i ? m.lineTo(X, Y) : m.moveTo(X, Y); }); m.closePath(); m.fill(); };
  // crocodile (day-5 shapes through cT)
  const JL = [[481, 663], [534, 705], [446, 859], [425, 866], [445, 785]], JR = JL.map(([x, y]) => [1080 - x, y]);
  const LEGF = [[440, 598], [320, 600], [268, 652], [282, 700], [330, 662], [446, 662]], LEGR = [[434, 470], [318, 458], [262, 400], [240, 430], [300, 512], [430, 528]];
  const MP = wmask(m => { poly(m, [[534, 262], [546, 262], [604, 440], [476, 440]], 0, cT); m.beginPath(); const [ex, ey] = cT(540, 535); m.ellipse(ex, ey, 165 * CSX, 150 * CSY, 0, 0, 7); m.fill(); poly(m, [[466, 610], [614, 610], [610, 694], [470, 694]], 0, cT);
    for (const mir of [0, 1]) { poly(m, LEGF, mir, cT); poly(m, LEGR, mir, cT); } });
  const MJ = wmask(m => { poly(m, JL, 0, cT); poly(m, JR, 0, cT); });
  // crane
  const WGL = [[452, 372], [330, 392], [204, 452], [112, 548], [92, 640], [140, 672], [228, 614], [340, 532], [452, 500]];
  const MK = wmask(m => { poly(m, [[470, 268], [610, 268], [582, 350], [498, 350]]); m.beginPath(); m.ellipse(540, 432, 118, 92, 0, 0, 7); m.fill();
    poly(m, [[514, 500], [566, 500], [556, 690], [524, 690]]); m.beginPath(); m.ellipse(540, 706, 40, 30, 0, 0, 7); m.fill(); poly(m, [[526, 724], [554, 724], [540, 806]]);
    poly(m, WGL); poly(m, WGL, 1); });
  const kE = x => { let y = 880; while (y > 262 && !inW(MK, x, y)) y -= 3; return y; }, pE = x => { let y = 760; while (y < 1240 && !inW(MP, x, y) && !inW(MJ, x, y)) y += 3; return y; };
  for (let c = 0; c <= 150; c++) { const x = c * 8 - 40; KFR[c] = kE(x); PFR[c] = pE(x); }
  let r = 0; for (let y = 262; y < 1240; y += STEP * 0.87, r++) for (let x = -40 + (r & 1 ? STEP / 2 : 0); x < 1120; x += STEP) { const xx = x + (rnd() - 0.5) * 4.2, yy = y + (rnd() - 0.5) * 4.2;
    if (inW(MK, xx, yy)) { const d = KFR[clamp((xx + 40) >> 3, 0, 150)] - yy, ax = Math.abs(xx - 540), cw = ax > 112 && yy > 352 ? Math.sign(xx - 540) : 0;
      SOL.push({ sc: (yy > 722 && ax < 14) || (yy > 690 && yy < 720 && ax < 6) ? 2 : 0, x: xx, y: yy, a: "K", grp: d < 50 ? 0 : yy < 330 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, cw, kal: 0, mix: Math.pow(rnd(), 0.7) }); }
    else { const jw = inW(MJ, xx, yy); if (!jw && !inW(MP, xx, yy)) continue; const [ox, oy] = cI(xx, yy), d = yy - PFR[clamp((xx + 40) >> 3, 0, 150)], leg = oy > 590 && Math.abs(ox - 540) > 165 ? Math.sign(ox - 540) : 0;
      const ax = Math.abs(ox - 540), back = !jw && oy < 640 && !leg && (oy > 400 ? ax < 112 : ax < 8 + (oy - 262) * 0.2);
      SOL.push({ sc: back ? (ax < 10 ? 2 : (((oy - 262) % 36) < 11 && ax > 18) ? 1 : 0) : 0, x: xx, y: yy, ox, oy, a: "P", grp: d < 50 ? 0 : oy < 380 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, jaw: jw ? Math.sign(ox - 540) : 0, leg, horn: 0, mix: Math.pow(rnd(), 0.7) }); } } }
''')

# ---- motion over the day
RB("const KF0 = () =>", "function assignDeaths()", r'''const KF0 = () => 790, PF0 = () => 840;
const MEET = 2.6;
const STRIKE = () => WD(1, 8);                         // "फैलाए": the crane's wings slam into the crocodile's sides
const JUMP0 = () => WD(2, 4), JUMP = () => WD(2, 13);  // "भीम रथ से कूदे" ... "घुस गए": Bhima runs alone into the Kauravas
const RING0 = () => B(3) - 0.1, RING = () => WD(3, 8);  // Duryodhana's brothers close in ("घेर लिया")
const FAINT = () => WD(4, 4), WAKE = () => WD(5, 4);   // "प्रमोहन" / "प्रज्ञा"
const NEEDLE0 = () => WD(6, 2), BREAK = () => WD(6, 12), SAVED = () => WD(6, 14);   // 12 rathis in a needle; "घेरा टूटा"; "भीम बचे"
const DUEL0 = () => B(7), HIT = () => WD(7, 8), KRIPA0 = () => B(8), KRIPA = () => WD(8, 2);
const SNAP = HIT, HIT_GADA = () => 1e9, GLAND = () => 1e9, FLEE = () => 1e9, HIT_BH = () => 1e9, BURST = BREAK, KILL = () => 1e9;
const HIT_SATYAKI = () => 1e9, PUSH = BREAK, STORM = () => 1e9, RATHI = () => 1e9, PULL = () => 1e9, VOLLEY = () => 1e9, SON = () => 1e9;
const LUNGES = () => [MEET, JUMP0()];
const FLAPS = () => [MEET, STRIKE()];
function flap(t) { let v = 0; for (const T of FLAPS()) { const u = t - T; if (u < -0.6 || u > 0.3) continue;
    v += u < -0.15 ? -0.6 * ease((u + 0.6) / 0.45) : u < 0 ? -0.6 + 0.9 * Math.pow((u + 0.15) / 0.15, 2) : 0.3 * (1 - ease(u / 0.3)); } return v; }
const MST = 130, mk = t => 1 - Math.pow(1 - seg(t, 0, MEET), 2);
function advP(t) { return 30 * mk(t) + 40 * ease(seg(t, STRIKE() - 0.2, STRIKE() + 3.5)); }
function advK(t) { return 55 * mk(t) + 55 * ease(seg(t, STRIKE() - 0.2, STRIKE() + 3.5)); }
function retreat(t) { return 0; }
function warAmt(t) { if (CV) return 0; return ease(seg(t, MEET - 0.6, MEET + 0.4)) * (1 - 0.7 * ease(seg(t, B(9), B(9) + 2.2))); }
function flee(t) { return 0; }
function backK(t) { return 0; }
function front(x, t) { return 12 * Math.sin(t * 0.45 + x * 0.0045) * warAmt(t); }
const bulge = front;
function reinf(t) { return ease(seg(t, MEET, B(3))) * (1 - 0.6 * ease(seg(t, B(9), E(9)))); }
function pincer(t) { return 0; }
// the crane's wings: beat while marching, swing down at the collision, slam into the crocodile's flanks on "फैलाए", one more slam
function wings(t) { if (CV) return 1; if (CVB && Q.has("cvw")) return +Q.get("cvw"); return 0.7 * Math.sin(Math.PI * 2 * t / 0.85) * ease(seg(t, 0.05, 0.3)) * (1 - ease(seg(t, MEET - 0.5, MEET - 0.05))) + 0.6 * ease(seg(t, 0.5, MEET + 0.1)) + 0.65 * ease(seg(t, STRIKE() - 0.45, STRIKE() + 0.1)) + 0.6 * flap(t) + 0.07 * Math.sin(Math.PI * 2 * t / 1.3) * ease(seg(t, STRIKE() + 0.4, STRIKE() + 1.2)); }   // owner: once the wings strike they stay locked on the crocodile
function wingHit(t) { if (CV) return 0; return ease(seg(t, STRIKE() - 0.25, STRIKE() + 0.35)); }
// the crocodile's jaws keep snapping while it marches, gape as Bhima leaps out, then settle
function chomp(t) { if (CV) return 0; const a = Math.pow(Math.sin(Math.PI * t / 0.9), 2) * 0.85 * ease(seg(t, 0.1, 0.4)) * (1 - ease(seg(t, MEET + 0.3, MEET + 1.1)));
  const b = Math.pow(Math.sin(Math.PI * (t - MEET) / 1.5), 2) * 0.45 * ease(seg(t, MEET + 0.9, MEET + 1.6)) * (1 - ease(seg(t, JUMP0() - 1.0, JUMP0() - 0.3))); return a + b; }
function jaw(t) { if (CV) return 0; if (CVB && Q.has("cvj")) return +Q.get("cvj"); return chomp(t) - 0.38 * ease(seg(t, JUMP0() - 0.3, JUMP0())) * (1 - ease(seg(t, JUMP0() + 0.4, JUMP0() + 1.0))); }
function wingPt(sd, t) { return solPos({ hero: 1, x: 540 + sd * 360, y: 600, a: "K", grp: 1, front: 0.5, ph: 0, cw: sd, mix: 0.5 }, t); }
let BSF = null, WCN = {};
function press(t) { return ease(seg(t, CON(), CON() + 2.4)); }
const VV = Q.get("v") || "b", ENH = VV === "a" || VV === "b", SLOWV = VV === "b", DIMV = VV === "b";
let ARC = { t: -1, a: [] }, ARENAS = () => [];
function arenasAt(t) { if (ARC.t === t) return ARC.a; const a = [];
  for (const [pos, t0, t1, t2, t3, R] of ARENAS()) { const k = ease(seg(t, t0, t1)) * (1 - ease(seg(t, t2, t3))); if (k <= 0) continue; const [x, y] = pos(t); a.push([x, y - 20, R * k]); }
  ARC = { t, a }; return a; }
const GHC = [600, 830];
function solPos(s, t) { let [x, y] = solPos0(s, t); if (!ENH || s.hero || CV) return [x, y];
  for (const [cx, cy, R] of arenasAt(t)) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) + 1e-6; if (d < R * 1.6) { const nd = d + R * Math.pow(1 - d / (R * 1.6), 1.3) * 1.0; x = cx + dx / d * nd; y = cy + dy / d * nd; } }
  return [x, y]; }
const rot = (x, y, px, py, th) => { const c = Math.cos(th), sn = Math.sin(th), rx = x - px, ry = y - py; return [px + rx * c - ry * sn, py + rx * sn + ry * c]; };
function solPos0(s, t) { let x = s.x, y = s.y; const w = warAmt(t);
  if (s.a === "K") { if (s.cw) { const k = wings(t), bb = clamp((Math.abs(s.x - 540) - 100) / 180); [x, y] = rot(x, y, 540 + s.cw * 112, 440, s.cw * 0.62 * k * bb);
      const h = wingHit(t) * bb * (0.35 + 0.65 * (s.mix || 0)); x -= s.cw * 40 * h; y += 75 * h; }   // the wing tips drive into the crocodile's flanks
    if (s.y > 690 && Math.abs(s.x - 540) < 50) y += 18 * ease(seg(t, MEET - 0.5, MEET + 0.3)) * (1 - ease(seg(t, B(9), E(9))));   // the beak stabs forward
    y += advK(t) - MST * (1 - mk(t)) + front(s.x, t) * (0.75 + 0.25 * s.front) + 22 * press(t) * (0.6 + 0.4 * s.front) + 45 * (1 - s.front) * reinf(t); }
  else { if (s.ox !== undefined) { let X = s.ox, Y = s.oy; if (s.jaw) [X, Y] = rot(X, Y, 540 + s.jaw * 40, 690, s.jaw * 0.52 * jaw(t));
      const m = 0.5 + 0.5 * (1 - ease(seg(t, MEET - 0.2, MEET + 0.4))), sd = Math.sign(s.ox - 540); if (s.leg) Y += 13 * Math.sin(t * 7 + (sd > 0 ? 0 : 3.14)) * m;
      if (!s.leg && s.oy > 400 && s.oy < 560 && Math.abs(s.ox - 540) > 140) Y += 13 * Math.sin(t * 7 + (sd > 0 ? 3.14 : 0)) * m;
      if (s.oy < 440) X += (14 * m + 6) * Math.sin(t * 2.6) * Math.pow((440 - s.oy) / 170, 1.4);
      X += 9 * Math.sin(0.016 * s.oy - 3.0 * t) * clamp((700 - s.oy) / 260) * (CV ? 0 : 1);
      [x, y] = cT(X, Y); if (s.leg && s.oy > 600) y -= 16 * ease(seg(t, 0.8, MEET + 0.2));
      if (Math.abs(s.x - 540) > 70) { const h = wingHit(t) * (s.mix || 0) * clamp((Math.abs(s.x - 540) - 70) / 90); x -= Math.sign(s.x - 540) * 18 * h; y += 12 * h; } }   // flanks pushed in by the wings
    y += -advP(t) + MST * (1 - mk(t)) - 45 * (1 - s.front) * reinf(t); }
  if (w > 0 && s.front > 0.3 && !s.jaw) { const f = (s.front - 0.3) / 0.7 * w, mz = 0.55 + 0.45 * Math.sin(s.x * 0.021 + t * 0.35) * Math.sin(s.x * 0.007 - t * 0.2);
    y += (s.a === "K" ? 1 : -1) * (10 + 40 * Math.pow(s.mix || 0, 1.4) * mz) * f * (Math.abs(s.x - 540) < 120 ? 0.4 : 1); x += Math.sin(t * 2.4 + s.ph) * 1.3 * f; y += Math.cos(t * 2.1 + s.ph) * 1.3 * f; }
  return [x, y]; }
// Pramohana: Kaurava soldiers round Bhima sink down (a wave from the centre), Prajna stands them up again
let FPT = null;
function faintK(s, t) { if (s.a !== "K" || !FPT || t < FAINT() || t > WAKE() + 1.2) return 0; const d = Math.hypot(s.x - FPT[0], s.y - FPT[1]); if (d > 330) return 0;
  return ease(seg(t, FAINT() + d * 0.0016, FAINT() + 0.35 + d * 0.0016)) * (1 - ease(seg(t, WAKE() + (330 - d) * 0.0016, WAKE() + 0.4 + (330 - d) * 0.0016))); }
''')
RB("function assignDeaths()", "// heroes: path keys", r'''function assignDeaths() {
  const Z = [["P", 0, 400, STRIKE() - 0.1, E(5), 0.45, 0.6], ["P", 680, 1080, STRIKE() - 0.1, E(5), 0.45, 0.6],   // the crane's wings on the crocodile's flanks
    ["K", 60, 440, MEET + 0.3, E(8), 0.3, 0.55], ["K", 640, 1020, MEET + 0.3, E(8), 0.3, 0.55],
    ["K", 470, 610, MEET + 0.2, E(4), 0.5, 0.6],                                                               // the beak meets the jaws
    ["K", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4], ["P", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4]];
  for (const s of SOL) { if (s.a === "K" && Math.hypot(s.x - 540, s.y - 520) < 150 && rnd() < 0.42) { s.dieT = WD(2, 9) + rnd() * (E(3) - WD(2, 9)); continue; }   // Bhima's mace inside the crane
    if (s.grp === 2) continue;
    for (const [a, x0, x1, t0, t1, ch, dep] of Z) { if (s.a !== a || s.x < x0 || s.x > x1) continue; const d = 1 - s.front; if (d > dep) continue;
      if (rnd() < ch * (1 - d / dep * 0.5)) { const dt = t0 + (d / dep) * (t1 - t0) * 0.85 + rnd() * 0.6; if (dt < s.dieT) s.dieT = dt; } } } }
function losses(t) { const k = ease(seg(t, MEET, E(8) + 0.5)); return [Math.round(lerp(0, 47800, Math.pow(k, 1.1)) / 10) * 10, Math.round(lerp(0, 29600, Math.pow(k, 0.9)) / 10) * 10]; }

''')
# ---- heroes
RB("let HEROES = [];", "// Kalinga elephant herd", r'''let HEROES = [];
const NB = 8;   // brothers in the ring
function setupHeroes() {
  const hk = (a, p) => t => solPos({ hero: 1, x: p[0], y: p[1], a, grp: 1, front: 0, ph: 0, wing: 0, horn: 0, mix: 0.5 }, t);
  const D = [ // id, army, kind, name, place, label side, size
    ["bhishma", "K", "chariot", "भीष्म", [540, 420], [-1, -1], 1.25],
    ["duryo", "K", "chariot", "दुर्योधन", [610, 380], [1, -1], 1.1],
    ["drona", "K", "chariot", "द्रोण", [450, 390], [-1, -1], 1.05],
    ["kripa", "K", "chariot", "कृपाचार्य", [640, 450], [1, -1]],
    ["bhima", "P", "chariot", "भीम", [540, 860], [1, 1], 1.15],
    ["dhrishta", "P", "chariot", "धृष्टद्युम्न", [500, 930], [-1, 1], 1.05],
    ["abhi", "P", "chariot", "अभिमन्यु", [585, 905], [1, 1], 1.1],
    ["yudhi", "P", "chariot", "युधिष्ठिर", [540, 1060], [1, 1]]];
  const F = {}; for (const d of D) F[d[0]] = hk(d[1], d[4]);
  const DEEP = hk("K", [540, 520]);                        // where Bhima ends up, deep in the crane's body
  const inside = t => { const p = DEEP(t); return [p[0], p[1] + 10]; };
  FPT = [540, 520];
  // Bhima: out of the jaws, alone into the Kauravas, held in the ring, back out with the needle; at dusk he meets Duryodhana between the lines
  const MID = t => { const k = hk("K", [540, 800])(t), p = hk("P", [540, 850])(t); return [(k[0] + p[0]) / 2, (k[1] + p[1]) / 2]; };
  const bhK = t => { let p = F.bhima(t); const o = ease(seg(t, JUMP0(), JUMP())) * (1 - ease(seg(t, SAVED() - 0.1, E(6) + 0.7)));
    const q = inside(t); p = [lerp(p[0], q[0], o), lerp(p[1], q[1], o)]; const d = ease(seg(t, DUEL0() - 0.2, WD(7, 4))), M = MID(t); return [lerp(p[0], M[0] - 8, d), lerp(p[1], M[1] + 46, d)]; };
  // Dhrishtadyumna follows Bhima in to fire the Pramohana, then goes back with him
  const dhK = t => { const p = F.dhrishta(t), q = inside(t), o = ease(seg(t, B(4) - 0.4, WD(4, 2))) * (1 - ease(seg(t, SAVED(), E(6) + 0.8))); return [lerp(p[0], q[0] - 70, o), lerp(p[1], q[1] + 60, o)]; };
  // Drona rides up to the ring to wake it
  const drK = t => { const p = F.drona(t), q = inside(t), o = 0.7 * ease(seg(t, B(5) - 0.2, WD(5, 3))) * (1 - ease(seg(t, E(5) + 0.4, E(5) + 1.4))); return [lerp(p[0], q[0] - 120, o), lerp(p[1], q[1] - 40, o)]; };
  // Abhimanyu at the tip of the needle
  const abK = t => { const p = F.abhi(t), q = inside(t), o = ease(seg(t, NEEDLE0(), BREAK())) * (1 - ease(seg(t, SAVED(), E(6) + 0.8))); return [lerp(p[0], q[0] + 6, o), lerp(p[1], q[1] + 66, o)]; };
  // Duryodhana comes out to the open sand, is knocked out, Kripa takes him back
  const krK = t => { const p = F.kripa(t), M = MID(t), o = ease(seg(t, KRIPA0() - 0.2, KRIPA())) * (1 - ease(seg(t, KRIPA() + 0.2, E(8) + 0.4))); return [lerp(p[0], M[0] + 40, o), lerp(p[1], M[1] - 52, o)]; };
  const duK = t => { const p = F.duryo(t), M = MID(t), o = ease(seg(t, DUEL0() - 0.2, WD(7, 5))); let q = [lerp(p[0], M[0] + 8, o), lerp(p[1], M[1] - 46, o)];
    const k = ease(seg(t, KRIPA(), E(8) + 0.4)), r = krK(t); return [lerp(q[0], r[0] + 30, k), lerp(q[1], r[1] + 10, k)]; };
  const SHOW = { bhishma: t => !CV && (t > B(1) - 0.2 && t < E(1) + 0.2), bhima: t => CV || (t > JUMP0() - 0.3 && t < E(6) + 0.3) || (t > DUEL0() - 0.3 && t < E(7) + 0.2),
    dhrishta: t => t > B(4) - 0.3 && t < E(4) + 0.3, drona: t => t > B(5) - 0.3 && t < E(5) + 0.3, abhi: t => t > B(6) - 0.2 && t < E(6) + 0.2,
    duryo: t => (t > B(3) - 0.2 && t < E(3)) || (t > DUEL0() - 0.2 && t < E(8) + 0.2), kripa: t => t > KRIPA0() - 0.2 && t < E(8) + 0.2 };
  const MOVE = { bhima: bhK, dhrishta: dhK, drona: drK, abhi: abK, kripa: krK, duryo: duK };
  HEROES = D.map(d => ({ id: d[0], a: d[1], kind: d[2], nm: d[3], lab: d[5], big: d[6] || 1, at: MOVE[d[0]] || F[d[0]], home: F[d[0]], show: SHOW[d[0]] || (t => false),
    faint: d[0] === "duryo" ? (t => t > HIT() + 0.05) : null }));
  ARENAS = () => [[bhK, WD(2, 9), JUMP(), E(6) - 0.2, E(6) + 0.8, 120], [MID, DUEL0() - 0.3, WD(7, 5), E(8), E(8) + 1.0, 120]];
}
''')
# ---- camera
i = s.index("  const K = [[0, [540, 800, 0.64]]"); j = s.index("\n", i)
s = s[:i] + "  const K = [[0, [540, 800, 0.64]], [MEET + 0.2, [540, 800, 0.7]], [B(2), [540, 760, 0.72]], [JUMP(), [540, 720, 0.76]], [E(5), [540, 720, 0.76]], [B(6) + 0.3, [540, 740, 0.74]], [E(6), [540, 760, 0.72]], [B(7) + 0.4, [540, 790, 0.76]], [E(8), [540, 760, 0.74]], [WD(9, 3) - 0.2, [540, 760, 0.66]], [WD(9, 3) + 1.2, [540, 560, 0.8]], [DURATION + 1, [540, 560, 0.82]]];" + s[j:]
i = s.index("for (const [h0, amp] of ["); j = s.index("]) {", i)
s = s[:i] + "for (const [h0, amp] of [[MEET, 6], [STRIKE(), 9], [JUMP(), 6], [FAINT(), 9], [WAKE(), 7], [BREAK(), 10], [HIT(), 12]" + s[j:]
# soldiers faint (sink to the ground) under the Pramohana
R('    _M.compose(_P.set(x, lift, y), _Q.setFromEuler(_E.set(rx, yaw, 0, "YXZ")), _S.setScalar(SOLSC)); MB.setMatrixAt(i, _M);',
  '    if (t < s.dieT) { const fz = faintK(s, t); if (fz > 0) { rx = (s.ph > 3.5 ? 1 : -1) * 1.45 * fz; lift = 0; } }\n    _M.compose(_P.set(x, lift, y), _Q.setFromEuler(_E.set(rx, yaw, 0, "YXZ")), _S.setScalar(SOLSC)); MB.setMatrixAt(i, _M);')
# ---- arrows: the brothers shoot at Bhima, the needle shoots at the ring
RB("  const HB = id => HEROES.find(h => h.id === id).at(t);\n  const volley", "function ring(", r'''  const HB = id => HEROES.find(h => h.id === id).at(t);
  const volley = (A, T, t0, t1, n, sp, col, lw, arc = 100) => { if (t < t0 || t > t1) return; const w = clamp((t - t0) / 0.2) * clamp((t1 - t) / 0.3);
    for (let i = 0; i < n; i++) { const Q = ARW[i % ARW.length], a = Q[0], c = Q[2], d = Q[3]; const p = (t * (1.4 + c * 0.6) + d) % 1, an = a * Math.PI * 2;
      streak(A[0] + (c - 0.5) * 40, A[1] - 10, T[0] + Math.cos(an) * sp, T[1] + Math.sin(an) * sp * 0.8, p, arc, `rgba(${col},${0.95 * w})`, lw); } };
  if (!CV && !CVB) { for (let k = 0; k < NB; k += 2) volley(brotherAt(k, t), HB("bhima"), RING() - 0.2, FAINT() + 0.1, 10, 26, "255,214,170", 2.2, 50);   // the brothers' arrows on Bhima
    volley(HB("abhi"), HB("bhima"), WD(6, 8), BREAK() + 0.2, 50, 90, "170,255,240", 2.6, 70);
    volley(HB("bhima"), HB("duryo"), WD(7, 6) - 0.1, HIT() + 0.15, 40, 20, "170,255,240", 2.8, 40); }   // Bhima's arrows on Duryodhana                                 // the needle's arrows on the ring
}
''')
i = s.index('  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring('); j = s.index("\n", i); j = s.index("\n", j + 1)
s = s[:i] + '''  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring(...HB("bhishma"), t, MEET, "255,230,170"); ring(...HB("bhima"), t, JUMP(), "200,255,245", 2); ring(...HB("drona"), t, WAKE(), "255,220,120", 3);
    ring(...HB("bhima"), t, BREAK(), "200,255,245", 3); ring(...HB("duryo"), t, HIT(), "255,170,120", 3); for (const sd of [-1, 1]) { const w = wingPt(sd, STRIKE()); ring(w[0], w[1] + 40, t, STRIKE(), "240,205,150", 2); } }''' + s[j:]

# ---- Day 6 events and the end teaser
RB("function sons(t)", "// ---------- render ----------", r'''// Duryodhana's brothers: 8 small orange tokens close a ring round Bhima, faint grey under the Pramohana, wake under the Prajna,
// and are thrown back outward when Abhimanyu's needle breaks the ring
function brotherAt(k, t) { const c = HEROES.find(h => h.id === "bhima").at(t), a = Math.PI * 2 * k / NB + 0.3, home = HEROES.find(h => h.id === "duryo").home(t);
  const r = lerp(118, 66, ease(seg(t, RING0(), RING()))) + 150 * ease(seg(t, BREAK() - 0.05, BREAK() + 0.5)), cx = c[0] + Math.cos(a) * r, cy = c[1] + Math.sin(a) * r * 0.9, o = ease(seg(t, RING0() - 0.4, RING0() + 0.4));
  return [lerp(home[0], cx, o), lerp(home[1], cy, o)]; }
function brothers(t) { if (CV || CVB) return; const t0 = RING0() - 0.4, t1 = BREAK() + 0.9; if (t < t0 || t > t1) return; const al = clamp((t - t0) / 0.3) * clamp((t1 - t) / 0.4), fz = ease(seg(t, FAINT() + 0.15, FAINT() + 0.5)) * (1 - ease(seg(t, WAKE() + 0.2, WAKE() + 0.6)));
  g.save(); g.globalAlpha = al;
  for (let k = 0; k < NB; k++) { const [x, y] = brotherAt(k, t), [sx, sy, kk] = PJ(x, y, 14 - 10 * fz), gr = fz > 0.5;
    g.fillStyle = gr ? "rgba(40,40,40,.85)" : "rgba(40,10,4,.9)"; g.strokeStyle = gr ? "#9a9a9a" : "#ff8a5a"; g.lineWidth = 2.6; g.beginPath(); g.arc(sx, sy, 13 * kk, 0, 7); g.fill(); g.stroke();
    g.fillStyle = gr ? "#bbb" : "#ffe8dc"; g.beginPath(); g.arc(sx, sy, 4.5 * kk, 0, 7); g.fill(); }
  const B0 = HEROES.find(h => h.id === "bhima").at(t), [bx, by] = PJ(B0[0], B0[1] - 120, 20), la = clamp((t - RING0()) / 0.3) * clamp((FAINT() - t) / 0.3);
  if (la > 0) { g.globalAlpha = al * la; g.textAlign = "center"; g.font = '800 32px "Baloo 2"'; g.lineWidth = 8; g.strokeStyle = "#000"; g.strokeText("दुर्योधन के भाई", bx, by); g.fillStyle = "#ffcfb8"; g.fillText("दुर्योधन के भाई", bx, by); }
  g.restore(); }
// a big flat wave on the ground (Pramohana blue, Prajna gold)
function wave(t, t0, pos, col, R, label) { const u = (t - t0) / 1.1; if (u < 0 || u > 1.6) return; const [x, y] = pos, [sx, sy, k] = PJ(x, y, 2);
  if (u < 1) { const r = (20 + R * easeOut(u)) * k, gr = g.createRadialGradient(sx, sy, r * 0.55, sx, sy, r); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(0.85, `rgba(${col},${0.45 * (1 - u)})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.save(); g.translate(sx, sy); g.scale(1, SQ); g.translate(-sx, -sy); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, r, 0, 7); g.fill(); g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - u)})`; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, r * 0.97, 0, 7); g.stroke(); g.restore(); }
  const f = Math.max(0, 1 - (t - t0) / 0.35); if (f > 0) { g.fillStyle = `rgba(${col},${0.22 * f})`; g.fillRect(0, 0, 1080, 1920); }
  const la = clamp((t - t0 + 0.05) / 0.15) * clamp((t0 + 1.5 - t) / 0.3); if (la > 0) { const pop = 1 + 1.0 * (1 - easeOut(clamp((t - t0 + 0.05) / 0.16))); g.save(); g.globalAlpha = la; g.translate(540, 680); g.scale(pop, pop); g.textAlign = "center";
    g.font = '800 96px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#1a0a04"; g.strokeText(label, 0, 0); g.fillStyle = `rgb(${col})`; g.fillText(label, 0, 0); g.restore(); } }
// Abhimanyu's needle: 11 teal tokens in two lines behind him, a sharp V pointing at the ring
function needle(t) { if (CV || CVB) return; const t0 = NEEDLE0() - 0.3, t1 = E(6) + 0.8; if (t < t0 || t > t1) return; const A = HEROES.find(h => h.id === "abhi"), al = clamp((t - t0) / 0.3) * clamp((t1 - t) / 0.4);
  const p = A.at(t), q = A.at(t - 0.25), dx = p[0] - q[0], dy = p[1] - q[1], L = Math.hypot(dx, dy); let ux = 0, uy = -1; if (L > 0.5) { ux = dx / L; uy = dy / L; }
  g.save(); g.globalAlpha = al; for (let k = 1; k <= 11; k++) { const row = Math.ceil(k / 2), sd = k % 2 ? 1 : -1, bx = p[0] - ux * row * 30 + (-uy) * sd * row * 9, by = p[1] - uy * row * 30 + ux * sd * row * 9, [sx, sy, kk] = PJ(bx, by, 14);
    g.fillStyle = "rgba(8,32,30,.9)"; g.strokeStyle = "#6ef0dc"; g.lineWidth = 2.4; g.beginPath(); g.arc(sx, sy, 11 * kk, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#e8fffb"; g.beginPath(); g.arc(sx, sy, 4 * kk, 0, 7); g.fill(); }
  const la = clamp((t - WD(6, 3)) / 0.25) * clamp((WD(6, 11) - t) / 0.3); if (la > 0) { const [sx, sy] = PJ(p[0], p[1] + 150, 20); g.globalAlpha = al * la; g.textAlign = "center"; g.font = '800 32px "Baloo 2"'; g.lineWidth = 8; g.strokeStyle = "#000"; g.strokeText("12 रथी", sx, sy); g.fillStyle = "#c8fff4"; g.fillText("12 रथी", sx, sy); }
  g.restore(); }
function trail(id, spans) { const H = HEROES.find(h => h.id === id); for (const [a, b] of spans) { if (t_ < a || t_ > b) continue; const t = t_;
    const al = clamp((b - t) / 0.3); g.lineCap = "round"; for (const [lw, c] of [[26, "110,240,220,.18"], [12, "150,255,240,.45"], [4, "235,255,252,.95"]]) { g.strokeStyle = `rgba(${c.split(",").slice(0, 3)},${+c.split(",")[3] * al})`; g.lineWidth = lw; g.beginPath();
      for (let k = 0; k <= 12; k++) { const tt = Math.max(a, t - 0.45 * (1 - k / 12)), [x, y] = H.at(tt), [sx, sy] = PJ(x, y, 16); k ? g.lineTo(sx, sy) : g.moveTo(sx, sy); } g.stroke(); } } }
let t_ = 0;
function duel(t) { if (CV || CVB) return; const u = (t - HIT()) / 0.8, D = HEROES.find(h => h.id === "duryo").at(HIT()); if (u > 0 && u < 1) { const [sx, sy, k] = PJ(D[0], D[1], 2), r = (20 + 190 * easeOut(u)) * k;
    g.fillStyle = `rgba(214,180,128,${0.45 * (1 - u)})`; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill(); g.strokeStyle = `rgba(255,236,190,${0.9 * (1 - u)})`; g.lineWidth = 6 * (1 - u) + 1.5; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.stroke(); }
  const f = Math.max(0, 1 - (t - HIT()) / 0.3); if (t >= HIT() && f > 0) { g.fillStyle = `rgba(255,190,110,${0.3 * f})`; g.fillRect(0, 0, 1080, 1920); }
  const la = clamp((t - WD(7, 14) + 0.05) / 0.15) * clamp((E(8) + 0.2 - t) / 0.3); if (la > 0) { const P = HEROES.find(h => h.id === "duryo").at(t), [sx, sy] = PJ(P[0] - 100, P[1] - 10, 30), pop = 1 + 1.0 * (1 - easeOut(clamp((t - WD(7, 14) + 0.05) / 0.16)));
    g.save(); g.globalAlpha = la; g.translate(sx, sy); g.scale(pop, pop); g.textAlign = "right"; g.font = '800 46px "Baloo 2"'; g.lineWidth = 10; g.strokeStyle = "#1a0a04"; g.strokeText("बेहोश!", 0, 0); g.fillStyle = "#ffd23a"; g.fillText("बेहोश!", 0, 0); g.restore(); } }
function crocEyes(t) { if (CV || COVER) return; const al = 1 - ease(seg(t, B(9), B(9) + 1)); if (al <= 0) return;
  for (const sd of [-1, 1]) { const [x, y] = solPos({ hero: 1, x: 0, y: 0, ox: 540 + sd * 38, oy: 650, a: "P", grp: 1, front: 0.6, ph: 0, jaw: 0, mix: 0.5 }, t), [sx, sy, k] = PJ(x, y, 18), pu = 0.8 + 0.2 * Math.sin(t * 3);
    const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 24 * k); gr.addColorStop(0, `rgba(120,255,230,${0.85 * al * pu})`); gr.addColorStop(1, "rgba(60,200,180,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 24 * k, 0, 7); g.fill();
    g.fillStyle = `rgba(230,255,250,${al})`; g.beginPath(); g.ellipse(sx, sy, 6.5 * k, 4.4 * k, 0, 0, 7); g.fill(); g.fillStyle = `rgba(0,20,20,${al})`; g.beginPath(); g.ellipse(sx, sy, 1.6 * k, 4 * k, 0, 0, 7); g.fill(); } }
// gold edges like Day 5: the crocodile's jaws (with teeth) and the crane's wing edges (with feather ticks); they stay on through the fight
function goldLine(P, al, ticks, hot = 0) { g.save(); g.lineCap = "round"; g.lineJoin = "round";
  for (const [lw, col, bl] of [[14, `rgba(255,190,60,${0.3 * al})`, 18], [5 + 3 * hot, `rgba(255,214,90,${0.95 * al})`, 10], [2, `rgba(255,246,208,${al})`, 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
  g.shadowBlur = 0; g.strokeStyle = `rgba(255,236,190,${0.9 * al})`; g.lineWidth = 2.4; if (ticks) for (let i = 1; i < P.length; i++) { const [x, y] = P[i], [px, py] = P[i - 1], nx = -(y - py), ny = x - px, L = Math.hypot(nx, ny) || 1, d = ticks; g.beginPath(); g.moveTo(x, y); g.lineTo(x + nx / L * d, y + ny / L * d); g.stroke(); }
  g.restore(); }
function edgeAl(t) { return (CV || CVB) ? 0 : 0.9 * clamp(t / 0.3) * (1 - ease(seg(t, STRIKE() + 1.0, STRIKE() + 1.6))); }   // owner: not throughout; only march, collision and the wing strike
function jawLines(t) { const al = Math.max(edgeAl(t), 0.9 * clamp((t - JUMP0() + 0.4) / 0.2) * clamp((JUMP0() + 0.9 - t) / 0.3)), hot = Math.max(0, 1 - Math.abs(t - JUMP0()) / 0.6); if (al <= 0) return;
  for (const sd of [-1, 1]) { const P = []; for (let q = 0; q <= 1.0001; q += 0.125) { const [x, y] = solPos({ hero: 1, x: 0, y: 0, ox: lerp(540 + sd * 13, 540 + sd * 111, q), oy: lerp(717, 862, q), a: "P", grp: 1, front: 0.7, ph: 0, jaw: sd, mix: 0.5 }, t); P.push(PJ(x, y, 16)); }
    goldLine(P, al, sd * 11, hot); } }
const WEDGE = [[210, 628], [184, 646], [140, 672], [112, 662], [92, 640], [100, 594], [112, 548], [134, 524]];   // only the wing tips
function wingLines(t) { const al = edgeAl(t), hot = Math.max(0, 1 - Math.abs(t - STRIKE()) / 0.6); if (al <= 0) return;
  for (const sd of [-1, 1]) { const P = WEDGE.map(([x, y]) => { const X = sd < 0 ? x : 1080 - x, [wx, wy] = solPos({ hero: 1, x: X, y, a: "K", grp: 1, front: 0.5, ph: 0, cw: sd, mix: 0.5 }, t); return PJ(wx, wy, 16); });
    goldLine(P, al, -sd * 10, hot); }
  // the crane's beak: two gold edges meeting at the point
  const BK = [[528, 714], [532, 742], [536, 772], [540, 808], [544, 772], [548, 742], [552, 714]].map(([x, y]) => { const [wx, wy] = solPos({ hero: 1, x, y, a: "K", grp: 1, front: 1, ph: 0, cw: 0, mix: 0.5 }, t); return PJ(wx, wy, 16); });
  goldLine(BK, al, 0, Math.max(0, 1 - Math.abs(t - MEET) / 0.6)); }
const _R = new THREE.Vector3();
function srcSand(t) { if (CV || CVB || COVER) return;
  g.save(); g.globalAlpha = 1 - ease(seg(t, WD(9, 3) - 0.6, WD(9, 3) - 0.1)); g.setTransform(1, 0, 0, 1, 1030, 468); g.textAlign = "right"; g.textBaseline = "top";
  const L = [['800 44px "Baloo 2"', "स्रोत: महाभारत, भीष्म पर्व"], ['800 40px "Baloo 2"', "(दिन 6)"]]; let y = 0;
  for (const [f, tx] of L) { g.font = f; g.lineJoin = "round"; g.lineWidth = 7; g.strokeStyle = "rgba(30,16,4,.7)"; g.strokeText(tx, 0, y); g.fillStyle = "rgba(30,16,4,.5)"; g.fillText(tx, 2.5, y + 3); g.fillStyle = "#fff"; g.fillText(tx, 0, y); y += parseInt(f.split(" ")[1]) + 6; } g.restore(); }
function craneGlow(t) { t_ = t; wingLines(t); jawLines(t); brothers(t); needle(t); trail("bhima", [[JUMP0() - 0.1, JUMP() + 0.3], [SAVED() - 0.1, E(6) + 0.8]]); trail("abhi", [[NEEDLE0(), BREAK() + 0.3]]); duel(t);
  const BH = HEROES.find(h => h.id === "bhima"), DH = HEROES.find(h => h.id === "dhrishta"), DR = HEROES.find(h => h.id === "drona");
  if (!CV && !CVB) { wave(t, FAINT(), DH.at(FAINT()), "120,170,255", 330, "प्रमोहन अस्त्र"); wave(t, WAKE(), DR.at(WAKE()), "255,214,90", 360, "प्रज्ञा अस्त्र"); }
  if (COVER || CV || CVB) return; const t0 = WD(9, 3) + 0.4, k = ease(seg(t, t0, t0 + 1.4)), dk = seg(t, t0 - 0.4, t0 + 0.3); if (dk <= 0) return;
  const gr = g.createLinearGradient(0, 400, 0, 1500); gr.addColorStop(0, "rgba(8,4,2,0)"); gr.addColorStop(0.2, `rgba(8,4,2,${0.5 * dk})`); gr.addColorStop(1, `rgba(8,4,2,${0.65 * dk})`); g.fillStyle = gr; g.fillRect(0, 400, 1080, 1100);
  // tomorrow's Mandala: a gold circle of rings over the KAURAVA half, with small elephant + 7 chariot marks on it
  const P = new Path2D(); for (const r of [300, 215, 130]) { P.moveTo(r, 0); P.arc(0, 0, r, 0, Math.PI * 2); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.moveTo(Math.cos(a) * 130, Math.sin(a) * 130); P.lineTo(Math.cos(a) * 300, Math.sin(a) * 300); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2, cx = Math.cos(a) * 257, cy = Math.sin(a) * 257; P.moveTo(cx + 15, cy); P.arc(cx, cy, 15, 0, Math.PI * 2); }
  const [ox, oy, ok] = PJ(540, 440, 0); g.save(); g.translate(ox, oy); g.scale(ok, ok * SQ); g.rotate(t * 0.15); g.lineJoin = "round"; g.lineCap = "round"; g.setLineDash([6000 * k, 99999]);
  for (const [lw, col, bl] of [[16, "rgba(255,190,60,.35)", 24], [7, "rgba(255,214,90,.95)", 12], [2.6, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.stroke(P); }
  g.setLineDash([]); g.restore();
  const q = clamp((t - WD(9, 4) + 0.1) / 0.25); if (q > 0) { g.save(); g.globalAlpha = q; g.translate(540, 1230); const sc = 1 + 1.2 * (1 - easeOut(clamp((t - WD(9, 4) + 0.1) / 0.18))); g.scale(sc, sc); g.textAlign = "center";
    g.font = '800 40px "Baloo 2"'; g.lineWidth = 9; g.strokeStyle = "#000"; g.strokeText("कल · सातवाँ दिन", 0, -62); g.fillStyle = "#ffd23a"; g.fillText("कल · सातवाँ दिन", 0, -62);
    g.font = '800 92px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#5a0a06"; g.strokeText("मंडल व्यूह?", 0, 30); g.fillStyle = "#fff"; g.fillText("मंडल व्यूह?", 0, 30); g.restore(); } }
''')
R("const SLOWT = () => [SNAP(), BREAK(), SON(9), RATHI()];", "const SLOWT = () => [FAINT(), BREAK(), HIT()];")
R('armyTag(A[0], A[1], "कौरव सेना", "मकर व्यूह", ARMY.K.ui, tp); armyTag(P[0], P[1], "पांडव सेना", "श्येन व्यूह", ARMY.P.ui, tk); }',
  'armyTag(A[0], A[1], "कौरव सेना", "क्रौंच व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "मकर व्यूह", ARMY.P.ui, tp); }')
R("const A = PJ(540, 400 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1180 - advP(t) + MST * (1 - mk(t)), 20);", "const A = PJ(540, 330 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1150 - advP(t) + MST * (1 - mk(t)), 20);")
R("const tp = COVER ? 1 : clamp((t - WD(0, 8)) / 0.25)", "const tp = COVER ? 1 : clamp((t - WD(0, 9)) / 0.25)")
R("const sun = ease(seg(t, B(8) - 0.3, B(8) + 2.0));", "const sun = ease(seg(t, B(7) - 0.3, B(7) + 2.0));")
# cover
OUTLINE = 'let OLM = null, OLR = null;\nfunction armyOutline(t) { if (!OLM) { OLM = document.createElement("canvas"); OLM.width = 1080; OLM.height = 1920; OLR = document.createElement("canvas"); OLR.width = 1080; OLR.height = 1920; }\n  const m = OLM.getContext("2d"), r = OLR.getContext("2d");\n  for (const a of ["K", "P"]) { m.clearRect(0, 0, 1080, 1920); m.fillStyle = "#fff"; m.beginPath();\n    for (const s of SOL) { if (s.a !== a) continue; const [x, y] = solPos(s, t), [sx, sy, k] = PJ(x, y, 0), rr = 7 * k; m.moveTo(sx + rr, sy); m.arc(sx, sy, rr, 0, 7); } m.fill();\n    r.globalCompositeOperation = "source-over"; r.clearRect(0, 0, 1080, 1920); for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2; r.drawImage(OLM, Math.cos(an) * 7, Math.sin(an) * 7); }\n    r.globalCompositeOperation = "source-in"; r.fillStyle = "#ffd75a"; r.fillRect(0, 0, 1080, 1920); r.globalCompositeOperation = "destination-out"; r.drawImage(OLM, 0, 0);\n    g.save(); g.shadowBlur = 22; g.shadowColor = "#ffb22e"; g.drawImage(OLR, 0, 0); g.shadowBlur = 0; g.drawImage(OLR, 0, 0); g.restore(); } }'
R("function camAt(t) {", 'const CVCAM = (Q.get("cvcam") || "540,760,0.86").split(",").map(Number);\n' + OUTLINE + '\nfunction camAt(t) {')
R('<div class="tag">महाभारत · पाँचवाँ दिन</div>', '<div class="tag">महाभारत · छठा दिन</div>')
R('id="cvl1">मगरमच्छ के मुँह', 'id="cvl1">अकेले कौरव सेना')
R('id="cvl2">में कूदे भीम!', 'id="cvl2">में घुसे भीम!')
R('<div class="red">मकर vs श्येन 😳', '<div class="red">मकर vs क्रौंच 😳')
R("<b>कौरव</b> &nbsp;मकर व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;श्येन व्यूह", "<b>कौरव</b> &nbsp;क्रौंच व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;मकर व्यूह")
R('if (Q.get("cvt") === "3") addEventListener("DOMContentLoaded", () => { document.getElementById("cvl1").textContent = "मगरमच्छ vs बाज़!"; document.getElementById("cvl2").textContent = "कौन किसे निगलेगा?"; document.querySelector("#cv .red").textContent = "भीष्म का मकर व्यूह 🐊"; });\n', '')
R('s.sc === 1 ? ["#3c120b", "#4a170e", "#331009", "#451510", "#2e0e08"][s.v % 5]', 's.sc === 1 ? (s.a === "P" ? ["#06302a", "#0a3a32", "#052a24", "#083630", "#04241f"] : ["#3c120b", "#4a170e", "#331009", "#451510", "#2e0e08"])[s.v % 5]')
s = s.replace("</body>", '<script>{ const T = { 3: ["भीम को घेरा,", "और सब बेहोश!", "कौन-सा अस्त्र चला? 😳"], 4: ["सारस vs मगरमच्छ!", "कौन किसे निगलेगा?", "महाभारत का उल्टा दाँव 😳"], 5: ["एक अस्त्र से बेहोश,", "दूसरे से होश!", "द्रोण vs धृष्टद्युम्न 😳"] }[new URLSearchParams(location.search).get("cvt")];\n  if (T) { document.getElementById("cvl1").textContent = T[0]; document.getElementById("cvl2").textContent = T[1]; document.querySelector("#cv .red").textContent = T[2]; } }</script>\n</body>', 1)
open("mahabharata-day6-3d.html", "w").write(s)
print("ok")

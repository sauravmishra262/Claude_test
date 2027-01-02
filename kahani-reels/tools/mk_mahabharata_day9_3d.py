# Mahabharata Day 9 (3D war-camera, built on the Day 6 page like Days 7-8): Bhishma's Sarvatobhadra array, a closed square
# fortress with four corner bastions (Bhishma in front, Duryodhana in the middle, Alambusha at the rear), vs the Pandavas
# as one broad block (no named array in the text). Both armies march in from far apart and collide at 2.6 s; the
# fortress's side faces swing down and lock on the Pandava flanks on "टूट पड़ा". Then: Alambusha's darkness torn open by
# Abhimanyu's sun weapon (Alambusha flees), Arjuna's wind weapon blows the Trigartas away, Bhima's mace in the elephant
# division, Bhishma's aimed volleys, Krishna runs at Bhishma on foot and Arjuna holds him, night, teaser for Day 10.
# Run from kahani-reels/: python3 tools/mk_mahabharata_day9_3d.py   (needs mahabharata-day6-3d.html)
s = open("mahabharata-day6-3d.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
def RB(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]

R("Mahabharata Day 6 (Makara vs Krauncha)", "Mahabharata Day 9 (Sarvatobhadra)")
R('<div id="day">छठा दिन</div>', '<div id="day">नौवाँ दिन</div>')
R('<div id="dn">दिन 6 / 18</div>', '<div id="dn">दिन 9 / 18</div>')
R('<div class="num" id="nk">21,50,500</div>', '<div class="num" id="nk">20,14,700</div>')
R('<div class="num" id="np">13,71,900</div>', '<div class="num" id="np">12,87,400</div>')
R("fmtIN(2150500 - lk - yv)", "fmtIN(2014700 - lk - yv)"); R("fmtIN(1371900 - lp + yv)", "fmtIN(1287400 - lp + yv)")
RB("const TITLES = [", "const CON = ", '''const TITLES = ["भीष्म का सर्वतोभद्र व्यूह", "आगे भीष्म, पीछे अलंबुष", "अभिमन्यु का हमला", "अभिमन्यु vs अलंबुष", "अर्जुन का वायव्य अस्त्र",
  "भीम vs हाथी सेना", "भीष्म का कहर", "कृष्ण ने तोड़ी प्रतिज्ञा", "भीष्म और कृष्ण", "कल · दसवाँ दिन"];
''')
R('fetch(Q.get("vo") || "voiceover/day6-3d/day6-timeline.json")', 'fetch(Q.get("vo") || "voiceover/day9-3d/day9-timeline.json")')
R('fetch("voiceover/day6-3d/day6-timeline.json")', 'fetch("voiceover/day9-3d/day9-timeline.json")')

# ---- formations
RB("const VY = true;", "window.COUNTS", r'''const VY = true;
const MC = [540, 550];
// Sarvatobhadra: a closed square fortress with a bastion on each corner, a gold inner wall and a central keep
const FX0 = 210, FX1 = 870, FY0 = 400, FY1 = 680, BR = 52;
const PX0 = 320, PX1 = 760, PY0 = 880, PY1 = 1170;
const WIN = +(Q.get('win') || 90), WDN = +(Q.get('wdn') || 40), WRAP = t => ease(seg(t, B(4) + 0.2, B(4) + 2.8)) * (1 - 0.4 * ease(seg(t, B(9), E(9)))), PBF = +(Q.get('pbf') || 60), OEND = 190, WTH = +(Q.get('wth') || 0.9), WDX = +(Q.get('wdx') || 30), WDY = +(Q.get('wdy') || 150);
let KFR = [], PFR = [];
const KWAVE = x => KFR[clamp((x + 40) >> 3, 0, 150)] || 740;
{ SOL.length = 0;
  const wmask = draw => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const m = c.getContext("2d"); m.translate(60, -200); m.fillStyle = "#fff"; m.strokeStyle = "#fff"; m.lineJoin = "round"; draw(m); return m.getImageData(0, 0, 1200, 1200).data; };
  const inW = (M, x, y) => { const ix = Math.round(x + 60), iy = Math.round(y - 200); return ix >= 0 && iy >= 0 && ix < 1200 && iy < 1200 && M[(iy * 1200 + ix) * 4] > 128; };
  const MK = wmask(m => { m.fillRect(FX0, FY0, FX1 - FX0, FY1 - FY0); for (const [x, y] of [[FX0, FY0], [FX1, FY0], [FX0, FY1], [FX1, FY1]]) { m.beginPath(); m.arc(x, y, BR, 0, 7); m.fill(); } });
  const MP = wmask(m => { m.beginPath(); m.roundRect(PX0, PY0, PX1 - PX0, PY1 - PY0, 40); m.fill(); });
  const kE = x => { let y = 900; while (y > 200 && !inW(MK, x, y)) y -= 3; return y; }, pE = x => { let y = 700; while (y < 1260 && !inW(MP, x, y)) y += 3; return y; };
  for (let c = 0; c <= 150; c++) { const x = c * 8 - 40; KFR[c] = kE(x); PFR[c] = pE(x); }
  let r = 0; for (let y = 230; y < 1250; y += STEP * 0.87, r++) for (let x = -40 + (r & 1 ? STEP / 2 : 0); x < 1120; x += STEP) { const xx = x + (rnd() - 0.5) * 4.2, yy = y + (rnd() - 0.5) * 4.2;
    if (inW(MK, xx, yy)) { const d = KFR[clamp((xx + 40) >> 3, 0, 150)] - yy, ew = Math.abs(xx - 540) > OEND ? Math.sign(xx - 540) : 0;
      const de = Math.min(xx - FX0, FX1 - xx, yy - FY0, FY1 - yy), inR = de > 0, cd = Math.min(...[[FX0, FY0], [FX1, FY0], [FX0, FY1], [FX1, FY1]].map(([cx, cy]) => Math.hypot(xx - cx, yy - cy)));
      const keep = Math.max(Math.abs(xx - 540) / 95, Math.abs(yy - 540) / 62);
      const sc = (inR && de > 34 && de < 41 && cd > BR + 4) || (cd > 38 && cd < 45 && !(inR && de > 8)) ? 2 : (keep > 0.93 && keep < 1.05) ? 1 : 0;
      const gj = xx > 365 && xx < 495 && yy > FY1 - 85 ? 1 : 0, tg = xx > FX1 - 120 && yy > FY0 + 70 ? 1 : 0;
      SOL.push({ sc, x: xx, y: yy, a: "K", grp: d < 50 ? 0 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.035, wing: 0, cw: 0, kal: 0, gj, tg, ew, mix: Math.pow(rnd(), 0.7) }); }
    else if (inW(MP, xx, yy)) { const d = yy - PFR[clamp((xx + 40) >> 3, 0, 150)];
      SOL.push({ sc: (yy > 1060 && yy < 1069) ? 1 : 0, x: xx, y: yy, a: "P", grp: d < 50 ? 0 : yy > 1110 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, pw: 0, mix: Math.pow(rnd(), 0.7) }); } } }
''')
R("for (const s of SOL) { s.mix = rnd();", "for (const s of SOL) { s.mix = s.mix ?? rnd();")

# ---- motion over the day
RB("const KF0 = () =>", "function assignDeaths()", r'''const KF0 = () => 680, PF0 = () => 880;
const MEET = 2.6;
const STRIKE = () => WD(2, 6);
const DARK = () => WD(3, 4), SUNA = () => WD(3, 8), SUNB = () => WD(3, 12);
const VAY = () => WD(4, 2), STM = () => WD(4, 5), FLE = () => WD(4, 10);
const JMP = () => WD(5, 1), MK9 = k => lerp(WD(5, 2), WD(5, 8), k / 5);
const BW = () => [WD(6, 4) - 0.2, WD(6, 6) - 0.1, WD(6, 9) - 0.15];
const KRN = () => WD(7, 5), VOW = () => WD(7, 7), KR0 = () => WD(7, 8) - 0.2, HOLD = () => WD(8, 15), NIGHT = () => B(9), TEAS = () => WD(9, 10);
const HIT = SUNB, FAINT = () => 1e9, WAKE = () => 1e9, BREAK = () => 1e9, JUMP0 = () => 1e9, JUMP = () => 1e9;
const SNAP = HIT, HIT_GADA = () => 1e9, GLAND = () => 1e9, HIT_BH = () => 1e9, STORM = () => 1e9, FLEE = () => 1e9, BURST = () => 1e9, KILL = () => 1e9;
const HIT_SATYAKI = () => 1e9, PUSH = () => 1e9, RATHI = () => 1e9, PULL = () => 1e9, VOLLEY = () => 1e9, SON = () => 1e9;
const LUNGES = () => [MEET];
const FLAPS = () => [MEET, STRIKE()];
function flap(t) { let v = 0; for (const T of FLAPS()) { const u = t - T; if (u < -0.6 || u > 0.3) continue;
    v += u < -0.15 ? -0.6 * ease((u + 0.6) / 0.45) : u < 0 ? -0.6 + 0.9 * Math.pow((u + 0.15) / 0.15, 2) : 0.3 * (1 - ease(u / 0.3)); } return v; }
const MST = 165, mk = t => 1 - Math.pow(1 - seg(t, 0, MEET), 2);
function advP(t) { return 40 * mk(t) + 45 * ease(seg(t, STRIKE() - 0.2, STRIKE() + 3.5)); }
function advK(t) { return 45 * mk(t) + 40 * ease(seg(t, STRIKE() - 0.2, STRIKE() + 3.5)); }
function retreat(t) { return 0; }
function warAmt(t) { if (CV) return 0; return ease(seg(t, MEET - 0.6, MEET + 0.4)) * (1 - 0.7 * ease(seg(t, B(9), B(9) + 2.2))); }
function flee(t) { return 0; }
function backK(t) { return 0; }
function front(x, t) { return 10 * Math.sin(t * 0.45 + x * 0.0045) * warAmt(t); }
const bulge = front;
function reinf(t) { return ease(seg(t, MEET, B(3))) * (1 - 0.6 * ease(seg(t, B(9), E(9)))); }
function pincer(t) { return 0; }
const GV = "", G1 = false, G2 = false, G5 = false;
function wings(t) { return 0; }
function horn(t) { return 0; }
// the fortress's two side faces: swing in once at the collision, slam on "टूट पड़ा", then stay locked on the Pandava flanks
function curl(t) { if (CV) return 0; if (CVB && Q.has("cvc")) return +Q.get("cvc"); return 0.35 * ease(seg(t, MEET - 0.5, MEET + 0.2)) + 0.65 * ease(seg(t, STRIKE() - 0.25, STRIKE() + 0.35)) + 0.06 * Math.sin(Math.PI * seg(t, STRIKE() + 0.35, STRIKE() + 0.9)); }
function wingHit(t) { return 0; }
function chomp(t) { return 0; }
function jaw(t) { return 0; }
function wingPt(sd, t) { return solPos({ hero: 1, x: 540 + sd * 330, y: FY1 - 20, a: "K", grp: 1, front: 1, ph: 0, ew: sd, mix: 0.5 }, t); }
let BSF = null, WCN = {};
function press(t) { return ease(seg(t, CON(), CON() + 2.4)); }
const VV = Q.get("v") || "b", ENH = VV === "a" || VV === "b", SLOWV = VV === "b", DIMV = VV === "b";
let ARC = { t: -1, a: [] }, ARENAS = () => [];
function arenasAt(t) { if (ARC.t === t) return ARC.a; const a = [];
  for (const [pos, t0, t1, t2, t3, R] of ARENAS()) { const k = ease(seg(t, t0, t1)) * (1 - ease(seg(t, t2, t3))); if (k <= 0) continue; const [x, y] = pos(t); a.push([x, y - 20, R * k]); }
  ARC = { t, a }; return a; }
// ?kp=1: soldiers step aside and open a lane just ahead of Krishna as he runs to Bhishma; the lane stays open until he is held back
const KP = Q.get("kp") === "1" || Q.get("kp") === "2", KPLOW = Q.get("kp") === "1"; let KPATH = null, KPC = { t: -1, v: null };
function kpAt(t) { if (KPC.t === t) return KPC.v; let v = null;
  if (KP && KPATH && t > KR0() - 0.05 && t < NIGHT() + 1.2) { const A = KPATH(KR0()), B = KPATH(HOLD()), K = KPATH(Math.min(t, HOLD())), dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const uk = ((K[0] - A[0]) * ux + (K[1] - A[1]) * uy) / L, cl = 1 - ease(seg(t, HOLD() + 0.8, NIGHT() + 1.0)); v = [A[0], A[1] - 20, ux, uy, L, uk, cl]; }
  KPC = { t, v }; return v; }
function solPos(s, t) { let [x, y] = solPos0(s, t); if (!ENH || s.hero || CV) return [x, y];
  const kv = kpAt(t); if (kv) { const [ax, ay, ux, uy, L, uk, cl] = kv, rx = x - ax, ry = y - ay, u = (rx * ux + ry * uy) / L, d = -rx * uy + ry * ux;
    const LW = KPLOW ? 40 : 30; if (u > -0.08 && u < 1.08 && Math.abs(d) < LW) { const op = clamp((uk + 0.05 - u) * 7) * cl; if (op > 0) { const pu = (LW - Math.abs(d)) * op, sg = d >= 0 ? 1 : -1; x += -uy * sg * pu; y += ux * sg * pu; } } }
  for (const [cx, cy, R] of arenasAt(t)) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) + 1e-6; if (d < R * 1.6) { const nd = d + R * Math.pow(1 - d / (R * 1.6), 1.3) * 1.0; x = cx + dx / d * nd; y = cy + dy / d * nd; } }
  return [x, y]; }
const rot = (x, y, px, py, th) => { const c = Math.cos(th), sn = Math.sin(th), rx = x - px, ry = y - py; return [px + rx * c - ry * sn, py + rx * sn + ry * c]; };
const gfr = v => { const q = Math.sin(v) * 43758.5453; return q - Math.floor(q); };
function kBase(s, t) { let x = s.x, y = s.y;
  if (s.ew) { const px = 540 + s.ew * OEND, py = 560, c = curl(t), f = clamp((Math.abs(s.x - 540) - OEND) / 60); const wr = WRAP(t), ff = f * clamp((Math.abs(s.x - 540) - OEND) / 140); [x, y] = rot(x, y, px, py, s.ew * (WTH * c * f + 0.22 * wr * f)); x += s.ew * (WDX * c * f - WIN * wr * ff); y += WDY * c * f + WDN * wr * ff; }
  y += 2.5 * Math.sin(t * 1.7 + s.ph);
  y += advK(t) - MST * (1 - mk(t)) + front(s.x, t) * (0.75 + 0.25 * s.front) + 18 * press(t) * (0.6 + 0.4 * s.front) + 40 * (1 - s.front) * reinf(t);
  return [x, y]; }
// the storm centre: where the Trigartas stand when the wind weapon hits
let _STC = null; function STC() { if (_STC) return _STC; let n = 0, sx = 0, sy = 0; for (const s of SOL) if (s.tg) { const [x, y] = kBase(s, STM()); sx += x; sy += y; n++; } return (_STC = n ? [sx / n, sy / n] : [800, 800]); }
function solPos0(s, t) { let x = s.x, y = s.y; const w = warAmt(t);
  if (s.a === "K") { [x, y] = kBase(s, t);
    if (s.tg && !CV && !CVB && t > VAY() - 0.2) { const C = STC(), sp = ease(seg(t, VAY(), STM() + 0.4)) * (1 - ease(seg(t, FLE() - 0.3, FLE() + 0.4))), d = Math.hypot(x - C[0], y - C[1]), fo = clamp(1 - d / 240);
      [x, y] = rot(x, y, C[0], C[1], (0.9 + 0.6 * s.mix) * sp * fo * (1 + 0.3 * Math.sin(t * 3 + s.ph)));
      const m = (170 + 200 * gfr(s.ph * 7.3)) * easeOut(seg(t, FLE() - 0.5 + 0.6 * s.mix, FLE() + 1.1 + 0.6 * s.mix));
      x += m * 0.55 + Math.sin(s.ph * 4.1) * 26 * clamp(m / 100); y -= m * 0.85; } }
  else { y += -advP(t) + MST * (1 - mk(t)) - 40 * (1 - s.front) * reinf(t);
    if (!s.hero) { const ex = Math.abs(s.x - 540) - 150; if (ex > 0) x += Math.sign(s.x - 540) * (6 + 16 * (s.mix || 0)) * clamp(ex / 90) * ease(seg(t, STRIKE(), STRIKE() + 0.8)) * (1 - 0.6 * ease(seg(t, B(9), E(9)))); }
    if (!s.hero && s.y > 990) { const dd = clamp((s.y - 990) / 180), sx = Math.sign(s.x - 540), ex2 = clamp((Math.abs(s.x - 540) - 120) / 100);
      const mv = ease(seg(t, STRIKE() + 0.2, STRIKE() + 2.2)) * (1 + 0.04 * Math.sin(t * 2.2 - dd * 5)) * (1 - 0.35 * ease(seg(t, B(9), E(9)))); y -= (PBF + 35 * dd) * mv; x += sx * 18 * ex2 * mv; const rr = clamp((dd - 0.5) / 0.5) * WRAP(t); y += 50 * rr; x += sx * 36 * rr * ex2; } }
  if (w > 0 && s.front > 0.3) { const f = (s.front - 0.3) / 0.7 * w, mz = 0.55 + 0.45 * Math.sin(s.x * 0.021 + t * 0.35) * Math.sin(s.x * 0.007 - t * 0.2);
    y += (s.a === "K" ? 1 : -1) * (8 + 34 * Math.pow(s.mix || 0, 1.4) * mz) * f; x += Math.sin(t * 2.4 + s.ph) * 1.3 * f; y += Math.cos(t * 2.1 + s.ph) * 1.3 * f; }
  return [x, y]; }
let FPT = null;
function faintK(s, t) { return 0; }
''')
RB("function assignDeaths()", "// heroes: path keys", r'''function assignDeaths() {
  const Z = [["K", 380, 700, MEET + 0.1, E(2), 0.3, 0.5],
    ["K", 400, 580, STRIKE(), E(3), 0.5, 0.62],
    ["P", 300, 400, STRIKE(), E(8), 0.28, 0.5], ["P", 680, 780, STRIKE(), E(8), 0.28, 0.5],
    ["K", 0, 340, STRIKE() + 0.8, E(8) + 0.5, 0.26, 0.55], ["K", 740, 1080, STRIKE() + 0.8, E(8), 0.26, 0.55],
    ["P", 300, 780, B(4) + 1.2, E(8) + 0.5, 0.2, 0.55],
    ["K", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4], ["P", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4]];
  for (const s of SOL) { if (s.grp === 2 || s.kal || s.gj) continue;
    for (const [a, x0, x1, t0, t1, ch, dep] of Z) { if (s.a !== a || s.x < x0 || s.x > x1) continue; const d = 1 - s.front; if (d > dep) continue;
      if (rnd() < ch * (1 - d / dep * 0.5)) { const dt = t0 + (d / dep) * (t1 - t0) * 0.85 + rnd() * 0.6; if (dt < s.dieT) s.dieT = dt; } }
    if (s.tg && rnd() < 0.16) s.dieT = Math.min(s.dieT, lerp(STM(), FLE(), rnd())); } }
function losses(t) { const k = ease(seg(t, MEET, E(8) + 0.5)); return [Math.round(lerp(0, 38600, Math.pow(k, 1.1)) / 10) * 10, Math.round(lerp(0, 41200, Math.pow(k, 0.9)) / 10) * 10]; }

''')
# ---- heroes
RB("let HEROES = [];", "// Kalinga elephant herd", r'''let HEROES = [];
function setupHeroes() {
  const hk = (a, p) => t => solPos({ hero: 1, x: p[0], y: p[1], a, grp: 1, front: 0, ph: 0, wing: 0, mix: 0.5 }, t);
  const D = [ // id, army, kind, name, place, label side, size, roster
    ["bhishma", "K", "chariot", "भीष्म", [540, 625], [1, -1], 1.25, 1],
    ["duryo", "K", "chariot", "दुर्योधन", [540, 535], [1, -1], 1.1, 1],
    ["alamb", "K", "chariot", "अलंबुष", [540, 440], [1, -1], 1.05, 1],
    ["abhi", "P", "chariot", "अभिमन्यु", [470, 945], [-1, 1], 1.1, 1],
    ["arjuna", "P", "chariot", "अर्जुन", [700, 950], [1, 1], 1.15, 1],
    ["bhima", "P", "chariot", "भीम", [370, 950], [-1, 1], 1.15, 1],
    ["yudhi", "P", "chariot", "युधिष्ठिर", [540, 1110], [1, 1], 1, 1],
    ["krishna", "P", "foot", "कृष्ण", [700, 950], [1, 1], 1.05, 0]];
  const F = {}; for (const d of D) F[d[0]] = hk(d[1], d[4]);
  const go = (id, M, t0, t1, t2, t3, dx, dy) => t => { const p = F[id](t), m = M(t), o = ease(seg(t, t0(), t1())) * (1 - ease(seg(t, t2(), t3()))); return [lerp(p[0], m[0] + dx, o), lerp(p[1], m[1] + dy, o)]; };
  const AB = go("abhi", t => F.abhi(t), () => STRIKE() - 0.5, () => STRIKE() + 0.15, () => E(3) + 0.6, () => E(3) + 1.8, 0, -125);
  // Krishna: leaves Arjuna's chariot and runs at Bhishma on foot; Arjuna runs after him and holds him
  const KT = t => { const a = F.arjuna(Math.min(t, KR0())), b0 = F.bhishma(t), kL = Math.hypot(a[0] - b0[0], a[1] - b0[1]) || 1, b = KP ? [b0[0] + (a[0] - b0[0]) / kL * 34 - 40, b0[1] + (a[1] - b0[1]) / kL * 34 - 30] : b0, f = KP ? 0.8 * ease(seg(t, KR0(), WD(8, 2))) + 0.2 * ease(seg(t, WD(8, 2), HOLD() - 0.3)) : 0.72 * ease(seg(t, KR0(), WD(8, 2))) + 0.14 * ease(seg(t, WD(8, 2), HOLD())), r = ease(seg(t, NIGHT() + 0.2, NIGHT() + 2.2));
    const p = [lerp(a[0], b[0] + 40, f), lerp(a[1], b[1] + 30, f) - 14 * Math.abs(Math.sin(Math.PI * 5 * seg(t, KR0(), HOLD())))], h = F.arjuna(t); return [lerp(p[0], h[0] - 20, r), lerp(p[1], h[1] + 10, r)]; };
  const AR = t => { const h = F.arjuna(t), k = KT(t), f = ease(seg(t, WD(8, 10) - 0.15, HOLD())) * (1 - ease(seg(t, NIGHT() + 0.2, NIGHT() + 2.2))); return [lerp(h[0], k[0] + 22, f), lerp(h[1], k[1] + 26, f)]; };
  // Bhima: jumps off his chariot and hops from blow to blow through the elephant division
  const BM = t => { const h = F.bhima(t); if (t < JMP() - 0.3 || t > E(5) + 1.6) return h; bvInit(); const P = BRK.map(([p, T]) => [T - 0.12, [p[0] + 10, p[1] + 34]]);
    if (t < P[0][0]) return [lerp(h[0], P[0][1][0], ease(seg(t, JMP() - 0.3, P[0][0]))), lerp(h[1], P[0][1][1], ease(seg(t, JMP() - 0.3, P[0][0])))];
    for (let i = 0; i < P.length - 1; i++) if (t < P[i + 1][0]) { const u = ease(seg(t, P[i + 1][0] - 0.2, P[i + 1][0])); return [lerp(P[i][1][0], P[i + 1][1][0], u), lerp(P[i][1][1], P[i + 1][1][1], u)]; }
    const L = P[P.length - 1][1], u = ease(seg(t, E(5) + 0.4, E(5) + 1.6)); return [lerp(L[0], h[0], u), lerp(L[1], h[1], u)]; };
  KPATH = KT;
  const MOVE = { abhi: AB, krishna: KT, arjuna: AR, bhima: BM,
    alamb: go("alamb", t => AB(t), () => B(3) - 0.4, () => DARK() - 0.1, () => SUNB() + 0.15, () => SUNB() + 1.3, -30, -72) };
  const sp = (a, b) => t => t > a() && t < b();
  const SHOW = { bhishma: t => (!CV && t > WD(0, 4) - 0.2 && t < E(0) + 0.2) || sp(() => B(1) - 0.2, () => WD(1, 2))(t) || sp(() => B(6) - 0.3, () => E(8) + 0.3)(t) || t > WD(9, 2) - 0.3,
    duryo: sp(() => WD(1, 2) - 0.2, () => WD(1, 5)), alamb: t => sp(() => WD(1, 5) - 0.2, () => E(1) + 0.3)(t) || sp(() => B(3) - 0.3, () => E(3) + 0.5)(t),
    abhi: sp(() => B(2) - 0.2, () => E(3) + 0.3), bhima: sp(() => B(5) - 0.3, () => E(5) + 0.3),
    arjuna: t => sp(() => B(4) - 0.3, () => E(4) + 0.3)(t) || sp(() => B(7) - 0.3, () => E(8) + 0.3)(t), krishna: sp(() => KRN() - 0.2, () => NIGHT() + 1.2) };
  HEROES = D.map(d => ({ id: d[0], a: d[1], kind: d[2], nm: d[3], lab: d[5], big: d[6] || 1, ros: d[7] || 0, at: MOVE[d[0]] || F[d[0]], home: F[d[0]], show: SHOW[d[0]] || (t => false), faint: null, dieT: null }));
  ARENAS = () => [[AB, STRIKE() - 0.3, STRIKE() + 0.3, E(3) + 0.4, E(3) + 1.2, 75], [KT, KR0(), KR0() + 0.4, NIGHT() + 0.4, NIGHT() + 1.4, 55], [t => F.bhishma(t), KR0(), KR0() + 0.8, NIGHT() + 0.4, NIGHT() + 1.4, 60]];
}
''')
R("rr = ROSTER(t);", "rr = ROSTER(t) * (h.ros ? 1 : 0); if (!h.ros && !(dead && t < dT + 2.5) && !(h.show(t - 0.6) || h.show(t) || h.show(t + 0.6))) continue;")
R("const ROSTER = t => COVER ? 1 : clamp((t - B(1) - 0.2) / 0.3) * clamp((E(1) + 0.3 - t) / 0.4);", "const ROSTER = t => COVER ? 1 : clamp((t - B(1) - 0.2) / 0.3) * clamp((E(1) + 0.6 - t) / 0.4);")
# ---- camera: wide from frame 1, both full armies marching in; then gentle glides to each beat (z <= 0.76)
i = s.index("  const K = [[0, [540, 800, 0.64]]"); j = s.index("\n", i)
s = s[:i] + ("  const K = [[0, [540, 790, 0.62]], [MEET + 0.2, [540, 795, 0.66]], [WD(0, 14) + 0.3, [540, 790, 0.72]], [WD(1, 1) - 0.1, [540, 690, 1.0]], [WD(1, 4) - 0.1, [540, 600, 1.0]], [WD(1, 7) - 0.1, [540, 505, 1.0]], [E(1) + 0.1, [540, 520, 0.98]], [B(2) + 0.5, [540, 790, 0.72]], [STRIKE() + 0.3, [490, 765, 0.8]], [E(3) + 0.1, [490, 765, 0.8]],"
  " [B(4) + 0.5, [STC()[0] - 50, STC()[1] + 20, 0.8]], [E(4), [STC()[0] - 50, STC()[1] + 20, 0.8]], [B(5) + 0.3, [440, 800, 0.82]], [E(5), [440, 800, 0.82]], [B(6) + 0.3, [540, 800, 0.74]], [E(6), [540, 800, 0.74]],"
  " [B(7) + 0.4, [610, 790, 0.82]], [E(8), [600, 790, 0.82]], [B(9) + 0.8, [540, 770, 0.72]], [DURATION + 1, [540, 770, 0.74]]];") + s[j:]
i = s.index("for (const [h0, amp] of ["); j = s.index("]) {", i)
s = s[:i] + "for (const [h0, amp] of [[MEET, 7], [WD(0, 14), 6], [WD(1, 1), 5], [WD(1, 4), 5], [WD(1, 7), 5], [WD(2, 0), 4], [STRIKE(), 11], [DARK(), 5], [SUNB(), 11], [STM(), 6], [FLE(), 6], ...[0, 1, 2, 3, 4, 5].map(k => [MK9(k), 5]), ...BW().map((w, k) => [w + 0.8, k ? 5 : 8]), [VOW(), 7], [HOLD(), 6]" + s[j:]
R('    if (t < s.dieT) { const fz = faintK(s, t); if (fz > 0) { rx = (s.ph > 3.5 ? 1 : -1) * 1.45 * fz; lift = 0; } }\n', '')
R('function token(x, y, h, t) { const col = h.a === "K" ? "255,110,86" : "110,240,220"', 'function token(x, y, h, t) { const col = h.id === "krishna" ? "255,214,90" : h.a === "K" ? "255,110,86" : "110,240,220"')
R('  if (h.kind !== "elephant") { g.strokeStyle = "rgba(255,248,236,.95)";', '  if (h.kind !== "elephant" && h.kind !== "foot") { g.strokeStyle = "rgba(255,248,236,.95)";')
R('  if (h.id !== "bhishma") { const fx', '  if (h.id !== "bhishma" && h.kind !== "foot") { const fx')
# elephant division: light-grey soldiers
R("COL = s => s.kal ? KALC[s.v % 5]", "COL = s => (s.kal || s.gj) ? KALC[s.v % 5]")
R("  const sun = ease(seg(t, B(7) - 0.3, B(7) + 2.0));", "  const sun = ease(seg(t, B(9) - 0.5, B(9) + 1.2));")
# ---- ?cam=low: the same follow-the-fight camera, but dropped low for the fight (tilt 1.12, held), top-down for the formations and the night
R("(COVER || MV ? TILT : camK(t, 1))", "(COVER ? TILT : camK(t, 1))"); R("(COVER || MV ? 0 : camK(t, 2))", "(COVER ? 0 : camK(t, 2))")
i = s.index("const CK = () => ["); j = s.index("\n", i)
s = s[:i] + "const LOWC = Q.get('cam') === 'low'; const CKT = () => [[0, 0.6, 0], [WD(0, 14) + 0.3, 0.6, 0], [WD(1, 1) - 0.15, 1.08, 0.12], [E(1) + 0.1, 1.08, -0.1], [B(2) + 0.5, 0.6, 0], [99, 0.6, 0]]; const CK = () => !LOWC ? CKT() : [[0, 0.6, 0], [WD(0, 14) + 0.3, 0.6, 0], [WD(1, 1) - 0.15, 1.08, 0.12], [E(1) + 0.1, 1.08, -0.1], [STRIKE() + 0.4, 1.12, 0.12], [B(7) - 0.2, 1.12, 0.12], [KR0() + 0.5, 1.12, -0.14], [E(8) + 0.2, 1.12, -0.14], [B(9) + 1.3, 0.62, 0], [99, 0.62, 0]];" + s[j:]
R('SC.background = new THREE.Color("#22170d"); SC.fog = new THREE.Fog("#2a1c10", 4600, 9000);', 'SC.background = new THREE.Color("#cdb088"); SC.fog = new THREE.Fog("#cdb088", 4600, 9000);')
R("const d = 2450 / z; CAM.position.set(", "const d = 2450 / (z * lerp(1, 1.28, clamp((CT - 0.6) / 0.52))); if (SC && SC.fog) { SC.fog.near = d * 1.3; SC.fog.far = d * 3.0; } CAM.position.set(")
# ---- arrows
RB("  const HB = id => HEROES.find(h => h.id === id).at(t);\n  const volley", "function ring(", r'''  const HB = id => HEROES.find(h => h.id === id).at(t);
  const volley = (A, T, t0, t1, n, sp, col, lw, arc = 100) => { if (t < t0 || t > t1) return; const w = clamp((t - t0) / 0.2) * clamp((t1 - t) / 0.3);
    for (let i = 0; i < n; i++) { const Q = ARW[i % ARW.length], a = Q[0], c = Q[2], d = Q[3]; const p = (t * (1.4 + c * 0.6) + d) % 1, an = a * Math.PI * 2;
      streak(A[0] + (c - 0.5) * 40, A[1] - 10, T[0] + Math.cos(an) * sp, T[1] + Math.sin(an) * sp * 0.8, p, arc, `rgba(${col},${0.95 * w})`, lw); } };
  if (!CV && !CVB) {
    volley(HB("abhi"), HB("bhishma"), STRIKE() + 0.2, DARK(), 26, 70, "170,255,240", 2.4, 60);
    volley(HB("arjuna"), STC(), B(4) - 0.2, VAY() + 0.2, 24, 50, "170,255,240", 2.4, 60); }
}
''')
i = s.index('  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring('); j = s.index("\n", i); j = s.index("\n", j + 1)
s = s[:i] + '''  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring(...HB("bhishma"), t, WD(0, 4), "255,230,170", 2); ring(...HB("duryo"), t, WD(1, 2), "255,150,120", 2); ring(...HB("alamb"), t, WD(1, 6), "255,150,120", 2);
    ring(...HB("bhishma"), t, WD(2, 0), "255,236,170", 3); ring(...HB("yudhi"), t, WD(2, 0), "200,255,245", 3); ring(...HB("abhi"), t, STRIKE(), "200,255,245", 3); ring(...HB("arjuna"), t, VAY(), "200,255,245", 2); ring(...HB("bhima"), t, JMP(), "255,236,170", 3);
    for (const sd of [-1, 1]) { const w = wingPt(sd, STRIKE()); ring(w[0], w[1] - 30, t, STRIKE(), "240,205,150", 2); } }''' + s[j:]

# ---- Day 8 events and the end teaser
RB("// Duryodhana's brothers:", "// ---------- render ----------", r'''let t_ = 0;
function pop(txt, P, t0, t1, col, size = 46, align = "center", dx = 0, dy = -30) { const t = t_, la = clamp((t - t0 + 0.05) / 0.15) * clamp((t1 - t) / 0.3); if (la <= 0) return;
  const [sx, sy] = PJ(P[0] + dx, P[1] + dy, 30), sc = 1 + 1.0 * (1 - easeOut(clamp((t - t0 + 0.05) / 0.16)));
  g.save(); g.globalAlpha = la; g.translate(sx, sy); g.scale(sc, sc); g.textAlign = align; g.font = `800 ${size}px "Baloo 2"`; g.lineWidth = size * 0.22; g.lineJoin = "round"; g.strokeStyle = "#1a0a04"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
function flash(t0, col, a = 0.28) { const f = Math.max(0, 1 - (t_ - t0) / 0.3); if (t_ >= t0 && f > 0) { g.fillStyle = `rgba(${col},${a * f})`; g.fillRect(0, 0, 1080, 1920); } }
function burst(P, t0, col, R = 190) { const u = (t_ - t0) / 0.8; if (u <= 0 || u >= 1) return; const [sx, sy, k] = PJ(P[0], P[1], 2), r = (20 + R * easeOut(u)) * k;
  g.fillStyle = `rgba(${col},${0.4 * (1 - u)})`; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill(); g.strokeStyle = `rgba(255,240,210,${0.9 * (1 - u)})`; g.lineWidth = 6 * (1 - u) + 1.5; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.stroke(); }
// a big flat wave on the ground with a word slamming in at screen y 680
function wave(t, t0, pos, col, R, label) { const u = (t - t0) / 1.1; if (u < 0 || u > 1.6) return; const [x, y] = pos, [sx, sy, k] = PJ(x, y, 2);
  if (u < 1) { const r = (20 + R * easeOut(u)) * k, gr = g.createRadialGradient(sx, sy, r * 0.55, sx, sy, r); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(0.85, `rgba(${col},${0.45 * (1 - u)})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.save(); g.translate(sx, sy); g.scale(1, SQ); g.translate(-sx, -sy); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, r, 0, 7); g.fill(); g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - u)})`; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, r * 0.97, 0, 7); g.stroke(); g.restore(); }
  const f = Math.max(0, 1 - (t - t0) / 0.35); if (f > 0) { g.fillStyle = `rgba(${col},${0.22 * f})`; g.fillRect(0, 0, 1080, 1920); }
  const la = clamp((t - t0 + 0.05) / 0.15) * clamp((t0 + 1.5 - t) / 0.3); if (la > 0) { const pp = 1 + 1.0 * (1 - easeOut(clamp((t - t0 + 0.05) / 0.16))); g.save(); g.globalAlpha = la; g.translate(540, 680); g.scale(pp, pp); g.textAlign = "center";
    g.font = '800 96px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#1a0a04"; g.strokeText(label, 0, 0); g.fillStyle = `rgb(${col})`; g.fillText(label, 0, 0); g.restore(); } }
function goldLine(P, al, ticks, hot = 0) { g.save(); g.lineCap = "round"; g.lineJoin = "round";
  for (const [lw, col, bl] of [[14, `rgba(255,190,60,${0.3 * al})`, 18], [5 + 3 * hot, `rgba(255,214,90,${0.95 * al})`, 10], [2, `rgba(255,246,208,${al})`, 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
  g.shadowBlur = 0; g.strokeStyle = `rgba(255,236,190,${0.9 * al})`; g.lineWidth = 2.4; if (ticks) for (let i = 1; i < P.length; i++) { const [x, y] = P[i], [px, py] = P[i - 1], nx = -(y - py), ny = x - px, L = Math.hypot(nx, ny) || 1, d = ticks; g.beginPath(); g.moveTo(x, y); g.lineTo(x + nx / L * d, y + ny / L * d); g.stroke(); }
  g.restore(); }
function impact(t, t0, pw, W0) { const u = (t - t0 + 0.04) / 0.95; if (u < 0 || u > 1) return; const W = W0, [sx, sy, k] = PJ(W[0], W[1] - 10, 6);
  const fr = v => { const q = Math.sin(v) * 43758.5453; return q - Math.floor(q); }, fl = Math.pow(1 - u, 2.2), sq = typeof SQ === "number" ? SQ : 0.6;
  g.save(); g.fillStyle = `rgba(255,225,170,${0.22 * Math.pow(1 - u, 4) * pw})`; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.globalCompositeOperation = "lighter";
  const Rg = 240 * k * pw * (0.45 + 0.55 * easeOut(Math.min(1, u * 4))), gr = g.createRadialGradient(sx, sy, 0, sx, sy, Rg);
  gr.addColorStop(0, `rgba(255,250,228,${0.95 * fl})`); gr.addColorStop(0.22, `rgba(255,205,95,${0.6 * fl})`); gr.addColorStop(1, "rgba(255,120,30,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, Rg, 0, 7); g.fill();
  for (const [d0, sp] of [[0, 1], [0.12, 0.7]]) { const uu = clamp(u - d0); if (uu <= 0 || uu >= 1) continue; const rr = (30 + 360 * sp * easeOut(uu)) * k * pw; g.strokeStyle = `rgba(255,232,175,${0.85 * (1 - uu)})`; g.lineWidth = 8 * (1 - uu) + 1; g.beginPath(); g.ellipse(sx, sy, rr, rr * sq, 0, 0, 7); g.stroke(); }
  g.lineCap = "round"; for (let i = 0; i < 50; i++) { const a = fr(i * 12.99 + t0 + W[0]) * Math.PI * 2, v = (140 + 360 * fr(i * 78.23 + t0)) * k * pw, d = v * easeOut(Math.min(1, u * 1.5)), d1 = d * 0.78;
    g.strokeStyle = `rgba(255,${200 + (i % 3) * 18},${110 + (i % 4) * 30},${0.95 * (1 - u)})`; g.lineWidth = 4 * (1 - u) + 1;
    g.beginPath(); g.moveTo(sx + Math.cos(a) * d1, sy + Math.sin(a) * d1 * sq); g.lineTo(sx + Math.cos(a) * d, sy + Math.sin(a) * d * sq); g.stroke(); }
  g.restore(); }
// gold only on the two front bastions, during the march, the collision and the strike
function edgeAl(t) { return (CV || CVB) ? 0 : 0.9 * clamp(t / 0.3) * (1 - ease(seg(t, STRIKE() + 1.0, STRIKE() + 1.6))); }
function tipLines(t) { const al = edgeAl(t); if (al <= 0) return;
  for (const sd of [-1, 1]) { const cx = 540 + sd * 330, P = []; for (let a = -0.15; a <= 1.65; a += 0.06) { const an = Math.PI * (sd > 0 ? 1.5 - a : a - 0.5 + 1), x = cx + Math.cos(an) * (BR + 4), y = FY1 + Math.sin(an) * (BR + 4); P.push([x, y]); }
    goldLine(P.map(([x, y]) => { const [wx, wy] = solPos({ hero: 1, x, y, a: "K", grp: 1, front: 1, ph: 0, mix: 0.5, ew: sd }, t); return PJ(wx, wy, 16); }), al, 0, Math.max(0, 1 - Math.abs(t - STRIKE()) / 0.6)); } }
function crocEyes(t) {}
const _R = new THREE.Vector3();
function srcSand(t) { if (CV || CVB || COVER) return;
  g.save(); g.globalAlpha = (1 - ease(seg(t, WD(9, 3) - 0.6, WD(9, 3) - 0.1))) * (1 - ease(seg(t, WD(0, 14) - 0.3, WD(0, 14) - 0.1)) * (1 - ease(seg(t, WD(1, 7) + 1.4, WD(1, 7) + 1.8)))); g.setTransform(1, 0, 0, 1, 1030, 468); g.textAlign = "right"; g.textBaseline = "top";
  const L = [['800 44px "Baloo 2"', "स्रोत: महाभारत, भीष्म पर्व"], ['800 40px "Baloo 2"', "(दिन 9)"]]; let y = 0;
  for (const [f, tx] of L) { g.font = f; g.lineJoin = "round"; g.lineWidth = 7; g.strokeStyle = "rgba(30,16,4,.7)"; g.strokeText(tx, 0, y); g.fillStyle = "rgba(30,16,4,.5)"; g.fillText(tx, 2.5, y + 3); g.fillStyle = "#fff"; g.fillText(tx, 0, y); y += parseInt(f.split(" ")[1]) + 6; } g.restore(); }
function puff(wx, wy, age, life, R0, col, a0) { if (age < 0 || age > life) return; const [sx, sy, k] = PJ(wx, wy, 6), u = age / life, r = (R0 + R0 * 1.6 * u) * k, al = a0 * (1 - u) * Math.min(1, age / 0.2);
  const gr = g.createRadialGradient(sx, sy, 0, sx, sy, r); gr.addColorStop(0, `rgba(${col},${al})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill(); }
const HA = id => HEROES.find(h => h.id === id);
function tokenAt(id, t) { const h = HA(id), [x, y] = h.at(t), [sx, sy, k] = PJ(x, y, 16); g.save(); g.translate(sx, sy); g.scale(k, k); token(0, 0, h, t); g.restore(); }
function lightAt(id, t, col, a, big) { const [x, y] = HA(id).at(t), [gx, gy, gk] = PJ(x, y, 1); g.save(); g.translate(gx, gy); g.scale(gk, gk * SQ); heroLight(0, 0, col, a, 0, t, big); g.restore(); }
// Bhishma's three aimed volleys (every arrow drops a real Pandava soldier) and Bhima's mace blows in the elephant division
let BVT = null, BRK = null;
function bvInit() { if (BVT) return; const W = BW(), C = SOL.filter(s => s.a === "P" && !s.hero && s.front > 0.3 && s.x > 330 && s.x < 750 && s.dieT > W[0] + 0.6);
  for (let i = C.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [C[i], C[j]] = [C[j], C[i]]; }
  BVT = []; const N = Math.min(300, C.length); for (let i = 0; i < N; i++) { const t0 = W[i % 3] + (i / N) * 0.5, T = t0 + 0.8 + rnd() * 0.15; C[i].dieT = Math.min(C[i].dieT, T); BVT.push([C[i], t0, T, rnd()]); }
  const G = SOL.filter(s => s.gj), T0 = MK9(0), Q0 = G.map(s => solPos(s, T0)); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of Q0) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const PTS = [[0.7, 0.75], [0.35, 0.7], [0.55, 0.35], [0.2, 0.3], [0.8, 0.25], [0.45, 0.05]];
  BRK = PTS.map(([u, v], k) => [[lerp(x0, x1, u), lerp(y1, y0, 1 - v)], MK9(k)]);
  for (const [P, T] of BRK) for (const s of SOL) { if (s.a !== "K" || s.hero || s.dieT < T) continue; const q = solPos(s, T), dx = q[0] - P[0], dy = q[1] - P[1], d = Math.hypot(dx, dy); if (d > (s.gj ? 85 : 60) || (!s.gj && rnd() > 0.6)) continue;
    s.dieT = T + d / 85 * 0.12; s.kbx = dx / (d + 1) * (36 - d * 0.2); s.kby = dy / (d + 1) * (36 - d * 0.2); s.kbh = s.gj ? 12 : 8; }
  for (const s of G) if (s.dieT > 1e8) s.dieT = lerp(MK9(5), E(5) + 0.2, rnd()); }
function bhishma9(t) { if (CV || CVB) return; bvInit(); const W = BW(); if (t < W[0] - 0.4 || t > E(6) + 0.6) return; const A = HA("bhishma").at(t);
  const dk = ease(seg(t, W[0] - 0.4, W[0])) * (1 - ease(seg(t, E(6), E(6) + 0.6))); g.fillStyle = `rgba(14,8,4,${0.3 * dk})`; g.fillRect(0, 0, 1080, 1920);
  { const [gx, gy, gk] = PJ(A[0], A[1], 1); g.save(); g.translate(gx, gy); g.scale(gk, gk * SQ); heroLight(0, 0, "255,150,90", dk * 0.85, 0, t, 1.0 + 0.08 * Math.sin(t * 9)); g.restore(); }
  g.lineCap = "round";
  for (const [s, t0, T, c] of BVT) { const p = (t - t0) / (T - t0), [tx, ty] = solPos(s, T);
    if (p > 0 && p < 1) { const x0 = A[0] + (c - 0.5) * 30, y0 = A[1] + 10; streak(x0, y0, tx, ty, p, 130, "rgba(255,170,90,.3)", 9); streak(x0, y0, tx, ty, p, 130, "rgba(255,248,225,.98)", 3); }
    else if (p >= 1 && t - T < 0.5) { const u = (t - T) / 0.5, [sx, sy, k] = PJ(tx, ty, 6); g.fillStyle = `rgba(255,220,150,${0.55 * (1 - u)})`; g.beginPath(); g.arc(sx, sy, (3 + 10 * u) * k, 0, 7); g.fill(); } }
  for (const w of W) ring(A[0], A[1], t, w, "255,200,150", 1); tokenAt("bhishma", t); }
function bhimaMace9(t) { if (CV || CVB) return; bvInit();
  const dk = ease(seg(t, JMP() - 0.4, JMP())) * (1 - ease(seg(t, E(5) + 0.2, E(5) + 0.7))); if (dk > 0) lightAt("bhima", t, "255,214,120", dk * 0.8, 0.9);
  for (const [P, T] of BRK) { const u = (t - T) / 0.7; if (u < 0 || u > 1.6) continue;
    if (u < 1) { const [sx, sy, k] = PJ(P[0], P[1], 4); g.save(); g.globalCompositeOperation = "lighter";
      const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 80 * k); gr.addColorStop(0, `rgba(255,240,190,${0.9 * (1 - u)})`); gr.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 80 * k, 0, 7); g.fill();
      for (const [r, lw] of [[20 + 120 * easeOut(u), 7], [10 + 75 * easeOut(u), 3]]) { g.strokeStyle = `rgba(255,226,150,${1 - u})`; g.lineWidth = lw * k; g.beginPath(); g.ellipse(sx, sy, r * k, r * k * SQ, 0, 0, 7); g.stroke(); } g.restore(); }
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; puff(P[0] + Math.cos(a) * (30 + 34 * gfr(i + T)), P[1] + Math.sin(a) * 26, t - T - gfr(i * 2.9 + T) * 0.15, 1.2, 32, "215,180,130", 0.45); } }
  const G0 = [BRK.reduce((q, b) => q + b[0][0], 0) / BRK.length, Math.min(...BRK.map(b => b[0][1]))]; pop("हाथी सेना", G0, B(5) - 0.1, MK9(2), "#e8e4dc", 44, "center", 0, -95); }
// Alambusha's darkness, torn open by Abhimanyu's sun weapon; Alambusha flees
function dark9(t) { if (CV || CVB) return; const t0 = DARK() - 0.15; if (t < t0 || t > SUNB() + 1.2) return;
  const a = ease(seg(t, t0, t0 + 0.45)) * (1 - ease(seg(t, SUNB(), SUNB() + 0.45))), A = HA("abhi").at(t);
  g.fillStyle = `rgba(12,5,24,${0.8 * a})`; g.fillRect(0, 0, 1080, 1920);
  if (t < SUNB() + 0.3) { const L = HA("alamb").at(t); for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2 + t * 0.8; puff(L[0] + Math.cos(an) * (70 + 40 * gfr(i)), L[1] + Math.sin(an) * 50, (t - t0 + gfr(i * 3.1) * 1.2) % 1.4, 1.4, 44, "120,60,170", 0.5 * a); }
    lightAt("alamb", t, "170,110,255", a * 0.8, 0.9); tokenAt("alamb", t); pop("माया", L, DARK(), SUNB() + 0.1, "#d7b8ff", 46, "left", 70, -60); }
  // the sun over Abhimanyu: it gathers, then bursts on "चीर"
  const gk = ease(seg(t, SUNA() - 0.1, SUNB() - 0.1)); if (gk > 0 && t < SUNB() + 0.9) { const [sx, sy, k] = PJ(A[0], A[1], 60), R = (30 + 40 * gk) * k * (1 + 0.06 * Math.sin(t * 14)), fo = t < SUNB() ? 1 : 1 - clamp((t - SUNB()) / 0.9);
    g.save(); g.globalCompositeOperation = "lighter"; const sg = g.createRadialGradient(sx, sy, 0, sx, sy, R * 3); sg.addColorStop(0, `rgba(255,250,220,${fo})`); sg.addColorStop(0.3, `rgba(255,210,90,${0.8 * fo})`); sg.addColorStop(1, "rgba(255,150,30,0)"); g.fillStyle = sg; g.beginPath(); g.arc(sx, sy, R * 3, 0, 7); g.fill();
    g.strokeStyle = `rgba(255,236,170,${0.85 * fo})`; g.lineCap = "round"; for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2 + t * 0.9, r0 = R * 1.3, r1 = R * (2.2 + 0.5 * Math.sin(t * 7 + i)); g.lineWidth = 4 * k; g.beginPath(); g.moveTo(sx + Math.cos(an) * r0, sy + Math.sin(an) * r0); g.lineTo(sx + Math.cos(an) * r1, sy + Math.sin(an) * r1); g.stroke(); } g.restore();
    pop("सूर्य अस्त्र", A, SUNA(), SUNB() + 1.0, "#ffe08a", 46, "left", 80, -80); }
  if (t >= SUNB()) { flash(SUNB(), "255,236,170", 0.5); impact(t, SUNB(), 1.2, A); }
  if (t < SUNB() + 0.2) { lightAt("abhi", t, "255,214,120", 0.9 * a, 1.0); tokenAt("abhi", t); } }
// Arjuna's wind weapon: a whirlwind over the Trigartas, who run for their lives
function storm9(t) { if (CV || CVB) return; const t0 = VAY() - 0.1, t1 = FLE() + 1.4; if (t < t0 || t > t1) return; const C = STC(), A = HA("arjuna").at(t);
  const k = ease(seg(t, t0, STM())) * (1 - ease(seg(t, FLE() + 0.1, t1))), R = 60 + 190 * ease(seg(t, t0, STM() + 0.3));
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (let i = 0; i < 46; i++) { const r = R * (0.25 + 0.75 * gfr(i * 1.7)), an = gfr(i * 5.3) * 7 + t * (2.6 + 1.2 * gfr(i)) * (1.4 - r / R * 0.6), P = [];
    for (let j = 0; j < 7; j++) { const a2 = an - j * 0.09, rr = r * (1 + j * 0.01); P.push(PJ(C[0] + Math.cos(a2) * rr, C[1] + Math.sin(a2) * rr * 0.8, 20 + 60 * (1 - r / R) + 10 * j)); }
    g.strokeStyle = `rgba(225,240,255,${0.5 * k})`; g.lineWidth = (2 + 3 * gfr(i * 9.1)) * P[0][2]; g.beginPath(); P.forEach(([x, y], q) => q ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); } g.restore();
  for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2 + t * 2.2; puff(C[0] + Math.cos(an) * R * 0.75, C[1] + Math.sin(an) * R * 0.6, (t - t0 + gfr(i) * 1.1) % 1.1, 1.1, 46, "215,200,170", 0.42 * k); }
  if (t < STM() + 0.4) { const u = clamp((t - VAY() + 0.1) / 0.6); if (u > 0 && u < 1) for (let i = 0; i < 9; i++) streak(A[0] + (i - 4) * 8, A[1] - 10, C[0] + (i - 4) * 18, C[1] + 20, u, 60, `rgba(225,240,255,${0.9 * (1 - u)})`, 3); }
  pop("वायव्य अस्त्र", A, VAY(), FLE() - 0.2, "#d8f4ff", 44, "center", -40, 110);
  pop("त्रिगर्त सेना", C, B(4) - 0.1, FLE() + 1.2, "#ffb4a0", 44, "center", 40, -230);
  if (t > FLE() - 0.3) for (let i = 0; i < 14; i++) puff(C[0] + 60 + i * 14, C[1] - 40 - i * 22, t - FLE() - i * 0.06, 1.3, 30, "215,190,150", 0.35); }
// Krishna breaks his vow: a gold light leaves Arjuna's chariot and runs at Bhishma; Bhishma welcomes him; Arjuna holds him
function krishna9(t) { if (CV || CVB) return; if (t < KRN() - 0.2 || t > NIGHT() + 1.5) return; const K = HA("krishna").at(t), A = HA("arjuna").at(t);
  const f = clamp((t - KRN() + 0.2) / 0.4) * (1 - ease(seg(t, NIGHT() + 0.4, NIGHT() + 1.5)));
  if (t > KR0()) for (let i = 1; i < 16; i++) { const tt = t - i * 0.07; if (tt < KR0()) break; const p = HA("krishna").at(tt); puff(p[0], p[1], i * 0.07, 1.1, 18, "255,214,120", 0.35 * f); }
  lightAt("krishna", t, "255,214,90", KP ? f * 0.8 : f, KP ? 0.5 : 1.1);
  if (KP && t > KR0()) { const fade = clamp((NIGHT() + 0.5 - t) / 1.2); for (let tt = KR0(); tt <= Math.min(t, HOLD()); tt += 0.035) { const age = (t - tt) * 1.4, p = HA("krishna").at(tt), [sx, sy, k0] = PJ(p[0], p[1] + 14, 4), k = Math.min(k0, 2.2), r = (9 + 22 * Math.min(age, 1)) * k;
    g.fillStyle = `rgba(222,190,140,${0.42 * fade * (1 - Math.min(age, 1) * 0.55)})`; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill(); } }
  { const u = (t - VOW()) / 0.9; if (u > 0 && u < 1) { const [sx, sy, k] = PJ(A[0], A[1], 20); g.save(); g.lineCap = "round"; for (const sd of [-1, 1]) { g.strokeStyle = `rgba(255,220,120,${1 - u})`; g.lineWidth = 7 * k; g.beginPath(); g.arc(sx + sd * 60 * easeOut(u) * k, sy - 20 * u * k, 70 * k, sd > 0 ? -1.3 : 1.85, sd > 0 ? 1.3 : 4.45); g.stroke(); } g.restore(); flash(VOW(), "255,226,150", 0.22); } }
  tokenAt("krishna", t);
  { const wk = ease(seg(t, KR0() + 0.28, KR0() + 0.55)) * (1 - ease(seg(t, NIGHT() + 0.2, NIGHT() + 0.9))); if (wk > 0) { const [wx, wy, k] = PJ(KPLOW ? K[0] + Math.cos(kpYaw()) * 30 : KP ? K[0] : K[0] + 34, KPLOW ? K[1] - Math.sin(kpYaw()) * 30 : K[1] + 4, KPLOW ? 16 : KP ? 34 : 70), R = (KPLOW ? 17 * Math.min(k, 2.4) : (KP ? 26 : 44) * k) * wk;
    g.save(); g.translate(wx, wy); g.globalCompositeOperation = "lighter"; const gr = g.createRadialGradient(0, 0, R * 0.3, 0, 0, R * 2.4); gr.addColorStop(0, "rgba(255,220,120,.55)"); gr.addColorStop(1, "rgba(255,180,60,0)"); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R * 2.4, 0, 7); g.fill(); g.globalCompositeOperation = "source-over";
    g.rotate(t * 7); g.lineCap = "round"; for (const [lw, col] of [[7, "rgba(120,60,10,.9)"], [4, "#ffd45a"], [1.6, "#fff6d0"]]) { g.strokeStyle = col; g.lineWidth = lw * k; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, R * 0.22, 0, 7); g.stroke();
      for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; g.moveTo(Math.cos(an) * R * 0.22, Math.sin(an) * R * 0.22); g.lineTo(Math.cos(an) * R, Math.sin(an) * R); } g.stroke(); } g.restore();
    if (KP) pop("रथ का पहिया", [K[0], K[1]], KR0() + 0.4, KR0() + 1.55, "#ffe08a", 44, "center", KPLOW ? -Math.sin(kpYaw()) * 70 : 0, KPLOW ? -Math.cos(kpYaw()) * 70 : -105); else pop("रथ का पहिया", [K[0] + 40, K[1]], KR0() + 0.4, KR0() + 2.2, "#ffe08a", 40, "center", 0, -175); } }
  if (KP) pop("प्रतिज्ञा टूटी!", A, VOW(), KR0() + 0.25, "#ffe08a", 46, "center", KPLOW ? -Math.sin(kpYaw()) * 60 : 0, KPLOW ? -Math.cos(kpYaw()) * 60 : -100); else pop("प्रतिज्ञा टूटी!", A, VOW(), KR0() + 0.25, "#ffe08a", 46, "left", 60, -70);
  { const u = clamp((t - HOLD()) / 0.7); if (u > 0 && u < 1) ring(K[0], K[1], t, HOLD(), "200,255,245", 2); }
  if (KP) pop("अर्जुन ने रोका", K, HOLD(), NIGHT() - 0.2, "#aef7ea", 44, "center", KPLOW ? Math.sin(kpYaw()) * 175 : 0, KPLOW ? Math.cos(kpYaw()) * 175 : 150); else pop("अर्जुन ने रोका", K, HOLD(), NIGHT() + 0.6, "#aef7ea", 42, "left", 60, 40); }
// night: the field goes dark blue, a gold light stays on Bhishma; tomorrow's question
function night9(t) { const dk = ease(seg(t, NIGHT() - 0.1, NIGHT() + 0.9)); if (dk <= 0) return; const Bh = HA("bhishma").at(t), [sx, sy, k] = PJ(Bh[0], Bh[1], 2);
  const gr = g.createRadialGradient(sx, sy, 110 * k, sx, sy, 950); gr.addColorStop(0, "rgba(6,10,28,0)"); gr.addColorStop(0.3, `rgba(6,10,28,${0.5 * dk})`); gr.addColorStop(1, `rgba(3,5,16,${0.76 * dk})`); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  lightAt("bhishma", t, "255,214,120", dk, 1.2); tokenAt("bhishma", t);
  const q = clamp((t - TEAS() + 0.1) / 0.25); if (q > 0) { g.save(); g.globalAlpha = q; g.translate(540, 560); const sc = 1 + 1.2 * (1 - easeOut(clamp((t - TEAS() + 0.1) / 0.18))); g.scale(sc, sc); g.textAlign = "center";
    g.font = '800 40px "Baloo 2"'; g.lineWidth = 9; g.strokeStyle = "#000"; g.strokeText("कल · दसवाँ दिन", 0, -62); g.fillStyle = "#ffd23a"; g.fillText("कल · दसवाँ दिन", 0, -62);
    g.font = '800 78px "Baloo 2"'; g.lineWidth = 13; g.strokeStyle = "#5a0a06"; g.strokeText("भीष्म की हार का राज़?", 0, 26); g.fillStyle = "#fff"; g.fillText("भीष्म की हार का राज़?", 0, 26); g.restore(); } }
// the opening 2.6-11 s: archers duel along the whole front (every arrow drops a real soldier), the fortress walls flash gold on "किला", and each named hero lands with a light, a big name and a boom
let FVT = null;
function fvInit() { if (FVT) return; FVT = []; const K = SOL.filter(s => s.a === "K" && !s.hero && s.front > 0.5 && !s.gj), P = SOL.filter(s => s.a === "P" && !s.hero && s.front > 0.5), T0 = MEET + 0.15, T1 = STRIKE() + 0.2, N = 640;
  for (let i = 0; i < N; i++) { const ks = i % 2 === 0, A = ks ? K : P, Bt = ks ? P : K, sh = A[(rnd() * A.length) | 0]; let tg = null;
    for (let k = 0; k < 24; k++) { const c = Bt[(rnd() * Bt.length) | 0]; if (Math.abs(c.x - sh.x) < 110 && c.dieT > T1) { tg = c; break; } } if (!tg) continue;
    const t0 = lerp(T0, T1 - 0.8, i / N) + rnd() * 0.25, T = t0 + 0.55 + rnd() * 0.15; if (rnd() < 0.55) tg.dieT = Math.min(tg.dieT, T); FVT.push([sh, tg, t0, T, ks]); } }
function frontVolley(t) { if (CV || CVB || t < MEET || t > STRIKE() + 1.2) return; fvInit(); g.lineCap = "round";
  for (const [sh, tg, t0, T, ks] of FVT) { const p = (t - t0) / (T - t0); if (p <= 0 || p > 1.5) continue; const [x0, y0] = solPos(sh, t0), [x1, y1] = solPos(tg, T);
    if (p < 1) { streak(x0, y0, x1, y1, p, 70, ks ? "rgba(255,170,100,.45)" : "rgba(130,255,225,.45)", 9); streak(x0, y0, x1, y1, p, 70, ks ? "rgba(255,240,215,1)" : "rgba(225,255,250,1)", 3.2); }
    else { const u = (p - 1) / 0.5, [sx, sy, k] = PJ(x1, y1, 6); g.fillStyle = `rgba(255,220,160,${0.5 * (1 - u)})`; g.beginPath(); g.arc(sx, sy, (2 + 7 * u) * k, 0, 7); g.fill(); } } }
function fortWalls(t) { if (CV || CVB) return; const T = WD(0, 14), al = ease(seg(t, T - 0.18, T)) * (1 - ease(seg(t, WD(1, 4), WD(1, 6)))); if (al <= 0) return;
  const P = [], add = (x, y) => { const ew = Math.abs(x - 540) > OEND ? Math.sign(x - 540) : 0, [wx, wy] = solPos({ hero: 1, x, y, a: "K", grp: 1, front: y > FY1 - 5 ? 1 : 0.5, ph: 0, mix: 0.5, ew }, t); P.push(PJ(wx, wy, 16)); };
  for (let x = FX0; x <= FX1; x += 20) add(x, FY0 - 8); for (let y = FY0; y <= FY1; y += 20) add(FX1 + 8, y); for (let x = FX1; x >= FX0; x -= 20) add(x, FY1 + 8); for (let y = FY1; y >= FY0; y -= 20) add(FX0 - 8, y); P.push(P[0]);
  goldLine(P, al, 0, Math.max(0, 1 - Math.abs(t - T) / 0.5));
  for (const [cx, cy] of [[FX0, FY0], [FX1, FY0], [FX0, FY1], [FX1, FY1]]) { const ew = Math.abs(cx - 540) > OEND ? Math.sign(cx - 540) : 0, [wx, wy] = solPos({ hero: 1, x: cx, y: cy, a: "K", grp: 1, front: cy > FY1 - 5 ? 1 : 0.5, ph: 0, mix: 0.5, ew }, t); ring(wx, wy, t, T, "255,220,140", 2); }
  if (t > T - 0.05) flash(T, "255,220,150", 0.18);
  const la = clamp((t - T + 0.05) / 0.15) * clamp((WD(1, 0) - t) / 0.3); if (la > 0) { const pp = 1 + 1.2 * (1 - easeOut(clamp((t - T + 0.05) / 0.16))); g.save(); g.globalAlpha = la; g.translate(540, 520); g.scale(pp, pp); g.textAlign = "center";
    g.font = '800 92px "Baloo 2"'; g.lineWidth = 14; g.lineJoin = "round"; g.strokeStyle = "#3a1204"; g.strokeText("किला!", 0, 0); g.fillStyle = "#ffd23a"; g.fillText("किला!", 0, 0); g.restore(); } }
const SLAMS = () => [["bhishma", WD(1, 1), "255,214,120", "भीष्म", "#ffd23a"], ["duryo", WD(1, 4), "255,150,120", "दुर्योधन", "#ffb4a0"], ["alamb", WD(1, 7), "190,130,255", "अलंबुष", "#d7b8ff"]];
function heroSlams(t) { if (CV || CVB) return; for (const [id, T, col, nm, tc] of SLAMS()) { const u = t - T; if (u < -0.1 || u > 1.6) continue; const H = HA(id).at(t), k = ease(clamp((u + 0.1) / 0.2)) * (1 - ease(clamp((u - 1.1) / 0.5)));
    lightAt(id, t, col, k, 1.25); ring(H[0], H[1], t, T, col, 3); if (u > 0) flash(T, col, 0.14);
    if (id === "alamb") for (let i = 0; i < 10; i++) { const an = i / 10 * Math.PI * 2 + t; puff(H[0] + Math.cos(an) * 60, H[1] + Math.sin(an) * 44, u + gfr(i) * 0.3, 1.5, 38, "120,60,170", 0.45 * k); }
    tokenAt(id, t);
    const la = clamp((u + 0.05) / 0.15) * clamp((1.5 - u) / 0.3); if (la > 0) { const pp = 1 + 1.2 * (1 - easeOut(clamp((u + 0.05) / 0.16))); g.save(); g.globalAlpha = la; g.translate(540, 520); g.scale(pp, pp); g.textAlign = "center";
      g.font = '800 92px "Baloo 2"'; g.lineWidth = 14; g.lineJoin = "round"; g.strokeStyle = "#1a0a04"; g.strokeText(nm + "!", 0, 0); g.fillStyle = tc; g.fillText(nm + "!", 0, 0); g.restore(); } }
  // Bhishma's first volley into the Pandava front on "आगे भीष्म"
  const T = WD(1, 1); if (t > T - 0.1 && t < T + 1.6) { const A = HA("bhishma").at(t); g.lineCap = "round"; for (let i = 0; i < 40; i++) { const t0 = T + (i % 8) * 0.05, p = (t - t0) / 0.7; if (p <= 0 || p >= 1) continue; const tx = 380 + gfr(i * 3.7) * 320, ty = 900 - advP(t) + MST * (1 - mk(t)) - 30 + gfr(i * 7.1) * 40;
      streak(A[0], A[1], tx, ty, p, 120, "rgba(255,190,90,.3)", 8); streak(A[0], A[1], tx, ty, p, 120, "rgba(255,248,225,.98)", 2.6); } } }
function craneGlow(t) { t_ = t; if (Q.has("noov")) return; frontVolley(t); fortWalls(t); heroSlams(t); bhishma9(t); bhimaMace9(t);
  if (!CV && !CVB) { impact(t, MEET, 0.85, [540, 800]); for (const sd of [-1, 1]) impact(t, STRIKE(), 0.7, wingPt(sd, STRIKE())); }
  tipLines(t); storm9(t); krishna9(t); dark9(t); night9(t); }
function big(txt, t0, t1, col) { const t = t_, la = clamp((t - t0 + 0.05) / 0.15) * clamp((t1 - t) / 0.3); if (la <= 0) return; const pp = 1 + 1.0 * (1 - easeOut(clamp((t - t0 + 0.05) / 0.16)));
  g.save(); g.globalAlpha = la; g.translate(540, 680); g.scale(pp, pp); g.textAlign = "center"; g.font = '800 96px "Baloo 2"'; g.lineWidth = 14; g.lineJoin = "round"; g.strokeStyle = "#1a0a04"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
const lerp2 = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
''')
R("const SLOWT = () => [FAINT(), BREAK(), HIT()];", "const SLOWT = () => [SUNB(), MK9(0), HOLD()];")
# fallen soldiers: thrown back, a small hop, then flat on the ground
R("rx = (s.ph > 3.5 ? 1 : -1) * 1.5 * f; yaw += s.ph - 3.5;", 'rx = 0; { const u = clamp((t - s.dieT) / 0.5), kb = easeOut(u); x += (s.kbx || 0) * kb; y += (s.kby ?? (s.a === "K" ? -9 : 9)) * kb; lift += (s.kbh || 3) * Math.sin(Math.PI * u); rx = (s.ph > 3.5 ? 1 : -1) * 1.57 * easeOut(clamp((t - s.dieT) / 0.42)); } yaw += s.ph - 3.5;')
R('armyTag(A[0], A[1], "कौरव सेना", "क्रौंच व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "मकर व्यूह", ARMY.P.ui, tp); }',
  'armyTag(A[0], A[1], "कौरव सेना", "सर्वतोभद्र व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "7 अक्षौहिणी", ARMY.P.ui, tp); }')
R("const A = PJ(540, 330 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1150 - advP(t) + MST * (1 - mk(t)), 20);", "const A = PJ(540, 330 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1240 - advP(t) + MST * (1 - mk(t)), 20);")
R("const tp = COVER ? 1 : clamp((t - WD(0, 9)) / 0.25) * clamp((E(1) + 0.5 - t) / 0.4), tk = COVER ? 1 : clamp((t - B(1) - 0.1) / 0.25)",
  "const tk = COVER ? 1 : clamp((t - WD(0, 7)) / 0.25) * clamp((E(1) + 0.5 - t) / 0.4), tp = COVER ? 1 : clamp((t - B(1) - 0.1) / 0.25)")
# cover text
R('<div class="tag">महाभारत · छठा दिन</div>', '<div class="tag">महाभारत · नौवाँ दिन</div>')
R('id="cvl1">अकेले कौरव सेना', 'id="cvl1">कृष्ण ने तोड़ी')
R('id="cvl2">में घुसे भीम!', 'id="cvl2">अपनी प्रतिज्ञा!')
R('<div class="red">मकर vs क्रौंच 😳', '<div class="red">भीष्म का सर्वतोभद्र व्यूह 😳')
R("<b>कौरव</b> &nbsp;क्रौंच व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;मकर व्यूह", "<b>कौरव</b> &nbsp;सर्वतोभद्र व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;अर्जुन, भीम, अभिमन्यु")
i = s.index('<script>{ const T = { 3: ['); j = s.index("</script>", i) + len("</script>")
s = s[:i] + s[j:]
s = s.replace("(दिन 7)", "(दिन 9)")
s = s.replace("</body>", '<script>{ const T = { 3: ["कृष्ण दौड़े", "भीष्म की ओर!", "प्रतिज्ञा टूटी 😳"], 4: ["अभिमन्यु ने चीरा", "माया का अंधेरा!", "सूर्य अस्त्र 😳"], 5: ["कृष्ण ने तोड़ी", "अपनी प्रतिज्ञा!", "भीष्म की ओर दौड़े 😳"], 6: ["शस्त्र न उठाने वाले", "कृष्ण ने उठाया पहिया!", "भीष्म बोले: आइए प्रभु 😳"] }[new URLSearchParams(location.search).get("cvt")]; if (T) addEventListener("DOMContentLoaded", () => { document.getElementById("cvl1").textContent = T[0]; document.getElementById("cvl2").textContent = T[1]; document.querySelector("#cv .red").textContent = T[2]; }); }</script></body>', 1)

# ?kp=1: a chase camera behind Krishna, low, looking past him at Bhishma
R('function camAt(t) {\n  const bh = HEROES[0].at(t);', 'let _KY = null; function kpYaw() { if (_KY !== null) return _KY; const a = HEROES.find(h => h.id === "krishna").at(KR0()), b = HEROES.find(h => h.id === "krishna").at(HOLD()); return (_KY = Math.atan2(-(b[0] - a[0]), -(b[1] - a[1]))); }\nfunction kpF(t) { return KP ? ease(seg(t, KR0() - 0.9, KR0() + 0.1)) * (1 - ease(seg(t, HOLD() + 0.5, HOLD() + 1.7))) : 0; }\nfunction camAt(t) { const c0 = camAt0(t), f = kpF(t); if (f <= 0) return c0; const k = HEROES.find(h => h.id === "krishna").at(t), b = HEROES[0].at(t), fx = lerp(k[0], b[0], KPLOW ? 0.3 : 0.45), fy = lerp(k[1], b[1], KPLOW ? 0.3 : 0.45) + (KPLOW ? 0 : 20);\n  return [lerp(c0[0], fx, f), lerp(c0[1], fy, f), Math.exp(lerp(Math.log(c0[2]), Math.log(KPLOW ? 3.0 : 1.3), f))]; }\nfunction camAt0(t) {\n  const bh = HEROES[0].at(t);')
R('function tiltAt(t) { return TQ || (COVER ? TILT : camK(t, 1)); } function yawAt(t) { return YQ || (COVER ? 0 : camK(t, 2)); }', 'function tiltAt(t) { return TQ || (COVER ? TILT : lerp(camK(t, 1), 1.36, KPLOW ? kpF(t) : 0)); } function yawAt(t) { return YQ || (COVER ? 0 : lerp(camK(t, 2), kpYaw(), KPLOW ? kpF(t) : 0)); }')
R('function lightAt(id, t, col, a, big) { const [x, y] = HA(id).at(t), [gx, gy, gk] = PJ(x, y, 1);', 'function lightAt(id, t, col, a, big) { const [x, y] = HA(id).at(t), [gx, gy, gk0] = PJ(x, y, 1), gk = KP ? Math.min(gk0, 1.3) : gk0;')
R('function ring(x, y, t, t0, col, n = 3) { const [sx, sy, k] = PJ(x, y, 2);', 'function ring(x, y, t, t0, col, n = 3) { const [sx, sy, k0] = PJ(x, y, 2), k = KP ? Math.min(k0, 1.3) : k0;')
R('g.strokeStyle = col; g.lineWidth = lw * C[2]; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(C[0], C[1]); g.stroke(); }', 'g.strokeStyle = col; g.lineWidth = lw * (KP ? Math.min(C[2], 1.2) : C[2]); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(C[0], C[1]); g.stroke(); }')
R('if (lit > 0) { const [gx, gy, gk] = PJ(x, y, 1); g.save(); g.translate(gx, gy); g.scale(gk, gk * SQ); heroLight(0, 0, h.a === "K" ? "255,128,96" : "110,240,220", lit * (h.id === "bhishma" ? 1 : 0.9), 0, t, h.big); g.restore(); }', 'const kq = KP ? kpF(t) : 0, lit2 = lit * (h.id === "krishna" ? 1 - kq : 1 - 0.75 * kq); if (lit2 > 0.01) { const [gx, gy, gk] = PJ(x, y, 1); g.save(); g.translate(gx, gy); g.scale(gk, gk * SQ); heroLight(0, 0, h.a === "K" ? "255,128,96" : "110,240,220", lit2 * (h.id === "bhishma" ? 1 : 0.9), 0, t, h.big); g.restore(); }')
R('function krishna9(t) { if (CV || CVB) return;', 'const KCV = CVB && Q.get("cvcam") === "live"; function krishna9(t) { if (CV || (CVB && !KCV)) return;')
R('if (CV || (CVB && (Q.get("cvt") !== "2" || Q.has("ol")))) armyOutline(t);', 'if (!KCV && (CV || (CVB && (Q.get("cvt") !== "2" || Q.has("ol"))))) armyOutline(t);')
R('dy = -30) { const t = t_, la =', 'dy = -30) { if (KCV) return; const t = t_, la =')
R('  lightAt("krishna", t, "255,214,90", KP ? f * 0.8 : f, KP ? 0.5 : 1.1);', '  lightAt("krishna", t, "255,214,90", KCV ? 1 : KP ? f * 0.8 : f, KCV ? +(Q.get("cvl") || 0.9) : KP ? 0.5 : 1.1);')
R('R = (KPLOW ? 17 * Math.min(k, 2.4) : (KP ? 26 : 44) * k) * wk;', 'R = (KPLOW ? 17 * Math.min(k, 2.4) : (KP ? 26 : 44) * k) * wk * (KCV ? +(Q.get("cvw") || 1.7) : 1);')
R('function camAt(t) { const c0 = camAt0(t), f = kpF(t); if (f <= 0) return c0;', 'function camAt(t) { const c = camAt1(t); if (KCV) { const o = (Q.get("cvo") || "0,0,1").split(",").map(Number); return [c[0] + o[0], c[1] + o[1], c[2] * o[2]]; } return c; }\nfunction camAt1(t) { const c0 = camAt0(t), f = kpF(t); if (f <= 0) return c0;')
s = s.replace("</body>", '<script>if (["5","6"].includes(new URLSearchParams(location.search).get("cvt"))) addEventListener("DOMContentLoaded", () => { document.getElementById("cvb").innerHTML = "<b>भीष्म</b> &nbsp;कौरव सेनापति &nbsp;·&nbsp; <i>कृष्ण</i> &nbsp;अर्जुन के सारथी"; });</script></body>', 1)
R('  for (const h of HEROES) { const dT = h.dieT ? h.dieT() : 1e9; const [x, y] = h.at(Math.min(t, dT + 0.2)); const dead = t >= dT;', '  for (const h of HEROES) { if (KCV && !(Q.get("cvk") || "krishna,bhishma").split(",").includes(h.id)) continue; const dT = h.dieT ? h.dieT() : 1e9; const [x, y] = h.at(Math.min(t, dT + 0.2)); const dead = t >= dT;')
R('const kq = KP ? kpF(t) : 0, lit2', 'const kq = KP ? (KCV && h.id !== "krishna" && !Q.has("cvd") ? 0 : kpF(t)) : 0, lit2')
R('function arrows(t) { if (CV) return;', 'function arrows(t) { if (CV || KCV) return;')
R('  if (!COVER) { const w = warAmt(t), hit =', '  if (!COVER && !KCV) { const w = warAmt(t), hit =')
s = s.replace("</body>", '<script>if (["5","6"].includes(new URLSearchParams(location.search).get("cvt")) && new URLSearchParams(location.search).get("cvcam") === "live") addEventListener("DOMContentLoaded", () => { document.getElementById("cvb").style.display = "none"; });</script></body>', 1)
R('(CV || CVB) ? CVCAM : camAt(t);', '(CV || CVB) && Q.get("cvcam") !== "live" ? CVCAM : camAt(t);')
open("mahabharata-day9-3d.html", "w").write(s)
print("ok")


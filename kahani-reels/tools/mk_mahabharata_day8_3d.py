# Mahabharata Day 8 (3D war-camera, built on the Day 6 page like Day 7): Bhishma's Sagara (ocean) array, a wide army
# whose front rolls like waves and whose two ends curl in like wings, vs the Pandava Shringataka (horned) array, a
# body with two long horns, Bhima on the left tip and Satyaki on the right. Both full armies march in from far apart
# (no close start) and collide at 2.6 s; the horns drive into the ocean on "जा घुसे". Then: Bhima fells eight of
# Duryodhana's brothers (counter), Iravan kills five of Shakuni's brothers (counter), Duryodhana sends Alambusha,
# Iravan's serpent form vs Alambusha's Garuda, Iravan falls, Ghatotkacha roars and crashes into Duryodhana's division,
# Arjuna's grief, teaser for Day 9 (Krishna's vow).
# Run from kahani-reels/: python3 tools/mk_mahabharata_day8_3d.py   (needs mahabharata-day6-3d.html)
s = open("mahabharata-day6-3d.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
def RB(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]

R("Mahabharata Day 6 (Makara vs Krauncha)", "Mahabharata Day 8 (Sagara vs Shringataka)")
R('<div id="day">छठा दिन</div>', '<div id="day">आठवाँ दिन</div>')
R('<div id="dn">दिन 6 / 18</div>', '<div id="dn">दिन 8 / 18</div>')
R('<div class="num" id="nk">21,50,500</div>', '<div class="num" id="nk">20,61,500</div>')
R('<div class="num" id="np">13,71,900</div>', '<div class="num" id="np">13,15,800</div>')
R("fmtIN(2150500 - lk - yv)", "fmtIN(2061500 - lk - yv)"); R("fmtIN(1371900 - lp + yv)", "fmtIN(1315800 - lp + yv)")
RB("const TITLES = [", "const CON = ", '''const TITLES = ["भीष्म का सागर व्यूह", "पांडवों का श्रृंगाटक व्यूह", "सींग सागर में", "भीम vs दुर्योधन के भाई", "इरावान vs शकुनि के भाई",
  "दुर्योधन ने भेजा अलंबुष", "इरावान vs अलंबुष", "घटोत्कच का क्रोध", "अर्जुन का शोक", "कल · नौवाँ दिन"];
''')
R('fetch(Q.get("vo") || "voiceover/day6-3d/day6-timeline.json")', 'fetch(Q.get("vo") || "voiceover/day8-3d/day8-timeline.json")')
R('fetch("voiceover/day6-3d/day6-timeline.json")', 'fetch("voiceover/day8-3d/day8-timeline.json")')

# ---- formations
RB("const VY = true;", "window.COUNTS", r'''const VY = true;
const MC = [540, 550];
const OX0 = 110, OX1 = 970, OTOP = x => 400 + 10 * Math.sin(x * 0.02), OFR = x => 700 + 18 * Math.sin((x - OX0) * 0.035);   // the ocean: back edge and wavy front
const WIN = +(Q.get('win') || 110), WDN = +(Q.get('wdn') || 40), WRAP = t => ease(seg(t, BH8() + 0.4, BH8() + 3.0)) * (1 - 0.4 * ease(seg(t, B(9), E(9)))), PBF = +(Q.get('pbf') || 70), OEND = 250, WTH = +(Q.get('wth') || 1.0), WDX = +(Q.get('wdx') || 60), WDY = +(Q.get('wdy') || 150);   // the ocean's two ends (x < 540 - OEND, x > 540 + OEND) curl in like wings
// a horn: a curved tapered prong from the body's top corner to a sharp tip
const HB0 = sd => [540 + sd * 165, 1000], HT = sd => [540 + sd * 118, 790];
function hornPoly(sd, w0 = 92) { const [bx, by] = HB0(sd), [tx, ty] = HT(sd), C = u => [bx + (tx - bx) * u + sd * 62 * Math.sin(Math.PI * u * 0.9), by + (ty - by) * u], L = [], Rr = [];
  for (let u = 0; u <= 1.0001; u += 0.04) { const [cx, cy] = C(u), [ax, ay] = C(Math.min(1, u + 0.01)), [qx, qy] = C(Math.max(0, u - 0.01)), dx = ax - qx, dy = ay - qy, n = Math.hypot(dx, dy) || 1, w = w0 * Math.pow(1 - u, 0.9) / 2 + 1.5;
    L.push([cx - dy / n * w, cy + dx / n * w]); Rr.push([cx + dy / n * w, cy - dx / n * w]); } return L.concat(Rr.reverse()); }
let KFR = [], PFR = [];
const KWAVE = x => KFR[clamp((x + 40) >> 3, 0, 150)] || 740;
{ SOL.length = 0;
  const wmask = draw => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const m = c.getContext("2d"); m.translate(60, -200); m.fillStyle = "#fff"; m.strokeStyle = "#fff"; m.lineJoin = "round"; draw(m); return m.getImageData(0, 0, 1200, 1200).data; };
  const inW = (M, x, y) => { const ix = Math.round(x + 60), iy = Math.round(y - 200); return ix >= 0 && iy >= 0 && ix < 1200 && iy < 1200 && M[(iy * 1200 + ix) * 4] > 128; };
  const poly = (m, P) => { m.beginPath(); P.forEach(([x, y], i) => i ? m.lineTo(x, y) : m.moveTo(x, y)); m.closePath(); m.fill(); };
  // Sagara: a wide band with a wavy back and a rolling front, rounded ends
  const MK = wmask(m => { const P = []; for (let x = OX0 + 20; x <= OX1 - 20; x += 10) P.push([x, OTOP(x)]); P.push([OX1, OTOP(OX1) + 40], [OX1, OFR(OX1) - 30]);
    for (let x = OX1 - 20; x >= OX0 + 20; x -= 10) P.push([x, OFR(x)]); P.push([OX0, OFR(OX0) - 30], [OX0, OTOP(OX0) + 40]); poly(m, P); });
  // Shringataka: a broad body with two long horns
  const MP = wmask(m => { m.beginPath(); m.moveTo(360, 990); m.lineTo(720, 990); m.quadraticCurveTo(790, 1000, 780, 1090); m.quadraticCurveTo(760, 1235, 540, 1240); m.quadraticCurveTo(320, 1235, 300, 1090); m.quadraticCurveTo(290, 1000, 360, 990); m.fill(); poly(m, hornPoly(-1)); poly(m, hornPoly(1)); });
  const kE = x => { let y = 900; while (y > 200 && !inW(MK, x, y)) y -= 3; return y; }, pE = x => { let y = 700; while (y < 1260 && !inW(MP, x, y)) y += 3; return y; };
  for (let c = 0; c <= 150; c++) { const x = c * 8 - 40; KFR[c] = kE(x); PFR[c] = pE(x); }
  let r = 0; for (let y = 230; y < 1250; y += STEP * 0.87, r++) for (let x = -40 + (r & 1 ? STEP / 2 : 0); x < 1120; x += STEP) { const xx = x + (rnd() - 0.5) * 4.2, yy = y + (rnd() - 0.5) * 4.2;
    if (inW(MK, xx, yy)) { const d = KFR[clamp((xx + 40) >> 3, 0, 150)] - yy, wv = ((yy - OTOP(xx) - 14 * Math.sin(xx * 0.03) + 1000) % 74), ew = Math.abs(xx - 540) > OEND ? Math.sign(xx - 540) : 0;
      SOL.push({ sc: wv < 6 ? 2 : 0, x: xx, y: yy, a: "K", grp: d < 50 ? 0 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.035, wing: 0, cw: 0, kal: 0, ew, mix: Math.pow(rnd(), 0.7) }); }
    else if (inW(MP, xx, yy)) { const d = yy - PFR[clamp((xx + 40) >> 3, 0, 150)], pw = yy < 985 ? Math.sign(xx - 540) : 0;   // the horns
      SOL.push({ sc: pw && Math.abs(yy - 900) < 4 ? 2 : (yy > 1100 && yy < 1110) ? 1 : 0, x: xx, y: yy, a: "P", grp: d < 50 ? 0 : yy > 1120 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, pw, mix: Math.pow(rnd(), 0.7) }); } } }
''')
R("for (const s of SOL) { s.mix = rnd();", "for (const s of SOL) { s.mix = s.mix ?? rnd();")

# ---- motion over the day
RB("const KF0 = () =>", "function assignDeaths()", r'''const KF0 = () => 750, PF0 = () => 790;
const MEET = 2.6;
const STRIKE = () => WD(2, 7);                          // "जा घुसे": the horns drive into the ocean, its ends curl in
const BH0 = () => WD(3, 3), BRO = k => lerp(WD(3, 4), WD(3, 11), k / 7), BH8 = () => WD(3, 8);   // Bhima's eight
const IR0 = () => WD(4, 3), SHK = k => lerp(WD(4, 5), WD(4, 11), k / 4);                           // Iravan and Shakuni's five brothers
const ALB = () => WD(5, 3), NAGA = () => WD(6, 1), GAR = () => WD(6, 5), CUT = () => WD(6, 12);
const ROAR = () => WD(7, 3), GHT = () => WD(7, 9), ARJ8 = () => WD(8, 6), KRI = () => WD(9, 2);
const HIT = CUT, FAINT = () => 1e9, WAKE = () => 1e9, BREAK = () => 1e9, JUMP0 = () => 1e9, JUMP = () => 1e9;
const SNAP = HIT, HIT_GADA = () => 1e9, GLAND = () => 1e9, FLEE = () => 1e9, HIT_BH = () => 1e9, BURST = () => 1e9, KILL = () => 1e9;
const HIT_SATYAKI = () => 1e9, PUSH = () => 1e9, STORM = () => 1e9, RATHI = () => 1e9, PULL = () => 1e9, VOLLEY = () => 1e9, SON = () => 1e9;
const LUNGES = () => [MEET];
const FLAPS = () => [MEET, STRIKE()];
function flap(t) { let v = 0; for (const T of FLAPS()) { const u = t - T; if (u < -0.6 || u > 0.3) continue;
    v += u < -0.15 ? -0.6 * ease((u + 0.6) / 0.45) : u < 0 ? -0.6 + 0.9 * Math.pow((u + 0.15) / 0.15, 2) : 0.3 * (1 - ease(u / 0.3)); } return v; }
const MST = 165, mk = t => 1 - Math.pow(1 - seg(t, 0, MEET), 2);
function advP(t) { return 40 * mk(t) + 30 * ease(seg(t, STRIKE() - 0.2, STRIKE() + 3.5)); }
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
// the horns: a stab at the first contact, a deep thrust on "जा घुसे", then they stay in
function horn(t) { if (CV) return 0; if (CVB && Q.has("cvh")) return +Q.get("cvh"); return 0.35 * ease(seg(t, MEET - 0.45, MEET)) + 0.65 * ease(seg(t, STRIKE() - 0.22, STRIKE() + 0.12)) + 0.12 * Math.sin(Math.PI * seg(t, STRIKE() + 0.12, STRIKE() + 0.5)); }
// the ocean's ends: swing in once at the collision, slam on "जा घुसे", then stay locked on the horned army's flanks
function curl(t) { if (CV) return 0; if (CVB && Q.has("cvc")) return +Q.get("cvc"); return 0.35 * ease(seg(t, MEET - 0.5, MEET + 0.2)) + 0.65 * ease(seg(t, STRIKE() - 0.25, STRIKE() + 0.35)) + 0.06 * Math.sin(Math.PI * seg(t, STRIKE() + 0.35, STRIKE() + 0.9)); }
function wingHit(t) { return 0; }
function chomp(t) { return 0; }
function jaw(t) { return 0; }
function wingPt(sd, t) { return solPos({ hero: 1, x: HT(sd)[0], y: HT(sd)[1] + 12, a: "P", grp: 1, front: 1, ph: 0, pw: sd, mix: 0.5 }, t); }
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
const gfr = v => { const q = Math.sin(v) * 43758.5453; return q - Math.floor(q); };
let _GHP = null; const GHP = () => _GHP || (_GHP = HEROES.find(h => h.id === "ghat").at(GHT()));
function solPos0(s, t) { let x = s.x, y = s.y; const w = warAmt(t);
  if (s.a === "K") { if (s.ew) { const px = 540 + s.ew * OEND, py = 560, c = curl(t), f = clamp((Math.abs(s.x - 540) - OEND) / 60); const wr = WRAP(t), ff = f * clamp((Math.abs(s.x - 540) - OEND) / 140); [x, y] = rot(x, y, px, py, s.ew * (WTH * c * f + 0.22 * wr * f)); x += s.ew * (WDX * c * f - WIN * wr * ff); y += WDY * c * f + WDN * wr * ff; }   // the ocean's ends swing down and lock on the horned army's flanks
    { const pk = clamp(1 - Math.abs(s.x - 540) / 150) * (0.4 + 0.6 * (s.front || 0)); y += 120 * pk * (0.35 * ease(seg(t, MEET - 0.2, MEET + 0.6)) + 0.65 * ease(seg(t, STRIKE() - 0.1, STRIKE() + 0.8))) * (1 - 0.5 * ease(seg(t, B(9), E(9)))); }   // the ocean's centre floods the pocket between the horns
    y += 9 * Math.sin(s.x * 0.03 - t * 2.6) * (0.35 + 0.65 * (s.front || 0)) * (1 - 0.5 * w); x += 3 * Math.sin(s.y * 0.05 - t * 2.1) * (1 - 0.5 * w);   // the ocean rolls
    y += advK(t) - MST * (1 - mk(t)) + front(s.x, t) * (0.75 + 0.25 * s.front) + 18 * press(t) * (0.6 + 0.4 * s.front) + 40 * (1 - s.front) * reinf(t);
    if (!CVB && !s.hero && HEROES.length) { const k0 = GHT() - 0.12 + 0.3 * (s.mix || 0), sk = easeOut(seg(t, k0, k0 + 0.55)) * (1 - 0.5 * ease(seg(t, E(7) + 0.8, E(7) + 3.4)));
      if (sk > 0) { const C = GHP(), dx = x - C[0], dy = y - C[1], d = Math.hypot(dx, dy) || 1, fo = clamp(1 - d / 230);
        if (fo > 0) { const m = (40 + 140 * Math.pow(gfr(s.ph * 13.7), 1.4)) * Math.pow(fo, 0.7) * sk; x += dx / d * m + Math.sin(s.ph * 5.1) * 18 * fo * sk; y += dy / d * m * 0.9; } } } }   // Ghatotkacha crashes in: Duryodhana's division is thrown apart
  else { if (s.pw) { const h = horn(t), k = clamp((1000 - s.y) / 200); y -= 62 * h * k * (0.6 + 0.4 * (s.mix || 0)); x -= s.pw * 10 * h * k; }   // the horns thrust forward
    y += -advP(t) + MST * (1 - mk(t)) - 40 * (1 - s.front) * reinf(t);
    if (!s.pw && !s.hero) { const ex = Math.abs(s.x - 540) - 150; if (ex > 0) x += Math.sign(s.x - 540) * (6 + 16 * (s.mix || 0)) * clamp(ex / 90) * ease(seg(t, STRIKE(), STRIKE() + 0.8)) * (1 - 0.6 * ease(seg(t, B(9), E(9)))); }
    if (!s.pw && !s.hero && s.y > 985) { const dd = clamp((s.y - 990) / 250), band = Math.floor(dd * 4), sx = Math.sign(s.x - 540), ex2 = clamp((Math.abs(s.x - 540) - 120) / 120);   // the Pandava body's rear regiments march up in waves into the fight
      const mv = ease(seg(t, STRIKE() + 0.2, STRIKE() + 2.2)) * (1 + 0.04 * Math.sin(t * 2.2 - dd * 5) * (band >= 0 ? 1 : 0)) * (1 - 0.35 * ease(seg(t, B(9), E(9)))); y -= (PBF + 45 * dd) * mv; x += sx * 22 * ex2 * mv; const rr = clamp((dd - 0.5) / 0.5) * WRAP(t); y += 60 * rr; x += sx * 40 * rr * ex2; } }
  if (w > 0 && s.front > 0.3) { const f = (s.front - 0.3) / 0.7 * w, mz = 0.55 + 0.45 * Math.sin(s.x * 0.021 + t * 0.35) * Math.sin(s.x * 0.007 - t * 0.2);
    y += (s.a === "K" ? 1 : -1) * (8 + 34 * Math.pow(s.mix || 0, 1.4) * mz) * f * (Math.abs(s.x - 540) < 120 ? 0.4 : 1); x += Math.sin(t * 2.4 + s.ph) * 1.3 * f; y += Math.cos(t * 2.1 + s.ph) * 1.3 * f; }
  return [x, y]; }
let FPT = null;
function faintK(s, t) { return 0; }
''')
RB("function assignDeaths()", "// heroes: path keys", r'''function assignDeaths() {
  const Z = [["K", 320, 480, MEET + 0.1, E(2), 0.35, 0.5], ["K", 600, 760, MEET + 0.1, E(2), 0.35, 0.5],          // the horn tips in the ocean
    ["K", 300, 540, BH0(), E(3) + 0.3, 0.55, 0.62],                                                             // Bhima's charge
    ["K", 600, 840, IR0(), E(4), 0.35, 0.5],                                                                    // Iravan
    ["K", 400, 680, GHT() - 0.1, E(7) + 0.6, 0.35, 0.95],                                                       // Ghatotkacha in Duryodhana's division
    ["P", 280, 380, STRIKE(), E(8), 0.3, 0.5], ["P", 700, 800, STRIKE(), E(8), 0.3, 0.5], ["P", 300, 780, STRIKE() + 1.2, E(8), 0.14, 0.6], ["P", 250, 830, BH8() + 1.2, E(8) + 0.5, 0.3, 0.55], ["K", 0, 330, BH8() + 1.2, E(8) + 0.5, 0.3, 0.55], ["K", 750, 1080, BH8() + 1.2, E(8) + 0.5, 0.3, 0.55], ["K", 420, 660, STRIKE() + 1, E(8), 0.2, 0.5],                        // the ocean's ends on the flanks
    ["K", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4], ["P", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4]];
  for (const s of SOL) { if (s.grp === 2 || s.kal) continue;
    for (const [a, x0, x1, t0, t1, ch, dep] of Z) { if (s.a !== a || s.x < x0 || s.x > x1) continue; const d = 1 - s.front; if (d > dep) continue;
      if (rnd() < ch * (1 - d / dep * 0.5)) { const dt = t0 + (d / dep) * (t1 - t0) * 0.85 + rnd() * 0.6; if (dt < s.dieT) s.dieT = dt; } } } }
function losses(t) { const k = ease(seg(t, MEET, E(8) + 0.5)); return [Math.round(lerp(0, 46800, Math.pow(k, 1.1)) / 10) * 10, Math.round(lerp(0, 28400, Math.pow(k, 0.9)) / 10) * 10]; }

''')
# ---- heroes
RB("let HEROES = [];", "// Kalinga elephant herd", r'''let HEROES = [];
function setupHeroes() {
  const hk = (a, p, pw = 0) => t => solPos({ hero: 1, x: p[0], y: p[1], a, grp: 1, front: 0, ph: 0, wing: 0, mix: 0.5, pw }, t);
  const D = [ // id, army, kind, name, place, label side, size, roster, horn
    ["bhishma", "K", "chariot", "भीष्म", [540, 470], [1, -1], 1.25, 1],
    ["duryo", "K", "chariot", "दुर्योधन", [540, 590], [1, -1], 1.1],
    ["shakuni", "K", "chariot", "शकुनि", [770, 620], [1, -1], 1.05],
    ["alamb", "K", "chariot", "अलंबुष", [600, 630], [1, -1]],
    ["bhima", "P", "chariot", "भीम", [HT(-1)[0] + 8, HT(-1)[1] + 34], [-1, 1], 1.15, 1, -1],
    ["satyaki", "P", "chariot", "सात्यकि", [HT(1)[0] - 8, HT(1)[1] + 34], [1, 1], 1.05, 1, 1],
    ["yudhi", "P", "chariot", "युधिष्ठिर", [540, 1170], [1, 1], 1, 1],
    ["arjuna", "P", "chariot", "अर्जुन", [610, 1100], [1, 1], 1.15],
    ["iravan", "P", "chariot", "इरावान", [690, 1040], [1, 1]],
    ["ghat", "P", "chariot", "घटोत्कच", [430, 1060], [-1, 1], 1.1]];
  const F = {}; for (const d of D) F[d[0]] = hk(d[1], d[4], d[8] || 0);
  const mid = (a, b, f = 0.5) => t => { const p = F[a](t), q = F[b](t); return [lerp(p[0], q[0], f), lerp(p[1], q[1], f)]; };
  const go = (id, M, t0, t1, t2, t3, dx, dy) => t => { const p = F[id](t), m = M(t), o = ease(seg(t, t0(), t1())) * (1 - ease(seg(t, t2(), t3()))); return [lerp(p[0], m[0] + dx, o), lerp(p[1], m[1] + dy, o)]; };
  const MI = mid("shakuni", "iravan", 0.6), c = x => () => x;
  const MOVE = {
    bhima: go("bhima", t => { const p = F.bhima(t); return [p[0] + 20, p[1] - 105]; }, () => BH0() - 0.35, () => BRO(3), () => E(3) + 0.3, () => E(3) + 1.3, 0, 0),
    iravan: go("iravan", MI, () => B(4) - 0.4, () => IR0() + 0.2, c(1e9), c(1e9), 0, 52),
    shakuni: go("shakuni", MI, () => B(4) - 0.4, () => SHK(0), () => E(4) + 0.2, () => E(4) + 1.2, 10, -70),
    alamb: go("alamb", MI, () => ALB() - 0.2, () => E(5) + 0.3, () => E(6) + 0.6, () => E(6) + 1.6, -10, -58),
    ghat: go("ghat", t => F.duryo(t), () => ROAR() + 0.1, () => GHT(), () => E(7) + 0.6, () => E(7) + 1.6, 0, 60) };
  const sp = (a, b) => t => t > a() && t < b();
  const SHOW = { bhishma: t => !CV && t > WD(0, 4) - 0.2 && t < E(0) + 0.2,
    bhima: t => CV || sp(() => WD(1, 10) - 0.2, () => E(2) + 0.3)(t) || sp(() => B(3) - 0.3, () => E(3) + 0.3)(t), satyaki: t => CV || sp(() => WD(1, 13) - 0.2, () => E(2) + 0.3)(t),
    yudhi: sp(() => B(1) - 0.2, () => E(1) + 0.2), shakuni: sp(() => B(4) - 0.3, () => E(4) + 0.3), iravan: sp(() => B(4) - 0.3, () => E(6) + 0.3),
    duryo: t => (t > WD(0, 4) - 0.2 && t < E(1) + 0.3) || sp(() => B(5) - 0.3, () => E(5) + 0.3)(t) || sp(() => B(7) - 0.3, () => E(7) + 0.3)(t), alamb: sp(() => B(5) - 0.2, () => E(6) + 0.3),
    ghat: sp(() => B(7) - 0.3, () => E(7) + 0.3), arjuna: t => sp(() => B(8) - 0.3, () => E(8) + 0.2)(t) || t > KRI() - 0.2 };
  HEROES = D.map(d => ({ id: d[0], a: d[1], kind: d[2], nm: d[3], lab: d[5], big: d[6] || 1, ros: d[7] || 0, at: MOVE[d[0]] || F[d[0]], home: F[d[0]], show: SHOW[d[0]] || (t => false),
    faint: null, dieT: d[0] === "iravan" ? (() => CUT()) : null }));
  ARENAS = () => [[MI, B(4) - 0.3, IR0() + 0.2, E(6), E(6) + 1.0, 125]];
}
''')
R("rr = ROSTER(t);", "rr = ROSTER(t) * (h.ros ? 1 : 0); if (!h.ros && !(dead && t < dT + 2.5) && !(h.show(t - 0.6) || h.show(t) || h.show(t + 0.6))) continue;")
R("const ROSTER = t => COVER ? 1 : clamp((t - B(1) - 0.2) / 0.3) * clamp((E(1) + 0.3 - t) / 0.4);", "const ROSTER = t => COVER ? 1 : clamp((t - B(1) - 0.2) / 0.3) * clamp((E(1) + 0.6 - t) / 0.4);")
# ---- camera: wide from frame 1, both full armies marching in; then gentle glides to each beat (z <= 0.76)
i = s.index("  const K = [[0, [540, 800, 0.64]]"); j = s.index("\n", i)
s = s[:i] + ("  const K = [[0, [540, 820, 0.62]], [MEET + 0.2, [540, 820, 0.66]], [B(2), [540, 820, 0.68]], [E(2) + 0.2, [540, 820, 0.7]], [B(3) + 0.3, [450, 820, 0.76]], [E(3), [450, 820, 0.76]],"
  " [B(4) + 0.3, [640, 790, 0.76]], [E(6), [640, 790, 0.76]], [B(7) + 0.3, [520, 820, 0.74]], [E(7), [520, 820, 0.74]], [B(8) + 0.3, [570, 880, 0.74]], [KRI() - 0.2, [560, 900, 0.72]], [KRI() + 1.2, [590, 1030, 0.84]], [DURATION + 1, [590, 1030, 0.86]]];") + s[j:]
i = s.index("for (const [h0, amp] of ["); j = s.index("]) {", i)
s = s[:i] + "for (const [h0, amp] of [[MEET, 7], [STRIKE(), 11], [BH8(), 8], ...[0, 1, 2, 3, 4, 5, 6].map(k => [BRO(k), 4]), [SHK(4), 5], [GAR(), 5], [CUT(), 10], [ROAR(), 5], [GHT(), 10]" + s[j:]
R('    if (t < s.dieT) { const fz = faintK(s, t); if (fz > 0) { rx = (s.ph > 3.5 ? 1 : -1) * 1.45 * fz; lift = 0; } }\n', '')
# ---- arrows
RB("  const HB = id => HEROES.find(h => h.id === id).at(t);\n  const volley", "function ring(", r'''  const HB = id => HEROES.find(h => h.id === id).at(t);
  const volley = (A, T, t0, t1, n, sp, col, lw, arc = 100) => { if (t < t0 || t > t1) return; const w = clamp((t - t0) / 0.2) * clamp((t1 - t) / 0.3);
    for (let i = 0; i < n; i++) { const Q = ARW[i % ARW.length], a = Q[0], c = Q[2], d = Q[3]; const p = (t * (1.4 + c * 0.6) + d) % 1, an = a * Math.PI * 2;
      streak(A[0] + (c - 0.5) * 40, A[1] - 10, T[0] + Math.cos(an) * sp, T[1] + Math.sin(an) * sp * 0.8, p, arc, `rgba(${col},${0.95 * w})`, lw); } };
  if (!CV && !CVB) {
    volley(HB("iravan"), HB("shakuni"), IR0(), E(4) + 0.2, 30, 60, "170,255,240", 2.4, 60);
    volley(HB("alamb"), HB("iravan"), B(6), NAGA() + 0.3, 20, 24, "255,190,150", 2.2, 50); }
}
''')
i = s.index('  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring('); j = s.index("\n", i); j = s.index("\n", j + 1)
s = s[:i] + '''  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring(...HB("bhishma"), t, WD(0, 4), "255,230,170", 2); ring(...HB("bhima"), t, WD(1, 10), "200,255,245", 2); ring(...HB("satyaki"), t, WD(1, 13), "200,255,245", 2);
    ring(...HB("bhima"), t, BH8(), "255,236,170", 3); ring(...HB("iravan"), t, SHK(4), "200,255,245", 2); ring(...HB("duryo"), t, ALB(), "255,150,120", 2); ring(...HB("ghat"), t, ROAR(), "200,255,245", 3);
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
// gold only on the two horn tips, during the march, the collision and the strike
function edgeAl(t) { return (CV || CVB) ? 0 : 0.9 * clamp(t / 0.3) * (1 - ease(seg(t, STRIKE() + 1.0, STRIKE() + 1.6))); }
function tipLines(t) { const al = edgeAl(t); if (al <= 0) return;
  for (const sd of [-1, 1]) { const H = hornPoly(sd), n = H.length / 2, P = []; for (let i = Math.floor(n * 0.62); i < n; i++) P.push(H[i]); for (let i = n; i < Math.ceil(n * 1.38); i++) P.push(H[i]);
    goldLine(P.map(([x, y]) => { const [wx, wy] = solPos({ hero: 1, x, y, a: "P", grp: 1, front: 1, ph: 0, mix: 0.5, pw: sd }, t); return PJ(wx, wy, 16); }), al, 0, Math.max(0, 1 - Math.abs(t - STRIKE()) / 0.6)); } }
function crocEyes(t) {}
const _R = new THREE.Vector3();
function srcSand(t) { if (CV || CVB || COVER) return;
  g.save(); g.globalAlpha = 1 - ease(seg(t, WD(9, 3) - 0.6, WD(9, 3) - 0.1)); g.setTransform(1, 0, 0, 1, 1030, 468); g.textAlign = "right"; g.textBaseline = "top";
  const L = [['800 44px "Baloo 2"', "स्रोत: महाभारत, भीष्म पर्व"], ['800 40px "Baloo 2"', "(दिन 7)"]]; let y = 0;
  for (const [f, tx] of L) { g.font = f; g.lineJoin = "round"; g.lineWidth = 7; g.strokeStyle = "rgba(30,16,4,.7)"; g.strokeText(tx, 0, y); g.fillStyle = "rgba(30,16,4,.5)"; g.fillText(tx, 2.5, y + 3); g.fillStyle = "#fff"; g.fillText(tx, 0, y); y += parseInt(f.split(" ")[1]) + 6; } g.restore(); }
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
function hornImpacts(t, t0, pw) { for (const sd of [-1, 1]) impact(t, t0, pw, wingPt(sd, t0)); }
function puff(wx, wy, age, life, R0, col, a0) { if (age < 0 || age > life) return; const [sx, sy, k] = PJ(wx, wy, 6), u = age / life, r = (R0 + R0 * 1.6 * u) * k, al = a0 * (1 - u) * Math.min(1, age / 0.2);
  const gr = g.createRadialGradient(sx, sy, 0, sx, sy, r); gr.addColorStop(0, `rgba(${col},${al})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill(); }
// a counter of fallen brothers: markers in an arc that are crossed out one by one
function brothers(t, id, n, TK, t0, t1, lab, sx0, col) { if (CV || CVB) return; if (t < t0 || t > t1) return; const S = HEROES.find(h => h.id === id).at(t), al = clamp((t - t0) / 0.3) * clamp((t1 - t) / 0.5);
  g.save(); g.globalAlpha = al;
  for (let k = 0; k < n; k++) { const a = Math.PI * (1.2 + (k + 0.5) / n * 0.6), x = S[0] + Math.cos(a) * 110, y = S[1] + Math.sin(a) * 80 - 20, [sx, sy, kk] = PJ(x, y, 14), T = TK(k);
    if (t < T) { g.fillStyle = "rgba(40,10,6,.9)"; g.strokeStyle = "#ff8a6a"; g.lineWidth = 2.6; g.beginPath(); g.arc(sx, sy, 13 * kk, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#ffe4da"; g.beginPath(); g.arc(sx, sy, 4.5 * kk, 0, 7); g.fill(); }
    else { const u = Math.min(1, (t - T) / 0.7); if (u < 1) { g.strokeStyle = `rgba(255,220,140,${1 - u})`; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, (10 + 36 * u) * kk, 0, 7); g.stroke(); }
      g.globalAlpha = al * 0.75; g.strokeStyle = "#ffdfcc"; g.lineWidth = 3.4; const q = 8 * kk; g.beginPath(); g.moveTo(sx - q, sy - q); g.lineTo(sx + q, sy + q); g.moveTo(sx + q, sy - q); g.lineTo(sx - q, sy + q); g.stroke(); g.globalAlpha = al; } }
  const m = [...Array(n).keys()].filter(k => t >= TK(k)).length; if (m > 0) { const pp = 1 + 0.9 * (1 - easeOut(clamp((t - TK(m - 1)) / 0.16))); g.translate(sx0, 560); g.textAlign = "center";
    g.font = '800 34px "Baloo 2"'; g.lineWidth = 8; g.strokeStyle = "#000"; g.strokeText(lab, 0, -100); g.fillStyle = "#fff"; g.fillText(lab, 0, -100);
    g.scale(pp, pp); g.font = '800 120px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#5a0a06"; g.strokeText(`${m} / ${n}`, 0, 30); g.fillStyle = col; g.fillText(`${m} / ${n}`, 0, 30); }
  g.restore(); }
// Garuda (eagle) outline from Day 2
const GA = (() => { const R = [[0, 236], [14, 222], [24, 196], [40, 176], [46, 150], [36, 124], [30, 108], [70, 96], [170, 118], [280, 110], [370, 80], [440, 30], [472, -10], [430, -2], [456, -46], [410, -30], [424, -76], [378, -54], [384, -96], [330, -70], [250, -70], [160, -60], [90, -40], [56, -70], [70, -150], [92, -212], [50, -196], [34, -234], [0, -216]];
  return [...R, ...R.slice(1, -1).reverse().map(([x, y]) => [-x, y])]; })();
// Iravan takes a serpent form (a glowing teal serpent coiling round him); Alambusha becomes Garuda (a gold eagle) that swoops on it; Iravan falls
function naga8(t) { if (CV || CVB) return; const t0 = NAGA() - 0.1, t1 = CUT() + 1.3; if (t < t0 || t > t1) return; const I = HEROES.find(h => h.id === "iravan").at(Math.min(t, CUT())), A = HEROES.find(h => h.id === "alamb").at(t);
  const gk = ease(seg(t, GAR() - 0.1, GAR() + 0.35)), dive = ease(seg(t, WD(6, 7), WD(6, 9))), eat = ease(seg(t, WD(6, 8), WD(6, 10)));
  // the serpent
  const grow = easeOut(clamp((t - t0) / 0.7)) * (1 - eat); if (grow > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; g.lineJoin = "round"; const P = [];
    for (let j = 0; j <= 60 * grow; j++) { const u = j / 60, a = u * Math.PI * 3.2 + t * 2.4, r = 70 + 40 * u; P.push(PJ(I[0] + Math.cos(a) * r, I[1] - 10 + Math.sin(a) * r * 0.7, 18 + 40 * Math.sin(u * Math.PI))); }
    for (const [lw, col, bl] of [[22, "rgba(60,220,190,.28)", 26], [10, "rgba(120,255,225,.85)", 14], [3, "#eafffb", 0]]) { g.shadowBlur = bl; g.shadowColor = "#3fe"; g.strokeStyle = col; g.lineWidth = lw * P[0][2]; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
    const Hd = P[P.length - 1]; g.fillStyle = "#eafffb"; g.beginPath(); g.arc(Hd[0], Hd[1], 11 * Hd[2], 0, 7); g.fill(); g.restore(); pop("नाग", I, NAGA(), GAR() + 0.2, "#aef7ea", 48, "left", 110, -40); }
  // Garuda
  if (gk > 0 && t < CUT() + 0.4) { const sx0 = lerp(A[0], I[0], dive), sy0 = lerp(A[1] - 60, I[1] - 20, dive), [sx, sy, k] = PJ(sx0, sy0, 70 - 40 * dive), sc = k * (0.52 + 0.1 * dive) * gk, fo = clamp((CUT() + 0.4 - t) / 0.4);
    g.save(); g.globalAlpha = fo; g.translate(sx, sy); g.rotate(Math.PI); g.scale(sc, sc * 0.9); g.lineJoin = "round";
    for (const [lw, col, bl] of [[18, "rgba(255,190,60,.35)", 26], [8, "rgba(255,214,90,.95)", 14], [3, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw / sc * 0.5; g.beginPath(); GA.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.stroke(); }
    g.fillStyle = "rgba(255,200,80,.18)"; g.fill(); g.restore(); pop("गरुड़", A, GAR() + 0.05, WD(6, 9), "#ffd75a", 48, "left", 90, -70); }
  if (t >= CUT()) { flash(CUT(), "200,20,10", 0.38); burst(I, CUT(), "200,60,40", 200); pop("इरावान वीरगति", I, CUT() + 0.05, t1, "#ffb4a0", 44, "left", 60, -70); } }
// Ghatotkacha's roar, then his charge into Duryodhana's division
function ghat8(t) { if (CV || CVB) return; const G = HEROES.find(h => h.id === "ghat");
  wave(t, ROAR(), G.at(ROAR()), "150,255,230", 300, "गर्जना!");
  if (t > ROAR() && t < GHT() + 0.2) { const p = G.at(t), q = G.at(Math.max(ROAR(), t - 0.35)); g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; const A = PJ(q[0], q[1], 14), B2 = PJ(p[0], p[1], 14);
    g.strokeStyle = "rgba(120,255,225,.5)"; g.lineWidth = 26 * B2[2]; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B2[0], B2[1]); g.stroke(); g.restore(); }
  impact(t, GHT(), 0.9, GHP());
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, C = GHP(); puff(C[0] + Math.cos(a) * (60 + 60 * gfr(i)), C[1] + Math.sin(a) * 50, t - GHT() - gfr(i * 2.9) * 0.2, 1.5, 36, "215,180,130", 0.42); } }
// Bhishma's aimed volley: every arrow hits a real soldier in the horns, who falls
const BWAVES = () => [WD(1, 10) - 0.15, WD(1, 13) - 0.15, WD(2, 1) - 0.1], NBV = 230; let BVT = null, BRK = null;
function bvInit() { if (BVT) return; const W = BWAVES(), C = SOL.filter(s => s.a === "P" && s.pw && !s.hero && s.dieT > W[0] + 0.6);
  for (let i = C.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [C[i], C[j]] = [C[j], C[i]]; }
  BVT = []; for (let i = 0; i < NBV && i < C.length; i++) { const t0 = W[i % 3] + (i / NBV) * 0.5, T = t0 + 0.8 + rnd() * 0.15; C[i].dieT = Math.min(C[i].dieT, T); BVT.push([C[i], t0, T, rnd()]); }
  BRK = []; const Bh = HEROES.find(h => h.id === "bhima");
  for (let k = 0; k < 8; k++) { const T = BRO(k), S = Bh.at(T), a = Math.PI * (1.2 + (k + 0.5) / 8 * 0.6), P = [S[0] + Math.cos(a) * 110, S[1] + Math.sin(a) * 80 - 20]; BRK.push([P, T]);
    for (const s of SOL) { if (s.a !== "K" || s.hero || s.dieT < T) continue; const q = solPos(s, T), dx = q[0] - P[0], dy = q[1] - P[1], d = Math.hypot(dx, dy); if (d > 78 || rnd() > 0.8) continue;
      s.dieT = T + d / 78 * 0.12; s.kbx = dx / (d + 1) * (34 - d * 0.2); s.kby = dy / (d + 1) * (34 - d * 0.2); s.kbh = 9; } } }
function bhishma8(t) { if (CV || CVB) return; bvInit(); const W = BWAVES(); if (t < W[0] - 0.4 || t > STRIKE()) return; const A = HEROES.find(h => h.id === "bhishma").at(t);
  const dk = ease(seg(t, W[0] - 0.4, W[0])) * (1 - ease(seg(t, STRIKE() - 0.5, STRIKE() - 0.1))); g.fillStyle = `rgba(14,8,4,${0.3 * dk})`; g.fillRect(0, 0, 1080, 1920);
  { const [gx, gy, gk] = PJ(A[0], A[1], 1); g.save(); g.translate(gx, gy); g.scale(gk, gk * SQ); heroLight(0, 0, "255,210,120", dk * 0.75, 0, t, 0.85 + 0.08 * Math.sin(t * 9)); g.restore(); }
  g.lineCap = "round";
  for (const [s, t0, T, c] of BVT) { const p = (t - t0) / (T - t0), [tx, ty] = solPos(s, T);
    if (p > 0 && p < 1) { const x0 = A[0] + (c - 0.5) * 30, y0 = A[1] + 10; streak(x0, y0, tx, ty, p, 130, "rgba(255,190,90,.3)", 9); streak(x0, y0, tx, ty, p, 130, "rgba(255,248,225,.98)", 3); }
    else if (p >= 1 && t - T < 0.5) { const u = (t - T) / 0.5, [sx, sy, k] = PJ(tx, ty, 6); g.fillStyle = `rgba(255,220,150,${0.55 * (1 - u)})`; g.beginPath(); g.arc(sx, sy, (3 + 10 * u) * k, 0, 7); g.fill(); } }
  for (const w of W) ring(A[0], A[1], t, w, "255,226,160", 1); }
function bhimaMace(t) { if (CV || CVB) return; bvInit(); const Bh = HEROES.find(h => h.id === "bhima");
  for (const [P, T] of BRK) { const u = (t - T) / 0.7; if (u < -0.15 || u > 1.6) continue;
    if (u < 0) { const S = Bh.at(t), A = PJ(S[0], S[1], 14), B2 = PJ(P[0], P[1], 14); g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; g.strokeStyle = "rgba(255,220,120,.7)"; g.lineWidth = 14 * A[2]; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B2[0], B2[1]); g.stroke(); g.restore(); }
    if (u >= 0 && u < 1) { const [sx, sy, k] = PJ(P[0], P[1], 4); g.save(); g.globalCompositeOperation = "lighter";
      const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 70 * k); gr.addColorStop(0, `rgba(255,240,190,${0.9 * (1 - u)})`); gr.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 70 * k, 0, 7); g.fill();
      for (const [r, lw] of [[20 + 110 * easeOut(u), 7], [10 + 70 * easeOut(u), 3]]) { g.strokeStyle = `rgba(255,226,150,${1 - u})`; g.lineWidth = lw * k; g.beginPath(); g.ellipse(sx, sy, r * k, r * k * SQ, 0, 0, 7); g.stroke(); } g.restore(); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; puff(P[0] + Math.cos(a) * (30 + 30 * gfr(i + T)), P[1] + Math.sin(a) * 24, t - T - gfr(i * 2.9 + T) * 0.15, 1.2, 30, "215,180,130", 0.45); } }
  const dk = ease(seg(t, BH0() - 0.2, BH0() + 0.2)) * (1 - ease(seg(t, E(3) + 0.2, E(3) + 0.7))); if (dk > 0) { const S = Bh.at(t), [gx, gy, gk] = PJ(S[0], S[1], 1); g.save(); g.translate(gx, gy); g.scale(gk, gk * SQ); heroLight(0, 0, "255,214,120", dk * 0.9, 0, t, 0.95 + 0.1 * Math.sin(t * 11)); g.restore(); } }
function krCover(t) { const A = HEROES.find(h => h.id === "arjuna").at(t), [ax, ay, ak] = PJ(A[0], A[1], 2); g.save(); g.translate(ax, ay); g.scale(ak * 1.25, ak * 1.25 * SQ); g.rotate(0.3);
  const gr = g.createRadialGradient(0, 0, 20, 0, 0, 190); gr.addColorStop(0, "rgba(255,220,120,.55)"); gr.addColorStop(1, "rgba(255,200,80,0)"); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 190, 0, 7); g.fill();
  const P = new Path2D(); for (const r of [120, 82]) { P.moveTo(r, 0); P.arc(0, 0, r, 0, Math.PI * 2); } for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; P.moveTo(Math.cos(a) * 88, Math.sin(a) * 88); P.lineTo(Math.cos(a) * 114, Math.sin(a) * 114); }
  for (const [lw, col, bl] of [[16, "rgba(255,190,60,.35)", 24], [7, "rgba(255,214,90,.95)", 12], [2.6, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.stroke(P); } g.restore();
  g.save(); g.font = '800 40px "Baloo 2"'; g.textAlign = "left"; g.textBaseline = "middle"; const tx = ax + 150 * ak, ty = ay - 10, w = g.measureText("सारथी कृष्ण").width;
  g.fillStyle = "rgba(20,10,4,.85)"; g.beginPath(); g.roundRect(tx - 14, ty - 30, w + 28, 60, 12); g.fill(); g.strokeStyle = "#ffd23a"; g.lineWidth = 3; g.stroke(); g.fillStyle = "#ffe08a"; g.fillText("सारथी कृष्ण", tx, ty + 2); g.restore(); }
function craneGlow(t) { t_ = t; if (CVB && Q.get("cvt") === "4") krCover(t); if (Q.has("noov")) return; bhishma8(t); bhimaMace(t); if (!CV && !CVB) { hornImpacts(t, MEET, 0.85); hornImpacts(t, STRIKE(), 0.7); } tipLines(t); naga8(t); ghat8(t); if (CV || CVB) return;
  const H = id => HEROES.find(h => h.id === id), at = (id, tt) => H(id).at(tt ?? t);
  brothers(t, "bhima", 8, BRO, B(3) - 0.1, E(3) + 0.9, "दुर्योधन के भाई", 440, "#ffd23a"); flash(BH8(), "255,220,150", 0.2);
  brothers(t, "iravan", 5, SHK, B(4) - 0.1, E(4) + 0.8, "शकुनि के भाई", 440, "#aef7ea");
  // Arjuna's grief: the field darkens to a cold blue, a soft light on him
  { const dk = ease(seg(t, B(8) - 0.2, B(8) + 0.4)) * (1 - ease(seg(t, E(8) + 0.2, E(8) + 0.8))); if (dk > 0) { const A = at("arjuna"), [sx, sy, k] = PJ(A[0], A[1], 2), gr = g.createRadialGradient(sx, sy, 90 * k, sx, sy, 900);
      gr.addColorStop(0, "rgba(10,20,40,0)"); gr.addColorStop(0.35, `rgba(10,20,44,${0.45 * dk})`); gr.addColorStop(1, `rgba(4,8,20,${0.72 * dk})`); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); pop("शोक", A, ARJ8() + 0.1, E(8) + 0.4, "#c8dcff", 44, "left", 70, -10); } }
  // tomorrow: the camera rises over the Pandavas, Arjuna's chariot (Krishna its charioteer) in a gold light
  const t0 = KRI() + 0.1, k = ease(seg(t, t0, t0 + 1.4)), dk = seg(t, t0 - 0.4, t0 + 0.3); if (dk <= 0) return;
  const gr = g.createLinearGradient(0, 400, 0, 1500); gr.addColorStop(0, "rgba(8,4,2,0)"); gr.addColorStop(0.2, `rgba(8,4,2,${0.5 * dk})`); gr.addColorStop(1, `rgba(8,4,2,${0.65 * dk})`); g.fillStyle = gr; g.fillRect(0, 400, 1080, 1100);
  const A = at("arjuna"), [ax, ay, ak] = PJ(A[0], A[1], 2); g.save(); g.translate(ax, ay); g.scale(ak, ak * SQ); g.rotate(t * 0.2); g.setLineDash([3000 * k, 99999]);
  const P = new Path2D(); for (const r of [120, 82]) { P.moveTo(r, 0); P.arc(0, 0, r, 0, Math.PI * 2); } for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; P.moveTo(Math.cos(a) * 88, Math.sin(a) * 88); P.lineTo(Math.cos(a) * 114, Math.sin(a) * 114); }
  for (const [lw, col, bl] of [[16, "rgba(255,190,60,.35)", 24], [7, "rgba(255,214,90,.95)", 12], [2.6, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.stroke(P); } g.restore();
  pop("सारथी कृष्ण", A, KRI() + 0.3, DURATION + 1, "#ffe08a", 40, "left", 140, 10);
  const q = clamp((t - WD(9, 5) + 0.1) / 0.25); if (q > 0) { g.save(); g.globalAlpha = q; g.translate(540, 600); const sc = 1 + 1.2 * (1 - easeOut(clamp((t - WD(9, 5) + 0.1) / 0.18))); g.scale(sc, sc); g.textAlign = "center";
    g.font = '800 40px "Baloo 2"'; g.lineWidth = 9; g.strokeStyle = "#000"; g.strokeText("कल · नौवाँ दिन", 0, -62); g.fillStyle = "#ffd23a"; g.fillText("कल · नौवाँ दिन", 0, -62);
    g.font = '800 78px "Baloo 2"'; g.lineWidth = 13; g.strokeStyle = "#5a0a06"; g.strokeText("कृष्ण तोड़ेंगे प्रतिज्ञा?", 0, 26); g.fillStyle = "#fff"; g.fillText("कृष्ण तोड़ेंगे प्रतिज्ञा?", 0, 26); g.restore(); } }
function big(txt, t0, t1, col) { const t = t_, la = clamp((t - t0 + 0.05) / 0.15) * clamp((t1 - t) / 0.3); if (la <= 0) return; const pp = 1 + 1.0 * (1 - easeOut(clamp((t - t0 + 0.05) / 0.16)));
  g.save(); g.globalAlpha = la; g.translate(540, 680); g.scale(pp, pp); g.textAlign = "center"; g.font = '800 96px "Baloo 2"'; g.lineWidth = 14; g.lineJoin = "round"; g.strokeStyle = "#1a0a04"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
const lerp2 = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
''')
R("const SLOWT = () => [FAINT(), BREAK(), HIT()];", "const SLOWT = () => [BH8(), CUT(), GHT()];")
# fallen soldiers: thrown back, a small hop, then flat on the ground
R("rx = (s.ph > 3.5 ? 1 : -1) * 1.5 * f; yaw += s.ph - 3.5;", 'rx = 0; { const u = clamp((t - s.dieT) / 0.5), kb = easeOut(u); x += (s.kbx || 0) * kb; y += (s.kby ?? (s.a === "K" ? -9 : 9)) * kb; lift += (s.kbh || 3) * Math.sin(Math.PI * u); rx = (s.ph > 3.5 ? 1 : -1) * 1.57 * easeOut(clamp((t - s.dieT) / 0.42)); } yaw += s.ph - 3.5;')
R('armyTag(A[0], A[1], "कौरव सेना", "क्रौंच व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "मकर व्यूह", ARMY.P.ui, tp); }',
  'armyTag(A[0], A[1], "कौरव सेना", "सागर व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "श्रृंगाटक व्यूह", ARMY.P.ui, tp); }')
R("const A = PJ(540, 330 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1150 - advP(t) + MST * (1 - mk(t)), 20);", "const A = PJ(540, 335 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1300 - advP(t) + MST * (1 - mk(t)), 20);")
R("const tp = COVER ? 1 : clamp((t - WD(0, 9)) / 0.25) * clamp((E(1) + 0.5 - t) / 0.4), tk = COVER ? 1 : clamp((t - B(1) - 0.1) / 0.25)",
  "const tk = COVER ? 1 : clamp((t - WD(0, 7)) / 0.25) * clamp((E(1) + 0.5 - t) / 0.4), tp = COVER ? 1 : clamp((t - B(1) - 0.1) / 0.25)")
# cover text
R('<div class="tag">महाभारत · छठा दिन</div>', '<div class="tag">महाभारत · आठवाँ दिन</div>')
R('id="cvl1">अकेले कौरव सेना', 'id="cvl1">एक हमला,')
R('id="cvl2">में घुसे भीम!', 'id="cvl2">आठ भाई ढेर!')
R('<div class="red">मकर vs क्रौंच 😳', '<div class="red">सागर vs श्रृंगाटक 😳')
R("<b>कौरव</b> &nbsp;क्रौंच व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;मकर व्यूह", "<b>कौरव</b> &nbsp;सागर व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;श्रृंगाटक व्यूह")
i = s.index('<script>{ const T = { 3: ['); j = s.index("</script>", i) + len("</script>")
s = s[:i] + s[j:]
s = s.replace("(दिन 7)", "(दिन 8)")
s = s.replace("</body>", '<script>{ const T = { 3: ["अर्जुन का बेटा नाग,", "राक्षस बना गरुड़!", "इरावान vs अलंबुष 😳"], 4: ["कल कृष्ण तोड़ेंगे", "अपनी ही प्रतिज्ञा?", "शस्त्र न उठाने का वचन 😳"] }[new URLSearchParams(location.search).get("cvt")]; if (T) addEventListener("DOMContentLoaded", () => { document.getElementById("cvl1").textContent = T[0]; document.getElementById("cvl2").textContent = T[1]; document.querySelector("#cv .red").textContent = T[2]; }); }</script></body>', 1)
open("mahabharata-day8-3d.html", "w").write(s)
print("ok")

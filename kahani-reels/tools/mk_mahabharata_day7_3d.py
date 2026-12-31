# Mahabharata Day 7 (3D war-camera, built on the Day 6 page): Bhishma's Mandala (a round array: an outer ring, a hub and
# spokes, with elephant groups on the ring, each with seven chariots) vs the Pandava Vajra (Indra's thunderbolt: a long
# central prong, two curved side prongs, a round grip). The ring turns slowly as it marches; the Vajra's tip drives into
# it at 2.6 s and the side prongs slam into the ring's flanks on "टकराया" and stay there. Then: Arjuna's arrow storm,
# Satyaki burns Alambusha's illusion with Indra's weapon, Iravan beats Vinda and Anuvinda, Drona kills Shankha (Virata
# reaches him), Nakula-Sahadeva knock out their uncle Shalya, Kripa and Chekitana both faint; teaser for Day 8 (Arjuna).
# Run from kahani-reels/: python3 tools/mk_mahabharata_day7_3d.py   (needs mahabharata-day6-3d.html)
s = open("mahabharata-day6-3d.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
def RB(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]

R("Mahabharata Day 6 (Makara vs Krauncha)", "Mahabharata Day 7 (Mandala vs Vajra)")
R('<div id="day">छठा दिन</div>', '<div id="day">सातवाँ दिन</div>')
R('<div id="dn">दिन 6 / 18</div>', '<div id="dn">दिन 7 / 18</div>')
R('<div class="num" id="nk">21,50,500</div>', '<div class="num" id="nk">21,02,700</div>')
R('<div class="num" id="np">13,71,900</div>', '<div class="num" id="np">13,42,300</div>')
R("fmtIN(2150500 - lk - yv)", "fmtIN(2102700 - lk - yv)"); R("fmtIN(1371900 - lp + yv)", "fmtIN(1342300 - lp + yv)")
RB("const TITLES = [", "const CON = ", '''const TITLES = ["भीष्म का मंडल व्यूह", "पांडवों का वज्र व्यूह", "वज्र vs मंडल", "अर्जुन की बाण वर्षा", "सात्यकि vs अलंबुष",
  "इरावान vs विंद-अनुविंद", "द्रोण vs शंख", "नकुल-सहदेव vs मामा शल्य", "कृपाचार्य vs चेकितान", "कल · आठवाँ दिन"];
''')
R('fetch(Q.get("vo") || "voiceover/day6-3d/day6-timeline.json")', 'fetch(Q.get("vo") || "voiceover/day7-3d/day7-timeline.json")')
R('fetch("voiceover/day6-3d/day6-timeline.json")', 'fetch("voiceover/day7-3d/day7-timeline.json")')

# ---- formations
RB("const VY = true;", "window.COUNTS", r'''const VY = true;
const MC = [540, 500], MRO = 272, MRI = 210, MR2O = 168, MR2I = 118, ERR = 241;   // Mandala: outer ring, middle ring, hub; elephants on the outer ring
const ELEA = Array.from({ length: 8 }, (_, i) => i / 8 * Math.PI * 2 + Math.PI / 8);   // elephant groups round the ring
let KFR = [], PFR = [];
const KWAVE = x => KFR[clamp((x + 40) >> 3, 0, 150)] || 740;
{ SOL.length = 0;
  const wmask = draw => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const m = c.getContext("2d"); m.translate(60, -200); m.fillStyle = "#fff"; m.strokeStyle = "#fff"; m.lineJoin = "round"; draw(m); return m.getImageData(0, 0, 1200, 1200).data; };
  const inW = (M, x, y) => { const ix = Math.round(x + 60), iy = Math.round(y - 200); return ix >= 0 && iy >= 0 && ix < 1200 && iy < 1200 && M[(iy * 1200 + ix) * 4] > 128; };
  const poly = (m, P, mir) => { m.beginPath(); P.forEach(([x, y], i) => { const X = mir ? 1080 - x : x; i ? m.lineTo(X, y) : m.moveTo(X, y); }); m.closePath(); m.fill(); };
  // Mandala: ring + hub + 6 spokes
  const MK = wmask(m => { const ann = (a, b) => { m.beginPath(); m.arc(MC[0], MC[1], a, 0, 7); m.arc(MC[0], MC[1], b, 0, 7, true); m.fill(); };
    ann(MRO, MRI); ann(MR2O, MR2I); m.beginPath(); m.arc(MC[0], MC[1], 58, 0, 7); m.fill(); m.strokeStyle = "#fff";
    m.lineWidth = 26; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; m.beginPath(); m.moveTo(MC[0] + Math.cos(a) * 52, MC[1] + Math.sin(a) * 52); m.lineTo(MC[0] + Math.cos(a) * (MR2I + 4), MC[1] + Math.sin(a) * (MR2I + 4)); m.stroke(); }
    m.lineWidth = 20; for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * Math.PI * 2; m.beginPath(); m.moveTo(MC[0] + Math.cos(a) * (MR2O - 4), MC[1] + Math.sin(a) * (MR2O - 4)); m.lineTo(MC[0] + Math.cos(a) * (MRI + 4), MC[1] + Math.sin(a) * (MRI + 4)); m.stroke(); } });
  // Vajra (tip up): central prong, two curved side prongs, upper head, grip, lower head with small prongs
  // a real vajra: each head is a closed bud of curved prongs that bulge out and meet at the central spike
  const prong = (sd, bx, by, tx, ty, bulge, w0) => { const C = u => [bx + (tx - bx) * u + sd * bulge * Math.pow(Math.sin(Math.PI * u), 0.9), by + (ty - by) * u], L = [], Rr = [];
    for (let u = 0; u <= 1.0001; u += 0.04) { const [cx, cy] = C(u), [ax2, ay2] = C(Math.min(1, u + 0.01)), [bx2, by2] = C(Math.max(0, u - 0.01)), dx = ax2 - bx2, dy = ay2 - by2, n = Math.hypot(dx, dy) || 1, w = w0 * (1 - 0.4 * u) / 2;
      L.push([cx - dy / n * w, cy + dx / n * w]); Rr.push([cx + dy / n * w, cy - dx / n * w]); } return L.concat(Rr.reverse()); };
  const MP = wmask(m => { poly(m, [[540, 744], [551, 780], [564, 830], [578, 900], [578, 990], [502, 990], [502, 900], [516, 830], [529, 780]]);   // owner: Pandavas thicker
    for (const sd of [-1, 1]) { poly(m, prong(sd, 540 + sd * 70, 984, 540 + sd * 20, 824, 100, 68)); poly(m, prong(sd, 540 + sd * 50, 1126, 540 + sd * 10, 1240, 60, 46)); }
    m.beginPath(); m.ellipse(540, 992, 112, 38, 0, 0, 7); m.fill(); poly(m, [[504, 1010], [576, 1010], [576, 1112], [504, 1112]]);
    m.beginPath(); m.ellipse(540, 1061, 58, 44, 0, 0, 7); m.fill(); m.beginPath(); m.ellipse(540, 1124, 94, 32, 0, 0, 7); m.fill();
    poly(m, [[540, 1252], [562, 1190], [560, 1135], [520, 1135], [518, 1190]]); });
  const kE = x => { let y = 900; while (y > 200 && !inW(MK, x, y)) y -= 3; return y; }, pE = x => { let y = 700; while (y < 1260 && !inW(MP, x, y)) y += 3; return y; };
  for (let c = 0; c <= 150; c++) { const x = c * 8 - 40; KFR[c] = kE(x); PFR[c] = pE(x); }
  let r = 0; for (let y = 230; y < 1250; y += STEP * 0.87, r++) for (let x = -40 + (r & 1 ? STEP / 2 : 0); x < 1120; x += STEP) { const xx = x + (rnd() - 0.5) * 4.2, yy = y + (rnd() - 0.5) * 4.2;
    if (inW(MK, xx, yy)) { const dc = Math.hypot(xx - MC[0], yy - MC[1]), an = Math.atan2(yy - MC[1], xx - MC[0]), onRing = dc > MRI - 4, seg30 = Math.abs(((an / (Math.PI / 6)) % 1 + 1) % 1 - 0.5) > 0.42;
      const kal = onRing && ELEA.some(a => Math.hypot(xx - (MC[0] + Math.cos(a) * ERR), yy - (MC[1] + Math.sin(a) * ERR)) < 24) ? 1 : 0;
      const d = KFR[clamp((xx + 40) >> 3, 0, 150)] - yy;
      SOL.push({ sc: dc < 26 || (onRing && (seg30 || Math.abs(dc - ERR) < 5) && !kal) || (dc > MR2I && dc < MR2O && Math.abs(dc - (MR2I + MR2O) / 2) < 5) ? 2 : 0, x: xx, y: yy, a: "K", grp: d < 50 ? 0 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < (onRing ? 0.06 : 0.03), wing: 0, cw: 0, kal, dc, an, mix: Math.pow(rnd(), 0.7) }); }
    else if (inW(MP, xx, yy)) { const d = yy - PFR[clamp((xx + 40) >> 3, 0, 150)], ax = Math.abs(xx - 540);
      const pw = yy < 972 && ax > 42 ? Math.sign(xx - 540) : 0;   // side prongs (the Vajra's "wings")
      SOL.push({ sc: ax < 9 && yy < 1230 ? 2 : (yy > 1015 && yy < 1115 && ax < 34) ? 1 : 0, x: xx, y: yy, a: "P", grp: d < 50 ? 0 : yy > 1120 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, pw, mix: Math.pow(rnd(), 0.7) }); } } }
''')
R("for (const s of SOL) { s.mix = rnd();", "for (const s of SOL) { s.mix = s.mix ?? rnd();")

# ---- motion over the day
RB("const KF0 = () =>", "function assignDeaths()", r'''const KF0 = () => 750, PF0 = () => 790;
const MEET = 2.6;
const STRIKE = () => WD(2, 7);                         // "टकराया": the side prongs slam into the ring's flanks
const ARJ0 = () => WD(3, 2), ARJ = () => WD(3, 9);     // Arjuna's arrow storm; "बिखर"
const MAYA0 = () => WD(4, 1), INDRA = () => WD(4, 7), BURN = () => WD(4, 10);
const IRA0 = () => B(5), IRA = () => WD(5, 8);
const DRO0 = () => WD(6, 1), SHANKHA = () => WD(6, 8), PITA = () => WD(6, 10);
const SHA0 = () => WD(7, 3), SHALYA = () => WD(7, 11);
const KC0 = () => B(8), KC = () => WD(8, 5);
const HIT = SHANKHA, FAINT = () => 1e9, WAKE = () => 1e9, BREAK = () => 1e9, JUMP0 = () => 1e9, JUMP = () => 1e9;
const SNAP = HIT, HIT_GADA = () => 1e9, GLAND = () => 1e9, FLEE = () => 1e9, HIT_BH = () => 1e9, BURST = () => 1e9, KILL = () => 1e9;
const HIT_SATYAKI = () => 1e9, PUSH = () => 1e9, STORM = () => 1e9, RATHI = () => 1e9, PULL = () => 1e9, VOLLEY = () => 1e9, SON = () => 1e9;
const LUNGES = () => [MEET];
const FLAPS = () => [MEET, STRIKE()];
function flap(t) { let v = 0; for (const T of FLAPS()) { const u = t - T; if (u < -0.6 || u > 0.3) continue;
    v += u < -0.15 ? -0.6 * ease((u + 0.6) / 0.45) : u < 0 ? -0.6 + 0.9 * Math.pow((u + 0.15) / 0.15, 2) : 0.3 * (1 - ease(u / 0.3)); } return v; }
const MST = 130, mk = t => 1 - Math.pow(1 - seg(t, 0, MEET), 2);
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
// the Mandala turns while it marches and stops when the Vajra hits it
function spin(t) { return CV ? 0 : (G2 ? 0.95 : 0.34) * (1 - Math.pow(1 - seg(t, 0, MEET + 0.2), 2)); }
// the Vajra's side prongs: open while marching, close a little at the collision, slam into the ring on "टकराया", then stay locked
const VSNAP = () => MEET - 0.35;
const GV = Q.get("gv") || "", G1 = GV === "a" || GV === "b", G2 = GV === "a", G5 = G1;   // owner: two grander versions, a = ideas 1+2+5, b = ideas 1+5
function wings(t) { if (CV) return 0; if (CVB && Q.has("cvw")) return +Q.get("cvw"); const o = easeOut(seg(t, 0.15, 0.6)), u = seg(t, VSNAP() - 0.16, VSNAP()), c = u * u * u;
  return o * (1 - c) - 0.14 * Math.sin(Math.PI * seg(t, VSNAP(), VSNAP() + 0.28)); }   // owner: open wide fast, then snap shut with force just before the hit
const SGN = +(Q.get("sgn") || 1);
function wingHit(t) { if (CV) return 0; return ease(seg(t, STRIKE() - 0.25, STRIKE() + 0.35)); }
function chomp(t) { return 0; }
function jaw(t) { return 0; }
function wingPt(sd, t) { return solPos({ hero: 1, x: 540 + sd * 120, y: 880, a: "P", grp: 1, front: 0.5, ph: 0, pw: sd, mix: 0.5 }, t); }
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
  if (s.a === "K") { { const dc = Math.hypot(x - MC[0], y - MC[1]); [x, y] = rot(x, y, MC[0], MC[1], dc > MRI - 6 ? spin(t) : -1.4 * spin(t)); }   // outer ring and inner wheel turn opposite ways
    // after the strike the lower ring wraps round the Vajra's tip
    const lo = clamp((y - MC[1] - 60) / 160) * clamp(1 - Math.abs(x - 540) / 210); y += 26 * lo * ease(seg(t, STRIKE() - 0.1, STRIKE() + 1.2)) * (1 - ease(seg(t, B(9), E(9))));
    y += advK(t) - MST * (1 - mk(t)) + front(s.x, t) * (0.75 + 0.25 * s.front) + 18 * press(t) * (0.6 + 0.4 * s.front) + 40 * (1 - s.front) * reinf(t);
    if (G2 && !CVB && !s.hero && HEROES.length) { const k0 = ARJ() - 0.2 + 0.3 * (s.mix || 0), sk = easeOut(seg(t, k0, k0 + 0.6)) * (1 - 0.5 * ease(seg(t, E(3) + 0.8, E(3) + 3.4)));
      if (sk > 0) { const C = ARJC(), dx = x - C[0], dy = y - C[1], d = Math.hypot(dx, dy) || 1, fo = clamp(1 - d / 250);
        if (fo > 0) { const m = (45 + 150 * Math.pow(gfr(s.ph * 13.7), 1.4)) * Math.pow(fo, 0.7) * sk; x += dx / d * m + Math.sin(s.ph * 5.1) * 20 * fo * sk; y += dy / d * m * 0.9; } } } }   // "बिखर गई": the line in front of Arjuna is blown apart
  else { if (s.pw) { const k = wings(t), bb = clamp((Math.abs(s.x - 540) - 50) / 160); [x, y] = rot(x, y, 540 + s.pw * 60, 985, SGN * s.pw * 0.8 * k * clamp((985 - s.y) / 190));
      const h = wingHit(t) * clamp((985 - s.y) / 190) * (0.35 + 0.65 * (s.mix || 0)); y -= 30 * h; }   // the prong tips drive into the ring's flanks
    if (s.y < 860 && Math.abs(s.x - 540) < 50) y -= 16 * ease(seg(t, MEET - 0.5, MEET + 0.3)) * (1 - ease(seg(t, B(9), E(9))));   // the tip stabs forward
    y += -advP(t) + MST * (1 - mk(t)) - 40 * (1 - s.front) * reinf(t); }
  if (w > 0 && s.front > 0.3) { const f = (s.front - 0.3) / 0.7 * w, mz = 0.55 + 0.45 * Math.sin(s.x * 0.021 + t * 0.35) * Math.sin(s.x * 0.007 - t * 0.2);
    y += (s.a === "K" ? 1 : -1) * (8 + 34 * Math.pow(s.mix || 0, 1.4) * mz) * f * (Math.abs(s.x - 540) < 120 ? 0.4 : 1); x += Math.sin(t * 2.4 + s.ph) * 1.3 * f; y += Math.cos(t * 2.1 + s.ph) * 1.3 * f; }
  return [x, y]; }
let FPT = null;
function faintK(s, t) { return 0; }
''')
RB("function assignDeaths()", "// heroes: path keys", r'''function assignDeaths() {
  const Z = [["K", 0, 1080, ARJ0() + 0.2, E(3), 0.42, 0.55],                                                   // Arjuna's arrow storm on the ring's front
    ["K", 280, 460, STRIKE() - 0.1, E(6), 0.4, 0.6], ["K", 620, 800, STRIKE() - 0.1, E(6), 0.4, 0.6],          // the prongs on the ring's flanks
    ["P", 300, 470, STRIKE(), E(8), 0.3, 0.5], ["P", 610, 780, STRIKE(), E(8), 0.3, 0.5],
    ["P", 480, 600, MEET + 0.2, E(5), 0.4, 0.55],                                                              // the tip in the ring
    ["K", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4], ["P", 0, 1080, MEET + 0.2, E(8), 0.12, 0.4]];
  for (const s of SOL) { if (s.grp === 2 || s.kal) continue;
    for (const [a, x0, x1, t0, t1, ch, dep] of Z) { if (s.a !== a || s.x < x0 || s.x > x1) continue; const d = 1 - s.front; if (d > dep) continue;
      if (rnd() < ch * (1 - d / dep * 0.5)) { const dt = t0 + (d / dep) * (t1 - t0) * 0.85 + rnd() * 0.6; if (dt < s.dieT) s.dieT = dt; } } } }
function losses(t) { const k = ease(seg(t, MEET, E(8) + 0.5)); return [Math.round(lerp(0, 41200, Math.pow(k, 1.1)) / 10) * 10, Math.round(lerp(0, 26500, Math.pow(k, 0.9)) / 10) * 10]; }

''')
# ---- heroes
RB("let HEROES = [];", "// Kalinga elephant herd", r'''let HEROES = [];
function setupHeroes() {
  const hk = (a, p) => t => solPos({ hero: 1, x: p[0], y: p[1], a, grp: 1, front: 0, ph: 0, wing: 0, mix: 0.5 }, t);
  const D = [ // id, army, kind, name, place, label side, size, roster
    ["bhishma", "K", "chariot", "भीष्म", [540, 500], [1, -1], 1.25, 1],
    ["drona", "K", "chariot", "द्रोण", [470, 440], [-1, -1], 1.05],
    ["alamb", "K", "chariot", "अलंबुष", [330, 600], [-1, -1]],
    ["vinda", "K", "chariot", "विंद", [770, 590], [1, -1]],
    ["anuvinda", "K", "chariot", "अनुविंद", [730, 660], [1, 1]],
    ["shalya", "K", "chariot", "शल्य", [380, 690], [-1, -1], 1.05],
    ["kripa", "K", "chariot", "कृपाचार्य", [690, 700], [1, -1]],
    ["arjuna", "P", "chariot", "अर्जुन", [540, 1065], [1, 1], 1.15, 1],
    ["yudhi", "P", "chariot", "युधिष्ठिर", [540, 1150], [1, 1], 1, 1],
    ["satyaki", "P", "chariot", "सात्यकि", [400, 900], [-1, 1]],
    ["iravan", "P", "chariot", "इरावान", [680, 900], [1, 1]],
    ["shankha", "P", "chariot", "शंख", [565, 880], [1, 1]],
    ["virata", "P", "chariot", "विराट", [500, 975], [-1, 1]],
    ["nakula", "P", "chariot", "नकुल", [430, 975], [-1, 1]],
    ["sahadeva", "P", "chariot", "सहदेव", [470, 1010], [-1, 1]],
    ["chekitana", "P", "chariot", "चेकितान", [640, 985], [1, 1]]];
  const F = {}; for (const d of D) F[d[0]] = hk(d[1], d[4]);
  // a duel: both heroes ride out to a spot between them (on open sand), then back
  const mid = (a, b, f = 0.5) => t => { const p = F[a](t), q = F[b](t); return [lerp(p[0], q[0], f), lerp(p[1], q[1], f)]; };
  const go = (id, M, t0, t1, t2, t3, dx, dy) => t => { const p = F[id](t), m = M(t), o = ease(seg(t, t0(), t1())) * (1 - ease(seg(t, t2(), t3()))); return [lerp(p[0], m[0] + dx, o), lerp(p[1], m[1] + dy, o)]; };
  const MS = mid("alamb", "satyaki"), MI = mid("vinda", "iravan"), MD = mid("drona", "shankha", 0.62), MN = mid("shalya", "nakula"), MKC = mid("kripa", "chekitana");
  const c = x => () => x;
  const MOVE = {
    alamb: go("alamb", MS, () => B(4) - 0.4, () => WD(4, 3), () => BURN(), () => BURN() + 0.9, -10, -48),
    satyaki: go("satyaki", MS, () => B(4) - 0.4, () => WD(4, 3), () => E(4) + 0.4, () => E(4) + 1.4, 10, 48),
    vinda: go("vinda", MI, () => B(5) - 0.4, () => WD(5, 3), () => IRA(), () => IRA() + 0.9, 30, -46),
    anuvinda: go("anuvinda", MI, () => B(5) - 0.4, () => WD(5, 5), () => IRA(), () => IRA() + 0.9, -34, -40),
    iravan: go("iravan", MI, () => B(5) - 0.4, () => WD(5, 3), () => E(5) + 0.4, () => E(5) + 1.4, 0, 48),
    drona: go("drona", MD, () => B(6) - 0.5, () => WD(6, 3), () => E(6) + 0.5, () => E(6) + 1.5, 0, -60),
    shankha: go("shankha", MD, () => B(6) - 0.5, () => WD(6, 3), c(1e9), c(1e9), 0, 50),
    virata: go("virata", MD, () => SHANKHA() - 0.1, () => PITA(), () => E(6) + 0.8, () => E(6) + 1.8, -44, 66),
    shalya: go("shalya", MN, () => B(7) - 0.4, () => WD(7, 4), () => SHALYA() + 0.5, () => E(7) + 1.2, 0, -50),
    nakula: go("nakula", MN, () => B(7) - 0.4, () => WD(7, 4), () => E(7) + 0.5, () => E(7) + 1.5, -34, 48),
    sahadeva: go("sahadeva", MN, () => B(7) - 0.4, () => WD(7, 4), () => E(7) + 0.5, () => E(7) + 1.5, 34, 52),
    kripa: go("kripa", MKC, () => B(8) - 0.4, () => WD(8, 2), c(1e9), c(1e9), 0, -46),
    chekitana: go("chekitana", MKC, () => B(8) - 0.4, () => WD(8, 2), c(1e9), c(1e9), 0, 46),
    arjuna: go("arjuna", t => { const p = F.arjuna(t); return [p[0], p[1] - 150]; }, () => B(3) - 0.5, () => WD(3, 1), () => E(3) + 0.4, () => E(3) + 1.4, 0, 0) };
  const sp = (a, b) => t => t > a() && t < b();
  const SHOW = { bhishma: t => !CV && t > WD(0, 4) - 0.2 && t < E(0) + 0.2, arjuna: t => CV || sp(() => B(3) - 0.3, () => E(3) + 0.2)(t) || t > WD(9, 3) - 0.2,
    satyaki: sp(() => B(4) - 0.3, () => E(4) + 0.3), alamb: sp(() => B(4) - 0.3, () => E(4) + 0.3),
    iravan: sp(() => B(5) - 0.3, () => E(5) + 0.3), vinda: sp(() => B(5) - 0.3, () => E(5) + 0.3), anuvinda: sp(() => B(5) - 0.3, () => E(5) + 0.3),
    drona: sp(() => B(6) - 0.3, () => E(6) + 0.3), shankha: sp(() => B(6) - 0.3, () => E(6) + 0.3), virata: sp(() => SHANKHA() - 0.2, () => E(6) + 0.3),
    shalya: sp(() => B(7) - 0.3, () => E(7) + 0.3), nakula: sp(() => B(7) - 0.3, () => E(7) + 0.3), sahadeva: sp(() => B(7) - 0.3, () => E(7) + 0.3),
    kripa: sp(() => B(8) - 0.3, () => E(8) + 0.3), chekitana: sp(() => B(8) - 0.3, () => E(8) + 0.3), yudhi: sp(() => B(1) - 0.2, () => E(1) + 0.2) };
  const FAINTS = { shalya: t => t > SHALYA() + 0.05, kripa: t => t > KC() + 0.05, chekitana: t => t > KC() + 0.05 };
  HEROES = D.map(d => ({ id: d[0], a: d[1], kind: d[2], nm: d[3], lab: d[5], big: d[6] || 1, ros: d[7] || 0, at: MOVE[d[0]] || F[d[0]], home: F[d[0]], show: SHOW[d[0]] || (t => false),
    faint: FAINTS[d[0]] || null, dieT: d[0] === "shankha" ? (() => SHANKHA()) : null }));
  ARENAS = () => [[MS, B(4) - 0.3, WD(4, 3), E(4), E(4) + 1.0, 115], [MI, B(5) - 0.3, WD(5, 3), E(5), E(5) + 1.0, 115], [MD, B(6) - 0.4, WD(6, 3), E(6), E(6) + 1.0, 115],
    [MN, B(7) - 0.3, WD(7, 4), E(7), E(7) + 1.0, 115], [MKC, B(8) - 0.3, WD(8, 2), E(8), E(8) + 1.0, 110]];
}
''')
R("rr = ROSTER(t);", "rr = ROSTER(t) * (h.ros ? 1 : 0); if (!h.ros && !(dead && t < dT + 2.5) && !(h.show(t - 0.6) || h.show(t) || h.show(t + 0.6))) continue;")
R("const ROSTER = t => COVER ? 1 : clamp((t - B(1) - 0.2) / 0.3) * clamp((E(1) + 0.3 - t) / 0.4);", "const ROSTER = t => COVER ? 1 : clamp((t - B(1) - 0.2) / 0.3) * clamp((E(1) + 0.6 - t) / 0.4);")
# ---- camera
i = s.index("  const K = [[0, [540, 800, 0.64]]"); j = s.index("\n", i)
s = s[:i] + ("  const K0 = G1 && !CV && !CVB ? [[0, [540, 772, 1.75]], [0.8, [540, 776, 1.45]], [2.3, [540, 782, 0.68]]] : [[0, [540, 790, 0.64]]];\n  const K = [...K0, [MEET + 0.2, [540, 780, 0.7]], [B(2), [540, 770, 0.7]], [E(2) + 0.2, [540, 770, 0.72]], [B(3) + 0.3, [540, 790, G2 ? 0.86 : 0.72]], [E(3), [540, 760, G2 ? 0.9 : 0.72]],"
  " [B(4) + 0.3, [470, 770, 0.76]], [E(4), [470, 770, 0.76]], [B(5) + 0.3, [620, 770, 0.76]], [E(5), [620, 770, 0.76]], [B(6) + 0.3, [540, 760, 0.76]], [E(6), [540, 760, 0.76]],"
  " [B(7) + 0.3, [470, 800, 0.76]], [E(7), [470, 800, 0.76]], [B(8) + 0.3, [620, 810, 0.76]], [E(8), [620, 810, 0.74]], [WD(9, 3) - 0.2, [540, 860, 0.7]], [WD(9, 3) + 1.2, [540, 1040, 0.84]], [DURATION + 1, [540, 1040, 0.86]]];") + s[j:]
i = s.index("for (const [h0, amp] of ["); j = s.index("]) {", i)
s = s[:i] + "for (const [h0, amp] of [[VSNAP(), 5], [MEET, 7], [STRIKE(), 11], [ARJ(), 7], [INDRA(), 7], [IRA(), 5], [SHANKHA(), 10], [SHALYA(), 6], [KC(), 6]" + s[j:]
R('    if (t < s.dieT) { const fz = faintK(s, t); if (fz > 0) { rx = (s.ph > 3.5 ? 1 : -1) * 1.45 * fz; lift = 0; } }\n', '')
# ---- arrows
RB("  const HB = id => HEROES.find(h => h.id === id).at(t);\n  const volley", "function ring(", r'''  const HB = id => HEROES.find(h => h.id === id).at(t);
  const volley = (A, T, t0, t1, n, sp, col, lw, arc = 100) => { if (t < t0 || t > t1) return; const w = clamp((t - t0) / 0.2) * clamp((t1 - t) / 0.3);
    for (let i = 0; i < n; i++) { const Q = ARW[i % ARW.length], a = Q[0], c = Q[2], d = Q[3]; const p = (t * (1.4 + c * 0.6) + d) % 1, an = a * Math.PI * 2;
      streak(A[0] + (c - 0.5) * 40, A[1] - 10, T[0] + Math.cos(an) * sp, T[1] + Math.sin(an) * sp * 0.8, p, arc, `rgba(${col},${0.95 * w})`, lw); } };
  if (!CV && !CVB) { // Arjuna's arrow storm: a wide fan onto the whole front of the ring
    const A = HB("arjuna"); if (!G2 && t > ARJ0() - 0.1 && t < E(3) + 0.3) { const w = clamp((t - ARJ0() + 0.1) / 0.2) * clamp((E(3) + 0.3 - t) / 0.3);
      for (let i = 0; i < 90; i++) { const Q = ARW[i], p = (t * (1.5 + Q[2] * 0.7) + Q[3]) % 1, tx = 290 + Q[0] * 500, ty = MC[1] + 40 + advK(t) - 120 * Math.pow((tx - 540) / 260, 2) + Q[1] * 60;
        streak(A[0] + (Q[2] - 0.5) * 50, A[1] - 10, tx, ty, p, 150, `rgba(255,232,160,${0.95 * w})`, 2.4); } }
    volley(HB("satyaki"), HB("alamb"), WD(4, 3), BURN(), 24, 22, "170,255,240", 2.4, 50);
    volley(HB("iravan"), HB("vinda"), WD(5, 2), IRA() + 0.2, 22, 20, "170,255,240", 2.4, 50); volley(HB("iravan"), HB("anuvinda"), WD(5, 5), IRA() + 0.2, 18, 20, "170,255,240", 2.4, 50);
    volley(HB("drona"), HB("shankha"), WD(6, 2), SHANKHA() + 0.1, 36, 16, "255,214,170", 2.6, 60);
    volley(HB("nakula"), HB("shalya"), WD(7, 5), SHALYA() + 0.1, 22, 18, "170,255,240", 2.4, 50); volley(HB("sahadeva"), HB("shalya"), WD(7, 6), SHALYA() + 0.1, 22, 18, "170,255,240", 2.4, 50);
    volley(HB("kripa"), HB("chekitana"), WD(8, 2), KC(), 18, 18, "255,214,170", 2.4, 40); volley(HB("chekitana"), HB("kripa"), WD(8, 2), KC(), 18, 18, "170,255,240", 2.4, 40); }
}
''')
i = s.index('  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring('); j = s.index("\n", i); j = s.index("\n", j + 1)
s = s[:i] + '''  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring(...HB("bhishma"), t, MEET, "255,230,170"); ring(...HB("satyaki"), t, INDRA(), "255,236,170", 3); ring(...HB("iravan"), t, IRA(), "200,255,245", 2);
    ring(...HB("shankha"), t, SHANKHA(), "255,150,120", 3); ring(...HB("shalya"), t, SHALYA(), "200,255,245", 2); ring(...HB("kripa"), t, KC(), "255,230,170", 2); ring(...HB("chekitana"), t, KC(), "200,255,245", 2);
    for (const sd of [-1, 1]) { const w = wingPt(sd, STRIKE()); ring(w[0], w[1] - 40, t, STRIKE(), "240,205,150", 2); } }''' + s[j:]

# ---- Day 7 events and the end teaser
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
// Alambusha's illusion: a dark violet cloud boiling over the duel; Satyaki's Indra weapon burns it away from the edge
function maya(t) { if (CV || CVB) return; const t0 = MAYA0() - 0.2, t1 = BURN() + 0.5; if (t < t0 || t > t1) return; const A = HEROES.find(h => h.id === "alamb").at(t), S = HEROES.find(h => h.id === "satyaki").at(t);
  const cx = lerp(A[0], S[0], 0.4), cy = lerp(A[1], S[1], 0.4), grow = easeOut(clamp((t - t0) / 0.7)), burn = ease(seg(t, INDRA(), BURN() + 0.3));
  for (let i = 0; i < 14; i++) { const Q = ARW[i + 20], a = Q[0] * 7 + t * (0.4 + Q[1] * 0.5), rr = (40 + Q[2] * 110) * grow, [sx, sy, k] = PJ(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.7, 20 + Q[3] * 30), R = (60 + Q[4] * 60) * k * (1 - burn * 0.6);
    const al = 0.55 * grow * (1 - burn), gr = g.createRadialGradient(sx, sy, 0, sx, sy, R); gr.addColorStop(0, `rgba(70,20,110,${al})`); gr.addColorStop(0.6, `rgba(40,8,70,${al * 0.7})`); gr.addColorStop(1, "rgba(30,0,60,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, R, 0, 7); g.fill();
    if (burn > 0 && burn < 1) { g.strokeStyle = `rgba(255,190,80,${0.8 * Math.sin(Math.PI * burn)})`; g.lineWidth = 3; g.beginPath(); g.arc(sx, sy, R * 0.8, 0, 7); g.stroke(); } }
  pop("माया", [cx, cy], MAYA0() + 0.3, INDRA() - 0.1, "#d9b8ff", 54); }
// gold elephant markers on the ring: a ring on "हाथी", then seven chariot dots round each on "सात रथ"
function eleMarks(t) { if (CV || CVB) return; const t0 = WD(0, 13) - 0.1, t1 = E(0) + 1.0; if (t < t0 || t > t1) return; const al = clamp((t - t0) / 0.2) * clamp((t1 - t) / 0.4), n7 = ease(seg(t, WD(0, 16) - 0.1, WD(0, 17) + 0.2));
  g.save(); g.globalAlpha = al; for (const a of ELEA) { const [x, y] = solPos({ hero: 1, x: MC[0] + Math.cos(a) * ERR, y: MC[1] + Math.sin(a) * ERR, a: "K", grp: 1, front: 0.5, ph: 0, mix: 0.5 }, t), [sx, sy, k] = PJ(x, y, 12);
    g.strokeStyle = "#ffd75a"; g.shadowBlur = 14; g.shadowColor = "#ffb030"; g.lineWidth = 3.5; g.beginPath(); g.ellipse(sx, sy, 34 * k, 34 * k * SQ, 0, 0, 7); g.stroke();
    g.fillStyle = "#fff3c8"; for (let j = 0; j < 7; j++) { if (j / 7 > n7) break; const b = j / 7 * Math.PI * 2 - Math.PI / 2; g.beginPath(); g.arc(sx + Math.cos(b) * 50 * k, sy + Math.sin(b) * 50 * k * SQ, 5 * k, 0, 7); g.fill(); } }
  g.restore(); }
function goldLine(P, al, ticks, hot = 0) { g.save(); g.lineCap = "round"; g.lineJoin = "round";
  for (const [lw, col, bl] of [[14, `rgba(255,190,60,${0.3 * al})`, 18], [5 + 3 * hot, `rgba(255,214,90,${0.95 * al})`, 10], [2, `rgba(255,246,208,${al})`, 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
  g.shadowBlur = 0; g.strokeStyle = `rgba(255,236,190,${0.9 * al})`; g.lineWidth = 2.4; if (ticks) for (let i = 1; i < P.length; i++) { const [x, y] = P[i], [px, py] = P[i - 1], nx = -(y - py), ny = x - px, L = Math.hypot(nx, ny) || 1, d = ticks; g.beginPath(); g.moveTo(x, y); g.lineTo(x + nx / L * d, y + ny / L * d); g.stroke(); }
  g.restore(); }
// gold only on the tips, during the march, the collision and the strike (owner, Day 6)
function edgeAl(t) { return (CV || CVB) ? 0 : 0.9 * clamp(t / 0.3) * (1 - ease(seg(t, STRIKE() + 1.0, STRIKE() + 1.6))); }
function tipLines(t) { const al = edgeAl(t); if (al <= 0) return; const P = (x, y, o) => { const [wx, wy] = solPos({ hero: 1, x, y, a: "P", grp: 1, front: 1, ph: 0, mix: 0.5, ...o }, t); return PJ(wx, wy, 16); };
  goldLine([[512, 846], [520, 816], [529, 784], [540, 748], [551, 784], [560, 816], [568, 846]].map(([x, y]) => P(x, y, {})), al, 0, Math.max(0, 1 - Math.abs(t - MEET) / 0.6));   // the central prong
  }   // owner: gold only on the Vajra's central tip (not on the Mandala, not on the side prongs)
function crocEyes(t) {}
const _R = new THREE.Vector3();
function srcSand(t) { if (CV || CVB || COVER) return;
  g.save(); g.globalAlpha = 1 - ease(seg(t, WD(9, 3) - 0.6, WD(9, 3) - 0.1)); g.setTransform(1, 0, 0, 1, 1030, 468); g.textAlign = "right"; g.textBaseline = "top";
  const L = [['800 44px "Baloo 2"', "स्रोत: महाभारत, भीष्म पर्व"], ['800 40px "Baloo 2"', "(दिन 7)"]]; let y = 0;
  for (const [f, tx] of L) { g.font = f; g.lineJoin = "round"; g.lineWidth = 7; g.strokeStyle = "rgba(30,16,4,.7)"; g.strokeText(tx, 0, y); g.fillStyle = "rgba(30,16,4,.5)"; g.fillText(tx, 2.5, y + 3); g.fillStyle = "#fff"; g.fillText(tx, 0, y); y += parseInt(f.split(" ")[1]) + 6; } g.restore(); }
function impact(t, t0, pw) { const u = (t - t0 + 0.04) / 0.95; if (u < 0 || u > 1) return; const W = solPos({ hero: 1, x: 540, y: 786, a: "P", grp: 0, front: 1, ph: 0, mix: 0.5 }, t0), [sx, sy, k] = PJ(W[0], W[1] - 10, 6);
  const fr = v => { const q = Math.sin(v) * 43758.5453; return q - Math.floor(q); }, fl = Math.pow(1 - u, 2.2), sq = typeof SQ === "number" ? SQ : 0.6;
  g.save(); g.fillStyle = `rgba(255,225,170,${0.32 * Math.pow(1 - u, 4) * pw})`; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.globalCompositeOperation = "lighter";
  const Rg = 300 * k * pw * (0.45 + 0.55 * easeOut(Math.min(1, u * 4))), gr = g.createRadialGradient(sx, sy, 0, sx, sy, Rg);
  gr.addColorStop(0, `rgba(255,250,228,${0.95 * fl})`); gr.addColorStop(0.22, `rgba(255,205,95,${0.6 * fl})`); gr.addColorStop(1, "rgba(255,120,30,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, Rg, 0, 7); g.fill();
  for (const [d0, sp] of [[0, 1], [0.12, 0.7]]) { const uu = clamp(u - d0); if (uu <= 0 || uu >= 1) continue; const rr = (30 + 460 * sp * easeOut(uu)) * k * pw; g.strokeStyle = `rgba(255,232,175,${0.85 * (1 - uu)})`; g.lineWidth = 9 * (1 - uu) + 1; g.beginPath(); g.ellipse(sx, sy, rr, rr * sq, 0, 0, 7); g.stroke(); }
  g.lineCap = "round"; for (let i = 0; i < 70; i++) { const a = fr(i * 12.99 + t0) * Math.PI * 2, v = (160 + 440 * fr(i * 78.23 + t0)) * k * pw, d = v * easeOut(Math.min(1, u * 1.5)), d1 = d * 0.78;
    g.strokeStyle = `rgba(255,${200 + (i % 3) * 18},${110 + (i % 4) * 30},${0.95 * (1 - u)})`; g.lineWidth = 4 * (1 - u) + 1;
    g.beginPath(); g.moveTo(sx + Math.cos(a) * d1, sy + Math.sin(a) * d1 * sq); g.lineTo(sx + Math.cos(a) * d, sy + Math.sin(a) * d * sq); g.stroke(); }
  g.restore(); }
// ---- grander versions (?gv=a|b)
const gfr = v => { const q = Math.sin(v) * 43758.5453; return q - Math.floor(q); };
function puff(wx, wy, age, life, R0, col, a0) { if (age < 0 || age > life) return; const [sx, sy, k] = PJ(wx, wy, 6), u = age / life, r = (R0 + R0 * 1.6 * u) * k, al = a0 * (1 - u) * Math.min(1, age / 0.2);
  const gr = g.createRadialGradient(sx, sy, 0, sx, sy, r); gr.addColorStop(0, `rgba(${col},${al})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.ellipse(sx, sy, r, r * SQ, 0, 0, 7); g.fill(); }
// dust kicked up behind both marching armies; each puff stays where it was raised, so it trails behind
function dust7(t) { if (!G2 || t > MEET + 2.2) return; const N = 56;
  for (let i = 0; i < N; i++) { const b = i / N * MEET, age = t - b; if (age < 0 || age > 1.9) continue;
    const a = Math.PI + gfr(i * 3.1) * Math.PI, K = solPos({ hero: 1, x: MC[0] + Math.cos(a) * (MRO + 18), y: MC[1] + Math.sin(a) * (MRO + 18), a: "K", grp: 1, front: 0, ph: 0, mix: 0.5 }, b);
    puff(K[0] + (gfr(i * 7.7) - 0.5) * 20, K[1] - age * 14, age, 1.9, 46, "205,170,120", 0.55);
    const px = 540 + (gfr(i * 5.3) - 0.5) * 300, py = 1000 + Math.abs(px - 540) * 0.3 + 230 - Math.abs(px - 540) * 0.9, P = solPos({ hero: 1, x: px, y: Math.max(py, 1010), a: "P", grp: 2, front: 0, ph: 0, mix: 0.5 }, b);
    puff(P[0] + (gfr(i * 9.1) - 0.5) * 20, P[1] + 30 + age * 14, age, 1.9, 42, "205,170,120", 0.5); } }
let _ARJC = null; const ARJC = () => _ARJC || (_ARJC = (p => [p[0], p[1] - 70])(HEROES.find(h => h.id === "arjuna").at(ARJ())));
const NAV = 320, AWAVES = () => [ARJ0() - 0.3, WD(3, 4) - 0.15, ARJ() - 0.6];
let AVT = null;   // gv=a: every arrow is aimed at a real Kaurava soldier on the ring's front, who falls when it lands
function avInit() { if (AVT) return; const W = AWAVES(), C = SOL.filter(s => s.a === "K" && !s.kal && s.grp !== 2 && s.dieT > W[0] + 0.5 && (() => { const q = solPos(s, ARJ0()); return q[1] - MC[1] - advK(ARJ0()) > 70 && Math.abs(q[0] - 540) < 250; })());
  for (let i = C.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [C[i], C[j]] = [C[j], C[i]]; }
  AVT = []; for (let i = 0; i < NAV && i < C.length; i++) { const t0 = W[i % 3] + (i / NAV) * 0.45, T = t0 + 0.6 + rnd() * 0.12; C[i].dieT = Math.min(C[i].dieT, T); AVT.push([C[i], t0, T, rnd()]); } }
function arj7(t) { if (!G2 || CV || CVB) return; avInit(); const W = AWAVES(); if (t < W[0] - 0.4 || t > E(3) + 1.2) return; const A = HEROES.find(h => h.id === "arjuna").at(t);
  const dk = ease(seg(t, W[0] - 0.4, W[0])) * (1 - ease(seg(t, E(3) + 0.1, E(3) + 0.6))); g.fillStyle = `rgba(6,10,20,${0.32 * dk})`; g.fillRect(0, 0, 1080, 1920);
  { const [gx, gy, gk] = PJ(A[0], A[1], 1); g.save(); g.translate(gx, gy); g.scale(gk, gk * SQ); heroLight(0, 0, "110,240,220", dk * 0.7, 0, t, 0.8 + 0.08 * Math.sin(t * 9)); g.restore();
    const [sx, sy] = PJ(A[0], A[1], 16), gr = g.createRadialGradient(sx, sy, 0, sx, sy, 70); gr.addColorStop(0, `rgba(170,255,240,${0.35 * dk})`); gr.addColorStop(1, "rgba(170,255,240,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 70, 0, 7); g.fill(); }
  g.lineCap = "round";
  for (const [s, t0, T, c] of AVT) { const p = (t - t0) / (T - t0), [tx, ty] = solPos(s, T);
    if (p > 0 && p < 1) { const x0 = A[0] + (c - 0.5) * 30, y0 = A[1] - 10; streak(x0, y0, tx, ty, p, 380, "rgba(120,255,235,.3)", 9); streak(x0, y0, tx, ty, p, 380, "rgba(240,255,252,.98)", 3); }
    else if (p >= 1 && t - T < 0.5) { const u = (t - T) / 0.5, [sx, sy, k] = PJ(tx, ty, 6); g.fillStyle = `rgba(200,255,245,${0.55 * (1 - u)})`; g.beginPath(); g.arc(sx, sy, (3 + 10 * u) * k, 0, 7); g.fill();
      g.strokeStyle = `rgba(255,255,255,${1 - u})`; g.lineWidth = 2; for (let r = 0; r < 4; r++) { const an = r * 1.57 + c * 3; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(an) * 12 * k * (0.4 + u), sy + Math.sin(an) * 12 * k * (0.4 + u) * SQ); g.stroke(); } } }
  for (const w of W) ring(A[0], A[1], t, w, "170,255,240", 1);
  for (let i = 0; i < 22; i++) { const a = Math.PI * (0.2 + 0.6 * i / 21), K = solPos({ hero: 1, x: MC[0] + Math.cos(a) * (MRO - 10), y: MC[1] + Math.sin(a) * (MRO - 10), a: "K", grp: 1, front: 0.5, ph: 0, mix: 0.5 }, ARJ());
    puff(K[0] + (gfr(i * 4.3) - 0.5) * 30, K[1] - (t - ARJ()) * 10, t - ARJ() - gfr(i * 2.9) * 0.25, 1.4, 34, "215,180,130", 0.38); }   // dust where the line breaks
  const f = Math.max(0, 1 - (t - ARJ()) / 0.4); if (t >= ARJ() && f > 0) { g.fillStyle = `rgba(190,255,240,${0.16 * f})`; g.fillRect(0, 0, 1080, 1920); } }
// a gold light runs round the Mandala on "मंडल व्यूह"
function chase(t) { if (!G2) return; const t0 = WD(0, 7) - 0.05, u = (t - t0) / 1.4; if (u < 0 || u > 1) return; const C = solPos({ hero: 1, x: MC[0], y: MC[1], a: "K", grp: 1, front: 0.5, ph: 0, mix: 0.5 }, t);
  const head = -Math.PI / 2 + Math.PI * 2 * 1.25 * easeOut(u), fade = clamp((1 - u) / 0.25); g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (const r of [ERR, MR2O - 25]) { const dir = r === ERR ? 1 : -1; for (let j = 0; j < 28; j++) { const a0 = dir * head - dir * j * 0.05, a1 = a0 - dir * 0.05, w = 1 - j / 28;
      const P0 = PJ(C[0] + Math.cos(a0) * r, C[1] + Math.sin(a0) * r, 14), P1 = PJ(C[0] + Math.cos(a1) * r, C[1] + Math.sin(a1) * r, 14);
      g.strokeStyle = `rgba(255,${200 + 40 * w},${90 + 120 * w},${0.85 * w * fade})`; g.lineWidth = (4 + 10 * w) * P0[2]; g.shadowBlur = 16; g.shadowColor = "#ffb030"; g.beginPath(); g.moveTo(P0[0], P0[1]); g.lineTo(P1[0], P1[1]); g.stroke(); } }
  g.restore(); }
// Satyaki's Indra weapon: a wall of fire sweeps from him through the illusion to Alambusha
function fire7(t) { if (!G5) return; const t0 = INDRA() - 0.05, t1 = BURN() + 0.25, u = seg(t, t0, t1), fo = 1 - clamp((t - t1) / 0.45); if (t < t0 || fo <= 0) return;
  const S = HEROES.find(h => h.id === "satyaki").at(t0), A = HEROES.find(h => h.id === "alamb").at(t0), dx = A[0] - S[0], dy = A[1] - S[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const d = easeOut(u) * (L + 40), fx = S[0] + ux * d, fy = S[1] + uy * d; g.save(); g.globalCompositeOperation = "lighter";
  for (let j = 0; j < 10; j++) { const q = j / 10 * d; puff(S[0] + ux * q, S[1] + uy * q, 0.6, 2, 40, "255,120,30", 0.22 * fo); }
  for (let i = 0; i < 26; i++) { const o = (i / 25 - 0.5) * 210 * (0.5 + 0.5 * easeOut(Math.min(1, u * 3))), fl = 0.7 + 0.3 * Math.sin(t * 31 + i * 2.3), back = gfr(i * 4.4) * 26;
    const [sx, sy, k] = PJ(fx + nx * o - ux * back, fy + ny * o - uy * back, 14 + 20 * gfr(i * 1.7)), R = (44 + 34 * gfr(i * 2.9)) * k * fl;
    const gr = g.createRadialGradient(sx, sy - R * 0.3, 0, sx, sy, R); gr.addColorStop(0, `rgba(255,248,200,${0.95 * fo})`); gr.addColorStop(0.35, `rgba(255,170,50,${0.75 * fo})`); gr.addColorStop(1, "rgba(220,60,0,0)");
    g.fillStyle = gr; g.beginPath(); g.ellipse(sx, sy - R * 0.35, R * 0.6, R, 0, 0, 7); g.fill(); }
  g.fillStyle = `rgba(255,214,120,${0.9 * fo})`; for (let i = 0; i < 40; i++) { const a = gfr(i * 8.3), age = (t * 1.3 + gfr(i * 6.1)) % 1, o = (a - 0.5) * 220, [sx, sy, k] = PJ(fx + nx * o - ux * 40 * gfr(i), fy + ny * o - uy * 40 * gfr(i), 20 + age * 120); g.globalAlpha = 1 - age; g.beginPath(); g.arc(sx, sy, 3.2 * k, 0, 7); g.fill(); }
  g.restore(); }
// Shankha falls: everything else sinks into a dark red, a red light on him (in slow motion)
function shankha7(t) { if (!G5) return; const t0 = SHANKHA() - 0.15, t1 = SHANKHA() + 1.7; if (t < t0 || t > t1) return; const f = clamp((t - t0) / 0.15) * clamp((t1 - t) / 0.5);
  const P = HEROES.find(h => h.id === "shankha").at(SHANKHA()), [sx, sy, k] = PJ(P[0], P[1], 2), gr = g.createRadialGradient(sx, sy, 110 * k, sx, sy, 900);
  gr.addColorStop(0, "rgba(90,0,0,0)"); gr.addColorStop(0.35, `rgba(90,4,0,${0.45 * f})`); gr.addColorStop(1, `rgba(40,0,0,${0.7 * f})`); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter"; const sp = g.createRadialGradient(sx, sy, 0, sx, sy, 150 * k); sp.addColorStop(0, `rgba(255,90,60,${0.55 * f})`); sp.addColorStop(1, "rgba(255,40,20,0)"); g.fillStyle = sp; g.beginPath(); g.ellipse(sx, sy, 150 * k, 150 * k * SQ, 0, 0, 7); g.fill(); g.restore(); }
// the twins' two arrows cross the sand and hit Shalya together
function twins7(t) { if (!G5) return; const t1 = SHALYA(), t0 = t1 - 0.55; if (t < t0 || t > t1 + 0.6) return; const S = HEROES.find(h => h.id === "shalya").at(t1);
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (const id of ["nakula", "sahadeva"]) { const A = HEROES.find(h => h.id === id).at(t0), p = clamp((t - t0) / 0.55);
    if (t < t1) { const pt = q => PJ(lerp(A[0], S[0], q), lerp(A[1], S[1], q), 12 + Math.sin(q * Math.PI) * 70), H = pt(p), T = pt(Math.max(0, p - 0.35));
      for (const [lw, col, bl] of [[14, "rgba(120,255,235,.35)", 22], [5, "rgba(190,255,245,.95)", 12], [2, "#fff", 0]]) { g.shadowBlur = bl; g.shadowColor = "#5ff"; g.strokeStyle = col; g.lineWidth = lw * H[2]; g.beginPath(); g.moveTo(T[0], T[1]); g.lineTo(H[0], H[1]); g.stroke(); }
      g.fillStyle = "#fff"; g.beginPath(); g.arc(H[0], H[1], 7 * H[2], 0, 7); g.fill(); } }
  const u = (t - t1) / 0.6; if (u > 0) { const [sx, sy, k] = PJ(S[0], S[1], 14), R = (40 + 160 * easeOut(u)) * k, gr = g.createRadialGradient(sx, sy, 0, sx, sy, R);
    gr.addColorStop(0, `rgba(230,255,250,${0.9 * (1 - u)})`); gr.addColorStop(0.4, `rgba(120,255,235,${0.5 * (1 - u)})`); gr.addColorStop(1, "rgba(0,200,200,0)"); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, R, 0, 7); g.fill();
    g.fillStyle = `rgba(200,255,250,${0.25 * Math.pow(1 - u, 3)})`; g.fillRect(0, 0, 1080, 1920); }
  g.restore(); }
function craneGlow(t) { t_ = t; if (Q.has("noov")) return; if (!CV && !CVB) { dust7(t); impact(t, MEET, 1); impact(t, STRIKE(), 0.75); chase(t); shankha7(t); twins7(t); } tipLines(t); eleMarks(t); arj7(t); maya(t); fire7(t); if (CV || CVB) return;
  const H = id => HEROES.find(h => h.id === id), at = (id, tt) => H(id).at(tt ?? t);
  flash(ARJ(), "255,220,150", 0.22); big("बाण वर्षा!", WD(3, 4), E(3) + 0.3, "#ffe08a");
  wave(t, INDRA(), at("satyaki", INDRA()), "255,214,90", 300, "इंद्र अस्त्र");
  burst(at("vinda", IRA()), IRA(), "214,180,128", 150); pop("हारे!", at("vinda"), IRA(), E(5) + 0.4, "#c8fff4", 46, "left", 60, -30);
  burst(at("shankha", SHANKHA()), SHANKHA(), "200,80,60", 200); flash(SHANKHA(), "255,120,90", 0.3); pop("शंख वीरगति", at("shankha", SHANKHA()), SHANKHA() + 0.05, E(6) + 0.4, "#ffb4a0", 44, "left", 70, 0);
  burst(at("shalya", SHALYA()), SHALYA(), "214,180,128", 160); pop("बेहोश!", at("shalya"), SHALYA() + 0.05, E(7) + 0.5, "#ffd23a", 46, "left", 70, 10);
  burst(lerp2(at("kripa", KC()), at("chekitana", KC())), KC(), "214,180,128", 190); flash(KC(), "255,200,140", 0.2); big("दोनों बेहोश!", KC(), E(8) + 0.4, "#ffd23a");
  // tomorrow: the camera rises over the Pandavas, Arjuna alone in a gold light
  const t0 = WD(9, 3) + 0.4, k = ease(seg(t, t0, t0 + 1.4)), dk = seg(t, t0 - 0.4, t0 + 0.3); if (dk <= 0) return;
  const gr = g.createLinearGradient(0, 400, 0, 1500); gr.addColorStop(0, "rgba(8,4,2,0)"); gr.addColorStop(0.2, `rgba(8,4,2,${0.5 * dk})`); gr.addColorStop(1, `rgba(8,4,2,${0.65 * dk})`); g.fillStyle = gr; g.fillRect(0, 400, 1080, 1100);
  const A = at("arjuna"), [ax, ay, ak] = PJ(A[0], A[1], 2); g.save(); g.translate(ax, ay); g.scale(ak, ak * SQ); g.rotate(t * 0.2); g.setLineDash([3000 * k, 99999]);
  const P = new Path2D(); for (const r of [120, 82]) { P.moveTo(r, 0); P.arc(0, 0, r, 0, Math.PI * 2); } for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; P.moveTo(Math.cos(a) * 88, Math.sin(a) * 88); P.lineTo(Math.cos(a) * 114, Math.sin(a) * 114); }
  for (const [lw, col, bl] of [[16, "rgba(255,190,60,.35)", 24], [7, "rgba(255,214,90,.95)", 12], [2.6, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.stroke(P); } g.restore();
  const q = clamp((t - WD(9, 4) + 0.1) / 0.25); if (q > 0) { g.save(); g.globalAlpha = q; g.translate(540, 600); const sc = 1 + 1.2 * (1 - easeOut(clamp((t - WD(9, 4) + 0.1) / 0.18))); g.scale(sc, sc); g.textAlign = "center";
    g.font = '800 40px "Baloo 2"'; g.lineWidth = 9; g.strokeStyle = "#000"; g.strokeText("कल · आठवाँ दिन", 0, -62); g.fillStyle = "#ffd23a"; g.fillText("कल · आठवाँ दिन", 0, -62);
    g.font = '800 78px "Baloo 2"'; g.lineWidth = 13; g.strokeStyle = "#5a0a06"; g.strokeText("अर्जुन के लिए मुश्किल दिन", 0, 26); g.fillStyle = "#fff"; g.fillText("अर्जुन के लिए मुश्किल दिन", 0, 26); g.restore(); } }
function big(txt, t0, t1, col) { const t = t_, la = clamp((t - t0 + 0.05) / 0.15) * clamp((t1 - t) / 0.3); if (la <= 0) return; const pp = 1 + 1.0 * (1 - easeOut(clamp((t - t0 + 0.05) / 0.16)));
  g.save(); g.globalAlpha = la; g.translate(540, 680); g.scale(pp, pp); g.textAlign = "center"; g.font = '800 96px "Baloo 2"'; g.lineWidth = 14; g.lineJoin = "round"; g.strokeStyle = "#1a0a04"; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
const lerp2 = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
''')
R("const SLOWT = () => [FAINT(), BREAK(), HIT()];", "const SLOWT = () => G5 ? [ARJ(), INDRA(), SHANKHA(), SHALYA()] : [ARJ(), SHANKHA()];")
R('armyTag(A[0], A[1], "कौरव सेना", "क्रौंच व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "मकर व्यूह", ARMY.P.ui, tp); }',
  'armyTag(A[0], A[1], "कौरव सेना", "मंडल व्यूह", ARMY.K.ui, tk); armyTag(P[0], P[1], "पांडव सेना", "वज्र व्यूह", ARMY.P.ui, tp); }')
R("const A = PJ(540, 330 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1150 - advP(t) + MST * (1 - mk(t)), 20);", "const A = PJ(540, 250 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1235 - advP(t) + MST * (1 - mk(t)), 20);")
R("const tp = COVER ? 1 : clamp((t - WD(0, 9)) / 0.25) * clamp((E(1) + 0.5 - t) / 0.4), tk = COVER ? 1 : clamp((t - B(1) - 0.1) / 0.25)",
  "const tk = COVER ? 1 : clamp((t - WD(0, 7)) / 0.25) * clamp((E(1) + 0.5 - t) / 0.4), tp = COVER ? 1 : clamp((t - B(1) - 0.1) / 0.25)")
# cover text
R('<div class="tag">महाभारत · छठा दिन</div>', '<div class="tag">महाभारत · सातवाँ दिन</div>')
R('id="cvl1">अकेले कौरव सेना', 'id="cvl1">वज्र vs मंडल!')
R('id="cvl2">में घुसे भीम!', 'id="cvl2">कौन टूटेगा?')
R('<div class="red">मकर vs क्रौंच 😳', '<div class="red">भीष्म का गोल घेरा 😳')
R("<b>कौरव</b> &nbsp;क्रौंच व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;मकर व्यूह", "<b>कौरव</b> &nbsp;मंडल व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;वज्र व्यूह")
i = s.index('<script>{ const T = { 3: ['); j = s.index("</script>", i) + len("</script>")
s = s[:i] + s[j:]
s = s.replace("</body>", '<script>{ const T = { 3: ["भांजों ने मामा को", "किया बेहोश!", "नकुल-सहदेव vs शल्य 😳"] }[new URLSearchParams(location.search).get("cvt")]; if (T) addEventListener("DOMContentLoaded", () => { document.getElementById("cvl1").textContent = T[0]; document.getElementById("cvl2").textContent = T[1]; document.querySelector("#cv .red").textContent = T[2]; }); }</script></body>', 1)
open("mahabharata-day7-3d.html", "w").write(s)
print("ok")

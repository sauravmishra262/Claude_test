# Mahabharata Day 4 (3D war-camera): no named formation in the text, so the Kaurava army comes as a wide wave whose two
# ends curl forward and crash on the Pandava wall (the wing strike that worked on Day 2 and Day 3). Story: Abhimanyu
# surrounded by five maharathis, Arjuna breaks the ring; Duryodhana's elephants charge Bhima and fall to his gada;
# Bhima kills eight of Duryodhana's brothers (counter 1-8); Bhagadatta's arrow knocks Bhima out; Ghatotkacha comes
# down from the sky and the Kauravas flee; Bhishma stops the battle; gold Makara outline teases Day 5.
# Built on the Day 3 page. Run from kahani-reels/: python3 tools/mk_mahabharata_day3_3d.py && python3 tools/mk_mahabharata_day4_3d.py
s = open("mahabharata-day3-3d.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
def RB(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]
def RL(start, new):  # replace the rest of the line from start
    global s
    i = s.index(start); j = s.index("\n", i); s = s[:i] + new + s[j:]

R("Mahabharata Day 3 (Kaurava Garuda vs Pandava half-moon)", "Mahabharata Day 4 (the Kaurava wave, Bhima and Ghatotkacha)")
R('<div id="day">तीसरा दिन</div>', '<div id="day">चौथा दिन</div>')
R('<div id="dn">दिन 3 / 18</div>', '<div id="dn">दिन 4 / 18</div>')
R('<div class="num" id="nk">23,23,100</div>', '<div class="num" id="nk">22,64,700</div>')
R('<div class="num" id="np">14,59,500</div>', '<div class="num" id="np">14,28,300</div>')
R("fmtIN(2323100 - lk - yv)", "fmtIN(2264700 - lk - yv)"); R("fmtIN(1459500 - lp + yv)", "fmtIN(1428300 - lp + yv)")
RB("const TITLES = [", "const CON = ", '''const TITLES = ["कौरव सेना की लहर", "पांडवों की दीवार", "अभिमन्यु घिरा", "अर्जुन ने तोड़ा घेरा", "भीम बनाम हाथी सेना",
  "भीम ने मारे आठ भाई", "भगदत्त का बाण", "घटोत्कच की माया", "भीष्म ने रोका युद्ध", "चौथा दिन, पांडवों के नाम"];
''')
RL("const CON = ", "const CON = () => MEET;")
R('fetch(Q.get("vo") || "voiceover/day3-3d/day3-timeline.json")', 'fetch(Q.get("vo") || "voiceover/day4-3d/day4-timeline.json")')
R('fetch("voiceover/day3-3d/day3-timeline.json")', 'fetch("voiceover/day4-3d/day4-timeline.json")')

# ---- formations: the Kaurava wave (the ends are the "wings") and the Pandava wall
RB("const VY = true;", "window.COUNTS", r'''const VY = true;
const KU = x => Math.min(1.2, Math.abs(x - 540) / 460), KWAVE = x => 740 + 70 * KU(x) * KU(x), KBACK = x => 470 + 125 * KU(x) * KU(x) - 18 * Math.abs(Math.sin((x - 540) / 70));   // the wave: a wide arc whose ends reach forward, a scalloped back edge
{ SOL.length = 0;
  const wmask = draw => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const m = c.getContext("2d"); m.translate(60, -300); m.fillStyle = "#fff"; m.strokeStyle = "#fff"; m.lineJoin = "round"; draw(m); return m.getImageData(0, 0, 1200, 1200).data; };
  const inW = (M, x, y) => { const ix = Math.round(x + 60), iy = Math.round(y - 300); return ix >= 0 && iy >= 0 && ix < 1200 && iy < 1200 && M[(iy * 1200 + ix) * 4] > 128; };
  const MK = wmask(m => { m.beginPath(); m.moveTo(100, KBACK(100)); for (let x = 100; x <= 985; x += 6) m.lineTo(x, KBACK(x)); for (let x = 985; x >= 100; x -= 6) m.lineTo(x, KWAVE(x)); m.closePath(); m.fill(); });
  const MP = wmask(m => { m.beginPath(); m.moveTo(125, 870); m.quadraticCurveTo(540, 815, 960, 870); m.lineTo(960, 990); m.quadraticCurveTo(540, 945, 125, 990); m.closePath(); m.fill(); m.beginPath(); m.roundRect(320, 1015, 440, 90, 40); m.fill(); });
  const pE = x => { let y = 800; while (y < 1500 && !inW(MP, x, y)) y += 3; return y; };
  let r = 0; for (let y = 310; y < 1490; y += STEP * 0.87, r++) for (let x = -40 + (r & 1 ? STEP / 2 : 0); x < 1120; x += STEP) { const xx = x + (rnd() - 0.5) * 4.2, yy = y + (rnd() - 0.5) * 4.2;
    if (inW(MK, xx, yy)) { const wing = xx > 740 ? 1 : xx < 340 ? -1 : 0, d = KWAVE(xx) - yy;
      SOL.push({ x: xx, y: yy, a: "K", grp: d < 50 ? 0 : yy < 470 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing, kal: !wing && xx > 600 && xx < 738 && yy < KBACK(xx) + 100 ? 1 : 0 }); }
    else if (inW(MP, xx, yy)) { const d = yy - pE(xx);
      SOL.push({ x: xx, y: yy, a: "P", grp: d < 50 ? 0 : yy > 1030 ? 2 : 1, front: clamp(1 - d / 150), v: (rnd() * 10) | 0, ph: rnd() * 7, dieT: 1e9, flag: rnd() < 0.022, wing: 0, horn: 0 }); } } }
''')

# ---- motion over the day
RB("const KF0 = () =>", "function assignDeaths()", r'''const KF0 = () => 760, PF0 = () => 850;
const MEET = 2.6;                                     // the fronts meet here
const STRIKE = () => WD(0, 13);                       // "उमड़ पड़ी": the wave's ends crash on the Pandava flanks
const BURST = () => WD(3, 10);                        // "घेरा तोड़": Arjuna's arrows break the ring round Abhimanyu
const HIT_GADA = () => WD(4, 14);                     // "गिरा दिए": Bhima's gada fells the elephants
const KILL = k => lerp(WD(5, 6), E(5) - 0.1, k / 7);  // Bhima kills the eight brothers, one after another
const HIT_BH = () => WD(6, 9);                        // Bhagadatta's arrow: Bhima faints
const GLAND = () => WD(7, 7), FLEE = () => WD(7, 14); // Ghatotkacha lands; the Kauravas run
const HIT_SATYAKI = () => 1e9, PUSH = BURST, STORM = () => 1e9;
const FLAPS = () => [1.4, MEET, STRIKE()];
function flap(t) { let v = 0; for (const T of FLAPS()) { const u = t - T; if (u < -0.6 || u > 0.3) continue;
    v += u < -0.15 ? -0.6 * ease((u + 0.6) / 0.45) : u < 0 ? -0.6 + 0.9 * Math.pow((u + 0.15) / 0.15, 2) : 0.3 * (1 - ease(u / 0.3)); } return v; }
const MST = 130, mk = t => 1 - Math.pow(1 - seg(t, 0, MEET), 2);
function advP(t) { return 30 * mk(t); }
function advK(t) { return 60 * mk(t); }
function retreat(t) { return 0; }
function warAmt(t) { if (CV) return 0; return ease(seg(t, MEET - 0.6, MEET + 0.4)) * (1 - 0.7 * ease(seg(t, B(8), B(8) + 2.2))); }
function flee(t) { return ease(seg(t, FLEE() - 0.2, E(7) + 0.6)); }
function front(x, t) { const dx = x - 540;
  const crest = 70 * ease(seg(t, STRIKE() - 0.3, STRIKE() + 0.5)) * (1 - ease(seg(t, E(1), B(2) + 0.5)));
  const G = -170 * flee(t), sway = 12 * Math.sin(t * 0.45 + x * 0.0045) * warAmt(t);
  return crest * Math.exp(-Math.pow(dx / 220, 2)) + G + sway; }
const bulge = front;
function reinf(t) { return ease(seg(t, MEET, B(3))) * (1 - 0.6 * ease(seg(t, B(8), E(8)))); }
function pincer(t) { return 0; }
function wings(t) { if (CV) return 1; return (0.45 * ease(seg(t, 0.5, MEET + 0.1)) + 0.55 * ease(seg(t, STRIKE() - 0.45, STRIKE() + 0.1)) + 0.65 * flap(t)) * (1 - 0.7 * flee(t)); }
function wingPt(sd, t) { return solPos({ x: 540 + sd * 400, y: 600, a: "K", grp: 1, front: 0.5, ph: 0, wing: sd, wf: 0, mix: 0.5 }, t); }
let BSF = null, WCN = {};
function press(t) { return ease(seg(t, CON(), CON() + 2.4)) * (1 - 0.6 * flee(t)); }
function solPos(s, t) { let x = s.x, y = s.y; const F = front(s.x, t), w = warAmt(t);
  if (s.a === "K") { y += advK(t) - MST * (1 - mk(t)) + F * (0.75 + 0.25 * s.front) + 50 * press(t) * (0.6 + 0.4 * s.front) + (85 * (s.rear || 0) + 45 * (1 - s.front)) * reinf(t);
    if (s.wing) { const k = wings(t), px = 540 + s.wing * 200, py = 600, th = s.wing * 0.7 * k * clamp((Math.abs(s.x - 540) - 200) / 160), c = Math.cos(th), sn = Math.sin(th), rx = s.x - px, ry = s.y - py;   // the wave's end curls down round its shoulder as one block
      const bb = clamp((Math.abs(s.x - 540) - 200) / 160); x += px + rx * c - ry * sn - s.x - s.wing * 30 * k * bb; y += py + rx * sn + ry * c - s.y + 60 * k * bb;
      const wf = s.wf || 0, kk = CV ? 0 : clamp((k - 0.4) / 0.3); if (wf > 0 && kk > 0) { const mz = 0.55 + 0.45 * Math.sin(s.x * 0.03 + t * 0.4), m = (8 + 48 * Math.pow(s.mix || 0, 1.4) * mz) * wf * kk;
        x += -s.wing * 0.35 * m + Math.sin(t * 2.4 + s.ph) * 1.3 * wf * kk; y += 0.9 * m + Math.cos(t * 2.1 + s.ph) * 1.3 * wf * kk; } }
    if (s.kal && KALT) { const ch = ease(seg(t, WD(4, 4), HIT_GADA() + 0.1)); if (ch > 0) { const [bx, by] = KALT(Math.min(t, HIT_GADA() + 0.1)); x = lerp(x, bx + (s.x - 670) * 0.6, ch); y = lerp(y, by - 95 + (s.y - 590) * 0.6, ch); } } }
  else { y += -advP(t) + MST * (1 - mk(t)) - (85 * (s.rear || 0) + 45 * (1 - s.front)) * reinf(t) - 40 * ease(seg(t, FLEE(), E(7) + 0.8)) * (0.5 + 0.5 * s.front); }
  if (w > 0 && s.front > 0.3 && !s.wing && !s.kal) { const f = (s.front - 0.3) / 0.7 * w * (1 - 0.8 * flee(t)), mz = 0.55 + 0.45 * Math.sin(s.x * 0.021 + t * 0.35) * Math.sin(s.x * 0.007 - t * 0.2);
    y += (s.a === "K" ? 1 : -1) * (10 + 50 * Math.pow(s.mix || 0, 1.4) * mz) * f; x += Math.sin(t * 2.4 + s.ph) * 1.3 * f; y += Math.cos(t * 2.1 + s.ph) * 1.3 * f; }
  return [x, y]; }
''')
RB("function assignDeaths()", "// heroes: path keys", r'''function assignDeaths() {
  const Z = [["P", 0, 280, STRIKE() - 0.1, E(1), 0.55, 0.7], ["P", 800, 1080, STRIKE() - 0.1, E(1), 0.55, 0.7],   // the wave's ends smash the flanks
    ["K", 0, 300, MEET + 0.3, E(7), 0.35, 0.6], ["K", 780, 1080, MEET + 0.3, E(7), 0.35, 0.6],
    ["K", 330, 560, BURST() - 0.1, E(3) + 0.4, 0.4, 0.5],                                                          // Arjuna's arrows round Abhimanyu
    ["K", 600, 900, KILL(0) - 0.1, E(5) + 0.4, 0.35, 0.5],                                                         // Bhima's rampage
    ["K", 200, 880, FLEE() - 0.2, E(7) + 0.5, 0.35, 0.5],                                                          // routed by Ghatotkacha
    ["K", 0, 1080, MEET + 0.2, E(7), 0.12, 0.4], ["P", 0, 1080, MEET + 0.2, E(7), 0.12, 0.4]];
  for (const s of SOL) { if (s.kal) { const u = rnd(); if (u < 0.75) s.dieT = HIT_GADA() + 0.05 + rnd() * 0.35; else if (u < 0.92) s.dieT = HIT_GADA() + 0.5 + rnd() * 1.6; continue; } if (s.grp === 2) continue;
    for (const [a, x0, x1, t0, t1, ch, dep] of Z) { if (s.a !== a || s.x < x0 || s.x > x1) continue; const d = 1 - s.front; if (d > dep) continue;
      if (rnd() < ch * (1 - d / dep * 0.5)) { const dt = t0 + (d / dep) * (t1 - t0) * 0.85 + rnd() * 0.6; if (dt < s.dieT) s.dieT = dt; } } } }
function losses(t) { const k = ease(seg(t, MEET, E(7) + 0.5)); return [Math.round(lerp(0, 61800, Math.pow(k, 1.2)) / 10) * 10, Math.round(lerp(0, 24600, Math.pow(k, 0.8)) / 10) * 10]; }

''')
# ---- heroes
RB("let HEROES = [];", "// Kalinga elephant herd", r'''let HEROES = [];
const FIVE = ["ashva", "shalya", "bhuri", "chitra", "shalaj"];
function setupHeroes() {
  const hk = (a, p) => t => solPos({ x: p[0], y: p[1], a, grp: 1, front: 0, ph: 0, wing: 0, horn: 0, mix: 0.5 }, t);
  const D = [ // id, army, kind, name, place, label side, size
    ["bhishma", "K", "chariot", "भीष्म", [540, 700], [-1, -1], 1.25],
    ["drona", "K", "chariot", "द्रोण", [420, 560], [-1, -1]],
    ["duryo", "K", "chariot", "दुर्योधन", [540, 565], [1, -1], 1.1],
    ["bhaga", "K", "elephant", "भगदत्त", [700, 575], [1, -1], 1.1],
    ["ashva", "K", "chariot", "अश्वत्थामा", [370, 640], [-1, -1]],
    ["shalya", "K", "chariot", "शल्य", [430, 600], [-1, 1]],
    ["bhuri", "K", "chariot", "भूरिश्रवा", [610, 640], [1, -1]],
    ["chitra", "K", "chariot", "चित्रसेन", [480, 660], [1, -1]],
    ["shalaj", "K", "chariot", "शल-पुत्र", [650, 590], [1, -1]],
    ["arjuna", "P", "chariot", "अर्जुन", [300, 900], [-1, 1], 1.15],
    ["bhima", "P", "chariot", "भीम", [690, 880], [1, 1], 1.15],
    ["abhi", "P", "chariot", "अभिमन्यु", [460, 880], [1, 1], 0.9],
    ["dhrishta", "P", "chariot", "धृष्टद्युम्न", [170, 950], [-1, 1]],
    ["satyaki", "P", "chariot", "सात्यकि", [910, 950], [1, 1]],
    ["yudhi", "P", "chariot", "युधिष्ठिर", [540, 1090], [1, 1]]];
  const F = {}; for (const d of D) F[d[0]] = hk(d[1], d[4]);
  // Abhimanyu dashes into the Kaurava front and is cut off; he comes back once Arjuna breaks the ring
  const abK = t => { const p = F.abhi(t), o = ease(seg(t, B(2) + 0.05, WD(2, 4))) * (1 - ease(seg(t, BURST() + 0.2, E(3) + 0.5))); return [p[0], p[1] - 150 * o]; };
  // the five close round him, and are thrown back by Arjuna's arrows
  const ring5 = (id, i) => t => { const h = F[id](t), c = ease(seg(t, B(2) + 0.3, WD(2, 9))) * (1 - ease(seg(t, BURST(), BURST() + 0.45))), a = Math.PI * (1.05 + i * 0.225), A = abK(t);
    return [lerp(h[0], A[0] + Math.cos(a) * 78, c), lerp(h[1], A[1] + Math.sin(a) * 62, c)]; };
  // Bhima steps out onto open sand to meet the elephants
  const bhK = t => { const p = F.bhima(t), o = ease(seg(t, B(4), WD(4, 8))) * (1 - ease(seg(t, B(8), E(8)))); return [p[0], p[1] - 60 * o]; };
  KALT = bhK;
  const SHOW = { bhishma: t => !CV && t < B(1) + 0.2, bhima: t => CV || (t > WD(1, 6) - 0.1 && t < WD(1, 8) - 0.1) || (t > B(4) - 0.2 && t < HIT_BH()),
    arjuna: t => (t > WD(1, 8) - 0.1 && t < E(1) + 0.3) || (t > B(3) - 0.2 && t < E(3) + 0.3), abhi: t => t > B(2) - 0.2 && t < B(3) - 0.2,
    bhaga: t => t > B(6) - 0.2 && t < HIT_BH() + 0.3 };
  const MOVE = { abhi: abK, bhima: bhK }; FIVE.forEach((id, i) => MOVE[id] = ring5(id, i));
  HEROES = D.map(d => ({ id: d[0], a: d[1], kind: d[2], nm: d[3], lab: d[5], big: d[6] || 1, at: MOVE[d[0]] || F[d[0]], show: SHOW[d[0]] || (FIVE.includes(d[0]) ? (t => t > WD(2, 5) && t < BURST() + 0.4) : (t => false)),
    faint: d[0] === "bhima" ? (t => t > HIT_BH() && t < GLAND() + 0.4) : null }));
}
''')
R('g.save(); if (dead) { g.globalAlpha = 0.55; g.filter = "grayscale(1)"; }', 'g.save(); if (dead || (h.faint && h.faint(t))) { g.globalAlpha = 0.55; g.filter = "grayscale(1)"; }')
# ---- arrows
RB("  const HB = id => HEROES.find(h => h.id === id).at(t);\n  const glowArrow", "function ring(", r'''  const HB = id => HEROES.find(h => h.id === id).at(t);
  const glowArrow = (A, Bp, HS, dur, arc, col = "200,245,255") => { if (t < HS - dur || t > HS + 0.6) return; const p = seg(t, HS - dur, HS);
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; const P = q => PJ(lerp(A[0], Bp[0], q), lerp(A[1], Bp[1], q), 12 + Math.sin(q * Math.PI) * arc);
    if (t < HS) { for (let j = 0; j < 14; j++) { const q0 = p - j * 0.025, q1 = q0 - 0.025; if (q1 < 0) break; const a = P(q0), b = P(q1), f = 1 - j / 14;
        g.strokeStyle = `rgba(${col},${0.9 * f})`; g.lineWidth = 3 + 11 * f; g.shadowBlur = 24; g.shadowColor = `rgb(${col})`; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      const h = P(p); g.fillStyle = "#fff"; g.beginPath(); g.arc(h[0], h[1], 11, 0, 7); g.fill(); }
    else { const u = (t - HS) / 0.6, [sx, sy, k] = PJ(Bp[0], Bp[1], 6); g.fillStyle = `rgba(255,245,230,${0.8 * (1 - u)})`; g.beginPath(); g.arc(sx, sy, (12 + 60 * u) * k, 0, 7); g.fill(); }
    g.restore(); };
  { const HS = HIT_BH(); glowArrow(HB("bhaga"), HEROES.find(h => h.id === "bhima").at(HS), HS, 1.1, 150, "255,190,120"); }   // Bhagadatta's arrow at Bhima
  if (t > WD(3, 3) && t < BURST() + 0.5) { const A = HB("arjuna"), w = clamp((BURST() + 0.5 - t) / 0.4), T = HB("abhi");          // Arjuna's arrows on the ring round Abhimanyu
    for (let i = 0; i < 70; i++) { const Q = ARW[i % ARW.length], a = Q[0], c = Q[2], d = Q[3]; const p = (t * (1.4 + c * 0.6) + d) % 1, an = a * Math.PI * 2;
      streak(A[0] + (c - 0.5) * 40, A[1] - 10, T[0] + Math.cos(an) * 80, T[1] + Math.sin(an) * 64, p, 100, `rgba(170,255,240,${0.95 * w})`, 2.6); } } }
''')
R("const fx = front(x0, t), ky = 720 + advK(t) + fx * gauss((x0 - 540) / 300), py = 980 - advP(t) + retreat(t) + 120 * gauss((x0 - 540) / 250), s0 = up ? py + 10 : ky - 10, s1 = up ? ky - 60 : py + 60;",
  "const fx = front(x0, t), ky = KWAVE(x0) + advK(t) + fx, py = 850 - advP(t), s0 = up ? py + 10 : ky - 10, s1 = up ? ky - 60 : py + 60;")
# rings: one at a time on the hero of each beat
i = s.index('  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring('); j = s.index("\n", i)
s = s[:i] + '''  if (!CV) { const HB = id => HEROES.find(h => h.id === id).at(t); ring(...HB("bhishma"), t, MEET, "255,230,170"); ring(...HB("abhi"), t, WD(2, 5), "255,150,110", 2); ring(...HB("abhi"), t, BURST(), "200,255,245");
    ring(...HB("bhima"), t, HIT_GADA(), "255,220,150", 2); ring(...HB("bhima"), t, HIT_BH(), "255,190,120", 2); for (const sd of [-1, 1]) { const w = wingPt(sd, STRIKE()); ring(w[0], w[1] + 60, t, STRIKE(), "240,205,150", 2); } }''' + s[j:]
# ---- Day 4 events (brothers + counter, Ghatotkacha) and the gold Makara at the end, in place of Krishna / gada
RB("function krishna(t)", "const CVCAM", r'''function brothers(t) { if (CV) return; const t0 = WD(5, 2), bh = HEROES.find(h => h.id === "bhima");   // eight of Duryodhana's brothers charge Bhima and fall, a counter counts them
  for (let k = 0; k < 8; k++) { const T = KILL(k), st = lerp(t0, T - 0.5, 0.25 + 0.1 * (k % 3)); if (t < st || t > T + 0.7) continue; const B0 = bh.at(T), sx0 = 560 + (k % 4) * 55, sy0 = KWAVE(sx0) + advK(t) - 10,
      a = (k / 8 - 0.5) * 2.4, tx = B0[0] + Math.sin(a) * 70, ty = B0[1] - 70 - Math.cos(a) * 20, q = ease(clamp((t - st) / (T - st))), [x, y, kk] = PJ(lerp(sx0, tx, q), lerp(sy0, ty, q), 14);
    if (t < T) { g.fillStyle = "#3a0c08"; g.strokeStyle = "#ff8a6a"; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 17 * kk, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#ffd7c8"; g.beginPath(); g.arc(x, y, 6 * kk, 0, 7); g.fill(); }
    else { const u = (t - T) / 0.7; g.strokeStyle = `rgba(255,170,120,${1 - u})`; g.lineWidth = 4; g.beginPath(); g.arc(x, y, (10 + 40 * u) * kk, 0, 7); g.stroke();
      g.globalAlpha = 1 - u; g.strokeStyle = "#ffdfcc"; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 9, y - 9); g.lineTo(x + 9, y + 9); g.moveTo(x + 9, y - 9); g.lineTo(x - 9, y + 9); g.stroke(); g.globalAlpha = 1; } }
  const n = [...Array(8).keys()].filter(k => t >= KILL(k)).length, al = clamp((t - KILL(0) + 0.05) / 0.15) * clamp((E(5) + 1.2 - t) / 0.4); if (n === 0 || al <= 0) return;
  const pop = 1 + 0.9 * (1 - easeOut(clamp((t - KILL(n - 1)) / 0.16))); g.save(); g.globalAlpha = al; g.translate(540, 600); g.textAlign = "center";
  g.font = '800 34px "Baloo 2"'; g.lineWidth = 8; g.strokeStyle = "#000"; g.strokeText("दुर्योधन के भाई", 0, -100); g.fillStyle = "#fff"; g.fillText("दुर्योधन के भाई", 0, -100);
  g.scale(pop, pop); g.font = '800 120px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#5a0a06"; g.strokeText(`${n} / 8`, 0, 30); g.fillStyle = "#ffd23a"; g.fillText(`${n} / 8`, 0, 30); g.restore(); }
function ghatot(t) { if (CV) return; const t0 = WD(7, 4) - 0.1, L = GLAND(), t1 = E(7) + 1.0; if (t < t0 || t > t1) return;   // Ghatotkacha: a huge purple light-form comes down from the sky
  const a = clamp((t - t0) / 0.2) * clamp((t1 - t) / 0.6), q = easeOut(clamp((t - t0) / (L - t0))), W0 = [600, 830], [gx, gy, k] = PJ(W0[0], W0[1] - 60 * advK(t) / 60, lerp(900, 30, q));
  g.save(); g.globalAlpha = a;
  const haze = ease(seg(t, WD(7, 10) - 0.2, WD(7, 12))); if (haze > 0) { const [hx, hy] = PJ(540, 560, 0), gr = g.createRadialGradient(hx, hy, 0, hx, hy, 620 * haze + 1);
    gr.addColorStop(0, "rgba(80,20,120,.5)"); gr.addColorStop(0.6, "rgba(60,10,90,.32)"); gr.addColorStop(1, "rgba(40,0,60,0)"); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); }
  for (let i = 0; i < 10; i++) { const tt = t - i * 0.05, qq = easeOut(clamp((tt - t0) / (L - t0))), [tx, ty] = PJ(W0[0], W0[1], lerp(900, 30, qq)); g.fillStyle = `rgba(190,120,255,${0.18 * (1 - i / 10)})`; g.beginPath(); g.arc(tx, ty, (60 - 4 * i) * k, 0, 7); g.fill(); }
  const R0 = 120 * k * (1 + 0.06 * Math.sin(t * 7)), gr = g.createRadialGradient(gx, gy, 0, gx, gy, R0 * 2.2); gr.addColorStop(0, "rgba(255,235,255,.95)"); gr.addColorStop(0.18, "rgba(200,120,255,.85)"); gr.addColorStop(0.55, "rgba(110,30,180,.45)"); gr.addColorStop(1, "rgba(60,0,110,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(gx, gy, R0 * 2.2, 0, 7); g.fill();
  const u = (t - L) / 0.9; if (u > 0 && u < 1) { g.strokeStyle = `rgba(220,170,255,${1 - u})`; g.lineWidth = 8 * (1 - u) + 2; g.beginPath(); g.ellipse(gx, gy, (40 + 420 * easeOut(u)) * k, (40 + 420 * easeOut(u)) * k * SQ, 0, 0, 7); g.stroke(); }
  g.font = '800 46px "Baloo 2"'; g.textAlign = "center"; g.lineWidth = 10; g.strokeStyle = "rgba(20,0,30,.9)"; g.strokeText("घटोत्कच", gx, gy + R0 * 1.1 + 40); g.fillStyle = "#e6c8ff"; g.fillText("घटोत्कच", gx, gy + R0 * 1.1 + 40); g.restore(); }
''')
RB("function craneGlow(t) {", "// ---------- render ----------", r'''function craneGlow(t) { brothers(t); ghatot(t); if (COVER || CV) return; const t0 = WD(9, 10) - 0.3, k = ease(seg(t, t0, t0 + 1.4)), dk = seg(t, t0 - 0.4, t0 + 0.3); if (dk <= 0) return;
  const gr = g.createLinearGradient(0, 380, 0, 1350); gr.addColorStop(0, `rgba(8,4,2,${0.7 * dk})`); gr.addColorStop(0.8, `rgba(8,4,2,${0.55 * dk})`); gr.addColorStop(1, "rgba(8,4,2,0)"); g.fillStyle = gr; g.fillRect(0, 380, 1080, 970);
  // Makara (crocodile) seen from above, snout toward the Pandavas: right half mirrored
  const RH = [[0, 330], [22, 300], [34, 220], [48, 160], [72, 118], [76, 70], [58, 40], [92, 10], [178, 52], [196, 30], [118, -20], [116, -120], [118, -190], [196, -232], [184, -258], [100, -246], [70, -300], [44, -380], [26, -460], [0, -540]];
  const P = new Path2D(); RH.forEach(([x, y], i) => i ? P.lineTo(x, y) : P.moveTo(x, y)); for (let i = RH.length - 1; i >= 0; i--) P.lineTo(-RH[i][0], RH[i][1]);
  for (const sd of [-1, 1]) { P.moveTo(sd * 30 + 7, 128); P.arc(sd * 30, 128, 7, 0, 7); }
  for (let y = -60; y > -470; y -= 46) { const w = y > -240 ? 60 : 40 * (1 + y / 560); P.moveTo(-w, y); P.lineTo(0, y - 18); P.lineTo(w, y); }
  g.save(); g.translate(540, 840); g.scale(0.46, 0.46); g.lineJoin = "round"; g.lineCap = "round"; g.setLineDash([5200 * k, 99999]);
  for (const [lw, col, bl] of [[16, "rgba(255,190,60,.35)", 24], [7, "rgba(255,214,90,.95)", 12], [2.6, "#fff6d0", 0]]) { g.shadowBlur = bl; g.shadowColor = "#ffb030"; g.strokeStyle = col; g.lineWidth = lw; g.stroke(P); }
  g.setLineDash([]); g.restore();
  const q = clamp((t - WD(9, 12) + 0.1) / 0.25); if (q > 0) { g.save(); g.globalAlpha = q; g.translate(540, 520); const sc = 1 + 1.2 * (1 - easeOut(clamp((t - WD(9, 12) + 0.1) / 0.18))); g.scale(sc, sc); g.textAlign = "center";
    g.font = '800 40px "Baloo 2"'; g.lineWidth = 9; g.strokeStyle = "#000"; g.strokeText("कल · पाँचवाँ दिन", 0, -62); g.fillStyle = "#ffd23a"; g.fillText("कल · पाँचवाँ दिन", 0, -62);
    g.font = '800 92px "Baloo 2"'; g.lineWidth = 14; g.strokeStyle = "#5a0a06"; g.strokeText("मकर व्यूह?", 0, 30); g.fillStyle = "#fff"; g.fillText("मकर व्यूह?", 0, 30); g.restore(); } }
''')
# ---- camera
i = s.index("  const K = [[0, [540, 905, 0.64]]"); j = s.index("\n", i)
s = s[:i] + "  const K = [[0, [540, 830, 0.64]], [MEET + 0.2, [540, 840, 0.76]], [B(1) + 0.2, [540, 850, 0.74]], [B(2) + 0.3, [470, 790, 0.84]], [E(3), [490, 800, 0.82]], [B(4) + 0.2, [700, 790, 0.82]], [B(6) + 0.2, [690, 760, 0.8]], [B(7) + 0.2, [570, 730, 0.72]], [B(8) + 0.5, [540, 820, 0.72]], [WD(9, 7) - 0.2, [540, 820, 0.72]], [WD(9, 7) + 1.2, [540, 700, 0.84]], [DURATION + 1, [540, 700, 0.85]]];" + s[j:]
i = s.index("for (const [h0, amp] of ["); j = s.index("]) {", i)
s = s[:i] + "for (const [h0, amp] of [[MEET, 6], [STRIKE(), 10], [BURST(), 6], [HIT_GADA(), 12], [KILL(7), 7], [HIT_BH(), 7], [GLAND(), 12]" + s[j:]
R("const sun = ease(seg(t, B(9) - 0.3, B(9) + 2.0));", "const sun = ease(seg(t, B(8) - 0.3, B(8) + 2.0));")
# ---- army tags
R('armyTag(A[0], A[1], "कौरव सेना", "गरुड़ व्यूह", ARMY.K.ui, tp); armyTag(P[0], P[1], "पांडव सेना", "अर्धचंद्र व्यूह", ARMY.P.ui, tk); }',
  'armyTag(A[0], A[1], "कौरव सेना", "सेनापति भीष्म", ARMY.K.ui, tp); armyTag(P[0], P[1], "पांडव सेना", "सेनापति धृष्टद्युम्न", ARMY.P.ui, tk); }')
R("const A = PJ(540, 400 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1420 - advP(t) + MST * (1 - mk(t)), 20);", "const A = PJ(540, 450 + advK(t) - MST * (1 - mk(t)), 20), P = PJ(540, 1200 - advP(t) + MST * (1 - mk(t)), 20);")
# ---- cover (?cv=1)
R('<div class="tag">महाभारत · तीसरा दिन</div>', '<div class="tag">महाभारत · चौथा दिन</div>')
R('id="cvl1">कृष्ण ने तोड़ी कसम', 'id="cvl1">भीम ने मारे')
R('id="cvl2">उठाया सुदर्शन चक्र!', 'id="cvl2">दुर्योधन के 8 भाई!')
R('<div class="red">गरुड़ vs अर्धचंद्र 😳', '<div class="red">फिर आया घटोत्कच 😳')
R("<b>कौरव</b> &nbsp;गरुड़ व्यूह &nbsp;·&nbsp; <i>पांडव</i> &nbsp;अर्धचंद्र व्यूह", "<b>कौरव</b> &nbsp;भीष्म &nbsp;·&nbsp; <i>पांडव</i> &nbsp;धृष्टद्युम्न")

# ---- enhancement versions: ?v=a (arena rings + Ghatotkacha scatter), ?v=b (+ slow-motion hits + light spotlight dim)
R("const hk = (a, p) => t => solPos({ x: p[0], y: p[1], a, grp: 1,", "const hk = (a, p) => t => solPos({ hero: 1, x: p[0], y: p[1], a, grp: 1,")
R("function wingPt(sd, t) { return solPos({ x:", "function wingPt(sd, t) { return solPos({ hero: 1, x:")
R("function solPos(s, t) { let x = s.x, y = s.y; const F = front(s.x, t), w = warAmt(t);", r"""const VV = Q.get("v") || "", ENH = VV === "a" || VV === "b", SLOWV = VV === "b", DIMV = VV === "b";
// arenas: while a big fight is on, the soldiers round the hero step back and leave a ring of open sand
const ARENAS = () => [["abhi", B(2) + 0.1, WD(2, 5), BURST() + 0.3, E(3) + 0.6, 125], ["bhima", B(4) - 0.1, WD(4, 5), HIT_BH() + 0.4, B(7) + 0.4, 135]];
let ARC = { t: -1, a: [] };
function arenasAt(t) { if (ARC.t === t) return ARC.a; const a = [];
  for (const [id, t0, t1, t2, t3, R] of ARENAS()) { const k = ease(seg(t, t0, t1)) * (1 - ease(seg(t, t2, t3))); if (k <= 0) continue; const h = HEROES.find(q => q.id === id); if (!h) continue; const [x, y] = h.at(t); a.push([x, y + 10, R * k]); }
  ARC = { t, a }; return a; }
const GHC = [600, 830];
function solPos(s, t) { let [x, y] = solPos0(s, t); if (!ENH || s.hero || CV) return [x, y];
  if (!s.kal) for (const [cx, cy, R] of arenasAt(t)) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) + 1e-6; if (d < R * 1.6) { const nd = d + R * Math.pow(1 - d / (R * 1.6), 1.3) * 1.0; x = cx + dx / d * nd; y = cy + dy / d * nd; } }
  if (s.a === "K") { const k = easeOut(seg(t, GLAND() - 0.05, GLAND() + 0.9)) * (1 - ease(seg(t, B(8) + 0.4, E(8) + 1.2))); if (k > 0) { const dx = x - GHC[0], dy = y - GHC[1], d = Math.hypot(dx, dy) + 1e-6;
      const nd = d + k * 240 * clamp(1 - d / 520); x = GHC[0] + dx / d * nd; y = GHC[1] + Math.min(dy, -8) / d * nd + (dy > -8 ? dy + 8 : 0); } }
  return [x, y]; }
function solPos0(s, t) { let x = s.x, y = s.y; const F = front(s.x, t), w = warAmt(t);""")
# slow motion on the three biggest hits: scene time slows to 0.3x round the hit and catches up after, so every hit stays on its word
R("function render(t) {\n", """const SLOWT = () => [HIT_GADA(), KILL(7), HIT_BH()];
function slowT(t) { if (!SLOWV) return t; let o = 0; for (const T of SLOWT()) { const w = 0.42, x = (t - T) / w; o += -0.7 * w * x * Math.exp(-x * x); } return t + o; }
function spot(t) { if (!DIMV) return; for (const [cx, cy, R] of arenasAt(t)) { const k = clamp(R / 125); const [sx, sy, kk] = PJ(cx, cy, 10), r = R * 1.9 * kk;
    const gr = g.createRadialGradient(sx, sy, r * 0.75, sx, sy, r * 2.6); gr.addColorStop(0, "rgba(10,6,2,0)"); gr.addColorStop(1, `rgba(10,6,2,${0.3 * k})`); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); } }
function render(t) { const TR = t; t = slowT(t);
""")
R("  hud(t);\n}\nfunction hud(t) {", "  hud(TR);\n}\nfunction hud(t) {")
R("  const labs = [];\n  if (CV) armyOutline(t);", "  const labs = [];\n  if (CV) armyOutline(t); spot(t);")
# Ghatotkacha's shadow sweeps over the Kauravas before he lands
R("  const haze = ease(seg(t, WD(7, 10) - 0.2, WD(7, 12)));", """  if (ENH) { const sq = seg(t, t0, L + 0.1); if (sq > 0 && sq < 1) { const [hx, hy, hk2] = PJ(lerp(1100, GHC[0], easeOut(sq)), lerp(380, GHC[1] - 40, easeOut(sq)), 0), rr = 260 * hk2 * (0.6 + 0.4 * sq);
      const sg = g.createRadialGradient(hx, hy, 0, hx, hy, rr); sg.addColorStop(0, `rgba(20,0,30,${0.55 * Math.sin(Math.PI * sq)})`); sg.addColorStop(1, "rgba(20,0,30,0)"); g.fillStyle = sg; g.beginPath(); g.ellipse(hx, hy, rr, rr * SQ, 0, 0, 7); g.fill(); } }
  const haze = ease(seg(t, WD(7, 10) - 0.2, WD(7, 12)));""")
# cover "b": the version-B scene frozen while all eight brothers ring Bhima in the cleared space (owner's pick for the cover)
R('CV = Q.has("cv"); if (CV) document.body.classList.add("cv");', 'CV = Q.has("cv") && Q.get("cv") !== "b", CVB = Q.get("cv") === "b"; if (CV || CVB) document.body.classList.add("cv");')
R('if (CV || CVB) document.body.classList.add("cv");', 'if (CV || CVB) document.body.classList.add("cv"); if (Q.get("cvt") === "2") addEventListener("DOMContentLoaded", () => { document.getElementById("cvl1").textContent = "आसमान से उतरा"; document.getElementById("cvl2").textContent = "घटोत्कच!"; document.querySelector("#cv .red").textContent = "भाग खड़ी हुई कौरव सेना 😳"; });')
R("let [cx, cy, z] = COVER ? [540, 935, 1.05] : CV ? CVCAM : camAt(t);", "let [cx, cy, z] = COVER ? [540, 935, 1.05] : (CV || CVB) ? CVCAM : camAt(t);")
R("  if (!COVER) for (const [h0, amp]", "  if (!COVER && !CVB) for (const [h0, amp]")
R("function brothers(t) { if (CV) return; const t0 = WD(5, 2), bh = HEROES.find(h => h.id === \"bhima\");",
  "function brothers(t) { if (CV) return; const t0 = WD(5, 2), bh = HEROES.find(h => h.id === \"bhima\");\n  if (CVB && Q.get(\"cvt\") !== \"2\") { const [bx, by] = bh.at(t); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283 + 0.39, [x, y, kk] = PJ(bx + Math.cos(a) * 82, by + Math.sin(a) * 82, 14);\n      g.fillStyle = \"#3a0c08\"; g.strokeStyle = \"#ff8a6a\"; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 17 * kk, 0, 7); g.fill(); g.stroke(); g.fillStyle = \"#ffd7c8\"; g.beginPath(); g.arc(x, y, 6 * kk, 0, 7); g.fill(); } return; }")
R("  if (CV) armyOutline(t); spot(t);", "  if (CV || (CVB && (Q.get(\"cvt\") !== \"2\" || Q.has(\"ol\")))) armyOutline(t); spot(t);")
open("mahabharata-day4-3d.html", "w").write(s)
print("ok")

# Barbarika short reel in the Hanuman 5-places cut-out look (lib/cutout.js characters, painted paper sets, the v3 hook).
# Built from hanuman-places-v3.html (the map part stays loaded but unused).
# Run from kahani-reels/: python3 tools/mk_barbarika_2d.py   ->  barbarika-2d.html
s = open("hanuman-places-v3.html").read()
def R(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:90], c); s = s.replace(a, b)
def RB(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i); s = s[:i] + new + s[j:]

R("<title>हनुमान: 5 जगहें (2D cut-out + relief map, 9:16)</title>", "<title>बर्बरीक (2D cut-out, 9:16)</title>")
i = s.index('<div class="ov" id="hook">'); j = s.index("\n", i)
s = s[:i] + '<div class="ov" id="hook"><div class="ser">बर्बरीक</div><div class="tl">1 मिनट में</div><div class="tl2">पूरा महाभारत ख़त्म! 😳</div></div>' + s[j:]
R('VO = "voiceover/hanuman-5places-v3/h5"', 'VO = Q.get("vo") || "voiceover/barbarika-2d/bb"')
R("  #hook .tl2 {", "  #stamp { font-size: 62px; top: 236px !important; }\n  #hook .ser { font-size: 30px !important; }\n  #hook .tl2 {")
# the hook holds until line 2 starts; captions start then
R("const s = t < 4.0 || t > TL.duration - 0.55 ? null", "const s = t < B(1) - 0.05 || t > TL.duration - 0.55 ? null")
R("const hk = 1 - seg(t, 3.9, 4.25)", "const hk = 1 - seg(t, B(1) - 0.2, B(1) + 0.05)")

RB("const ALL = [1, 1, 1, 1, 1];", "const READY_TL", r'''// ---------------------------------------------------------------- Barbarika sets and props
function arrowG(x, y, ang, len, col, a = 1) {   // a glowing divine arrow, point toward ang
  c.save(); c.translate(x, y); c.rotate(ang); glow(len * 0.1, 0, len * 0.75, `rgba(${col},A)`, 0.5 * a); c.lineCap = "round";
  c.strokeStyle = `rgba(${col},${0.55 * a})`; c.lineWidth = 11; c.beginPath(); c.moveTo(-len / 2, 0); c.lineTo(len / 2, 0); c.stroke();
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-len / 2, 0); c.lineTo(len / 2 - 8, 0); c.stroke(); c.strokeStyle = `rgba(255,250,232,${a})`; c.lineWidth = 3; c.beginPath(); c.moveTo(-len / 2, 0); c.lineTo(len / 2 - 8, 0); c.stroke();
  c.beginPath(); c.moveTo(len / 2 + 14, 0); c.lineTo(len / 2 - 10, -10); c.lineTo(len / 2 - 4, 0); c.lineTo(len / 2 - 10, 10); c.closePath(); c.fillStyle = `rgb(${col})`; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke();
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(-len / 2 + 16, 0); c.lineTo(-len / 2 - 2, sd * 11); c.lineTo(-len / 2 - 8, sd * 9); c.lineTo(-len / 2 + 4, 0); c.closePath(); c.fillStyle = `rgb(${col})`; c.fill(); c.stroke(); }
  c.restore(); }
const ACOL = ["255,90,60", "255,210,60", "90,180,255"];
function threeArrows(cx, cy, t, sc = 1, a = 1) { for (let i = 0; i < 3; i++) { const ang = -Math.PI / 2 + (i - 1) * 0.42 + 0.05 * Math.sin(t * 2 + i), r = 70 * sc;
  arrowG(cx + Math.cos(ang) * r * 0.5, cy + Math.sin(ang) * r * 0.5 + 6 * Math.sin(t * 2.4 + i * 2), ang, 120 * sc, ACOL[i], a); } }
function soldiers(x0, x1, y0, rows, col, flag, n, t, seed, keep = 1) {   // a far army: rows of helmeted heads with spears and flags
  const q = RNG(seed); for (let r = 0; r < rows; r++) { const y = y0 + r * 16, s = 0.7 + r * 0.12; for (let i = 0; i < n; i++) { const qq = q(); if (qq > keep) continue; const x = x0 + (i + (r % 2) * 0.5) * (x1 - x0) / n + (q() - 0.5) * 4;
    c.strokeStyle = "rgba(60,40,30,.8)"; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x + 4 * s, y - 2); c.lineTo(x + 6 * s, y - 26 * s); c.stroke();
    c.fillStyle = col; c.beginPath(); c.arc(x, y, 6 * s, Math.PI, 0); c.lineTo(x + 6 * s, y + 10 * s); c.lineTo(x - 6 * s, y + 10 * s); c.closePath(); c.fill(); c.fillStyle = "#e8b880"; c.beginPath(); c.arc(x, y - 2 * s, 3.6 * s, 0, 7); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x, y - 4 * s, 4.2 * s, Math.PI, 0); c.fill();
    if (qq < 0.08 * keep) { const w = Math.sin(t * 4 + i) * 3; c.fillStyle = flag; c.beginPath(); c.moveTo(x + 6 * s, y - 26 * s); c.quadraticCurveTo(x + 14 * s, y - 24 * s + w, x + 22 * s, y - 22 * s); c.lineTo(x + 6 * s, y - 16 * s); c.closePath(); c.fill(); } } } }
function sandItem(x, y, s, q) { if (q < 0.5) { c.fillStyle = "rgba(150,100,50,.35)"; c.beginPath(); c.ellipse(x, y, 3 * s, 1.5 * s, 0, 0, 7); c.fill(); } else if (q < 0.65) tuft(x, y, s * 0.8, q, "#8a8a3a", "#c8b85a"); else if (q < 0.72) { c.fillStyle = "#b8946a"; c.beginPath(); c.ellipse(x, y - 2 * s, 7 * s, 4 * s, 0, 0, 7); c.fill(); } }
function heartLeaf(x, y, r, ang, col, edge) { c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.moveTo(0, r * 1.25); c.bezierCurveTo(-r * 1.3, r * 0.2, -r * 0.8, -r, 0, -r * 0.45); c.bezierCurveTo(r * 0.8, -r, r * 1.3, r * 0.2, 0, r * 1.25); c.closePath();
  c.fillStyle = col; c.fill(); c.lineWidth = 1.4; c.strokeStyle = edge; c.stroke(); c.beginPath(); c.moveTo(0, -r * 0.3); c.lineTo(0, r * 1.5); c.stroke(); c.restore(); }
let LEAVES = null;
function peepal(cx, cy, rx, ry, t, t0) {   // a giant peepal: thick trunk, heart leaves; the arrow spirals out and pierces every leaf
  if (!LEAVES) { const q = RNG(77); LEAVES = []; for (let i = 0; i < 260; i++) { const a = q() * Math.PI * 2, r = Math.sqrt(q()); LEAVES.push([Math.cos(a) * r, Math.sin(a) * r * 0.9, a, r, q()]); } LEAVES.sort((p, q2) => p[4] - q2[4]); }
  c.fillStyle = "#6a4426"; c.strokeStyle = "rgba(50,25,10,.8)"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 60, cy + ry + 330); c.quadraticCurveTo(cx - 30, cy + ry + 120, cx - 34, cy + ry * 0.3); c.lineTo(cx + 34, cy + ry * 0.3); c.quadraticCurveTo(cx + 30, cy + ry + 120, cx + 70, cy + ry + 330); c.closePath(); c.fill(); c.stroke();
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(cx, cy + ry * 0.5); c.quadraticCurveTo(cx + sd * rx * 0.3, cy + ry * 0.1, cx + sd * rx * 0.6, cy - ry * 0.2); c.lineWidth = 16; c.strokeStyle = "#6a4426"; c.stroke(); }
  canopy(cx, cy, Math.min(rx, ry) * 0.95, 88, ["#1f5a2a", "#2f7a32", "#3f8a3a", "#5aa83a"]);
  const u = (t - t0) / 2.4;   // spiral progress
  for (const [lx, ly, a, r, q] of LEAVES) { const x = cx + lx * rx, y = cy + ly * ry, hit = u > r * 0.95 + 0.04, k = hit ? Math.min(1, (u - r * 0.95 - 0.04) * 8) : 0;
    heartLeaf(x, y, 9 + q * 4, a + q, k ? `rgb(${Math.round(90 + 165 * k)},${Math.round(160 + 60 * k)},${Math.round(60 - 20 * k)})` : (q < 0.5 ? "#4a9a3a" : "#6ab84a"), "rgba(20,50,20,.6)");
    if (hit) { c.fillStyle = "#1a1208"; c.beginPath(); c.arc(x, y + 2, 2.4, 0, 7); c.fill(); if (k < 1) glow(x, y, 16, "rgba(255,230,120,A)", 0.8 * (1 - k)); } }
  if (u > 0 && u < 1.08) { const tail = []; for (let k = 0; k < 10; k++) { const uu = Math.max(0, u - k * 0.02), th = uu * Math.PI * 6, R = uu; tail.push([cx + Math.cos(th) * R * rx, cy + Math.sin(th) * R * ry * 0.9]); }
    c.lineCap = "round"; for (let k = 1; k < tail.length; k++) { c.strokeStyle = `rgba(255,220,120,${0.8 * (1 - k / 10)})`; c.lineWidth = 10 * (1 - k / 10); c.beginPath(); c.moveTo(...tail[k - 1]); c.lineTo(...tail[k]); c.stroke(); }
    const [ax, ay] = tail[0], [bx, by] = tail[1]; arrowG(ax, ay, Math.atan2(ay - by, ax - bx), 70, ACOL[1]); } }
const BB = {
  field(t, mood = 0, empty = 0) {   // Kurukshetra: dawn sky, two far armies with flags, golden sand
    back(2.2, () => { c.fillStyle = lin(0, 700, mood ? ["#3a1a40", "#a83a3a", "#f08a4a"] : ["#ff8a4a", "#ffb870", "#ffe6b0"]); c.fillRect(0, 0, W, H); rays(270, 560, 18, 800, "rgba(255,240,190,.14)", t); sunDisc(270, 560, 54, "#fff0b0");
      ridge(600, 50, 7, mood ? "#6a3a5a" : "#c88a6a", null, 2);
      if (!empty) { soldiers(-10, 230, 610, 4, "#a8282e", "#ff5a3a", 16, t, 5); soldiers(310, 560, 610, 4, "#1f7a8a", "#3ad8c8", 16, t, 6); } });
    ground(690, "#d8a868", "#f2cc8a", sandItem, 31, 160); },
  forest(t) {   // a forest path in soft morning light
    back(2.6, () => { c.fillStyle = lin(0, 760, ["#7ac8e8", "#b8e4e8", "#eaf6d8"]); c.fillRect(0, 0, W, H); rays(420, 120, 14, 900, "rgba(255,255,220,.14)", t);
      ridge(560, 80, 6, "#7ab08a", null, 3); canopy(60, 470, 120, 51); canopy(470, 440, 130, 52); canopy(250, 520, 90, 53); tree(70, 720, 160, 0, 54); tree(480, 720, 170, 0, 55); });
    grassGround(730, 41); c.fillStyle = "#d8b886"; c.beginPath(); c.moveTo(240, 730); c.lineTo(300, 730); c.lineTo(440, 960); c.lineTo(100, 960); c.closePath(); c.fill(); },
  hill(t) {   // dusk: a hilltop above the battlefield haze
    back(2.4, () => { c.fillStyle = lin(0, 760, ["#2a1a4a", "#8a3a5a", "#f08a5a"]); c.fillRect(0, 0, W, H); sunDisc(420, 600, 40, "#ffd8a0");
      ridge(700, 40, 8, "#5a3050", null, 6); c.fillStyle = "rgba(255,190,140,.35)"; c.fillRect(0, 680, W, 120);
      soldiers(-10, 560, 700, 3, "#5a2a3a", "#ff8a5a", 30, t, 9, 0.8); });
    shape([[-20, 980], [60, 760], [170, 650], [270, 620], [370, 650], [480, 760], [560, 980]], "#6a4a5a", "rgba(40,20,30,.6)", 3);
    c.fillStyle = "#4a3040"; c.beginPath(); c.ellipse(270, 640, 120, 22, 0, 0, 7); c.fill(); },
  khatu(t) {   // Khatu Shyam: white temple with saffron flags, blue sky, devotees
    back(2.4, () => { c.fillStyle = lin(0, 760, ["#3a90e0", "#8ac8f0", "#f0f6ea"]); c.fillRect(0, 0, W, H); cloud(90 + t * 4, 140, 24); cloud(460 - t * 3, 210, 20);
      c.save(); c.translate(270, 700); c.lineWidth = 2; c.strokeStyle = "rgba(120,90,70,.6)";
      c.fillStyle = "#fbf4e6"; c.fillRect(-170, -150, 340, 150); c.strokeRect(-170, -150, 340, 150); for (const x of [-140, -70, 0, 70, 140]) { c.fillStyle = "#e8d8c0"; c.beginPath(); c.moveTo(x - 22, 0); c.lineTo(x - 22, -80); c.arc(x, -80, 22, Math.PI, 0); c.lineTo(x + 22, 0); c.fill(); }
      c.fillStyle = "#fbf4e6"; c.beginPath(); c.moveTo(-90, -150); c.quadraticCurveTo(-80, -300, 0, -380); c.quadraticCurveTo(80, -300, 90, -150); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = "rgba(200,150,100,.6)"; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-90 + i * 8, -150 - i * 30); c.lineTo(90 - i * 8, -150 - i * 30); c.stroke(); }
      for (const [x, h] of [[-130, -210], [130, -210]]) { c.fillStyle = "#fbf4e6"; c.beginPath(); c.moveTo(x - 36, -150); c.quadraticCurveTo(x, h - 40, x + 36, -150); c.fill(); c.strokeStyle = "rgba(120,90,70,.6)"; c.stroke(); }
      c.strokeStyle = "#7a4a22"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -380); c.lineTo(0, -440); c.stroke(); c.fillStyle = "#ff7a1a"; c.beginPath(); c.moveTo(0, -440); c.quadraticCurveTo(30, -436 + 4 * Math.sin(t * 5), 56, -426); c.lineTo(0, -412); c.closePath(); c.fill(); c.restore();
      for (let i = 0; i < 7; i++) { const x = 30 + i * 80, y = 700; c.strokeStyle = "#7a4a22"; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 120); c.stroke(); c.fillStyle = i % 2 ? "#ff7a1a" : "#ffd23a"; c.beginPath(); c.moveTo(x, y - 120); c.quadraticCurveTo(x + 18, y - 116 + 4 * Math.sin(t * 5 + i), x + 34, y - 108); c.lineTo(x, y - 96); c.closePath(); c.fill(); } });
    ground(740, "#e8cc98", "#f6e0b4", sandItem, 61, 120); petals(t, "rgba(255,150,40,.85)", 10); },
};
function headOnly(x, y, s, t) {   // Barbarika's crowned head, glowing, watching the war from the hill
  glow(x, y - 2.45 * s, 3.2 * s, "rgba(255,215,130,A)", 0.75); rays(x, y - 2.45 * s, 16, 4 * s, "rgba(255,236,180,.18)", t);
  c.save(); c.beginPath(); c.ellipse(x, y - 2.62 * s * 1.02, 0.7 * s, 0.86 * s, 0, 0, 7); c.clip(); CUT.draw(c, "barbarika", x, y, s, { t, face: "smile", look: 0 }); c.restore();
  FACEBOX.push([x - 0.6 * s, y - 3.2 * s, x + 0.6 * s, y - 1.8 * s]);
  c.fillStyle = "#f2b632"; c.beginPath(); c.ellipse(x, y - 1.72 * s, 0.6 * s, 0.13 * s, 0, 0, 7); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
}
function jumpers(t, t0) {   // Barbarika jumps to whichever side is losing; both armies melt away
  const u = t - t0, side = Math.floor(u / 0.62) % 2, ph = (u % 0.62) / 0.62, x0 = side ? 400 : 140, x1 = side ? 140 : 400;
  const keepL = Math.max(0.05, 1 - u * 0.26), keepR = Math.max(0.05, 1 - u * 0.24);
  soldiers(10, 250, 720, 6, "#a8282e", "#ff5a3a", 11, t, 5, keepL); soldiers(300, 540, 720, 6, "#1f7a8a", "#3ad8c8", 11, t, 6, keepR);
  const x = lerp(x0, x1, ease(ph)), y = 740 - Math.sin(ph * Math.PI) * 170; shadow(x, 760, 30); who("barbarika", x, y, 70, { face: "wow", pose: "point", flip: side === 1, look: 1 }); }
// ---- hook v2 (owner: "very slow and very weak"): three cuts in 3.8 s, the arrows wipe out both armies on screen
function soldier(x, y, s, col, flag, t, i, fl) {
  c.strokeStyle = "rgba(60,40,30,.85)"; c.lineWidth = 1.6 * s; c.beginPath(); c.moveTo(x + 5 * s, y); c.lineTo(x + 7 * s, y - 28 * s); c.stroke();
  c.fillStyle = col; c.beginPath(); c.arc(x, y, 6.5 * s, Math.PI, 0); c.lineTo(x + 6.5 * s, y + 11 * s); c.lineTo(x - 6.5 * s, y + 11 * s); c.closePath(); c.fill(); c.lineWidth = 1.2 * s; c.strokeStyle = INK; c.stroke();
  c.fillStyle = "#e8b880"; c.beginPath(); c.arc(x, y - 2.5 * s, 4 * s, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y - 4.5 * s, 4.6 * s, Math.PI, 0); c.fill();
  if (fl) { const w = Math.sin(t * 5 + i) * 3 * s; c.fillStyle = flag; c.beginPath(); c.moveTo(x + 7 * s, y - 28 * s); c.quadraticCurveTo(x + 16 * s, y - 26 * s + w, x + 25 * s, y - 23 * s); c.lineTo(x + 7 * s, y - 17 * s); c.closePath(); c.fill(); } }
const LANE = [[0.0, ACOL[0]], [0.2, ACOL[1]], [0.4, ACOL[2]]], LSPAN = 0.75;   // arrow start (s into the shot), colour; each crosses the screen in LSPAN
const laneX = (i, lt) => -120 + (lt - LANE[i][0]) / LSPAN * 800;
function wipeArmy(lt, t) {   // two big armies in the foreground, three lanes of rows; a soldier falls when his lane's arrow passes him
  const q = RNG(91), rows = 9;
  for (let r = 0; r < rows; r++) { const y = 690 + r * 30, s = 1.0 + r * 0.16, lane = Math.min(2, Math.floor(r / 3)), n = Math.round(15 - r * 0.6);
    for (let i = 0; i < n; i++) { const x = (i + (r % 2) * 0.5 + 0.2) * 560 / n + (q() - 0.5) * 6, red = x < 270, fl = q() < 0.1, dt = lt - (LANE[lane][0] + (x + 120) / 800 * LSPAN);
      if (dt < 0) soldier(x, y, s, red ? "#a8282e" : "#1f7a8a", red ? "#ff5a3a" : "#3ad8c8", t, i, fl);
      else if (dt < 0.4) { const k = dt / 0.4; glow(x, y - 4 * s, (14 + 26 * k) * s, "rgba(225,175,110,A)", 0.85 * (1 - k)); glow(x, y - 4 * s, 10 * s, "rgba(255,230,150,A)", 0.9 * (1 - k) * (1 - k)); } } }
  for (let i = 0; i < 3; i++) { const ax = laneX(i, lt), ay = 690 + (i * 3 + 1) * 30 - 30; if (ax < -100 || ax > 700) continue;
    c.lineCap = "round"; for (let k = 1; k <= 8; k++) { c.strokeStyle = `rgba(${LANE[i][1]},${0.5 * (1 - k / 9)})`; c.lineWidth = 14 * (1 - k / 9); c.beginPath(); c.moveTo(ax - (k - 1) * 22, ay); c.lineTo(ax - k * 22, ay); c.stroke(); }
    arrowG(ax, ay, 0, 170, LANE[i][1]); } }
function hookA(lt, t) {   // Barbarika draws: huge, three glowing arrows charge, then shoot off to the right on "मिनट"
  BB.field(t); const go = 0.62, pull = easeOut(seg(lt, 0, 0.5));
  shadow(190, 1180, 140); who("barbarika", 190, 1180, 260, { face: "wow", pose: "point", look: 1 });
  if (lt < go) { glow(440, 715, 150 + 40 * pull, "rgba(255,220,140,A)", 0.5 + 0.4 * pull); threeArrows(445 - 30 * pull, 730, t, 1.7, 1); }
  else for (let i = 0; i < 3; i++) { const u = (lt - go) / 0.22, ax = 400 + u * 700, ay = 680 + (i - 1) * 50 - u * 60 * (i - 1);
    for (let k = 1; k <= 6; k++) { c.strokeStyle = `rgba(${ACOL[i]},${0.55 * (1 - k / 7)})`; c.lineWidth = 16 * (1 - k / 7); c.beginPath(); c.moveTo(ax - (k - 1) * 40, ay); c.lineTo(ax - k * 40, ay); c.stroke(); }
    arrowG(ax, ay, 0, 130, ACOL[i]); }
  SHAKE = 9 * (1 - seg(lt, 0, 0.35)) + (lt > go ? 7 * (1 - seg(lt, go, go + 0.3)) : 0); }
function hookB(lt, t) { BB.field(t); wipeArmy(lt, t); SHAKE = 5 + 4 * Math.sin(lt * 40) * (lt < 1.15 ? 1 : 0); if (lt > 1.15) SHAKE = 0; FLASH = 0.55 * (1 - seg(lt, 0, 0.18)); }
function hookC(lt, t) {   // the field is empty: dust drifts, dropped spears and flags, Barbarika stands alone, the arrows fly back to his quiver
  BB.field(t, 0, 1); const q = RNG(13);
  for (let i = 0; i < 22; i++) { const x = q() * 540, y = 720 + q() * 220, a = (q() - 0.5) * 0.8, L = 30 + q() * 30; c.strokeStyle = "rgba(70,45,30,.8)"; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2); c.lineTo(x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2); c.stroke();
    if (q() < 0.35) { c.fillStyle = q() < 0.5 ? "#ff5a3a" : "#3ad8c8"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y + 4); c.lineTo(x + 2, y + 10); c.closePath(); c.fill(); } }
  for (let i = 0; i < 6; i++) glow(60 + i * 90 + Math.sin(t + i) * 20 + lt * 25, 760 + (i % 3) * 50, 120, "rgba(225,185,130,A)", 0.45 * (1 - 0.5 * seg(lt, 0, 1.4)));
  shadow(270, 940, 80); who("barbarika", 270, 940, 160, { face: "smile", pose: "idle" });
  for (let i = 0; i < 3; i++) { const u = easeOut(seg(lt, 0.1 + i * 0.12, 0.75 + i * 0.12)); if (u >= 1) continue; const ax = lerp(560 + i * 40, 300, u), ay = lerp(420 - i * 60, 760, u); arrowG(ax, ay, Math.atan2(760 - (420 - i * 60), 300 - (560 + i * 40)), 90, ACOL[i]); }
  FLASH = 0.6 * (1 - seg(lt, 0, 0.18)); }
function hookD(lt, t) {   // close-up: he smiles, the three arrows glow back in his quiver
  BB.field(t, 0, 1); glow(200, 640, 260, "rgba(255,215,130,A)", 0.55); rays(200, 640, 16, 520, "rgba(255,236,180,.16)", t);
  shadow(230, 1180, 140); who("barbarika", 230, 1180, 260, { face: "smile", pose: "idle", look: 0.4 });
  for (let i = 0; i < 3; i++) glow(62 + i * 12, 548, 26, `rgba(${ACOL[i]},A)`, 0.6 + 0.3 * Math.sin(t * 6 + i)); }
function hookArt(lt, t) { hookA(lt, t); }
function coverArt(lt, t) {   // cover (?cover=1&clean=1): big Barbarika, Shiva's three arrows blazing round his head like a halo, both armies behind
  BB.field(1.2); const hx = 270, hy = 560; glow(hx, hy, 360, "rgba(255,215,130,A)", 0.85); rays(hx, hy, 24, 760, "rgba(255,236,180,.24)", 1.2);
  for (let i = 0; i < 3; i++) { const ang = -Math.PI / 2 + (i - 1) * 0.62, r = 255, x = hx + Math.cos(ang) * r, y = hy + Math.sin(ang) * r;
    glow(x, y, 120, `rgba(${ACOL[i]},A)`, 0.55); arrowG(x, y, ang, 230, ACOL[i], 1); }
  shadow(270, 1190, 160); who("barbarika", 270, 1180, 232, { face: "smile", pose: "idle", look: 0 }); }
const SHOTDEFS = () => Q.get("cover") ? [[0, { art: coverArt, zoom: [1, 1] }]] : [
  [0, { art: (lt, t) => hookA(lt, t), zoom: [1.0, 1.12] }],
  [1.0, { art: (lt, t) => hookB(lt, t), zoom: [1.06, 1.0] }],
  [2.2, { art: (lt, t) => hookC(lt, t), zoom: [1.0, 1.12] }],
  [2.95, { art: (lt, t) => hookD(lt, t), zoom: [1.0, 1.1] }],
  // 2: Bhima's grandson; Shiva's three arrows
  [B(1), { art: (lt, t) => { BB.field(t); shadow(170, 900, 90); who("bhima", 170, 900, 158, { face: "smile", pose: "idle", look: 1, gada: true }); shadow(390, 900, 60); who("barbarika", 390, 900, 108, { face: "smile", pose: "idle", flip: true, look: 1 });
    CARD = ["बर्बरीक", "भीम का पोता, घटोत्कच का बेटा"]; FLASH = 0.5 * (1 - seg(lt, 0, 0.25)); }, zoom: [1.0, 1.08] }],
  [T(1, 0.48), { art: (lt, t) => { BB.forest(t); glow(150, 560, 260, "rgba(150,200,255,A)", 0.6); shadow(140, 900, 80); who("shiva", 140, 900, 140, { face: "smile", pose: "bless", look: 1 });
    shadow(410, 900, 70); who("barbarika", 410, 900, 128, { face: "wow", pose: "namaste", flip: true, look: 1, bow: false }); threeArrows(285, 470 + 40 * (1 - easeOut(seg(lt, 0, 0.6))), t, 1.1); CARD = ["वरदान", "शिव जी के 3 अचूक तीर"]; }, zoom: [1.04, 1.1] }],
  // 3: the brahmin stops him
  [B(2), { art: (lt, t) => { BB.forest(t); shadow(150, 900, 70); who("barbarika", 150, 900, 135, { face: "smile", pose: "idle", look: 1 }); shadow(395, 900, 70); who("brahmin", 395, 900, 140, { face: "talk", pose: "point", flip: true, look: 1 });
    CARD = ["एक ब्राह्मण", "बोला: साबित करो"]; }, zoom: [1.0, 1.05] }],
  [T(2, 0.6), { art: (lt, t) => { BB.forest(t); shadow(150, 900, 70); who("barbarika", 150, 900, 135, { face: "smile", pose: "point", look: 1 }); shadow(395, 900, 70); who("brahmin", 395, 900, 140, { face: "talk", pose: "point", flip: true, look: 1 }); }, zoom: [1.25, 1.32] }],
  // 4: one arrow, every leaf of the peepal
  [B(3), { art: (lt, t) => { BB.forest(t); peepal(290, 420, 245, 225, t, B(3) + 0.2); shadow(95, 920, 50); who("barbarika", 95, 920, 95, { face: "smile", pose: "point", look: 1 }); STAMP = null; }, zoom: [1.0, 1.04] }],
  [T(3, 0.55), { art: (lt, t) => { BB.forest(t); peepal(290, 420, 245, 225, t, B(3) + 0.2); STAMP = t > T(3, 0.8) ? ["हर पत्ता!", seg(t, T(3, 0.8), T(3, 0.8) + 0.25)] : null; }, zoom: [1.45, 1.55] }],
  // 5: the arrow circles the brahmin's foot; the brahmin is Krishna
  [B(4), { art: (lt, t) => { BB.forest(t); c.save(); c.translate(270, 900); c.scale(2.6, 2.6); c.translate(-270, -900); who("brahmin", 270, 900, 140, { face: "shock", pose: "idle" });
    heartLeaf(306, 900, 14, 0.4, "#6ab84a", "rgba(20,50,20,.7)"); c.restore();
    const a = t * 7, ax = 300 + Math.cos(a) * 150, ay = 880 + Math.sin(a) * 40; arrowG(ax, ay, a + Math.PI / 2, 80, ACOL[1]); }, zoom: [1.0, 1.04] }],
  [T(4, 0.52), { art: (lt, t) => { BB.forest(t); glow(270, 500, 300, "rgba(120,180,255,A)", 0.8); rays(270, 500, 18, 600, "rgba(220,240,255,.2)", t); glow(270, 480, 90, "rgba(255,236,160,A)", 0.9);
    shadow(270, 900, 90); who("krishna", 270, 900, 168, { face: "smile", pose: "bless" }); CARD = ["ब्राह्मण नहीं", "ख़ुद श्रीकृष्ण!"]; FLASH = 0.9 * (1 - seg(lt, 0, 0.35)); }, zoom: [1.02, 1.1] }],
  // 6: whose side? the losing side
  [B(5), { art: (lt, t) => { BB.field(t); glow(150, 560, 160, "rgba(150,200,255,A)", 0.5); shadow(150, 900, 75); who("krishna", 150, 900, 142, { face: "talk", pose: "point", look: 1 }); shadow(395, 900, 75); who("barbarika", 395, 900, 142, { face: "smile", pose: "idle", flip: true, look: 1 }); }, zoom: [1.0, 1.05] }],
  [T(5, 0.5), { art: (lt, t) => { BB.field(t); glow(150, 560, 160, "rgba(150,200,255,A)", 0.5); shadow(150, 900, 75); who("krishna", 150, 900, 142, { face: "wow", pose: "idle", look: 1 }); shadow(395, 900, 75); who("barbarika", 395, 900, 142, { face: "talk", pose: "open", flip: true, look: 1 });
    CARD = ["बर्बरीक", "जो हार रहा हो, उसकी तरफ़!"]; }, zoom: [1.2, 1.28] }],
  // 7: he keeps switching sides until no one is left
  [B(6), { art: (lt, t) => { BB.field(t, 0); jumpers(t, B(6)); }, zoom: [1.0, 1.04] }],
  [T(6, 0.62), { art: (lt, t) => { BB.field(t, 1); shadow(270, 900, 60); who("barbarika", 270, 900, 110, { face: "sad", pose: "idle" }); STAMP = ["कोई नहीं बचता", seg(lt, 0.1, 0.35)]; }, zoom: [1.0, 1.05] }],
  // 8: Krishna asks for his head
  [B(7), { art: (lt, t) => { BB.field(t, 1); glow(270, 520, 230, "rgba(150,200,255,A)", 0.6); shadow(270, 920, 90); who("krishna", 270, 920, 180, { face: "sad", pose: "open" }); STAMP = ["दान: उसका सिर", seg(lt, 0.5, 0.75)]; }, zoom: [1.0, 1.08] }],
  // 9: he gives it with a smile; his head watches the whole war
  [B(8), { art: (lt, t) => { BB.field(t, 1); glow(270, 520, 260, "rgba(255,210,130,A)", 0.6); rays(270, 520, 16, 500, "rgba(255,236,180,.14)", t); shadow(270, 920, 90); who("barbarika", 270, 920, 180, { face: "smile", pose: "namaste", bow: false }); }, zoom: [1.0, 1.06] }],
  [T(8, 0.5), { art: (lt, t) => { BB.hill(t); headOnly(270, 800, 165, t); CARD = ["एक इच्छा", "पूरा युद्ध देखूँगा"]; }, zoom: [1.0, 1.06] }],
  // 10: today he is Khatu Shyam
  [B(9), { art: (lt, t) => { BB.khatu(t); for (let i = 0; i < 5; i++) { const x = 60 + i * 105, k = i % 2 ? "woman" : "man"; shadow(x, 930, 34); who(k, x, 930, 62, { face: "smile", pose: i === 2 ? "namaste" : "lift", look: 0 }); } CARD = ["आज", "खाटू श्याम जी, राजस्थान"]; }, zoom: [1.0, 1.05] }],
  [T(9, 0.55), { art: (lt, t) => { BB.khatu(t); for (let i = 0; i < 5; i++) { const x = 60 + i * 105, k = i % 2 ? "woman" : "man"; shadow(x, 930, 34); who(k, x, 930, 62, { face: "laugh", pose: "lift", look: 0 }); } STAMP = ["हारे का सहारा!", seg(lt, 0.05, 0.3)]; }, zoom: [1.15, 1.22] }],
  [TL.duration - 0.55, { art: (lt, t) => { hookA(0, t); SHAKE = 0; }, zoom: [1.0, 1.0] }],
];
''')
R("let TL = null, SUBS = []", "let SHAKE = 0, TL = null, SUBS = []")
R("TAG = null; CARD = null; STAMP = null; LABELS = []; FLASH = 0; FACEBOX = [];", "TAG = null; CARD = null; STAMP = null; LABELS = []; FLASH = 0; FACEBOX = []; SHAKE = 0;")
R("x.art(lt, t); c.restore();", "x.art(lt, t); c.restore(); if (SHAKE > 0.2) { const sx = Math.sin(t * 97) * SHAKE, sy = Math.cos(t * 71) * SHAKE; const im = c.getImageData(0, 0, c.canvas.width, c.canvas.height); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#000'; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.putImageData(im, Math.round(sx * 2), Math.round(sy * 2)); c.setTransform(2, 0, 0, 2, 0, 0); }")
R("  hookEl.style.opacity = hv; hookBg.style.opacity = hv; ", "  hookEl.style.opacity = hv; hookBg.style.opacity = hv; const pulse = (a) => { const d = t - a; return d < 0 || d > 0.5 ? 0 : Math.sin(Math.min(1, d / 0.08) * Math.PI / 2) * Math.exp(-d * 7); };\n  hookEl.querySelector('.tl').style.transform = `scale(${(1 + 0.22 * pulse(0.86)).toFixed(3)})`; hookEl.querySelector('.tl2').style.transform = `scale(${(1 + 0.16 * pulse(1.7) + 0.2 * pulse(2.2)).toFixed(3)})`; ")
R("  #hook .tl2 {", "  #hook .tl { font-size: 66px !important; color: #fff; }\n  #hook .tl2 { font-size: 54px !important; }\n  #hook .tl, #hook .tl2 { transform-origin: 50% 60%; }\n  #hook .tl2 {")
open("barbarika-2d.html", "w").write(s)
print("ok")

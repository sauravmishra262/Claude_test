// Parchment Miniature Style helpers (shared). Copied from abhimanyu-chakravyuh.html and extended for dialogue scenes:
// figure(x, y, h, o) adds o.rot (whole body), o.kneel, o.lean, o.nod (head), o.shut / o.sad / o.down (eyes), o.tear, o.talk 0..1 (mouth),
// o.must (mustache colour), o.kundal (glowing earrings), o.kavach (golden armour), poses plead / weep / bless / arms:[a1,a2].
// Needs a 540x960 page with <canvas id="cv" width="1080" height="1920">. (or set window.PW / window.PH before loading for another page size, e.g. 960x540)
const W = window.PW || 540, H = window.PH || 960, cv = document.getElementById("cv"); let c = cv.getContext("2d");
const lerp = (a, b, k) => a + (b - a) * k, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ease = k => k * k * (3 - 2 * k);
function RNG(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let q = Math.imul(a ^ a >>> 15, 1 | a); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; }
const INK = "#2e1608";
const PAL = { rust: "#b4462a", orange: "#d47a2c", gold: "#d6a63a", purple: "#5c3c6c", maroon: "#7a2a2a" };

// ---------------- camera: ground plane y = 0, metres
let CAM = null;
function camera(px, py, pz, tx, ty, tz, fov = 50) {
  let fx = tx - px, fy = ty - py, fz = tz - pz; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
  let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz); rx /= rl; rz /= rl;          // right = forward x up
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;                          // up = right x forward
  CAM = { p: [px, py, pz], f: [fx, fy, fz], r: [rx, 0, rz], u: [ux, uy, uz], foc: (H / 2) / Math.tan(fov * Math.PI / 360) };
}
function proj(x, y, z) { const dx = x - CAM.p[0], dy = y - CAM.p[1], dz = z - CAM.p[2];
  const zc = dx * CAM.f[0] + dy * CAM.f[1] + dz * CAM.f[2]; if (zc < 0.3) return null;
  const xc = dx * CAM.r[0] + dz * CAM.r[2], yc = dx * CAM.u[0] + dy * CAM.u[1] + dz * CAM.u[2];
  return { x: W / 2 + CAM.foc * xc / zc, y: H / 2 - CAM.foc * yc / zc, k: CAM.foc / zc, z: zc }; }

// ---------------- paper texture (shared)
const paper = (() => { const p = document.createElement("canvas"); p.width = W; p.height = H; const g = p.getContext("2d"), r = RNG(5), im = g.createImageData(W, H);
  for (let i = 0; i < im.data.length; i += 4) { const n = 128 + (r() - 0.5) * 60; im.data[i] = im.data[i + 1] = im.data[i + 2] = n; im.data[i + 3] = 255; } g.putImageData(im, 0, 0);
  g.globalAlpha = 0.1; for (let i = 0; i < 500; i++) { g.strokeStyle = r() < 0.5 ? "#fff" : "#000"; g.lineWidth = 0.7; g.beginPath(); const x = r() * W, y = r() * H; g.moveTo(x, y); g.quadraticCurveTo(x + r() * 30 - 15, y + r() * 30 - 15, x + r() * 50 - 25, y + r() * 50 - 25); g.stroke(); }
  g.globalAlpha = 0.3; for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H, rr = 30 + r() * 120, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, r() < 0.5 ? "rgba(255,255,255,.5)" : "rgba(0,0,0,.5)"); gr.addColorStop(1, "rgba(128,128,128,0)"); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  return p; })();
function finish(vig = 0.75) {
  c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.55; c.drawImage(paper, 0, 0, W, H); c.restore();
  const g = c.createRadialGradient(W / 2, H * 0.45, H * 0.2, W / 2, H * 0.5, H * 0.72); g.addColorStop(0, "rgba(40,16,4,0)"); g.addColorStop(1, `rgba(40,16,4,${vig})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
const tmp = document.createElement("canvas"); tmp.width = W * 2; tmp.height = H * 2; const tg = tmp.getContext("2d");
function tiltShift(top, bot, px = 4) {   // blur the top and bottom bands of what is drawn so far (depth of field)
  tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W * 2, H * 2); tg.filter = `blur(${px * 2}px)`; tg.drawImage(cv, 0, 0); tg.filter = "none";
  tg.globalCompositeOperation = "destination-in"; const g = tg.createLinearGradient(0, 0, 0, H * 2);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(top, "rgba(0,0,0,0)"); g.addColorStop(bot, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)"); tg.fillStyle = g; tg.fillRect(0, 0, W * 2, H * 2); tg.globalCompositeOperation = "source-over";
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(tmp, 0, 0); c.restore(); }

// ---------------- the ground (dusty ochre earth with streaks), drawn under the camera
function groundFill(dark = 0) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, dark ? "#6a3418" : "#b8803e"); g.addColorStop(0.5, dark ? "#a05a26" : "#d0a05a"); g.addColorStop(1, dark ? "#7a4218" : "#b47c3a"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = RNG(9); c.strokeStyle = "rgba(90,40,10,.12)"; c.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = r() * 80 - 40, z = r() * 80 - 40, a = proj(x, 0, z), b = proj(x + 2 + r() * 3, 0, z + r() - 0.5); if (a && b) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } } }
function hazeTop(h0, h1, col = "rgba(214,160,90,") { const g = c.createLinearGradient(0, h0, 0, h1); g.addColorStop(0, col + "1)"); g.addColorStop(1, col + "0)"); c.fillStyle = g; c.fillRect(0, 0, W, h1); }

// ---------------- soldier sprites (shield toward the viewer, spear, helmet), one per colour
const SPR = {};
for (const [name, col] of Object.entries(PAL)) {
  const s = document.createElement("canvas"); s.width = 64; s.height = 140; const g = s.getContext("2d"); g.lineJoin = "round";
  g.strokeStyle = INK; g.lineWidth = 2.4;
  g.fillStyle = "#5a2e14"; g.fillRect(24, 112, 6, 26); g.fillRect(34, 112, 6, 26);                       // legs
  g.beginPath(); g.moveTo(50, 138); g.lineTo(50, 6); g.strokeStyle = "#6a4a2a"; g.lineWidth = 3; g.stroke();  // spear
  g.beginPath(); g.moveTo(50, 0); g.lineTo(45, 14); g.lineTo(55, 14); g.closePath(); g.fillStyle = "#e8dcc0"; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke();
  g.beginPath(); g.ellipse(32, 46, 10, 11, 0, 0, 7); g.fillStyle = "#8a5430"; g.fill(); g.lineWidth = 2; g.stroke();        // head
  g.beginPath(); g.arc(32, 42, 10.5, Math.PI, 0); g.lineTo(42, 44); g.lineTo(22, 44); g.closePath(); g.fillStyle = "#c8a04a"; g.fill(); g.stroke(); // helmet
  g.beginPath(); g.moveTo(32, 30); g.lineTo(32, 24); g.strokeStyle = "#c8a04a"; g.lineWidth = 3; g.stroke();
  g.beginPath(); g.arc(32, 86, 27, 0, 7); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.6; g.stroke();     // shield
  g.beginPath(); g.arc(32, 86, 19, 0, 7); g.strokeStyle = "rgba(255,230,170,.55)"; g.lineWidth = 2; g.stroke();
  g.beginPath(); g.arc(32, 86, 6, 0, 7); g.fillStyle = "#f0c860"; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke();
  const sh = g.createLinearGradient(5, 60, 60, 112); sh.addColorStop(0, "rgba(255,240,200,.28)"); sh.addColorStop(1, "rgba(30,10,0,.32)"); g.fillStyle = sh; g.beginPath(); g.arc(32, 86, 26, 0, 7); g.fill();
  SPR[name] = s;
}
// the formation: rings around (0,0); each ring has its opening at its own angle so it reads like a maze
const RINGS = [[5.5, "gold"], [7.5, "purple"], [9.5, "orange"], [11.5, "rust"], [13.5, "purple"], [15.5, "gold"], [17.5, "maroon"], [19.5, "rust"]];
function formation(gapFront = 0, open = 1) {
  const L = []; RINGS.forEach(([r, col], i) => { const gapA = Math.PI / 2 + (i % 2 ? 1 : -1) * i * 0.32 * open + (i === RINGS.length - 1 ? 0 : 0), gapW = 0.42 * 5.5 / r * (i === RINGS.length - 1 && gapFront ? 1.6 : 1);
    for (const dr of [0, 0.85]) { const n = Math.floor(2 * Math.PI * (r + dr) / 0.95); for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; let d = Math.abs(((a - gapA) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI); if (d < gapW) continue; L.push([Math.cos(a) * (r + dr), Math.sin(a) * (r + dr), col]); } } });
  return L; }
function drawSoldiers(list, t, dim = 0) {
  const P = []; for (const [x, z, col] of list) { const p = proj(x, 0, z); if (p && p.x > -60 && p.x < 600 && p.y > -40 && p.y < 1100) P.push([p, col, x + z]); }
  P.sort((a, b) => b[0].z - a[0].z);
  for (const [p, col, ph] of P) { const h = p.k * 1.95, w = h * 64 / 140, bob = Math.sin(t * 3 + ph) * h * 0.012; c.drawImage(SPR[col], p.x - w / 2, p.y - h + bob, w, h); }
  if (dim) { c.fillStyle = `rgba(60,24,6,${dim})`; c.fillRect(0, 0, W, H); } }

// ---------------- slim miniature figures (side view, profile face, one almond eye)
function figure(x, y, h, o = {}) {   // (x, y) = feet on the ground, h = height in px; o.dir = 1 faces right
  const d = o.dir || 1, u = h / 7; c.save(); c.translate(x, y); c.scale(d, 1); if (o.rot) c.rotate(o.rot); c.lineJoin = "round"; c.lineCap = "round"; c.strokeStyle = INK; c.lineWidth = Math.max(1, u * 0.09);
  const skin = o.skin || "#c8865a", dress = o.dress || "#2f8a8a", lower = o.lower || "#e8c870";
  if (o.scarf) { const fl = Math.sin((o.t || 0) * 5) * u * 0.25; c.fillStyle = o.scarf; c.beginPath(); c.moveTo(-u * 0.45, -u * 5.5); c.quadraticCurveTo(-u * 1.3, -u * 5.2 + fl, -u * 1.9, -u * 4.3 + fl * 2);
    c.lineTo(-u * 1.7, -u * 4.0 + fl * 2); c.quadraticCurveTo(-u * 1.1, -u * 4.7 + fl, -u * 0.4, -u * 5.0); c.closePath(); c.fill(); c.stroke(); }
  // legs + dhoti (o.kneel: folded legs, body lowered)
  if (o.kneel) { c.translate(0, u * 2.25); const G = -u * 2.25;   // sitting back on the heels: shin flat on the ground, thigh forward, knee in front
    c.fillStyle = skin; c.beginPath(); c.roundRect(-u * 0.9, G - u * 0.26, u * 2.2, u * 0.26, u * 0.12); c.fill(); c.stroke();
    c.fillStyle = lower; c.beginPath(); c.moveTo(-u * 0.62, -u * 3.75); c.lineTo(u * 0.55, -u * 3.75); c.quadraticCurveTo(u * 1.45, -u * 3.55, u * 1.55, G - u * 0.35); c.quadraticCurveTo(u * 0.4, G - u * 0.1, -u * 0.8, G - u * 0.3); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = "rgba(122,26,26,.8)"; c.lineWidth = u * 0.08; c.beginPath(); c.moveTo(-u * 0.75, G - u * 0.42); c.quadraticCurveTo(u * 0.4, G - u * 0.22, u * 1.45, G - u * 0.47); c.stroke(); c.strokeStyle = INK; c.lineWidth = Math.max(1, u * 0.09); }
  else if (o.sari) { c.fillStyle = o.sari; c.beginPath(); c.moveTo(-u * 0.55, -u * 3.7); c.lineTo(u * 0.6, -u * 3.7); c.quadraticCurveTo(u * 0.95, -u * 1.2, u * 0.85, 0); c.lineTo(-u * 0.8, 0); c.quadraticCurveTo(-u * 0.9, -u * 1.5, -u * 0.55, -u * 3.7); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = o.border || "#e8b440"; c.lineWidth = u * 0.14; c.beginPath(); c.moveTo(-u * 0.8, -u * 0.12); c.lineTo(u * 0.85, -u * 0.12); c.stroke(); c.strokeStyle = INK; c.lineWidth = Math.max(1, u * 0.09); }
  else { const sw = o.walk != null ? Math.sin(o.walk) * 0.35 : 0;
    for (const [lx, a] of [[-u * 0.21, sw], [u * 0.23, -sw]]) { c.save(); c.translate(lx, -u * 1.4); c.rotate(a); c.fillStyle = skin; c.fillRect(-u * 0.11, 0, u * 0.22, u * 1.4); c.restore(); } }
  if (o.lean) { c.translate(0, -u * 3.6); c.rotate(o.lean); c.translate(0, u * 3.6); }
  if (!o.kneel && !o.sari) {
  c.beginPath(); c.moveTo(-u * 0.55, -u * 3.6); c.lineTo(u * 0.6, -u * 3.6); c.lineTo(u * 0.75, -u * 1.3); c.quadraticCurveTo(0, -u * 1.05, -u * 0.7, -u * 1.3); c.closePath(); c.fillStyle = lower; c.fill(); c.stroke();
  if (o.rich) { c.save(); c.clip(); c.strokeStyle = "rgba(90,40,10,.35)"; c.lineWidth = u * 0.06; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(u * 0.08 * i, -u * 3.5); c.quadraticCurveTo(u * 0.2 * i + u * 0.05, -u * 2.4, u * 0.22 * i, -u * 1.2); c.stroke(); }
    c.fillStyle = o.border || "#b0201e"; c.fillRect(-u * 0.8, -u * 1.5, u * 1.6, u * 0.14); c.restore(); c.lineWidth = Math.max(1, u * 0.09); c.strokeStyle = INK; }
  c.strokeStyle = "rgba(122,26,26,.8)"; c.lineWidth = u * 0.08; c.beginPath(); c.moveTo(-u * 0.68, -u * 1.42); c.quadraticCurveTo(0, -u * 1.18, u * 0.72, -u * 1.42); c.stroke(); c.strokeStyle = INK; c.lineWidth = Math.max(1, u * 0.09); }
  // torso (armour / tunic) with a sash and necklace
  c.beginPath(); c.moveTo(-u * 0.5, -u * 3.7); c.lineTo(-u * 0.62, -u * 5.6); c.quadraticCurveTo(0, -u * 5.95, u * 0.62, -u * 5.6); c.lineTo(u * 0.55, -u * 3.6); c.closePath(); c.fillStyle = dress; c.fill(); c.stroke();
  c.strokeStyle = "#e8b440"; c.lineWidth = u * 0.14; c.beginPath(); c.moveTo(-u * 0.55, -u * 5.5); c.lineTo(u * 0.5, -u * 3.9); c.stroke(); c.beginPath(); c.arc(u * 0.05, -u * 5.55, u * 0.42, 0.3, Math.PI - 0.3); c.stroke(); c.strokeStyle = INK; c.lineWidth = Math.max(1, u * 0.09);
  c.fillStyle = "#e8b440"; c.fillRect(-u * 0.56, -u * 3.85, u * 1.12, u * 0.22);
  if (o.mala) { c.save(); c.lineWidth = u * 0.2; c.strokeStyle = o.mala; c.setLineDash([u * 0.12, u * 0.1]); c.beginPath(); c.moveTo(-u * 0.45, -u * 5.7); c.quadraticCurveTo(u * 0.1, -u * 2.6, u * 0.5, -u * 5.6); c.stroke(); c.restore();
    c.fillStyle = "#e8b440"; c.beginPath(); c.arc(u * 0.05, -u * 4.35, u * 0.12, 0, 7); c.fill(); }
  if (o.kavach) { c.save(); c.beginPath(); c.moveTo(-u * 0.5, -u * 3.7); c.lineTo(-u * 0.62, -u * 5.6); c.quadraticCurveTo(0, -u * 5.95, u * 0.62, -u * 5.6); c.lineTo(u * 0.55, -u * 3.6); c.closePath(); c.clip(); c.strokeStyle = "rgba(255,236,160,.7)"; c.lineWidth = u * 0.05; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(-u * 0.6 + j * u * 0.4 + (i % 2) * u * 0.2, -u * 3.8 - i * u * 0.26, u * 0.2, 0, Math.PI); c.stroke(); } c.restore(); c.fillStyle = "#f8e080"; c.beginPath(); c.arc(u * 0.05, -u * 4.8, u * 0.26, 0, 7); c.fill(); c.stroke(); }
  // arms
  const arm = (sx, sy, ang, len) => { c.save(); c.translate(sx, sy); c.rotate(ang); c.fillStyle = skin; c.beginPath(); c.roundRect(-u * 0.13, 0, u * 0.26, len, u * 0.12); c.fill(); c.stroke(); c.fillStyle = "#e8b440"; c.fillRect(-u * 0.15, len * 0.75, u * 0.3, u * 0.14); c.restore(); };
  const pose = o.pose || "stand";
  if (pose === "bow") { arm(u * 0.1, -u * 5.4, -1.45, u * 1.9); arm(-u * 0.2, -u * 5.4, -1.75, u * 1.4); c.strokeStyle = "#6a3a1a"; c.lineWidth = u * 0.16; c.beginPath(); c.arc(u * 1.9, -u * 5.2, u * 1.6, -1.35, 1.35); c.stroke(); c.strokeStyle = "rgba(255,240,200,.9)"; c.lineWidth = u * 0.05; c.beginPath(); c.moveTo(u * 1.9 + Math.cos(-1.35) * u * 1.6, -u * 5.2 + Math.sin(-1.35) * u * 1.6); c.lineTo(u * 0.4, -u * 5.2); c.lineTo(u * 1.9 + Math.cos(1.35) * u * 1.6, -u * 5.2 + Math.sin(1.35) * u * 1.6); c.stroke(); c.strokeStyle = INK; c.lineWidth = Math.max(1, u * 0.09); }
  else if (pose === "lift") { arm(u * 0.3, -u * 5.4, -2.85, u * 2.0); arm(-u * 0.3, -u * 5.4, 2.85, u * 2.0); }
  else if (pose === "raise") { arm(u * 0.25, -u * 5.4, -2.7, u * 2.0); arm(-u * 0.3, -u * 5.4, 0.15, u * 1.8); }
  else if (pose === "point") { arm(u * 0.25, -u * 5.4, -1.35, u * 2.0); arm(-u * 0.3, -u * 5.4, 0.1, u * 1.8); }
  else if (pose === "plead") { arm(u * 0.25, -u * 5.4, -1.05, u * 1.9); arm(-u * 0.2, -u * 5.4, -0.75, u * 1.8); }
  else if (pose === "weep") { arm(u * 0.3, -u * 5.4, -2.62, u * 1.15); arm(-u * 0.2, -u * 5.4, -2.45, u * 1.2); }
  else if (pose === "bless") { arm(u * 0.25, -u * 5.4, -2.2, u * 1.9); arm(-u * 0.3, -u * 5.4, 0.15, u * 1.8); }
  else if (pose === "namaste") { arm(u * 0.25, -u * 5.4, -2.25, u * 1.25); arm(-u * 0.2, -u * 5.4, -2.05, u * 1.35); c.fillStyle = skin; c.beginPath(); c.ellipse(u * 0.85, -u * 5.95, u * 0.12, u * 0.3, 0.3, 0, 7); c.fill(); c.stroke(); }
  else if (pose === "hold") { arm(u * 0.25, -u * 5.4, -1.2, u * 1.4); arm(-u * 0.2, -u * 5.4, -1.0, u * 1.5); }
  else if (pose === "arms") { arm(u * 0.25, -u * 5.4, o.arms[0], u * 1.9); arm(-u * 0.3, -u * 5.4, o.arms[1], u * 1.8); }
  else { arm(u * 0.35, -u * 5.4, -0.12, u * 1.9); arm(-u * 0.35, -u * 5.4, 0.15, u * 1.8); }
  if (o.spear) { c.strokeStyle = "#6a4a2a"; c.lineWidth = u * 0.12; c.beginPath(); c.moveTo(u * 0.75, u * 0.0); c.lineTo(u * 0.75, -u * 8.2); c.stroke(); c.fillStyle = "#e8dcc0"; c.strokeStyle = INK; c.lineWidth = Math.max(1, u * 0.06); c.beginPath(); c.moveTo(u * 0.75, -u * 8.9); c.lineTo(u * 0.55, -u * 8.1); c.lineTo(u * 0.95, -u * 8.1); c.closePath(); c.fill(); c.stroke(); c.lineWidth = Math.max(1, u * 0.09); }
  // head in profile: nose, one almond eye, beard or not, long hair, crown
  const hx = u * 0.05, hy = -u * 6.35, hr = u * 0.5;
  if (o.nod) { c.translate(hx, hy + hr); c.rotate(o.nod); c.translate(-hx, -hy - hr); }
  if (o.hair !== false) { c.fillStyle = o.hairCol || "#1e120c"; c.beginPath(); c.moveTo(hx - hr * 0.6, hy - hr * 0.6); c.quadraticCurveTo(hx - hr * 1.6, hy + hr * 0.6, hx - hr * 0.9, hy + hr * 2.0); c.lineTo(hx - hr * 0.2, hy + hr * 0.6); c.closePath(); c.fill(); }
  c.fillStyle = skin; c.beginPath(); c.moveTo(hx - hr, hy); c.arc(hx, hy, hr, Math.PI, 0.2); c.lineTo(hx + hr * 1.12, hy + hr * 0.15); c.lineTo(hx + hr * 0.92, hy + hr * 0.35);
  c.quadraticCurveTo(hx + hr * 0.95, hy + hr * 0.9, hx + hr * 0.2, hy + hr * 1.05); c.quadraticCurveTo(hx - hr * 0.8, hy + hr * 0.95, hx - hr, hy); c.closePath(); c.fill(); c.stroke();
  if (o.shut) { c.strokeStyle = "#1a0e08"; c.lineWidth = hr * 0.07; c.beginPath(); c.moveTo(hx + hr * 0.28, hy - hr * 0.05); c.quadraticCurveTo(hx + hr * 0.5, hy + hr * 0.06, hx + hr * 0.74, hy - hr * 0.04); c.stroke(); c.strokeStyle = INK; }
  else { c.fillStyle = "#fff6e6"; c.beginPath(); c.ellipse(hx + hr * 0.5, hy - hr * 0.08, hr * 0.26, hr * 0.12, 0, 0, 7); c.fill(); c.fillStyle = "#1a0e08"; c.beginPath(); c.arc(hx + hr * 0.6, hy - hr * 0.08 + (o.down ? hr * 0.03 : 0), hr * 0.09, 0, 7); c.fill(); if (o.sad) { c.strokeStyle = "#1a0e08"; c.lineWidth = hr * 0.05; c.beginPath(); c.moveTo(hx + hr * 0.26, hy - hr * 0.16); c.lineTo(hx + hr * 0.74, hy - hr * 0.2); c.stroke(); c.strokeStyle = INK; } }
  if (o.tear) { c.fillStyle = "rgba(200,235,255,.95)"; const ty = hy + hr * (0.15 + 0.5 * ((o.tear * 0.6) % 1)); c.beginPath(); c.ellipse(hx + hr * 0.52, ty, hr * 0.06, hr * 0.1, 0, 0, 7); c.fill(); }
  c.strokeStyle = "#1a0e08"; c.lineWidth = hr * 0.1; c.beginPath(); c.moveTo(hx + hr * 0.25, hy - hr * 0.32); c.quadraticCurveTo(hx + hr * 0.55, hy - hr * 0.45, hx + hr * 0.82, hy - hr * 0.3); c.stroke();
  if (o.talk > 0.05) { c.fillStyle = "#5a1a10"; c.beginPath(); c.ellipse(hx + hr * 0.72, hy + hr * 0.64, hr * 0.13, hr * 0.05 + hr * 0.13 * o.talk, 0, 0, 7); c.fill(); } else { c.beginPath(); c.moveTo(hx + hr * 0.6, hy + hr * 0.62); c.lineTo(hx + hr * 0.85, hy + hr * (o.sad ? 0.66 : 0.6)); c.strokeStyle = "#7a2a1a"; c.stroke(); } c.strokeStyle = INK; c.lineWidth = Math.max(1, u * 0.09);
  if (o.beard) { c.fillStyle = o.beard; c.beginPath(); c.moveTo(hx - hr * 0.2, hy + hr * 0.45); c.quadraticCurveTo(hx + hr * 0.3, hy + hr * 2.2, hx + hr * 0.9, hy + hr * 0.7); c.lineTo(hx + hr * 0.3, hy + hr * 0.95); c.closePath(); c.fill(); c.stroke(); }
  if (o.must) { c.fillStyle = o.must; c.beginPath(); c.ellipse(hx + hr * 0.7, hy + hr * 0.47, hr * 0.24, hr * 0.07, -0.15, 0, 7); c.fill(); }
  if (o.kundal) { glowAt(hx - hr * 0.25, hy + hr * 0.62, hr * 0.45); c.fillStyle = "#f4c84a"; c.beginPath(); c.arc(hx - hr * 0.25, hy + hr * 0.62, hr * 0.16, 0, 7); c.fill(); c.lineWidth = Math.max(1, u * 0.05); c.stroke(); c.lineWidth = Math.max(1, u * 0.09); } else { c.fillStyle = "#e8b440"; c.beginPath(); c.arc(hx - hr * 0.1, hy + hr * 0.55, hr * 0.12, 0, 7); c.fill(); }   // earring
  if (o.crown === "mukut") { c.beginPath(); c.moveTo(hx - hr * 0.85, hy - hr * 0.55); c.lineTo(hx - hr * 0.7, hy - hr * 1.9); c.lineTo(hx - hr * 0.25, hy - hr * 1.45); c.lineTo(hx + hr * 0.1, hy - hr * 2.3); c.lineTo(hx + hr * 0.45, hy - hr * 1.45); c.lineTo(hx + hr * 0.85, hy - hr * 1.9); c.lineTo(hx + hr * 0.85, hy - hr * 0.55); c.closePath(); c.fillStyle = "#e8b440"; c.fill(); c.stroke(); c.fillStyle = "#c8202a"; c.beginPath(); c.arc(hx, hy - hr * 1.0, hr * 0.15, 0, 7); c.fill(); if (o.plume) { c.fillStyle = o.plume; c.beginPath(); c.ellipse(hx - hr * 0.9, hy - hr * 2.2, hr * 0.22, hr * 0.7, -0.5, 0, 7); c.fill(); } }
  else if (o.crown === "bun") { c.fillStyle = "#e6e0d4"; c.beginPath(); c.arc(hx - hr * 0.2, hy - hr * 1.05, hr * 0.42, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#e6e0d4"; c.beginPath(); c.arc(hx, hy - hr * 0.2, hr * 0.98, Math.PI * 1.02, Math.PI * 1.85); c.lineTo(hx - hr * 0.2, hy - hr * 0.6); c.fill(); }
  else if (o.crown === "turban") { c.beginPath(); c.ellipse(hx - hr * 0.05, hy - hr * 0.75, hr * 1.0, hr * 0.62, -0.1, 0, 7); c.fillStyle = o.tcol || "#d8a83a"; c.fill(); c.stroke(); }
  if (o.veil) { c.fillStyle = o.veil; c.beginPath(); c.moveTo(hx + hr * 0.75, hy - hr * 0.7); c.quadraticCurveTo(hx, hy - hr * 1.5, hx - hr * 1.05, hy - hr * 0.3); c.quadraticCurveTo(hx - hr * 1.5, hy + hr * 1.6, hx - hr * 1.0, hy + hr * 3.2); c.lineTo(hx - hr * 0.45, hy + hr * 1.2); c.quadraticCurveTo(hx - hr * 0.7, hy - hr * 0.6, hx + hr * 0.75, hy - hr * 0.7); c.closePath(); c.fill(); c.stroke(); }
  if (o.bindi) { c.fillStyle = "#c8202a"; c.beginPath(); c.arc(hx + hr * 0.7, hy - hr * 0.42, hr * 0.07, 0, 7); c.fill(); }
  c.restore(); }
function chariot(x, y, k, o = {}) {   // side-view chariot + one white horse; (x, y) ground point under the axle; k = px per metre
  const d = o.dir || 1; c.save(); c.translate(x, y); c.scale(d, 1); c.lineJoin = "round"; c.strokeStyle = INK; c.lineWidth = Math.max(1, k * 0.05);
  // horse in front
  if (!o.noHorse) { const hx = k * 2.3, ph = (o.t || 0) * 6, W2 = "#f4efe4", L = (x0, y0, x1, y1, x2, y2) => { for (const [lw, col] of [[k * 0.15, INK], [k * 0.09, W2]]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineTo(x2, y2); c.stroke(); } };
    c.lineCap = "round"; L(hx - k * 0.5, -k * 1.0, hx - k * 0.62, -k * 0.5, hx - k * 0.55, 0); L(hx - k * 0.3, -k * 1.0, hx - k * 0.2, -k * 0.5, hx - k * 0.3, 0); L(hx + k * 0.42, -k * 1.0, hx + k * 0.55, -k * 0.5, hx + k * 0.48 + Math.sin(ph) * k * 0.05, 0); L(hx + k * 0.6, -k * 1.0, hx + k * 0.78, -k * 0.55, hx + k * 0.7, -k * 0.05);
    c.lineWidth = Math.max(1, k * 0.05); c.strokeStyle = INK;
    c.beginPath(); c.moveTo(hx - k * 0.78, -k * 1.2); c.quadraticCurveTo(hx - k * 1.15, -k * 1.0, hx - k * 1.0, -k * 0.55); c.lineWidth = k * 0.14; c.strokeStyle = "#e6dcc8"; c.stroke(); c.lineWidth = Math.max(1, k * 0.05); c.strokeStyle = INK;
    c.fillStyle = W2; c.beginPath(); c.ellipse(hx, -k * 1.15, k * 0.82, k * 0.34, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(hx + k * 0.45, -k * 1.38); c.quadraticCurveTo(hx + k * 0.75, -k * 1.8, hx + k * 0.95, -k * 2.08); c.lineTo(hx + k * 1.12, -k * 1.95); c.quadraticCurveTo(hx + k * 1.0, -k * 1.55, hx + k * 0.8, -k * 1.08); c.closePath(); c.fill(); c.stroke();
    c.save(); c.translate(hx + k * 1.15, -k * 1.92); c.rotate(0.55); c.beginPath(); c.ellipse(0, 0, k * 0.34, k * 0.14, 0, 0, 7); c.fill(); c.stroke(); c.restore();
    c.fillStyle = "#1a0e08"; c.beginPath(); c.arc(hx + k * 1.07, -k * 2.0, k * 0.04, 0, 7); c.fill();
    c.beginPath(); c.moveTo(hx + k * 0.5, -k * 1.42); c.quadraticCurveTo(hx + k * 0.72, -k * 1.85, hx + k * 0.92, -k * 2.12); c.lineWidth = k * 0.1; c.strokeStyle = "#8a5a3a"; c.stroke(); c.lineWidth = Math.max(1, k * 0.05); c.strokeStyle = INK;
    c.fillStyle = "#c8202a"; c.beginPath(); c.roundRect(hx - k * 0.42, -k * 1.46, k * 0.72, k * 0.5, k * 0.06); c.fill(); c.stroke(); c.fillStyle = "#e8b440"; c.fillRect(hx - k * 0.42, -k * 1.02, k * 0.72, k * 0.07);
    c.beginPath(); c.moveTo(k * 0.6, -k * 0.95); c.lineTo(hx - k * 0.6, -k * 1.1); c.stroke(); }
  // car + wheel + flag pole
  c.fillStyle = "#a8642a"; c.beginPath(); c.moveTo(-k * 0.9, -k * 0.75); c.lineTo(k * 0.7, -k * 0.75); c.lineTo(k * 0.6, -k * 1.55); c.lineTo(-k * 0.9, -k * 1.4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "#e8b440"; c.fillRect(-k * 0.9, -k * 0.95, k * 1.6, k * 0.1);
  if (o.flag) { c.beginPath(); c.moveTo(-k * 0.8, -k * 1.4); c.lineTo(-k * 0.8, -k * 3.8); c.lineWidth = k * 0.06; c.stroke(); c.fillStyle = o.flag; c.beginPath(); c.moveTo(-k * 0.8, -k * 3.8); c.quadraticCurveTo(-k * 0.2, -k * 3.6 + Math.sin((o.t || 0) * 5) * k * 0.1, k * 0.2, -k * 3.5); c.lineTo(-k * 0.8, -k * 3.2); c.closePath(); c.fill(); c.lineWidth = Math.max(1, k * 0.04); c.stroke(); }
  if (o.who) o.who(-k * 0.1, -k * 0.95);
  if (!o.noWheel) { c.fillStyle = "#8a4a1e"; c.beginPath(); c.arc(0, -k * 0.62, k * 0.62, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#d8a050"; c.beginPath(); c.arc(0, -k * 0.62, k * 0.5, 0, 7); c.fill(); c.strokeStyle = "#5a2a10"; c.lineWidth = k * 0.05; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(0, -k * 0.62); c.lineTo(Math.cos(a) * k * 0.5, -k * 0.62 + Math.sin(a) * k * 0.5); c.stroke(); } c.fillStyle = "#5a2a10"; c.beginPath(); c.arc(0, -k * 0.62, k * 0.1, 0, 7); c.fill(); }
  c.restore(); }
function glowAt(x, y, r) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(255,220,120,.55)"); g.addColorStop(1, "rgba(255,220,120,0)"); c.save(); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function glow(x, y, r, col, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace("A", a)); g.addColorStop(1, col.replace("A", 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
function dust(t, n = 40, col = "255,220,160") { const r = RNG(4); for (let i = 0; i < n; i++) { const x = (r() * (W + 60) + t * (8 + r() * 14)) % (W + 60) - 30, y = r() * H - (t * 5) % 40; c.fillStyle = `rgba(${col},${0.15 + 0.25 * r()})`; c.beginPath(); c.arc(x, y, 1 + r() * 2.5, 0, 7); c.fill(); } }

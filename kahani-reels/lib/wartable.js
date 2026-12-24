// War-table battlefield pieces shared by the formation reel (mahabharata-day1-vyuh.html has its own copy)
// and the 18-day long video (mahabharata-18days.html). Needs lib/parchment.js loaded first.
// Sprites: K (Kaurava maroon/gold) and PD (Pandava teal/ivory) with foot/ele/horse; fill(poly, side, kindFn) places units;
// drawArmy(list, side, t, {dx, dz, hl, march, fadeNear, near}) returns depth items for scene(); wash(poly, side, a, {dx, dz, line}); plain(t).
function mkSoldier(shield, cloth) { const s = document.createElement("canvas"); s.width = 64; s.height = 140; const g = s.getContext("2d"); g.lineJoin = "round"; g.strokeStyle = INK;
  g.fillStyle = "#5a2e14"; g.fillRect(24, 112, 6, 26); g.fillRect(34, 112, 6, 26);
  g.fillStyle = cloth; g.beginPath(); g.moveTo(18, 70); g.lineTo(46, 70); g.lineTo(48, 116); g.lineTo(16, 116); g.closePath(); g.fill(); g.lineWidth = 2; g.stroke();
  g.beginPath(); g.moveTo(50, 138); g.lineTo(50, 6); g.strokeStyle = "#6a4a2a"; g.lineWidth = 3; g.stroke();
  g.beginPath(); g.moveTo(50, 0); g.lineTo(45, 14); g.lineTo(55, 14); g.closePath(); g.fillStyle = "#e8dcc0"; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke();
  g.beginPath(); g.ellipse(32, 50, 10, 11, 0, 0, 7); g.fillStyle = "#8a5430"; g.fill(); g.lineWidth = 2; g.stroke();
  g.beginPath(); g.ellipse(32, 42, 11, 7, 0, Math.PI, 0); g.fillStyle = cloth; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(24, 86, 15, 20, 0, 0, 7); g.fillStyle = shield; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.4; g.stroke();
  g.beginPath(); g.arc(24, 86, 4, 0, 7); g.fillStyle = "#f0c860"; g.fill(); return s; }
function mkElephant(cloth) { const s = document.createElement("canvas"); s.width = 160; s.height = 140; const g = s.getContext("2d"); g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 3;
  const grey = "#8a8078"; g.fillStyle = grey;
  for (const x of [38, 60, 100, 120]) { g.fillRect(x, 92, 16, 44); g.strokeRect(x, 92, 16, 44); }
  g.beginPath(); g.ellipse(80, 78, 58, 36, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(132, 70, 22, 26, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(146, 80); g.quadraticCurveTo(160, 110, 150, 134); g.lineWidth = 12; g.stroke(); g.strokeStyle = grey; g.lineWidth = 7; g.stroke(); g.strokeStyle = INK; g.lineWidth = 3;
  g.beginPath(); g.moveTo(140, 90); g.quadraticCurveTo(156, 98, 158, 90); g.strokeStyle = "#f4ecd8"; g.lineWidth = 5; g.stroke(); g.strokeStyle = INK; g.lineWidth = 3;
  g.beginPath(); g.ellipse(118, 66, 13, 20, -0.2, 0, 7); g.fillStyle = "#7a7068"; g.fill(); g.stroke();
  g.fillStyle = cloth; g.beginPath(); g.moveTo(50, 46); g.lineTo(112, 46); g.lineTo(116, 98); g.lineTo(46, 98); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#f0c860"; g.lineWidth = 4; g.beginPath(); g.moveTo(48, 90); g.lineTo(114, 90); g.stroke(); g.strokeStyle = INK; g.lineWidth = 3;
  g.fillStyle = "#c8a04a"; g.fillRect(66, 22, 30, 26); g.strokeRect(66, 22, 30, 26);
  g.beginPath(); g.arc(81, 14, 8, 0, 7); g.fillStyle = "#8a5430"; g.fill(); g.stroke(); return s; }
function mkHorse(cloth) { const s = document.createElement("canvas"); s.width = 120; s.height = 140; const g = s.getContext("2d"); g.lineJoin = "round"; g.strokeStyle = INK; g.lineWidth = 2.5;
  const br = "#8a5a32"; g.fillStyle = br;
  for (const x of [30, 42, 78, 90]) { g.fillRect(x, 96, 7, 40); g.strokeRect(x, 96, 7, 40); }
  g.beginPath(); g.ellipse(60, 92, 40, 18, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(88, 84); g.lineTo(104, 54); g.lineTo(116, 60); g.lineTo(100, 92); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(22, 88); g.quadraticCurveTo(6, 100, 12, 120); g.lineWidth = 5; g.stroke(); g.lineWidth = 2.5;
  g.fillStyle = cloth; g.beginPath(); g.moveTo(44, 50); g.lineTo(70, 50); g.lineTo(72, 92); g.lineTo(42, 92); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.arc(57, 38, 10, 0, 7); g.fillStyle = "#8a5430"; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(57, 31, 11, 6, 0, Math.PI, 0); g.fillStyle = cloth; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(80, 60); g.lineTo(108, 12); g.strokeStyle = "#6a4a2a"; g.lineWidth = 3; g.stroke(); return s; }
// Kauravas: maroon and gold; Pandavas: teal and ivory (our own colours, not the reference's red/green)
const K = { foot: [mkSoldier("#8a2a2a", "#d6a63a"), mkSoldier("#b4462a", "#8a2a2a")], ele: mkElephant("#8a2a2a"), horse: mkHorse("#b4462a"), wash: "rgba(122,26,26,", ink: "#6a1414", line: "#f2b84a", glow: "rgba(255,170,90,A)" };
const PD = { foot: [mkSoldier("#2f8a8a", "#f0e8d6"), mkSoldier("#e8dcc0", "#2f6a6a")], ele: mkElephant("#2f7a7a"), horse: mkHorse("#2f8a8a"), wash: "rgba(30,110,110,", ink: "#0e4a4a", line: "#e8f4ea", glow: "rgba(150,240,230,A)" };
const inPoly = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, zi] = P[i], [xj, zj] = P[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
function fill(P, side, kind) { const L = [], r = RNG(side === K ? 3 : 7); for (let z = -40; z < 30; z += 1.15) for (let x = -26; x <= 26; x += 1.05) { const xx = x + (r() - 0.5) * 0.3, zz = z + (r() - 0.5) * 0.3; if (inPoly(xx, zz, P)) L.push([xx, zz, kind(xx, zz)]); } return L; }
const SZ = { foot: [1.95, 64 / 140], ele: [3.1, 160 / 140], horse: [2.5, 120 / 140] };
function drawArmy(list, side, t, o = {}) { const out = []; for (const [x, z, k] of list) { const p = proj(x + (o.dx || 0), 0, z + (o.dz || 0)); if (p && p.z > (o.near || 0) && p.x > -80 && p.x < W + 80 && p.y > -60 && p.y < H + 140) out.push([p, k, x * 3 + z]); } return out.map(([p, k, ph]) => ({ z: p.z, f: () => {
  const [hm, ar] = SZ[k], h = p.k * hm, w = h * ar, bob = Math.sin(t * 3 + ph) * h * 0.012 + (o.march ? Math.abs(Math.sin(t * 7 + ph)) * h * 0.05 : 0), img = k === "foot" ? side.foot[Math.abs(Math.round(ph)) % 2] : side[k];
  c.globalAlpha = (o.hl && o.hl !== k ? 0.4 : 1) * (o.fadeNear ? clamp((p.z - o.fadeNear) / 6) : 1); if (c.globalAlpha > 0.02) { if (o.flip) { c.save(); c.translate(p.x, 0); c.scale(-1, 1); c.drawImage(img, -w / 2, p.y - h + bob, w, h); c.restore(); } else c.drawImage(img, p.x - w / 2, p.y - h + bob, w, h); } c.globalAlpha = 1; } })); }
function wash(P, side, a = 0.28, o = {}) {   // painted ground wash + glowing ink border under an army
  c.beginPath(); P.forEach(([x, z], i) => { const p = proj(x * 1.08 + (o.dx || 0), 0, z + (o.dz || 0)); if (p) i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); }); c.closePath();
  c.fillStyle = side.wash + a + ")"; c.fill(); c.save(); c.globalAlpha = o.line == null ? 1 : o.line; c.shadowColor = side.glow.replace("A", .9); c.shadowBlur = 14; c.lineWidth = 3.5; c.strokeStyle = side.line; c.stroke(); c.restore();
  c.setLineDash([8, 6]); c.lineWidth = 1.6; c.strokeStyle = side.ink; c.stroke(); c.setLineDash([]); }
function plain(t, sunset = 0) {
  const hz = proj(0, 0, -160), hy = hz ? hz.y : 80;
  const s = c.createLinearGradient(0, 0, 0, hy + 30); s.addColorStop(0, "#6a3a3a"); s.addColorStop(0.6, "#c87a4a"); s.addColorStop(1, "#f0c890"); c.fillStyle = s; c.fillRect(0, 0, W, hy + 30);
  const g = c.createLinearGradient(0, hy, 0, H); g.addColorStop(0, "#d8b078"); g.addColorStop(0.5, "#c89a5e"); g.addColorStop(1, "#a87a44"); c.fillStyle = g; c.fillRect(0, hy, W, H - hy);
  c.strokeStyle = "rgba(90,50,20,.16)"; c.lineWidth = 1.2; for (let i = -66; i <= 66; i += 6) { const a = proj(i, 0, -150), b = proj(i, 0, 60); if (a && b) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } }
  for (let z = -150; z <= 60; z += 6) { const a = proj(-80, 0, z), b = proj(80, 0, z); if (a && b) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } }
  const r = RNG(12); c.strokeStyle = "rgba(90,50,20,.3)"; c.lineWidth = 1.5; for (let i = 0; i < 50; i++) { const p = proj((r() - 0.5) * 120, 0, -130 + r() * 180); if (p) { c.beginPath(); c.arc(p.x, p.y, 4 * p.k / 10, Math.PI, 0); c.stroke(); } }
  c.save(); c.filter = "blur(6px)"; c.fillStyle = "rgba(255,230,190,.55)"; c.fillRect(0, hy - 20, W, 60); c.restore();
}
function palmFlag(x, y, s, fall = 0) { c.save(); c.translate(x, y + 20 * s * 0); c.rotate(fall * 1.45); c.translate(0, -0); c.strokeStyle = INK; c.lineWidth = 1.5 * s; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 0); c.stroke();
  c.fillStyle = "#f4f0e6"; c.beginPath(); c.moveTo(0, 0); c.lineTo(26 * s, 4 * s); c.lineTo(0, 20 * s); c.closePath(); c.fill(); c.lineWidth = 1.5; c.stroke();
  c.strokeStyle = "#2a6a2a"; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(8 * s, 16 * s); c.lineTo(8 * s, 5 * s); c.stroke(); for (const a of [-0.9, -0.4, 0.2, 0.7]) { c.beginPath(); c.moveTo(8 * s, 5 * s); c.lineTo(8 * s + Math.cos(a - 1.57) * 7 * s, 5 * s + Math.sin(a - 1.57) * 7 * s); c.stroke(); } c.restore(); }
function scene(t, items) { items.flat().filter(Boolean).sort((a, b) => b.z - a.z).forEach(i => i.f()); }
const seg = (t, a, b) => clamp((t - a) / (b - a));

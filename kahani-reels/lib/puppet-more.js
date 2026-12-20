// ===================================================================== more puppet characters, places and props (load after lib/puppet.js)
Object.assign(KINDS, {
  bhima:     { skin: "#c8875a", shade: "#a86a40", dhoti: "#2a6fd0", sash: "#f4c430", crown: "small", mustache: 1, human: 1, big: 1 },
  oldmonkey: { skin: "#b49a80", shade: "#937a62", muzzle: "#efe0c8", dhoti: "#8a6a3a", sash: "#c8a060", monkey: 1, plain: 1, old: 1 },
  makar:     { skin: "#e07a34", shade: "#c05e22", muzzle: "#f7d3a1", dhoti: "#1a8a8a", sash: "#f4c430", crown: "small", monkey: 1, plain: 1, armor: "rgba(20,140,140,.55)" },
  ahiravan:  { skin: "#7a4ab0", shade: "#5e3490", dhoti: "#1a1a2a", sash: "#d62828", crown: "tall", horns: 1, fangs: 1, mustache: 1, human: 1, big: 1 },
  lakshman:  { skin: "#f0c090", shade: "#d8a070", dhoti: "#e0a020", sash: "#2a8a4a", crown: "tall", hair: "long", bow: 1, human: 1 },
  hanumanS:  { skin: "#ff5a14", shade: "#e03c08", muzzle: "#ffb070", dhoti: "#d62828", sash: "#f2a516", crown: "tall", monkey: 1 },
});

function mountain(c, x, y, w, h, col, snow) { c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x, y - h); c.lineTo(x + w / 2, y); c.fill();
  if (snow) { c.fillStyle = "#ffffff"; c.beginPath(); c.moveTo(x - w * 0.14, y - h * 0.72); c.lineTo(x, y - h); c.lineTo(x + w * 0.14, y - h * 0.72); c.lineTo(x + w * 0.05, y - h * 0.66); c.lineTo(x - w * 0.03, y - h * 0.74); c.closePath(); c.fill(); } }
Object.assign(BUILD, {
  forest: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#8fd6ff"); gr.addColorStop(0.55, "#d8f3c0"); gr.addColorStop(1, "#5a9a3a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 7; i++) tree(c, -60 + i * 190, 1250 + (i % 2) * 40, 1.0 + (i % 3) * 0.2, ["#2f7a3a", "#3f8f44", "#56a64e"]);
    c.fillStyle = "#6aaa44"; c.fillRect(0, 1250, CW, CH); c.fillStyle = "#c89a5a"; c.beginPath(); c.moveTo(0, 1480); c.quadraticCurveTo(540, 1400, CW, 1490); c.lineTo(CW, 1780); c.quadraticCurveTo(540, 1700, 0, 1790); c.fill();
    for (let i = 0; i < 50; i++) { c.fillStyle = ["#ffe066", "#ff8fa3", "#ffffff"][i % 3]; c.beginPath(); c.arc((i * 211) % CW, 1270 + (i * 97) % 600, 7, 0, 7); c.fill(); } },
  himalaya: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#5aa8f0"); gr.addColorStop(0.6, "#d8eeff"); gr.addColorStop(1, "#f4f8ff"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH); cloud(c, 220, 260, 1.1); cloud(c, 860, 420, 0.8);
    mountain(c, 200, 1150, 900, 700, "#7a8aa8", 1); mountain(c, 820, 1150, 1000, 860, "#6a7a9a", 1); mountain(c, 520, 1200, 800, 520, "#8a9ab8", 1);
    c.fillStyle = "#eef4ff"; c.beginPath(); c.moveTo(0, 1200); c.quadraticCurveTo(540, 1120, CW, 1210); c.lineTo(CW, CH); c.lineTo(0, CH); c.fill();
    c.fillStyle = "#9aa4b8"; c.strokeStyle = OL; c.lineWidth = 7; c.beginPath(); c.moveTo(620, 1640); c.lineTo(660, 1330); c.lineTo(980, 1300); c.lineTo(1040, 1640); c.closePath(); c.fill(); c.stroke(); },
  cliff: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#5aa8f0"); gr.addColorStop(0.5, "#cfeaff"); gr.addColorStop(0.51, "#2a86c8"); gr.addColorStop(1, "#0f4a86"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH); cloud(c, 260, 300, 1.2); cloud(c, 860, 520, 0.9);
    c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 6; for (let i = 0; i < 30; i++) { const y = 1000 + (i % 10) * 90, x = (i * 271) % CW; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 50, y - 16, x + 100, y); c.stroke(); }
    c.fillStyle = "#8a7a6a"; c.strokeStyle = OL; c.lineWidth = 8; c.beginPath(); c.moveTo(-20, 1500); c.lineTo(520, 1470); c.lineTo(600, 1600); c.lineTo(560, CH + 20); c.lineTo(-20, CH + 20); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "#eef4ff"; c.beginPath(); c.moveTo(-20, 1500); c.lineTo(520, 1470); c.lineTo(540, 1510); c.lineTo(-20, 1545); c.fill(); },
  underwater: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#3ab0e0"); gr.addColorStop(0.5, "#126a9a"); gr.addColorStop(1, "#06304a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.globalAlpha = 0.18; c.fillStyle = "#ffffff"; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(120 + i * 180, 0); c.lineTo(60 + i * 180 + 200, CH); c.lineTo(i * 180 + 200, CH); c.lineTo(160 + i * 180, 0); c.fill(); } c.globalAlpha = 1;
    for (let i = 0; i < 12; i++) { c.fillStyle = ["#2f8a5a", "#3aa06a", "#e05a7a"][i % 3]; const x = (i * 97) % CW; c.beginPath(); c.ellipse(x, CH - 40, 30, 200 + (i % 4) * 60, 0, 0, 7); c.fill(); }
    c.fillStyle = "#d8c08a"; c.fillRect(0, CH - 80, CW, 80); },
  patala: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#14061e"); gr.addColorStop(0.6, "#3a1050"); gr.addColorStop(1, "#1a0626"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#24102e"; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(i * 130 - 40, 0); c.lineTo(i * 130 + 30, 260 + (i % 3) * 120); c.lineTo(i * 130 + 100, 0); c.fill(); }
    const lg = c.createRadialGradient(540, 1100, 0, 540, 1100, 700); lg.addColorStop(0, "rgba(200,60,255,.45)"); lg.addColorStop(1, "rgba(200,60,255,0)"); c.fillStyle = lg; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#2a1236"; c.fillRect(0, 1450, CW, 470); c.fillStyle = "#3c1a4a"; for (let x = 0; x < CW; x += 120) c.fillRect(x + 4, 1450, 112, 40); },
  gate: c => { BUILD.patala(c); c.fillStyle = "#4a2a5a"; c.strokeStyle = OL; c.lineWidth = 10; c.fillRect(250, 500, 580, 960); c.strokeRect(250, 500, 580, 960);
    c.fillStyle = "#12061a"; c.beginPath(); c.moveTo(340, 1460); c.lineTo(340, 820); c.quadraticCurveTo(540, 600, 740, 820); c.lineTo(740, 1460); c.fill();
    c.fillStyle = "#c8961e"; for (const x of [250, 830]) { c.fillRect(x - 40, 460, 80, 1000); } c.fillStyle = "#e8b432"; c.fillRect(200, 440, 680, 60);
    for (const x of [210, 870]) { const fg = c.createRadialGradient(x, 400, 0, x, 400, 140); fg.addColorStop(0, "rgba(160,90,255,.9)"); fg.addColorStop(1, "rgba(160,90,255,0)"); c.fillStyle = fg; c.fillRect(x - 140, 260, 280, 280); } },
  camp: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#0c1438"); gr.addColorStop(1, "#2a3a6a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#fff"; for (let i = 0; i < 70; i++) { c.globalAlpha = 0.4 + (i % 5) * 0.12; c.beginPath(); c.arc((i * 337) % CW, (i * 191) % 900, 2 + (i % 3), 0, 7); c.fill(); } c.globalAlpha = 1;
    c.fillStyle = "#fff8dc"; c.beginPath(); c.arc(820, 300, 90, 0, 7); c.fill(); c.fillStyle = "#1f3a3a"; c.fillRect(0, 1250, CW, CH);
    for (const [x, s] of [[180, 1], [900, 0.8]]) { c.fillStyle = "#c8a060"; c.strokeStyle = OL; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 170 * s, 1260); c.lineTo(x, 1260 - 260 * s); c.lineTo(x + 170 * s, 1260); c.closePath(); c.fill(); c.stroke(); } },
  palace: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#ffe9b8"); gr.addColorStop(1, "#f6c86a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    for (const x of [90, 330, 750, 990]) { c.fillStyle = "#fff6e0"; c.fillRect(x - 45, 200, 90, 1300); c.fillStyle = "#e8b432"; c.fillRect(x - 60, 180, 120, 40); c.fillRect(x - 60, 1480, 120, 40); c.fillStyle = "rgba(0,0,0,.08)"; c.fillRect(x + 15, 220, 30, 1260); }
    c.strokeStyle = "#ff8a1a"; c.lineWidth = 14; for (let i = 0; i < 2; i++) { c.beginPath(); c.moveTo(0, 230 + i * 50); for (let x = 0; x <= CW; x += 90) c.quadraticCurveTo(x + 45, 300 + i * 50, x + 90, 230 + i * 50); c.stroke(); }
    for (let x = 30; x < CW; x += 90) { c.fillStyle = "#ffb020"; c.beginPath(); c.arc(x, 300, 16, 0, 7); c.fill(); }
    c.fillStyle = "#d84a3a"; c.beginPath(); c.moveTo(380, 1500); c.lineTo(700, 1500); c.lineTo(1080, CH); c.lineTo(0, CH); c.fill(); c.fillStyle = "#c8961e"; c.fillRect(0, 1500, CW, 20);
    c.fillStyle = "#e8b432"; c.beginPath(); c.moveTo(400, 1480); c.lineTo(400, 960); c.quadraticCurveTo(540, 800, 680, 960); c.lineTo(680, 1480); c.fill(); c.fillStyle = "#2a8a6a"; c.fillRect(440, 1040, 200, 300); },
  temple: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#5a1a0a"); gr.addColorStop(1, "#2a0a04"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    const lg = c.createRadialGradient(540, 1000, 0, 540, 1000, 700); lg.addColorStop(0, "rgba(255,170,60,.6)"); lg.addColorStop(1, "rgba(255,120,40,0)"); c.fillStyle = lg; c.fillRect(0, 0, CW, CH);
    c.strokeStyle = "#e8b432"; c.lineWidth = 30; c.beginPath(); c.moveTo(180, 1600); c.lineTo(180, 650); c.quadraticCurveTo(540, 250, 900, 650); c.lineTo(900, 1600); c.stroke();
    c.fillStyle = "#7a2a10"; c.fillRect(0, 1600, CW, 320); for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? "#ffb020" : "#ff7a1a"; c.beginPath(); c.arc(200 + (i % 13) * 57, 640 + Math.floor(i / 13) * 0, 0, 0, 7); c.fill(); } },
});

// ------------------------------------------------------- props
function fish(x, y, s, flip, t, mouth = 0.3) { g.save(); g.translate(x, y); g.scale(flip ? -s : s, s);
  const w = Math.sin(t * 6) * 0.25; g.save(); g.translate(-320, 0); g.rotate(w); poly([[0, 0], [-200, -170], [-150, 0], [-200, 170]], "#2a9ab8", 7); g.restore();
  const b = new Path2D(); b.ellipse(0, 0, 340, 190, 0, 0, 7); blob(b, "#3ab8d8", 8); g.save(); g.clip(b); g.fillStyle = "#bfeeff"; g.beginPath(); g.ellipse(40, 110, 300, 90, 0, 0, 7); g.fill();
  g.strokeStyle = "rgba(20,90,120,.5)"; g.lineWidth = 6; for (let r = 0; r < 4; r++) for (let c = -4; c <= 3; c++) { g.beginPath(); g.arc(c * 70 + (r % 2) * 35, -120 + r * 60, 34, 0.2, Math.PI - 0.2); g.stroke(); } g.restore();
  poly([[-40, -180], [60, -300], [120, -170]], "#2a9ab8", 6); ell(200, -50, 46, 52, "#fff", 6); ell(214, -44, 22, 28, "#1a0a04", 0); ell(222, -54, 8, 8, "#fff", 0);
  ell(320, 40, 40, 8 + mouth * 70, "#5a0a14", 6); g.restore(); }
function diya(x, y, s, t, lit = 1, seed = 0) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 70, 26, "#c86a2a", 6); poly([[-70, 0], [70, 0], [40, 40], [-40, 40]], "#a8501a", 6);
  if (lit > 0.02) { glow(0, -60, 220, "rgba(255,190,80,1)", 0.8 * lit); flame(0, -10, 0.45 * lit, t, seed); } g.restore(); }
function smoke(x, y, k) { for (let i = 0; i < 5; i++) { g.save(); g.globalAlpha = 0.5 * (1 - k); ell(x + Math.sin(i * 2 + k * 6) * 30, y - k * 300 - i * 40, 30 + k * 50, 26 + k * 40, "#c8c0d0", 0); g.restore(); } }
function slab(x, y, s, rot, glowK = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-170, -110], [160, -130], [180, 100], [-160, 120]], "#9aa4b8", 7);
  g.strokeStyle = glowK > 0 ? `rgba(255,200,80,${0.4 + 0.6 * glowK})` : "rgba(40,40,60,.6)"; g.lineWidth = 9; g.lineCap = "round";
  for (let r = 0; r < 4; r++) { g.beginPath(); g.moveTo(-130, -80 + r * 50); g.lineTo(130, -86 + r * 50); g.stroke(); g.lineWidth = 5; for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(-120 + k * 32, -80 + r * 50); g.lineTo(-112 + k * 32, -66 + r * 50); g.stroke(); } g.lineWidth = 9; }
  if (glowK > 0) glow(0, 0, 260, "rgba(255,210,100,1)", 0.5 * glowK); g.restore(); }
function sweat(x, y, t, n = 6) { for (let i = 0; i < n; i++) { const q = (t * 1.6 + i / n) % 1, a = -Math.PI / 2 + (i - n / 2) * 0.5; ell(x + Math.cos(a) * (60 + q * 200), y + Math.sin(a) * (60 + q * 120) + q * q * 300, 12, 18, "rgba(150,210,255,.95)", 3); } }
function powder(x, y, k, col = "#ff5a14") { for (let i = 0; i < 40; i++) { const a = i * 2.39, r = (80 + (i % 7) * 40) * easeOut(k) * 2.2; g.save(); g.globalAlpha = clamp(1.2 - k); ell(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 40 + (i % 5) * 18, 36 + (i % 4) * 16, i % 3 ? col : "#ffb020", 0); g.restore(); } }
function windLines(x, y, ang, t, len = 500) { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = "rgba(255,255,255,.8)"; g.lineCap = "round"; for (let i = 0; i < 5; i++) { const q = (t * 2 + i / 5) % 1; g.lineWidth = 8; g.beginPath(); g.moveTo(60 + q * len, (i - 2) * 26); g.lineTo(160 + q * len, (i - 2) * 26); g.stroke(); } g.restore(); }
function vs(x, y, t) { g.save(); g.translate(x, y); g.rotate(-0.12); const k = 1 + 0.08 * Math.sin(t * 14); g.scale(k, k); g.font = "800 150px 'Baloo 2'"; g.textAlign = "center"; g.lineWidth = 18; g.strokeStyle = OL; g.strokeText("VS", 0, 50); g.fillStyle = "#ff3a2a"; g.fillText("VS", 0, 50); g.restore(); }
function clashSparks(x, y, t) { glow(x, y, 300, "rgba(255,240,170,1)", 0.9); for (let i = 0; i < 12; i++) { const a = i * 0.52 + t * 3, r = 80 + ((t * 5 + i * 0.3) % 1) * 200; limb(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, x + Math.cos(a) * r, y + Math.sin(a) * r, 10, "#ffe45a"); } }
function ropeCoils(x, y, s) { for (let i = 0; i < 5; i++) { g.save(); g.lineWidth = 34 * s; g.strokeStyle = OL; g.beginPath(); g.ellipse(x, y - i * 70 * s, 190 * s, 40 * s, 0.1, 0, 7); g.stroke(); g.lineWidth = 22 * s; g.strokeStyle = "#e8823a"; g.stroke(); g.restore(); } }
function longTail(x1, y1, x2, y2, t, col = "#b49a80") { const p = new Path2D(); p.moveTo(x1, y1); p.bezierCurveTo(lerp(x1, x2, 0.3), y1 + 60 + Math.sin(t * 2) * 10, lerp(x1, x2, 0.7), y2 - 60, x2, y2);
  g.lineCap = "round"; g.strokeStyle = OL; g.lineWidth = 56; g.stroke(p); g.strokeStyle = col; g.lineWidth = 42; g.stroke(p); ell(x2, y2, 30, 30, col, 6); }
function bulb(x, y, t) { sparkle(x, y, 60 + 10 * Math.sin(t * 10), "#fff6a0"); glow(x, y, 160, "rgba(255,240,150,1)", 0.8); }
// animal heads for Panchmukhi: kind = lion | eagle | boar | horse ; r = radius
function animalHead(kind, x, y, r, t, mouthO = 0) { g.save(); g.translate(x, y);
  if (kind === "lion") { for (let i = 0; i < 14; i++) { const a = i * 0.449; ell(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, r * 0.42, r * 0.42, i % 2 ? "#d8801a" : "#c86a10", 5); } ell(0, 0, r * 0.85, r * 0.85, "#f0b040", 6); ell(0, r * 0.32, r * 0.42, r * 0.3, "#fbe3b0", 5); ell(0, r * 0.12, r * 0.14, r * 0.1, "#3a1a0a", 0); }
  if (kind === "eagle") { ell(0, 0, r * 0.85, r * 0.9, "#2f9a5a", 6); poly([[-r * 0.2, r * 0.05], [r * 0.2, r * 0.05], [0, r * 0.85]], "#f4c430", 5); }
  if (kind === "boar") { ell(0, 0, r * 0.9, r * 0.85, "#8a8a9a", 6); ell(0, r * 0.35, r * 0.42, r * 0.32, "#c8a0a8", 5); ell(-r * 0.14, r * 0.35, r * 0.07, r * 0.1, "#3a1a1a", 0); ell(r * 0.14, r * 0.35, r * 0.07, r * 0.1, "#3a1a1a", 0); for (const s of [-1, 1]) poly([[s * r * 0.45, r * 0.55], [s * r * 0.6, r * 0.2], [s * r * 0.35, r * 0.45]], "#fff", 4); for (const s of [-1, 1]) poly([[s * r * 0.5, -r * 0.6], [s * r * 0.85, -r * 1.05], [s * r * 0.85, -r * 0.45]], "#8a8a9a", 5); }
  if (kind === "horse") { const hp = new Path2D(); hp.ellipse(0, r * 0.15, r * 0.7, r * 1.05, 0, 0, 7); blob(hp, "#f4f1ea", 6); ell(0, r * 0.85, r * 0.5, r * 0.32, "#e0d8c8", 5); for (const s of [-1, 1]) poly([[s * r * 0.2, -r * 0.75], [s * r * 0.45, -r * 1.25], [s * r * 0.55, -r * 0.65]], "#f4f1ea", 5); for (let i = 0; i < 5; i++) ell(-r * 0.1, -r * 0.9 + i * r * 0.32, r * 0.2, r * 0.18, "#7a4a2a", 3); }
  const ey = kind === "horse" ? -r * 0.1 : -r * 0.18; for (const s of [-1, 1]) { ell(s * r * 0.33, ey, r * 0.17, r * 0.2, "#fff", 4); ell(s * r * 0.33, ey + 3, r * 0.08, r * 0.1, "#1a0a04", 0); }
  if (mouthO > 0.05) ell(0, kind === "horse" ? r * 0.95 : r * 0.55, r * 0.12, r * 0.1 * (1 + mouthO), "#5a0a14", 3);
  g.restore(); }
// five-faced Hanuman: extra heads behind the main head; k = how many have appeared (0..4), hi = index of highlighted head (-1 none)
function panchmukhi(x, y, s, t, k = 4, hi = -1, blow = 0) { const hx = x, hy = y - 830 * s, R = 140 * s;
  const H = [["lion", -1.75, 0.1], ["eagle", 1.75, 0.1], ["boar", -1.0, -1.5], ["horse", 1.0, -1.5]];
  rays(hx, hy, t, "rgba(255,220,120,.25)", 1); glow(hx, hy, 900 * s, "rgba(255,200,90,1)", 0.6);
  H.forEach(([kind, dx, dy], i) => { const a = clamp(k - i); if (a <= 0) return; const sc = backOut(a); g.save(); if (hi === i + 1) glow(hx + dx * R, hy + dy * R, 260 * s, "rgba(255,255,200,1)", 0.9);
    animalHead(kind, hx + dx * R, hy + dy * R, R * 0.95 * sc, t, blow); g.restore(); FACES.push([(hx + dx * R) / 2 - R / 2, (hy + dy * R) / 2 - R / 2, (hx + dx * R) / 2 + R / 2, (hy + dy * R) / 2 + R / 2]); });
  if (hi === 0) glow(hx, hy, 300 * s, "rgba(255,255,200,1)", 0.9); }

// ===================================================================== puppet-style 2D cut-out engine (characters, places, effects)
// Used by hanuman-puppet-lanka.html. Canvas 1080x1920 shown on a 540x960 page. Everything is drawn in code.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, easeOut = k => 1 - Math.pow(1 - k, 3);
const backOut = k => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const cv = document.getElementById("cv"), g = cv.getContext("2d"), CW = 1080, CH = 1920, OL = "#3a1a0a";
let FACES = [];
const blinkAt = (t, seed) => { const p = (t + seed * 1.7) % 3.1; return p < 0.13 ? Math.sin(p / 0.13 * Math.PI) : 0; };

// ------------------------------------------------------- shapes
function blob(path, fill, lw = 6) { g.fillStyle = fill; g.fill(path); if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.lineJoin = "round"; g.stroke(path); } }
function ell(x, y, rx, ry, fill, lw = 6, rot = 0) { const p = new Path2D(); p.ellipse(x, y, Math.max(0.1, Math.abs(rx)), Math.max(0.1, Math.abs(ry)), rot, 0, Math.PI * 2); blob(p, fill, lw); }
function limb(x1, y1, x2, y2, w, col) { g.lineCap = "round"; g.strokeStyle = OL; g.lineWidth = w + 12; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
function poly(pts, fill, lw = 6) { const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) p.lineTo(q[0], q[1]); p.closePath(); blob(p, fill, lw); }
function flame(x, y, s, t, seed = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  for (const [col, k] of [["#ff4a1a", 1], ["#ff9a1a", 0.72], ["#ffe45a", 0.45]]) { const w = Math.sin(t * 13 + seed) * 8 * k, h = 150 * k * (1 + 0.12 * Math.sin(t * 17 + seed * 3));
    g.fillStyle = col; g.beginPath(); g.moveTo(-50 * k, 0); g.bezierCurveTo(-60 * k, -h * 0.5, -10 * k + w, -h * 0.7, w * 1.5, -h); g.bezierCurveTo(20 * k + w, -h * 0.6, 60 * k, -h * 0.45, 50 * k, 0); g.quadraticCurveTo(0, 30 * k, -50 * k, 0); g.fill(); }
  g.restore(); }

// ------------------------------------------------------- characters
const KINDS = {
  hanuman: { skin: "#e8823a", shade: "#c9652a", muzzle: "#f7d3a1", dhoti: "#d62828", sash: "#f2a516", crown: "tall", monkey: 1 },
  baby:    { skin: "#ee8c44", shade: "#cf6c2e", muzzle: "#f9dcb0", dhoti: "#e23a2a", sash: "#f2a516", kid: 1, monkey: 1 },
  vanara:  { skin: "#b8743a", shade: "#985a28", muzzle: "#f0cfa0", dhoti: "#2f8f5a", sash: "#f2c516", monkey: 1, plain: 1 },
  vanara2: { skin: "#a0632e", shade: "#804c20", muzzle: "#eccb98", dhoti: "#3a6fc0", sash: "#f2c516", monkey: 1, plain: 1 },
  bear:    { skin: "#6b4426", shade: "#553419", muzzle: "#f3ead8", dhoti: "#f08a1c", sash: "#f6ead0", crown: "small", bear: 1 },
  sage:    { skin: "#d9a066", shade: "#bf8650", dhoti: "#f39a2b", sash: "#e07a10", robe: 1, sage: 1 },
  rama:    { skin: "#4f8fe0", shade: "#3a72c4", dhoti: "#f6c21a", sash: "#e0601a", crown: "tall", hair: "long", bow: 1, human: 1 },
  sita:    { skin: "#f1b98a", shade: "#d99a6a", dhoti: "#f08a1a", sash: "#d62850", hair: "long", female: 1, human: 1 },
  ravana:  { skin: "#a8683f", shade: "#8a5030", dhoti: "#5a2a8a", sash: "#f4c430", crown: "tall", mustache: 1, tenHeads: 1, human: 1, big: 1 },
  guardG:  { skin: "#5c9a4a", shade: "#467a38", dhoti: "#3a2a5a", sash: "#8a1a1a", horns: 1, fangs: 1, human: 1, big: 1, topknot: 1 },
  guardR:  { skin: "#c0473a", shade: "#9a3428", dhoti: "#2a3a2a", sash: "#f4c430", horns: 1, fangs: 1, human: 1, big: 1, topknot: 1 },
  surasa:  { skin: "#6fb87a", shade: "#4f9a5e", dhoti: "#2f7a4a", sash: "#f4c430", crown: "small", hair: "wild", female: 1, serpent: 1, human: 1 },
};
// pose: {x, y (feet, screen px), s (1 = 1000 px tall), flip, rot, sit, fly, armL/armR:[a1 shoulder from down (+ out/up), a2 elbow], point,
//        turn, tilt, look:[x,y], brows 0/-1 angry/1 up/2 sad, mouth 0..1, maw 0..1 (huge mouth), smile, blink, eyes, tail, hold, fire, alpha}
function puppet(kind, P, t) {
  const K = KINDS[kind], kid = !!K.kid, monkey = !!K.monkey;
  g.save(); g.translate(P.x, P.y); g.scale(P.flip ? -P.s : P.s, P.s); g.rotate(P.rot || 0); if (P.alpha != null) g.globalAlpha = P.alpha;
  const br = 1 + 0.012 * Math.sin(t * 2.4 + P.x), sitD = P.sit ? 250 : 0, tw = kid ? 0.82 : K.female ? 0.86 : K.big ? 1.12 : 1;
  const hipY = -400 + sitD, shY = (kid ? -660 : -700) + sitD, headR = kid ? 175 : K.big ? 135 : 140, headY = shY - headR * 0.92;
  const skinG = (x0, x1) => { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, K.skin); gr.addColorStop(0.62, K.skin); gr.addColorStop(0.64, K.shade); gr.addColorStop(1, K.shade); return gr; };
  // behind: tail, hair, bow, extra heads
  let tip = null;
  if (monkey && !P.notail) { const w = Math.sin(t * 2.2 + (P.tail || 0)) * 40; g.lineCap = "round";
    const tp = new Path2D(); tp.moveTo(-50, hipY - 20); tp.bezierCurveTo(-280, hipY + 40, -340 + w, hipY - 300, -210 + w, hipY - 430);
    g.strokeStyle = OL; g.lineWidth = 44; g.stroke(tp); g.strokeStyle = K.skin; g.lineWidth = 32; g.stroke(tp); ell(-205 + w, hipY - 440, 22, 22, K.skin, 5); tip = [-205 + w, hipY - 450]; }
  if (K.hair === "long") { const hp = new Path2D(); hp.moveTo(-headR * 0.95, headY - headR * 0.2); hp.quadraticCurveTo(-headR * 1.15, headY + headR * 1.6, -headR * 0.55, shY + (K.female ? 320 : 120)); hp.lineTo(headR * 0.55, shY + (K.female ? 320 : 120)); hp.quadraticCurveTo(headR * 1.15, headY + headR * 1.6, headR * 0.95, headY - headR * 0.2); hp.closePath(); blob(hp, "#1c1010", 6); }
  if (K.hair === "wild") { for (let i = 0; i < 9; i++) { const a = Math.PI * (0.05 + i * 0.112), r = headR * (1.35 + 0.12 * Math.sin(t * 3 + i)); ell(Math.cos(a) * r * 0.9, headY - Math.sin(a) * r * 0.55 + headR * 0.55, headR * 0.42, headR * 0.6, "#1c1010", 5); } }
  if (K.bow) { g.save(); g.strokeStyle = OL; g.lineWidth = 26; g.beginPath(); g.arc(-60, shY + 160, 330, -0.95, 0.95); g.stroke(); g.strokeStyle = "#c68a2a"; g.lineWidth = 14; g.stroke(); g.strokeStyle = "#f3e6c0"; g.lineWidth = 3; g.beginPath(); g.moveTo(-60 + 330 * Math.cos(-0.95), shY + 160 + 330 * Math.sin(-0.95)); g.lineTo(-60 + 330 * Math.cos(0.95), shY + 160 + 330 * Math.sin(0.95)); g.stroke(); g.restore(); }
  if (K.tenHeads) for (let k = 4; k >= 1; k--) for (const s of [-1, 1]) { const x = s * headR * (0.62 + k * 0.58), y = headY + k * 18, r = headR * (0.86 - k * 0.06);
    ell(x, y, r, r, K.skin, 6); const cg = "#f4c430"; poly([[x - r * 0.7, y - r * 0.6], [x - r * 0.5, y - r * 1.25], [x, y - r * 0.95], [x + r * 0.5, y - r * 1.25], [x + r * 0.7, y - r * 0.6]], cg, 5);
    ell(x - r * 0.33, y - r * 0.1, r * 0.17, r * 0.2, "#fff", 4); ell(x + r * 0.33, y - r * 0.1, r * 0.17, r * 0.2, "#fff", 4); ell(x - r * 0.33 + s * 4, y - r * 0.06, r * 0.08, r * 0.1, "#24120a", 0); ell(x + r * 0.33 + s * 4, y - r * 0.06, r * 0.08, r * 0.1, "#24120a", 0);
    g.strokeStyle = "#1c1010"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(x - r * 0.45, y + r * 0.35); g.quadraticCurveTo(x, y + r * 0.2, x + r * 0.45, y + r * 0.35); g.stroke();
    const mo = clamp(P.mouth || 0); if (mo > 0.1) ell(x, y + r * 0.52, r * 0.22, r * 0.08 + mo * r * 0.22, "#7a1010", 4); }
  // lower body
  if (K.serpent) { const w = Math.sin(t * 1.6) * 30, sp = new Path2D(); sp.moveTo(-90, hipY); sp.bezierCurveTo(-120, hipY + 300, 260 + w, hipY + 360, 220 + w, hipY + 700); sp.lineTo(420 + w, hipY + 700); sp.bezierCurveTo(470 + w, hipY + 300, 140, hipY + 200, 90, hipY); sp.closePath(); blob(sp, K.skin, 7);
    g.save(); g.clip(sp); g.strokeStyle = "#f2d35a"; g.lineWidth = 60; g.beginPath(); g.moveTo(0, hipY); g.bezierCurveTo(-10, hipY + 280, 320 + w, hipY + 340, 320 + w, hipY + 720); g.stroke();
    g.strokeStyle = "rgba(30,80,40,.35)"; g.lineWidth = 5; for (let i = 0; i < 14; i++) { const y = hipY + 30 + i * 48; g.beginPath(); g.moveTo(-200, y); g.lineTo(600, y + 30); g.stroke(); } g.restore();
    ell(-40, hipY + 520, 260, 120, K.skin, 7); ell(-40, hipY + 520, 150, 50, "#f2d35a", 0); }
  else if (K.female) { const sk = new Path2D(); sk.moveTo(-100, hipY - 30); sk.lineTo(100, hipY - 30); sk.quadraticCurveTo(150, hipY + 200, 140, P.sit ? -20 : -40); sk.lineTo(-140, P.sit ? -20 : -40); sk.quadraticCurveTo(-150, hipY + 200, -100, hipY - 30); blob(sk, K.dhoti, 6);
    g.save(); g.clip(sk); g.strokeStyle = K.sash; g.lineWidth = 26; g.beginPath(); g.moveTo(-150, -70); g.lineTo(150, -70); g.stroke(); g.strokeStyle = "#f4c430"; g.lineWidth = 8; g.beginPath(); g.moveTo(-150, -92); g.lineTo(150, -92); g.stroke(); g.restore();
    if (!P.sit) { ell(-55, -22, 46, 22, K.skin, 5); ell(55, -22, 46, 22, K.skin, 5); } }
  else if (P.sit) { ell(0, -60, 280, 85, K.dhoti, 6); ell(-185, -35, 62, 32, K.skin, 5); ell(185, -35, 62, 32, K.skin, 5); }
  else if (P.fly) { limb(-45, hipY + 120, -80, -30, 66, K.skin); limb(45, hipY + 120, 70, -60, 66, K.skin); ell(-82, -20, 50, 26, K.skin, 5); ell(72, -50, 50, 26, K.skin, 5);
    poly([[-105, hipY - 30], [105, hipY - 30], [140, hipY + 200], [0, hipY + 230], [-140, hipY + 200]], K.dhoti, 6); }
  else { const lw = K.big ? 82 : 70; limb(-58 * tw, hipY + 120, -62 * tw, -34, lw, K.skin); limb(58 * tw, hipY + 120, 62 * tw, -34, lw, K.skin); ell(-74 * tw, -20, 56, 26, K.skin, 5); ell(74 * tw, -20, 56, 26, K.skin, 5);
    g.strokeStyle = "#f4c430"; g.lineWidth = 14; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 62 * tw - 32, -62); g.lineTo(s * 62 * tw + 32, -62); g.stroke(); }
    poly([[-112 * tw, hipY - 30], [112 * tw, hipY - 30], [150 * tw, hipY + 190], [60, hipY + 225], [0, hipY + 180], [-60, hipY + 225], [-150 * tw, hipY + 190]], K.dhoti, 6); }
  // torso
  g.save(); g.translate(0, hipY); g.scale(1, br); g.translate(0, -hipY);
  const cw = 150 * tw, ww = (K.female ? 82 : 100) * tw, torso = new Path2D();
  torso.moveTo(-cw, shY + 10); torso.bezierCurveTo(-cw - 10, shY + 120, -ww - 10, hipY - 90, -ww, hipY); torso.lineTo(ww, hipY); torso.bezierCurveTo(ww + 10, hipY - 90, cw + 10, shY + 120, cw, shY + 10); torso.quadraticCurveTo(0, shY - 34, -cw, shY + 10);
  g.fillStyle = K.robe ? K.dhoti : skinG(-cw, cw); g.fill(torso);
  if (K.bear) { g.save(); g.clip(torso); ell(0, shY + 70, 105 * tw, 70, K.muzzle, 0); g.restore(); }
  if (K.robe) { g.save(); g.clip(torso); ell(-110, shY + 60, 80, 110, K.skin, 0); g.restore(); }
  if (K.armor) { g.save(); g.clip(torso); g.strokeStyle = K.armor; g.lineWidth = 6; for (let r = 0; r < 8; r++) for (let c = -4; c <= 4; c++) { g.beginPath(); g.arc(c * 44 + (r % 2) * 22, shY + 40 + r * 40, 24, 0.2, Math.PI - 0.2); g.stroke(); } g.restore(); }
  if (K.female) { g.save(); g.clip(torso); g.fillStyle = K.serpent ? "#3f8a52" : "#e0303a"; g.fillRect(-cw - 10, shY + 60, 2 * cw + 20, 120); g.restore(); }
  if (!K.robe && !K.female) { g.strokeStyle = "rgba(60,20,10,.3)"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(-cw * 0.7, shY + 120); g.quadraticCurveTo(-cw * 0.3, shY + 160, -8, shY + 120); g.moveTo(8, shY + 120); g.quadraticCurveTo(cw * 0.3, shY + 160, cw * 0.7, shY + 120); g.stroke(); ell(0, hipY - 70, 6, 8, "rgba(60,20,10,.4)", 0); }
  g.save(); g.clip(torso); g.strokeStyle = K.sash; g.lineWidth = K.female ? 60 : 30; g.beginPath(); g.moveTo(-cw - 10, shY); g.lineTo(ww + 30, hipY + 10); g.stroke(); g.strokeStyle = "rgba(0,0,0,.15)"; g.lineWidth = 6; g.stroke(); g.restore();
  g.lineWidth = 6; g.strokeStyle = OL; g.stroke(torso);
  if (!K.female) poly([[-ww - 8, hipY - 34], [ww + 8, hipY - 34], [ww + 10, hipY + 4], [-ww - 10, hipY + 4]], "#f4c430", 5);
  if (!K.sage) { g.strokeStyle = OL; g.lineWidth = 16; g.beginPath(); g.arc(0, shY + 4, 84 * tw, 0.45, Math.PI - 0.45); g.stroke(); g.strokeStyle = "#f4c430"; g.lineWidth = 9; g.stroke();
    for (let i = 0; i < 7; i++) { const a = 0.6 + i * 0.32; ell(Math.cos(a) * 84 * tw, shY + 4 + Math.sin(a) * 84 * tw, 7, 7, i === 3 ? "#d62828" : "#f4c430", 3); } }
  else { for (let i = 0; i < 11; i++) { const a = 0.3 + i * 0.235; ell(Math.cos(a) * 78, shY + Math.sin(a) * 78, 9, 9, "#7a3a1a", 2); } }
  g.restore();
  // arms
  const hands = {}, L1 = 170 * tw, L2 = 160 * tw;
  for (const side of [-1, 1]) {
    const [a1, a2] = (side > 0 ? P.armR : P.armL) || [0.15, 0.1], sx = side * (cw - 22), sy = shY + 40;
    const ex = sx + side * L1 * Math.sin(a1), ey = sy + L1 * Math.cos(a1), b = a1 + a2, hx = ex + side * L2 * Math.sin(b), hy = ey + L2 * Math.cos(b);
    const up = K.robe && side > 0 ? K.dhoti : K.skin;
    limb(sx, sy, ex, ey, 62 * tw, up); limb(ex, ey, hx, hy, 52 * tw, K.skin); ell(sx, sy, 46 * tw, 46 * tw, up, 6);
    if (!K.sage) { const bx = sx + (ex - sx) * 0.4, by = sy + (ey - sy) * 0.4; g.save(); g.translate(bx, by); g.rotate(-side * a1); poly([[-36 * tw, -10], [36 * tw, -10], [36 * tw, 12], [-36 * tw, 12]], "#f4c430", 4); g.restore();
      const wx = ex + (hx - ex) * 0.8, wy = ey + (hy - ey) * 0.8; g.save(); g.translate(wx, wy); g.rotate(-side * b); poly([[-30 * tw, -8], [30 * tw, -8], [30 * tw, 8], [-30 * tw, 8]], K.female ? "#e0303a" : "#f4c430", 4); g.restore(); }
    hands[side] = [hx, hy, b];
  }
  const H = P.hold;
  if (H === "staff") { const [hx, hy] = hands[-1]; limb(hx, hy - 380, hx, Math.min(-10, hy + 460), 22, "#8a5a2b"); ell(hx, hy - 395, 30, 30, "#8a5a2b", 5); }
  if (H === "spear") { const [hx, hy] = hands[1]; limb(hx, hy - 560, hx, Math.min(-10, hy + 380), 18, "#6a4a2a"); poly([[hx - 28, hy - 560], [hx, hy - 700], [hx + 28, hy - 560]], "#cfd6e0", 5); }
  if (H === "gada" || H === "gadaUp") { const [hx, hy] = hands[1]; const up = H === "gadaUp"; const ex = hx + (up ? 30 : 40), ey = hy - (up ? 300 : 330); limb(hx, hy, ex, ey, 26, "#e0a422"); const gg = g.createRadialGradient(ex - 20, ey - 90, 10, ex, ey - 70, 110); gg.addColorStop(0, "#fff3a8"); gg.addColorStop(1, "#d8961a"); ell(ex + 4, ey - 70, 74, 90, gg, 7); g.strokeStyle = "#b8791a"; g.lineWidth = 6; for (const k of [-30, 0, 30]) { g.beginPath(); g.moveTo(ex - 70, ey - 70 + k); g.quadraticCurveTo(ex + 4, ey - 60 + k, ex + 76, ey - 70 + k); g.stroke(); } }
  if (H === "book") { const [hx, hy] = hands[1]; g.save(); g.translate(hx, hy - 20); g.rotate(-0.2); poly([[-80, -30], [80, -30], [80, 30], [-80, 30]], "#d9b26a", 5); g.strokeStyle = "#8a5a2b"; g.lineWidth = 5; for (const k of [-12, 0, 12]) { g.beginPath(); g.moveTo(-75, k); g.lineTo(75, k); g.stroke(); } g.restore(); }
  if (H === "pot") { const [hx, hy] = hands[1]; ell(hx, hy - 40, 70, 60, "#c8501a", 6); ell(hx, hy - 95, 52, 16, "#ff6a1a", 4); }
  if (H === "torch") { const [hx, hy] = hands[1]; limb(hx, hy + 60, hx + 20, hy - 220, 20, "#7a4a24"); flame(hx + 22, hy - 220, 0.8, t, 2); }
  for (const side of [-1, 1]) { const [hx, hy, b] = hands[side];
    g.save(); g.translate(hx, hy); g.rotate(-side * b);
    if (side > 0 && P.point) { ell(0, 6, 36 * tw, 30 * tw, K.skin, 5); limb(0, 20, 0, 110 * tw, 20, K.skin); ell(side * 26, -10, 14, 18, K.skin, 4); }
    else { ell(0, 14, 36 * tw, 40 * tw, K.skin, 5); ell(-side * 30 * tw, 0, 13, 20, K.skin, 4); }
    g.restore(); }
  if (H === "ring") { const [hx, hy] = hands[1]; const gr = g.createRadialGradient(hx, hy - 50, 0, hx, hy - 50, 120); gr.addColorStop(0, "rgba(255,240,150,.9)"); gr.addColorStop(1, "rgba(255,220,100,0)"); g.fillStyle = gr; g.fillRect(hx - 120, hy - 170, 240, 240); g.strokeStyle = OL; g.lineWidth = 18; g.beginPath(); g.arc(hx, hy - 50, 26, 0, 7); g.stroke(); g.strokeStyle = "#ffd23a"; g.lineWidth = 10; g.stroke(); ell(hx, hy - 80, 13, 13, "#ff2a4a", 4); }
  // head
  g.save(); g.translate(0, headY); g.rotate(P.tilt || 0);
  const tn = (P.turn || 0) * 34, fx = tn, R = headR;
  if (monkey) for (const s of [-1, 1]) { const x = s * R * 0.98 - tn * 0.25; ell(x, R * 0.05, R * 0.3, R * 0.36, K.skin, 6); ell(x, R * 0.05, R * 0.16, R * 0.21, K.muzzle, 0); ell(x - s * 2, R * 0.42, R * 0.08, R * 0.08, "#f4c430", 4); }
  if (K.human && !K.serpent) for (const s of [-1, 1]) { const x = s * R * 0.97 - tn * 0.25; ell(x, R * 0.05, R * 0.17, R * 0.24, K.skin, 5); ell(x, R * 0.38, R * 0.08, R * 0.12, "#f4c430", 4); }
  if (K.bear) for (const s of [-1, 1]) { ell(s * R * 0.72, -R * 0.78, R * 0.3, R * 0.3, K.skin, 6); ell(s * R * 0.72, -R * 0.78, R * 0.15, R * 0.15, K.shade, 0); }
  if (K.sage) ell(0, -R * 1.06, R * 0.42, R * 0.36, "#f4f1ea", 6);
  if (K.horns) for (const s of [-1, 1]) { const hp = new Path2D(); hp.moveTo(s * R * 0.45, -R * 0.75); hp.quadraticCurveTo(s * R * 0.95, -R * 1.0, s * R * 0.9, -R * 1.55); hp.quadraticCurveTo(s * R * 0.6, -R * 1.05, s * R * 0.15, -R * 0.9); hp.closePath(); blob(hp, "#f3ead8", 5); }
  if (K.topknot) ell(0, -R * 1.02, R * 0.22, R * 0.2, "#1c1010", 5);
  const hg = g.createRadialGradient(-R * 0.3 + fx * 0.5, -R * 0.35, R * 0.2, 0, 0, R * 1.1); hg.addColorStop(0, K.skin); hg.addColorStop(0.75, K.skin); hg.addColorStop(1, K.shade);
  ell(0, 0, R, R * (K.female ? 1.05 : 1.0), hg, 7);
  if (K.hair === "long" || K.hair === "wild") { const hp = new Path2D(); hp.moveTo(-R * 1.0, -R * 0.05); hp.quadraticCurveTo(-R * 0.95, -R * 1.1, 0, -R * 1.05); hp.quadraticCurveTo(R * 0.95, -R * 1.1, R * 1.0, -R * 0.05); hp.quadraticCurveTo(R * 0.7, -R * 0.62, fx * 0.4, -R * 0.66); hp.quadraticCurveTo(-R * 0.7, -R * 0.62, -R * 1.0, -R * 0.05); blob(hp, "#1c1010", 6);
    if (K.female && !K.serpent) { ell(-R * 0.75, -R * 0.62, R * 0.12, R * 0.12, "#ffffff", 3); ell(-R * 0.6, -R * 0.75, R * 0.1, R * 0.1, "#ff8fb0", 3); ell(-R * 0.86, -R * 0.45, R * 0.1, R * 0.1, "#ffffff", 3); } }
  if (monkey) { const mz = new Path2D(); mz.moveTo(-R * 0.62 + fx, R * 0.05); mz.bezierCurveTo(-R * 0.75 + fx, R * 0.75, R * 0.75 + fx, R * 0.75, R * 0.62 + fx, R * 0.05); mz.quadraticCurveTo(fx, -R * 0.12, -R * 0.62 + fx, R * 0.05); blob(mz, K.muzzle, 5); }
  if (monkey || K.female) for (const s of [-1, 1]) ell(fx + s * R * 0.55, R * 0.16, R * 0.14, R * 0.09, "rgba(255,110,90,.35)", 0);
  if (K.bear) { ell(fx * 1.1, R * 0.38, R * 0.55, R * 0.42, K.muzzle, 5); ell(fx * 1.25, R * 0.14, R * 0.17, R * 0.11, "#1a0e06", 0); }
  if (monkey) ell(fx * 1.15, R * 0.17, R * 0.07, R * 0.05, "#7a3a1a", 0);
  if (K.human) { g.strokeStyle = "rgba(60,20,10,.45)"; g.lineWidth = 6; g.beginPath(); g.moveTo(fx * 1.15 - 4, -R * 0.05); g.quadraticCurveTo(fx * 1.15 + 12, R * 0.15, fx * 1.15 - 6, R * 0.2); g.stroke(); }
  if (K.sage) { const bd = new Path2D(); bd.moveTo(-R * 0.86 + fx * 0.4, R * 0.05); bd.bezierCurveTo(-R * 0.9, R * 1.4, -R * 0.2 + fx, R * 2.0, fx, R * 2.25); bd.bezierCurveTo(R * 0.2 + fx, R * 2.0, R * 0.9, R * 1.4, R * 0.86 + fx * 0.4, R * 0.05); bd.quadraticCurveTo(fx, R * 0.6, -R * 0.86 + fx * 0.4, R * 0.05); blob(bd, "#f4f1ea", 6);
    g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 5; for (const s of [-1, 0, 1]) { g.beginPath(); g.moveTo(fx + s * R * 0.35, R * 0.9); g.quadraticCurveTo(fx + s * R * 0.25, R * 1.5, fx + s * R * 0.1, R * 1.9); g.stroke(); }
    g.save(); g.beginPath(); g.ellipse(0, 0, R + 3, R + 3, 0, Math.PI * 1.02, Math.PI * 1.98); g.closePath(); g.fillStyle = "#f4f1ea"; g.fill(); g.restore(); ell(fx * 1.1, R * 0.12, R * 0.12, R * 0.09, K.shade, 0); }
  // eyes
  const eS = (P.eyes || 1) * (kid ? 1.2 : 1), ey0 = monkey ? -R * 0.2 : -R * 0.15, ex0 = R * 0.34, lk = P.look || [0, 0], bl = clamp(P.blink || 0);
  for (const s of [-1, 1]) { const x = s * ex0 + fx; ell(x, ey0, 31 * eS, 38 * eS * (1 - 0.92 * bl), K.serpent && P.maw > 0.3 ? "#fff6a0" : "#ffffff", 5);
    if (bl < 0.7) { ell(x + lk[0] * 10 + tn * 0.2, ey0 + lk[1] * 10 + 5, 16 * eS, 20 * eS * (1 - bl), "#24120a", 0); ell(x + lk[0] * 10 + tn * 0.2 + 6, ey0 + lk[1] * 10 - 3, 6 * eS, 6 * eS, "#ffffff", 0); }
    if (K.female && !K.serpent) { g.strokeStyle = OL; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 30 * eS, ey0 - 30 * eS); g.lineTo(x - 40 * eS, ey0 - 40 * eS); g.moveTo(x + 30 * eS, ey0 - 30 * eS); g.lineTo(x + 40 * eS, ey0 - 40 * eS); g.stroke(); } }
  // brows
  if (K.old) { g.strokeStyle = "rgba(60,30,10,.45)"; g.lineWidth = 5; for (const k of [0, 1]) { g.beginPath(); g.moveTo(fx - R * 0.35, -R * (0.62 + k * 0.1)); g.quadraticCurveTo(fx, -R * (0.68 + k * 0.1), fx + R * 0.35, -R * (0.62 + k * 0.1)); g.stroke(); } ell(fx, R * 0.86, R * 0.22, R * 0.16, "#f4f1ea", 4); }
  if (P.flush) { g.save(); g.globalAlpha = clamp(P.flush) * 0.55; ell(fx, -R * 0.1, R * 0.95, R * 0.75, "#ff2a1a", 0); g.restore(); }
  const bw = K.sage ? 18 : 12, bc = K.sage || K.old ? "#f4f1ea" : K.bear ? "#f3ead8" : "#1c1010", bv = P.brows || 0;
  for (const s of [-1, 1]) { const x = s * ex0 + fx, y = ey0 - 54 * eS - (bv === 1 ? 16 : 0), inner = bv === -1 ? 18 : bv === 2 ? -14 : 0;
    g.lineCap = "round"; g.strokeStyle = bc; g.lineWidth = K.big ? 16 : bw; g.beginPath(); g.moveTo(x - s * 30, y + inner); g.quadraticCurveTo(x, y - 8 + inner * 0.3, x + s * 30, y - inner * 0.3); g.stroke(); }
  // mouth
  const my = K.sage || K.bear ? R * 0.5 : monkey ? R * 0.42 : R * 0.5, mo = clamp(P.mouth || 0), sm = P.smile ?? 0.4, maw = clamp(P.maw || 0);
  if (K.mustache) { g.strokeStyle = "#1c1010"; g.lineWidth = 20; g.lineCap = "round"; g.beginPath(); g.moveTo(fx - 70, my - 6); g.quadraticCurveTo(fx, my - 40, fx + 70, my - 6); g.stroke(); }
  if (K.sage) { g.strokeStyle = "#f4f1ea"; g.lineWidth = 24; g.lineCap = "round"; g.beginPath(); g.moveTo(fx - 56, my - 14); g.quadraticCurveTo(fx, my - 40, fx + 56, my - 14); g.stroke(); }
  if (maw > 0.05) { ell(fx, my + maw * 40, 40 + maw * R * 0.55, 10 + maw * R * 0.7, "#5a0a14", 6); ell(fx, my + maw * R * 0.62, 22 + maw * R * 0.3, 6 + maw * R * 0.18, "#d0404a", 0);
    for (const s of [-1, 1]) poly([[fx + s * (20 + maw * R * 0.25), my + maw * 40 - (8 + maw * R * 0.6)], [fx + s * (40 + maw * R * 0.3), my + maw * 40 - (8 + maw * R * 0.6)], [fx + s * (30 + maw * R * 0.28), my + maw * 40 - maw * R * 0.25]], "#ffffff", 3); }
  else if (mo > 0.06) { ell(fx * 1.1, my + mo * 8, 30 + mo * 6, 6 + mo * 32, "#7a1010", 5); ell(fx * 1.1, my + mo * 22, 16, 3 + mo * 11, "#e0605a", 0); }
  else { g.strokeStyle = OL; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(fx * 1.1 - 30, my); g.quadraticCurveTo(fx * 1.1, my + 24 * sm, fx * 1.1 + 30, my); g.stroke(); }
  if (K.fangs) for (const s of [-1, 1]) poly([[fx + s * 18, my + 2], [fx + s * 34, my + 2], [fx + s * 26, my + 30]], "#ffffff", 3);
  if (K.female && !K.serpent && mo <= 0.06) { ell(fx * 1.1, my + 4, 18, 7, "#d0405a", 0); }
  // crown / hair / tilak
  const crownG = (a, b) => { const cg = g.createLinearGradient(0, a, 0, b); cg.addColorStop(0, "#fff0a0"); cg.addColorStop(1, "#e0a420"); return cg; };
  if (K.crown === "tall") { const cr = [[-R * 0.82, -R * 0.5], [-R * 0.95, -R * 1.05], [-R * 0.6, -R * 0.92], [-R * 0.42, -R * 1.32], [-R * 0.18, -R * 1.05], [0, -R * 1.6], [R * 0.18, -R * 1.05], [R * 0.42, -R * 1.32], [R * 0.6, -R * 0.92], [R * 0.95, -R * 1.05], [R * 0.82, -R * 0.5]];
    poly(cr, crownG(-R * 1.6, -R * 0.5), 6); poly([[-R * 0.84, -R * 0.66], [R * 0.84, -R * 0.66], [R * 0.82, -R * 0.5], [-R * 0.82, -R * 0.5]], "#e8a81e", 5); ell(0, -R * 0.95, 18, 24, K.tenHeads ? "#7a2ad0" : "#d62828", 4); ell(-R * 0.42, -R * 0.82, 9, 11, "#2a8a4a", 3); ell(R * 0.42, -R * 0.82, 9, 11, "#2a8a4a", 3); }
  if (K.crown === "small") { poly([[-R * 0.5, -R * 0.85], [-R * 0.58, -R * 1.22], [-R * 0.25, -R * 1.05], [0, -R * 1.38], [R * 0.25, -R * 1.05], [R * 0.58, -R * 1.22], [R * 0.5, -R * 0.85]], crownG(-R * 1.38, -R * 0.85), 5); ell(0, -R * 1.0, 9, 11, "#d62828", 3); }
  if (kid) { const tf = new Path2D(); tf.moveTo(-34, -R * 0.94); tf.quadraticCurveTo(-10, -R * 1.45, 40, -R * 1.3); tf.quadraticCurveTo(10, -R * 1.2, 30, -R * 0.96); blob(tf, K.shade, 5); }
  if (monkey && !K.plain) { g.fillStyle = "#d62828"; g.beginPath(); g.moveTo(fx - 10, -R * 0.38); g.quadraticCurveTo(fx, -R * 0.33, fx + 10, -R * 0.38); g.lineTo(fx, -R * 0.72); g.closePath(); g.fill(); }
  if (K.rama !== undefined || kind === "rama") { g.fillStyle = "#f6f0e0"; g.fillRect(fx - 4, -R * 0.62, 8, R * 0.2); g.fillStyle = "#d62828"; g.fillRect(fx - 3, -R * 0.55, 6, R * 0.12); }
  if (K.female && !K.serpent) ell(fx, -R * 0.42, 10, 10, "#d62828", 0);
  if (P.sindoor) { g.strokeStyle = "#e8101a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(fx * 0.4, -R * 0.68); g.lineTo(fx * 0.4 - 4, -R * (0.68 + 0.35 * clamp(P.sindoor))); g.stroke(); }
  if (K.sage) { g.strokeStyle = "#f6f0e0"; g.lineWidth = 7; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(fx - 44, -R * (0.5 + i * 0.1)); g.lineTo(fx + 44, -R * (0.5 + i * 0.1)); g.stroke(); } ell(fx, -R * 0.62, 7, 7, "#d62828", 0); }
  const m = g.getTransform(), c = m.transformPoint(new DOMPoint(0, 0)), r = R * Math.hypot(m.a, m.b) * (K.tenHeads ? 1.25 : 1.25);
  g.restore();
  // tail fire / smoke at the tail tip
  if (tip && P.fire) { g.save(); g.translate(tip[0], tip[1]); g.scale(P.flip ? -1 : 1, 1); g.globalCompositeOperation = "lighter"; const gr = g.createRadialGradient(0, -60, 0, 0, -60, 260); gr.addColorStop(0, "rgba(255,170,60,.8)"); gr.addColorStop(1, "rgba(255,120,30,0)"); g.fillStyle = gr; g.fillRect(-260, -320, 520, 520); g.globalCompositeOperation = "source-over"; flame(0, 20, 1.25 * P.fire, t, 1); g.restore(); }
  const tipW = tip ? g.getTransform().transformPoint(new DOMPoint(tip[0], tip[1])) : null;
  g.restore();
  if (K.tenHeads) FACES.push([c.x / 2 - r * 2.6, c.y / 2 - r / 2, c.x / 2 + r * 2.6, c.y / 2 + r / 2]);
  else FACES.push([c.x / 2 - r / 2, c.y / 2 - r / 2, c.x / 2 + r / 2, c.y / 2 + r / 2]);
  return { hx: c.x, hy: c.y, r, tip: tipW };
}
// tail coiled into a tall seat (drawn before the sitter)
function coil(x, y, top, k, col = "#e8823a") { const n = 12, h = (y - top) * k; for (let i = 0; i < n; i++) { const yy = y - (i + 0.5) * h / n; if (h <= 0) break; const gr = g.createLinearGradient(x - 90, 0, x + 90, 0); gr.addColorStop(0, "#c9652a"); gr.addColorStop(0.45, "#f5a060"); gr.addColorStop(1, col);
  g.fillStyle = gr; g.strokeStyle = OL; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yy, 95 - (i % 2) * 8, h / n * 0.62, 0, 0, 7); g.fill(); g.stroke(); } return y - h; }

// ------------------------------------------------------- places (drawn once, reused; close-ups use them blurred)
const BG = {};
function mk(fn) { const c = document.createElement("canvas"); c.width = CW; c.height = CH; fn(c.getContext("2d")); return c; }
function cloud(c, x, y, s, col = "#ffffff") { c.fillStyle = col; for (const [dx, dy, r] of [[0, 0, 70], [70, -20, 60], [-70, 10, 55], [130, 15, 45], [-125, 20, 40]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill(); } }
function tree(c, x, y, s, cols = ["#3f8f3a", "#4ea043", "#5bb14e"]) { c.fillStyle = "#7a4a24"; c.fillRect(x - 28 * s, y - 330 * s, 56 * s, 330 * s); c.strokeStyle = "#7a4a24"; c.lineWidth = 26 * s; c.beginPath(); c.moveTo(x, y - 250 * s); c.lineTo(x + 120 * s, y - 360 * s); c.moveTo(x, y - 220 * s); c.lineTo(x - 110 * s, y - 330 * s); c.stroke();
  for (const [dx, dy, r, k] of [[-150, -420, 120, 0], [0, -500, 150, 1], [150, -420, 125, 0], [-70, -380, 110, 2], [90, -370, 105, 2], [10, -600, 95, 2]]) { c.fillStyle = cols[k]; c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill(); } }
function dome(c, x, y, w, h, col, win) { c.fillStyle = col; c.fillRect(x - w / 2, y - h, w, h); c.beginPath(); c.ellipse(x, y - h, w * 0.42, w * 0.42, 0, Math.PI, 0); c.fill(); c.fillRect(x - 4, y - h - w * 0.42 - 40, 8, 40);
  if (win) { c.fillStyle = win; for (let r = 0; r < 3; r++) for (let k = -1; k <= 1; k++) { c.beginPath(); c.roundRect(x + k * w * 0.28 - 10, y - h + 30 + r * h * 0.28, 20, 30, 10); c.fill(); } } }
const BUILD = {
  sky: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#ff6f61"); gr.addColorStop(0.45, "#ffa86b"); gr.addColorStop(0.62, "#ffd88a"); gr.addColorStop(0.63, "#2a7fc0"); gr.addColorStop(1, "#13508a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    const sg = c.createRadialGradient(780, 700, 0, 780, 700, 520); sg.addColorStop(0, "rgba(255,250,200,1)"); sg.addColorStop(0.35, "rgba(255,230,120,.9)"); sg.addColorStop(1, "rgba(255,200,100,0)"); c.fillStyle = sg; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#fff6c8"; c.beginPath(); c.arc(780, 700, 180, 0, 7); c.fill(); cloud(c, 200, 420, 1.2, "#ffe1d0"); cloud(c, 880, 260, 0.9, "#ffe9dc"); cloud(c, 160, 960, 1, "#ffd7c4");
    c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 5; for (let i = 0; i < 26; i++) { const y = 1230 + i * 26, x = (i * 173) % CW; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 120, y); c.stroke(); } },
  sun: c => { c.fillStyle = "#ff8a3a"; c.fillRect(0, 0, CW, CH); const sg = c.createRadialGradient(540, 980, 0, 540, 980, 1100); sg.addColorStop(0, "#fff8d0"); sg.addColorStop(0.45, "#ffd23a"); sg.addColorStop(0.47, "#ffb02a"); sg.addColorStop(1, "#ff6a2a"); c.fillStyle = sg; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "rgba(255,255,255,.25)"; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(540 + Math.cos(i) * 300, 980 + Math.sin(i * 1.7) * 300, 30 + (i % 4) * 20, 0, 7); c.fill(); } },
  ashram: c => { const gr = c.createLinearGradient(0, 0, 0, 1200); gr.addColorStop(0, "#5fb6ea"); gr.addColorStop(1, "#cdeeff"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH); cloud(c, 230, 260, 1.1); cloud(c, 860, 400, 0.8);
    c.fillStyle = "#3d8a45"; for (let x = -60; x < CW + 80; x += 110) { c.beginPath(); c.arc(x, 1120 + Math.sin(x) * 20, 110, 0, 7); c.fill(); }
    c.fillStyle = "#7cc35a"; c.fillRect(0, 1150, CW, CH); c.fillStyle = "#e0b77a"; c.beginPath(); c.moveTo(420, CH); c.quadraticCurveTo(520, 1500, 600, 1160); c.lineTo(660, 1160); c.quadraticCurveTo(640, 1500, 820, CH); c.fill();
    c.fillStyle = "#a0602c"; c.fillRect(700, 900, 300, 260); c.fillStyle = "#d9a441"; c.beginPath(); c.moveTo(660, 920); c.lineTo(850, 720); c.lineTo(1040, 920); c.fill(); c.fillStyle = "#5a3416"; c.fillRect(820, 1010, 70, 150);
    tree(c, 170, 1180, 1.2); for (let i = 0; i < 60; i++) { c.fillStyle = ["#ffe066", "#ff8fa3", "#ffffff"][i % 3]; c.beginPath(); c.arc((i * 197) % CW, 1220 + (i * 89) % 680, 7, 0, 7); c.fill(); } },
  shore: c => { const gr = c.createLinearGradient(0, 0, 0, 1000); gr.addColorStop(0, "#4aa6e8"); gr.addColorStop(1, "#bfe6ff"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH); cloud(c, 260, 300, 1.2); cloud(c, 880, 520, 0.9); cloud(c, 620, 160, 0.7);
    const sg = c.createLinearGradient(0, 1000, 0, 1300); sg.addColorStop(0, "#1f6fb5"); sg.addColorStop(1, "#3c9ad6"); c.fillStyle = sg; c.fillRect(0, 1000, CW, 300);
    c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 6; for (let i = 0; i < 18; i++) { const y = 1030 + (i % 6) * 45, x = (i * 211) % CW; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 40, y - 12, x + 80, y); c.stroke(); }
    c.fillStyle = "#f2cf8f"; c.beginPath(); c.moveTo(0, 1300); c.quadraticCurveTo(540, 1250, CW, 1310); c.lineTo(CW, CH); c.lineTo(0, CH); c.fill();
    c.fillStyle = "#8e8a96"; c.strokeStyle = OL; c.lineWidth = 7; c.beginPath(); c.moveTo(560, 1620); c.quadraticCurveTo(600, 1450, 790, 1440); c.quadraticCurveTo(1000, 1450, 1040, 1620); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "#e6b56c"; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc((i * 263) % CW, 1350 + (i * 131) % 560, 5, 0, 7); c.fill(); } },
  sunset: c => { const gr = c.createLinearGradient(0, 0, 0, 1050); gr.addColorStop(0, "#7a4ab0"); gr.addColorStop(0.5, "#ff7a6a"); gr.addColorStop(1, "#ffd07a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    const sg = c.createRadialGradient(540, 980, 0, 540, 980, 600); sg.addColorStop(0, "rgba(255,240,180,1)"); sg.addColorStop(1, "rgba(255,200,100,0)"); c.fillStyle = sg; c.fillRect(0, 0, CW, CH); c.fillStyle = "#fff0b0"; c.beginPath(); c.arc(540, 1000, 160, Math.PI, 0); c.fill();
    c.fillStyle = "#e0703a"; c.fillRect(0, 1000, CW, 280); c.strokeStyle = "rgba(255,230,150,.6)"; c.lineWidth = 6; for (let i = 0; i < 14; i++) { const y = 1020 + i * 18, w = 260 - i * 12; c.beginPath(); c.moveTo(540 - w / 2, y); c.lineTo(540 + w / 2, y); c.stroke(); }
    c.fillStyle = "#e8b878"; c.beginPath(); c.moveTo(0, 1280); c.quadraticCurveTo(540, 1240, CW, 1290); c.lineTo(CW, CH); c.lineTo(0, CH); c.fill(); cloud(c, 230, 520, 1.1, "#ffb0a0"); cloud(c, 860, 380, 0.9, "#ffc0b0"); },
  seaday: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#3c9ae8"); gr.addColorStop(0.55, "#bfe6ff"); gr.addColorStop(0.56, "#2a86c8"); gr.addColorStop(1, "#0f4a86"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    cloud(c, 200, 300, 1.3); cloud(c, 820, 560, 1.0); cloud(c, 520, 860, 0.8); c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 6; for (let i = 0; i < 40; i++) { const y = 1100 + (i % 10) * 80, x = (i * 271) % CW; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 50, y - 16, x + 100, y); c.stroke(); } },
  storm: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#1c2440"); gr.addColorStop(0.45, "#3a4a6a"); gr.addColorStop(0.46, "#0f3a5a"); gr.addColorStop(1, "#06202e"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 9; i++) cloud(c, (i * 197) % CW, 120 + (i % 3) * 180, 1.4, ["#2a3352", "#343f62", "#252d48"][i % 3]);
    for (let i = 0; i < 60; i++) { const y = 900 + (i % 15) * 70, x = (i * 271) % CW; c.strokeStyle = "rgba(160,220,240,.4)"; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 50, y - 24, x + 100, y); c.stroke(); } },
  lanka: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#0e1240"); gr.addColorStop(0.6, "#3a2a6a"); gr.addColorStop(1, "#1a1030"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#fff"; for (let i = 0; i < 80; i++) { c.globalAlpha = 0.4 + (i % 5) * 0.12; c.beginPath(); c.arc((i * 337) % CW, (i * 191) % 800, 2 + (i % 3), 0, 7); c.fill(); } c.globalAlpha = 1;
    const mg = c.createRadialGradient(800, 330, 0, 800, 330, 300); mg.addColorStop(0, "rgba(255,250,220,.7)"); mg.addColorStop(1, "rgba(255,250,220,0)"); c.fillStyle = mg; c.fillRect(0, 0, CW, CH); c.fillStyle = "#fff8dc"; c.beginPath(); c.arc(800, 330, 110, 0, 7); c.fill();
    for (const [x, w, h, col] of [[120, 160, 420, "#c8961e"], [330, 220, 620, "#e0aa2a"], [560, 180, 480, "#d49a22"], [760, 240, 700, "#e8b432"], [980, 180, 430, "#c8961e"]]) dome(c, x, 1300, w, h, col, "#ffe58a");
    c.fillStyle = "#b07a1a"; c.fillRect(0, 1300, CW, 120); c.fillStyle = "#3a2050"; c.fillRect(0, 1420, CW, 500);
    c.fillStyle = "#8a6a8a"; c.fillRect(0, 1420, CW, 40); for (let x = 20; x < CW; x += 90) { c.fillStyle = "#7a5a7a"; c.fillRect(x, 1460, 40, 120); } },
  vatika: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#14204a"); gr.addColorStop(0.7, "#2a3a6a"); gr.addColorStop(1, "#1a2a3a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#fff8dc"; c.beginPath(); c.arc(860, 260, 70, 0, 7); c.fill(); c.fillStyle = "#14204a"; c.beginPath(); c.arc(890, 240, 62, 0, 7); c.fill();
    c.fillStyle = "#1f4a3a"; for (let x = -40; x < CW + 60; x += 120) { c.beginPath(); c.arc(x, 1150 + Math.sin(x) * 20, 130, 0, 7); c.fill(); }
    c.fillStyle = "#2f5a3a"; c.fillRect(0, 1180, CW, CH);
    tree(c, 540, 1200, 1.9, ["#2f7a3a", "#3a8a44", "#4a9a4e"]); for (let i = 0; i < 70; i++) { c.fillStyle = i % 2 ? "#ff4a5a" : "#ff7a3a"; c.beginPath(); c.arc(540 + Math.cos(i * 2.4) * (120 + (i * 37) % 300), 420 + Math.sin(i * 1.7) * 220 + (i % 5) * 20, 12, 0, 7); c.fill(); }
    c.fillStyle = "#8a8496"; c.strokeStyle = OL; c.lineWidth = 7; c.beginPath(); c.ellipse(540, 1540, 300, 70, 0, 0, 7); c.fill(); c.stroke(); c.fillRect(260, 1540, 560, 90); c.strokeRect(260, 1540, 560, 90); c.beginPath(); c.ellipse(540, 1630, 280, 50, 0, 0, Math.PI); c.fill(); c.stroke();
    for (const x of [120, 300, 780, 960]) { c.fillStyle = "#c86a2a"; c.beginPath(); c.ellipse(x, 1790, 34, 14, 0, 0, 7); c.fill(); const fg = c.createRadialGradient(x, 1760, 0, x, 1760, 90); fg.addColorStop(0, "rgba(255,220,120,.9)"); fg.addColorStop(1, "rgba(255,180,60,0)"); c.fillStyle = fg; c.fillRect(x - 90, 1670, 180, 180); c.fillStyle = "#ffd23a"; c.beginPath(); c.ellipse(x, 1765, 8, 18, 0, 0, 7); c.fill(); } },
  court: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#4a1a2a"); gr.addColorStop(1, "#2a0c16"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    for (const x of [90, 300, 780, 990]) { c.fillStyle = "#c8961e"; c.fillRect(x - 45, 200, 90, 1300); c.fillStyle = "#e8b432"; c.fillRect(x - 60, 180, 120, 40); c.fillRect(x - 60, 1480, 120, 40); c.fillStyle = "rgba(0,0,0,.2)"; c.fillRect(x + 15, 220, 30, 1260); }
    c.fillStyle = "#6a1a2a"; c.beginPath(); c.moveTo(380, 1500); c.lineTo(700, 1500); c.lineTo(1080, CH); c.lineTo(0, CH); c.fill(); c.fillStyle = "#3a0a14"; c.fillRect(0, 1500, CW, 20);
    c.fillStyle = "#e8b432"; c.beginPath(); c.moveTo(380, 1480); c.lineTo(380, 900); c.quadraticCurveTo(540, 700, 700, 900); c.lineTo(700, 1480); c.fill(); c.fillStyle = "#8a1a3a"; c.fillRect(430, 1000, 220, 330); c.fillStyle = "#c8961e"; c.fillRect(400, 1330, 280, 150);
    for (const x of [200, 880]) { const fg = c.createRadialGradient(x, 640, 0, x, 640, 160); fg.addColorStop(0, "rgba(255,200,90,.8)"); fg.addColorStop(1, "rgba(255,150,60,0)"); c.fillStyle = fg; c.fillRect(x - 160, 480, 320, 320); c.fillStyle = "#5a3a1a"; c.fillRect(x - 10, 660, 20, 120); } },
  fire: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#2a0a10"); gr.addColorStop(0.5, "#a8301a"); gr.addColorStop(0.75, "#ff8a2a"); gr.addColorStop(1, "#3a1010"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "rgba(40,20,20,.7)"; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(100 + i * 140, 300 + (i % 3) * 120, 160, 0, 7); c.fill(); }
    for (const [x, w, h] of [[120, 160, 420], [330, 220, 620], [560, 180, 480], [760, 240, 700], [980, 180, 430]]) dome(c, x, 1300, w, h, "#5a2a14", "#ffb03a");
    c.fillStyle = "#3a1a10"; c.fillRect(0, 1300, CW, 120); c.fillStyle = "#4a2a2a"; c.fillRect(0, 1420, CW, 500); c.fillStyle = "#6a4a4a"; c.fillRect(0, 1420, CW, 40); },
};
function drawBG(name, u = 0.5, v = 0.5, z = 1, blur = 0) {
  const b = BG[name] || (BG[name] = mk(BUILD[name])), w = CW / z, h = CH / z, sx = clamp(u * CW - w / 2, 0, CW - w), sy = clamp(v * CH - h / 2, 0, CH - h);
  g.filter = blur ? `blur(${blur}px)` : "none"; g.drawImage(b, sx, sy, w, h, -30, -30, CW + 60, CH + 60); g.filter = "none";
}
// ------------------------------------------------------- effects
function speedLines(t, ang = -0.6, n = 22, col = "rgba(255,255,255,.7)") { g.save(); g.translate(CW / 2, CH / 2); g.rotate(ang); g.strokeStyle = col; g.lineCap = "round";
  for (let i = 0; i < n; i++) { const r = (i * 0.618) % 1, q = (t * (2 + r) + r) % 1, y = -1100 + r * 2200, x = 1300 - q * 2600; g.lineWidth = 4 + r * 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 220 + r * 200, y); g.stroke(); } g.restore(); }
function shock(x, y, r, t) { g.save(); g.strokeStyle = OL; g.lineCap = "round"; g.lineWidth = 9; for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.95 + i * Math.PI * 0.9 / 8, k = 1 + 0.06 * Math.sin(t * 30 + i); g.beginPath(); g.moveTo(x + Math.cos(a) * r * 1.15 * k, y + Math.sin(a) * r * 1.15 * k); g.lineTo(x + Math.cos(a) * r * 1.45 * k, y + Math.sin(a) * r * 1.45 * k); g.stroke(); } g.restore(); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)"); g.save(); g.globalAlpha = clamp(a); g.globalCompositeOperation = "lighter"; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
function sparkle(x, y, s, col) { g.save(); g.translate(x, y); g.fillStyle = col; g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.3 : s, a = i * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.restore(); }
function rays(x, y, t, col, a) { g.save(); g.translate(x, y); g.rotate(t * 0.3); g.globalAlpha = clamp(a); g.fillStyle = col; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(-30, 0); g.lineTo(-120, 1400); g.lineTo(120, 1400); g.lineTo(30, 0); g.fill(); } g.restore(); }
function pot(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ell(0, 0, 60, 52, "#b8732e", 6); limb(-20, -50, 20, -50, 30, "#b8732e"); g.restore(); }
function embers(t, n = 60) { g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < n; i++) { const r = (i * 0.618) % 1, q = (t * (0.15 + r * 0.2) + r) % 1, x = ((i * 0.37) % 1) * CW + Math.sin(t * 2 + i) * 30, y = CH * (1.05 - q * 1.1); glow(x, y, 16 + r * 14, "rgba(255,150,50,1)", 0.8 * Math.sin(q * Math.PI)); } g.restore(); }
function cityFire(t, base = 1300) { for (let i = 0; i < 9; i++) flame(60 + i * 120, base + (i % 2) * 30, 1.4 + (i % 3) * 0.5, t, i); }
function whirl(x, y, t, a = 1) { g.save(); g.translate(x, y); g.scale(1, 0.45); g.rotate(t * 0.9); g.globalAlpha = 0.5 * a; g.strokeStyle = "#bfeaff"; g.lineWidth = 10; g.lineCap = "round"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(0, 0, 60 + i * 75, i, i + 2.4); g.stroke(); } g.globalAlpha = 0.6 * a; const gr = g.createRadialGradient(0, 0, 0, 0, 0, 160); gr.addColorStop(0, "#020a10"); gr.addColorStop(1, "rgba(2,10,16,0)"); g.fillStyle = gr; g.fillRect(-160, -160, 320, 320); g.restore(); }
function eyes(x, y, o, t) { g.save(); g.globalCompositeOperation = "lighter"; for (const s of [-1, 1]) { glow(x + s * 140, y, 170, "rgba(255,200,40,1)", 0.7 * o); } g.globalCompositeOperation = "source-over";
  for (const s of [-1, 1]) { ell(x + s * 140, y, 70, Math.max(1, 40 * o), "#ffe860", 5, s * -0.2); ell(x + s * 140, y, 12, Math.max(1, 34 * o), "#1a0a04", 0); } g.restore(); }
function steam(t, x, y) { for (let i = 0; i < 26; i++) { const r = (i * 0.618) % 1, q = (t * 0.45 + r) % 1; const xx = x + (r - 0.5) * 260 + Math.sin(q * 6 + i) * 40, yy = y - q * 700; g.save(); g.globalAlpha = 0.5 * Math.sin(q * Math.PI); ell(xx, yy, 60 + q * 120, 50 + q * 100, "#f4f4fa", 0); g.restore(); } }
function splash(x, y, k) { for (let i = 0; i < 12; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 11), r = 60 + k * 260; ell(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9 - k * 60, 18 * (1 - k * 0.6), 26 * (1 - k * 0.6), "#cfefff", 3); } }
function poof(x, y, k) { for (let i = 0; i < 10; i++) { const a = i * 0.628, r = 40 + k * 220; g.save(); g.globalAlpha = 1 - k; ell(x + Math.cos(a) * r, y + Math.sin(a) * r, 60 * (1 - k * 0.4), 60 * (1 - k * 0.4), "#ffffff", 4); g.restore(); } }

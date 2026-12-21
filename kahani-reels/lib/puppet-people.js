// ===================================================================== Puppet Style: modern people, places and money props
// Load after lib/puppet.js (uses its helpers ell / limb / poly / blob / OL / FACES / BUILD / mk / cloud).
// person(kind, pose, t) takes the same pose fields as puppet(): x, y (feet), s, flip, sit, armL/armR [shoulder, elbow], point,
// turn, tilt, look, brows, mouth, smile, blink, eyes, hold, alpha, plus walk (phase), helmet, cap, logos {chest, slL, slR, helmet}.
const PEOPLE = {
  owner:      { skin: "#c98b5e", shade: "#ad6f45", hair: "#1c1010", hairS: "side", outfit: "suit", top: "#2f3b78", pants: "#2f3b78", shirt: "#ffffff", tie: "#f4c430", mustache: 1, wide: 1.12 },
  auctioneer: { skin: "#e0a97e", shade: "#c48a5e", hair: "#e4e4ec", hairS: "bald", outfit: "suit", top: "#4e4e62", pants: "#3e3e50", shirt: "#ffffff", tie: "#d62828", glasses: 1 },
  player:     { skin: "#a86b45", shade: "#8a5232", hair: "#1a1014", hairS: "short", outfit: "jersey", top: "#16b5a8", trim: "#ffd23f", pants: "#0e7c73", num: "7", shoe: "#ffffff" },
  captain:    { skin: "#c98b5e", shade: "#ad6f45", hair: "#1a1014", hairS: "spiky", outfit: "jersey", top: "#16b5a8", trim: "#ffd23f", pants: "#0e7c73", num: "18", beard: 1, shoe: "#ffffff" },
  rival:      { skin: "#b97a4f", shade: "#9a5f38", hair: "#1a1014", hairS: "short", outfit: "jersey", top: "#e2412f", trim: "#ffffff", pants: "#9a2418", num: "45", beard: 1, shoe: "#ffffff" },
  dad:        { skin: "#c98b5e", shade: "#ad6f45", hair: "#22161c", hairS: "short", outfit: "shirt", top: "#6e9a4a", pants: "#4a4a6a" },
  kid:        { skin: "#b97a4f", shade: "#9a5f38", hair: "#22161c", hairS: "spiky", outfit: "jersey", top: "#16b5a8", trim: "#ffd23f", pants: "#2c3e7a", num: "7", kid: 1, paint: 1 },
  woman:      { skin: "#d6a27a", shade: "#b8845c", hair: "#3a2420", hairS: "bun", outfit: "kurta", top: "#ff4f8b", pants: "#f5e6c8", female: 1 },
  fanJ:       { skin: "#a86b45", shade: "#8a5232", hair: "#22161c", hairS: "short", outfit: "jersey", top: "#16b5a8", trim: "#ffd23f", pants: "#2c3e7a", num: "7", paint: 1 },
  fan:        { skin: "#a86b45", shade: "#8a5232", hair: "#22161c", hairS: "short", outfit: "tee", top: "#ffd23f", pants: "#2c3e7a", paint: 1 },
  vendor:     { skin: "#b97a4f", shade: "#9a5f38", hair: "#e8e8ee", hairS: "bald", outfit: "kurta", top: "#f5f2ea", pants: "#f5f2ea", mustache: 1, mustacheCol: "#e8e8ee" },
  clerk:      { skin: "#e0a97e", shade: "#c48a5e", hair: "#3a2420", hairS: "bun", outfit: "shirt", top: "#3d7bd9", pants: "#2c3e7a", female: 1 },
};
const IPL_SEED = { fanJ: 9, owner: 1, auctioneer: 2, player: 3, captain: 4, rival: 5, dad: 6, kid: 7, woman: 8, fan: 9, vendor: 10, clerk: 11 };
function tag(x, y, w, h, txt, k, bg = "#ffffff", fg = "#2a1640", rot = 0) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, h * 0.3); blob(p, bg, 4); if (MIRROR) g.scale(-1, 1); g.fillStyle = fg; g.font = `800 ${h * 0.62}px 'Baloo 2'`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, h * 0.06); g.restore(); }
let MIRROR = false;
function outlinedText(txt, x, y, size, fill, stroke = OL, lw = 0.16) { if (MIRROR) { g.save(); g.translate(x, y); g.scale(-1, 1); MIRROR = false; outlinedText(txt, 0, 0, size, fill, stroke, lw); MIRROR = true; g.restore(); return; } g.font = `800 ${size}px 'Baloo 2'`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; if (lw > 0) { g.lineWidth = size * lw; g.strokeStyle = stroke; g.strokeText(txt, x, y); } g.fillStyle = fill; g.fillText(txt, x, y); }

function person(kind, P, t) {
  const prevM = MIRROR; MIRROR = !!P.flip !== prevM;
  const K = PEOPLE[kind], kid = !!K.kid, tw = (kid ? 0.84 : K.female ? 0.88 : 1) * (K.wide || 1);
  g.save(); g.translate(P.x, P.y); g.scale(P.flip ? -P.s : P.s, P.s); g.rotate(P.rot || 0); if (P.alpha != null) g.globalAlpha = P.alpha;
  const br = 1 + 0.012 * Math.sin(t * 2.4 + P.x), sitD = P.sit ? 250 : 0;
  const hipY = (kid ? -360 : -420) + sitD, shY = (kid ? -640 : -720) + sitD, headR = kid ? 165 : 140, headY = shY - headR * 0.92;
  const top = K.top, longSl = K.outfit === "suit" || K.outfit === "shirt" || K.outfit === "kurta", shoe = K.shoe || "#3a2a22";
  // legs
  if (P.sit) { ell(0, hipY + 40, 190 * tw, 80, K.pants, 6); for (const s of [-1, 1]) { limb(s * 110 * tw, hipY + 60, s * 115 * tw, -40, 66, K.pants); ell(s * 122 * tw, -22, 58, 26, shoe, 5); } }
  else { const w = P.walk != null ? Math.sin(P.walk) * 0.32 : 0, L = -30 - (hipY + 60);
    for (const s of [-1, 1]) { const a = s * w + (P.legSpread || 0) * s, hx = s * 56 * tw, fx = hx + L * Math.sin(a) + s * 6, fy = hipY + 60 + L * Math.cos(a);
      limb(hx, hipY + 60, fx, fy, 74 * (kid ? 0.85 : 1), K.pants); ell(fx + s * 10, fy + 12, 60, 27, shoe, 5); } }
  // torso
  g.save(); g.translate(0, hipY); g.scale(1, br); g.translate(0, -hipY);
  const cw = 150 * tw, ww = 112 * tw, hem = K.outfit === "kurta" ? hipY + 230 : K.outfit === "jersey" || K.outfit === "tee" ? hipY + 40 : hipY + 20, torso = new Path2D();
  torso.moveTo(-cw, shY + 10); torso.bezierCurveTo(-cw - 12, shY + 130, -ww - 8, hipY - 100, -ww - (K.outfit === "kurta" ? 30 : 0), hem); torso.lineTo(ww + (K.outfit === "kurta" ? 30 : 0), hem); torso.bezierCurveTo(ww + 8, hipY - 100, cw + 12, shY + 130, cw, shY + 10); torso.quadraticCurveTo(0, shY - 34, -cw, shY + 10);
  g.fillStyle = top; g.fill(torso);
  g.save(); g.clip(torso);
  ell(cw * 0.55, (shY + hem) / 2, cw * 0.5, (hem - shY), "rgba(0,0,0,.1)", 0);            // soft side shade
  if (K.outfit === "suit") { poly([[-62, shY - 10], [62, shY - 10], [0, shY + 230]], K.shirt, 0); poly([[-16, shY + 6], [16, shY + 6], [22, shY + 190], [0, shY + 222], [-22, shY + 190]], K.tie, 4);
    g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 6; g.beginPath(); g.moveTo(-62, shY - 10); g.lineTo(-10, shY + 250); g.moveTo(62, shY - 10); g.lineTo(10, shY + 250); g.stroke();
    for (const y of [shY + 280, shY + 340]) ell(0, y, 8, 8, "#1a1a2a", 0); poly([[cw * 0.35, shY + 110], [cw * 0.7, shY + 110], [cw * 0.7, shY + 124], [cw * 0.35, shY + 124]], "#ffffff", 0); }
  if (K.outfit === "jersey") { g.strokeStyle = K.trim; g.lineWidth = 26; g.beginPath(); g.moveTo(-58, shY - 6); g.lineTo(0, shY + 70); g.lineTo(58, shY - 6); g.stroke();
    g.fillStyle = K.trim; g.fillRect(-cw - 20, shY + 40, 30, hem - shY); g.fillRect(cw - 10, shY + 40, 30, hem - shY);
    if (K.num && !(P.logos && P.logos.chest > 0)) outlinedText(K.num, 0, shY + 210, 130 * tw, K.trim, OL, 0.12); }
  if (K.outfit === "shirt") { g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, shY + 20); g.lineTo(0, hem); g.stroke(); for (let i = 0; i < 4; i++) ell(10, shY + 80 + i * 70, 6, 6, "#ffffff", 0);
    poly([[-60, shY - 6], [0, shY + 40], [-30, shY + 60]], "#ffffff", 4); poly([[60, shY - 6], [0, shY + 40], [30, shY + 60]], "#ffffff", 4); }
  if (K.outfit === "tee") { g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 10; g.beginPath(); g.arc(0, shY - 10, 60, 0.3, Math.PI - 0.3); g.stroke(); outlinedText("★", 0, shY + 190, 120, "#ff4f8b", OL, 0.1); }
  if (K.outfit === "kurta") { g.strokeStyle = "rgba(0,0,0,.25)"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, shY + 10); g.lineTo(0, shY + 150); g.stroke(); for (let i = 0; i < 3; i++) ell(8, shY + 40 + i * 40, 6, 6, "#c8961e", 0);
    if (K.female) { g.strokeStyle = "#ffd23f"; g.lineWidth = 34; g.beginPath(); g.moveTo(-cw - 10, shY + 30); g.lineTo(ww + 40, hipY + 60); g.stroke(); } }
  g.restore();
  g.lineWidth = 6; g.strokeStyle = OL; g.lineJoin = "round"; g.stroke(torso);
  if (K.outfit === "suit" || K.outfit === "shirt") poly([[-ww - 6, hipY - 10], [ww + 6, hipY - 10], [ww + 8, hipY + 22], [-ww - 8, hipY + 22]], "#2a1a1a", 4);
  const L = P.logos || {};
  if (L.chest > 0) tag(0, shY + 200, 220, 84, "BRAND", L.chest, "#ffffff", "#e2412f", -0.04);
  g.restore();
  // arms
  const hands = {}, L1 = 170 * tw, L2 = 160 * tw;
  for (const side of [-1, 1]) {
    const [a1, a2] = (side > 0 ? P.armR : P.armL) || [0.15, 0.1], sx = side * (cw - 22), sy = shY + 40;
    const ex = sx + side * L1 * Math.sin(a1), ey = sy + L1 * Math.cos(a1), b = a1 + a2, hx = ex + side * L2 * Math.sin(b), hy = ey + L2 * Math.cos(b);
    limb(sx, sy, ex, ey, 64 * tw, longSl ? top : K.skin); limb(ex, ey, hx, hy, 54 * tw, longSl ? top : K.skin);
    if (!longSl) { const mx = sx + (ex - sx) * 0.45, my = sy + (ey - sy) * 0.45; limb(sx, sy, mx, my, 78 * tw, top); }
    ell(sx, sy, 48 * tw, 48 * tw, top, 6);
    if (longSl) { const cx = ex + (hx - ex) * 0.86, cy = ey + (hy - ey) * 0.86; g.save(); g.translate(cx, cy); g.rotate(-side * b); poly([[-30 * tw, -8], [30 * tw, -8], [30 * tw, 10], [-30 * tw, 10]], K.outfit === "suit" ? "#ffffff" : top, 4); g.restore(); }
    const sl = side < 0 ? L.slL : L.slR; if (sl > 0) tag(sx + side * 8, sy + 46, 110, 50, "LOGO", sl, "#ffd23f", "#2a1640", side * 0.25);
    hands[side] = [hx, hy, b];
  }
  const H = P.hold, R = hands[1], Lh = hands[-1];
  const behind = () => {
    if (H === "bat") { const [hx, hy] = R; g.save(); g.translate(hx, hy); g.rotate(P.batRot ?? 0.35); poly([[-14, 0], [14, 0], [14, -120], [-14, -120]], "#7a4a24", 4); const bp = new Path2D(); bp.roundRect(-34, -470, 68, 360, 18); blob(bp, "#f0d8a0", 5);
      if (L.bat > 0) tag(0, -300, 56, 150, "", L.bat, "#e2412f", "#fff"); g.restore(); }
  }; behind();
  for (const side of [-1, 1]) { const [hx, hy, b] = hands[side]; g.save(); g.translate(hx, hy); g.rotate(-side * b);
    if (side > 0 && P.point) { ell(0, 6, 36 * tw, 30 * tw, K.skin, 5); limb(0, 20, 0, 110 * tw, 20, K.skin); ell(side * 26, -10, 14, 18, K.skin, 4); }
    else { ell(0, 14, 36 * tw, 40 * tw, K.skin, 5); ell(-side * 30 * tw, 0, 13, 20, K.skin, 4); }
    g.restore(); }
  if (H === "paddle") { const [hx, hy] = R; limb(hx, hy + 20, hx, hy - 230, 16, "#7a4a24"); ell(hx, hy - 300, 92, 92, "#ffffff", 7); outlinedText(P.paddleNum || "07", hx, hy - 292, 92, "#0e7c73", "#0e7c73", 0); }
  if (H === "gavel") { const [hx, hy] = R; g.save(); g.translate(hx, hy); g.rotate(P.gavelRot || 0); limb(0, 20, 0, -170, 18, "#8a5a2b"); const gp = new Path2D(); gp.roundRect(-75, -240, 150, 70, 18); blob(gp, "#6a3a1a", 5); g.restore(); }
  if (H === "phone") { const [hx, hy] = R; const pp2 = new Path2D(); pp2.roundRect(hx - 34, hy - 110, 68, 120, 12); blob(pp2, "#1a1a2a", 5); g.fillStyle = "#6ad0ff"; g.fillRect(hx - 24, hy - 98, 48, 86); }
  if (H === "flag") { const [hx, hy] = R; limb(hx, hy + 40, hx, hy - 400, 12, "#7a4a24"); const w = Math.sin(t * 7) * 18, fp = new Path2D(); fp.moveTo(hx, hy - 400); fp.quadraticCurveTo(hx + 110, hy - 420 + w, hx + 230, hy - 395); fp.lineTo(hx + 230, hy - 255); fp.quadraticCurveTo(hx + 110, hy - 285 + w, hx, hy - 260); fp.closePath(); blob(fp, "#16b5a8", 5); outlinedText("★", hx + 115, hy - 330 + w * 0.5, 70, "#ffd23f", OL, 0.1); }
  if (H === "trophy") { const [hx, hy] = R, [lx, ly] = Lh, cx = (hx + lx) / 2, cy = Math.min(hy, ly) - 40; trophyProp(cx, cy, 1.1); }
  if (H === "cash") { const [hx, hy] = R; for (let i = 0; i < 3; i++) { g.save(); g.translate(hx + i * 6, hy - 40 - i * 10); g.rotate(-0.2 + i * 0.12); const np = new Path2D(); np.roundRect(-80, -40, 160, 80, 10); blob(np, "#7ed07a", 4); ell(0, 0, 22, 22, "#4aa04a", 0); g.restore(); } }
  // head
  g.save(); g.translate(0, headY); g.rotate(P.tilt || 0);
  const tn = (P.turn || 0) * 34, fx = tn, Rh = headR;
  for (const s of [-1, 1]) ell(s * Rh * 0.97 - tn * 0.25, Rh * 0.05, Rh * 0.17, Rh * 0.24, K.skin, 5);
  if (K.hairS === "bun") ell(0, -Rh * 1.05, Rh * 0.38, Rh * 0.32, K.hair, 6);
  const hg = g.createRadialGradient(-Rh * 0.3 + fx * 0.5, -Rh * 0.35, Rh * 0.2, 0, 0, Rh * 1.1); hg.addColorStop(0, K.skin); hg.addColorStop(0.75, K.skin); hg.addColorStop(1, K.shade);
  ell(0, 0, Rh, Rh * (K.female ? 1.05 : 1.0), hg, 7);
  if (K.beard) { const bd = new Path2D(); bd.moveTo(-Rh * 0.9, Rh * 0.05); bd.quadraticCurveTo(-Rh * 0.8, Rh * 0.95, fx, Rh * 1.02); bd.quadraticCurveTo(Rh * 0.8, Rh * 0.95, Rh * 0.9, Rh * 0.05); bd.quadraticCurveTo(Rh * 0.6, Rh * 0.6, fx, Rh * 0.62); bd.quadraticCurveTo(-Rh * 0.6, Rh * 0.6, -Rh * 0.9, Rh * 0.05); g.fillStyle = "rgba(30,16,16,.75)"; g.fill(bd); }
  if (P.helmet) { const hp = new Path2D(); hp.moveTo(-Rh * 1.08, -Rh * 0.05); hp.bezierCurveTo(-Rh * 1.1, -Rh * 1.35, Rh * 1.1, -Rh * 1.35, Rh * 1.08, -Rh * 0.05); hp.lineTo(Rh * 1.2, -Rh * 0.05); hp.lineTo(Rh * 1.2, -Rh * 0.22); hp.quadraticCurveTo(0, -Rh * 0.42, -Rh * 1.2, -Rh * 0.22); hp.lineTo(-Rh * 1.2, -Rh * 0.05); hp.closePath(); blob(hp, "#1f2f6a", 7);
    if (L.helmet > 0) tag(fx * 0.5, -Rh * 0.72, 120, 50, "LOGO", L.helmet, "#ffd23f", "#2a1640"); }
  else if (P.cap) { const cp = new Path2D(); cp.moveTo(-Rh * 0.98, -Rh * 0.3); cp.bezierCurveTo(-Rh * 1.0, -Rh * 1.25, Rh * 1.0, -Rh * 1.25, Rh * 0.98, -Rh * 0.3); cp.closePath(); blob(cp, P.cap === true ? "#16b5a8" : P.cap, 6); poly([[Rh * 0.2 + fx, -Rh * 0.42], [Rh * 1.25 + fx, -Rh * 0.32], [Rh * 1.2 + fx, -Rh * 0.2], [Rh * 0.2 + fx, -Rh * 0.28]], "#0e7c73", 5); ell(0, -Rh * 1.0, 14, 10, "#ffd23f", 3); }
  else if (K.hairS === "bald") { for (const s of [-1, 1]) ell(s * Rh * 0.86, -Rh * 0.25, Rh * 0.2, Rh * 0.32, K.hair, 5); }
  else { const hp = new Path2D(), dip = K.hairS === "side" ? 0.5 : 0.58; hp.moveTo(-Rh * 1.0, -Rh * 0.05); hp.quadraticCurveTo(-Rh * 1.02, -Rh * 1.12, 0, -Rh * 1.1); hp.quadraticCurveTo(Rh * 1.02, -Rh * 1.12, Rh * 1.0, -Rh * 0.05);
    hp.quadraticCurveTo(Rh * 0.85, -Rh * dip, Rh * 0.2 + fx * 0.4, -Rh * (dip + 0.1)); if (K.hairS === "side") hp.quadraticCurveTo(-Rh * 0.2, -Rh * 0.5, -Rh * 0.55, -Rh * 0.72); hp.quadraticCurveTo(-Rh * 0.9, -Rh * dip, -Rh * 1.0, -Rh * 0.05); blob(hp, K.hair, 6);
    if (K.hairS === "spiky") for (let i = 0; i < 5; i++) { const x = -Rh * 0.7 + i * Rh * 0.35; poly([[x - Rh * 0.2, -Rh * 0.92], [x + Rh * 0.05, -Rh * 1.3], [x + Rh * 0.2, -Rh * 0.9]], K.hair, 5); } }
  if (K.female || kid) for (const s of [-1, 1]) ell(fx + s * Rh * 0.55, Rh * 0.2, Rh * 0.14, Rh * 0.09, "rgba(255,110,90,.35)", 0);
  if (K.paint) for (let i = 0; i < 3; i++) { g.fillStyle = ["#ff9933", "#ffffff", "#138808"][i]; g.fillRect(fx + Rh * 0.42, Rh * (0.1 + i * 0.09), Rh * 0.3, Rh * 0.09); }
  g.strokeStyle = "rgba(60,20,10,.45)"; g.lineWidth = 6; g.beginPath(); g.moveTo(fx * 1.15 - 4, -Rh * 0.05); g.quadraticCurveTo(fx * 1.15 + 12, Rh * 0.15, fx * 1.15 - 6, Rh * 0.2); g.stroke();
  // eyes
  const eS = (P.eyes || 1) * (kid ? 1.2 : 1), ey0 = -Rh * 0.15, ex0 = Rh * 0.34, lk = P.look || [0, 0], bl = clamp(P.blink || 0);
  for (const s of [-1, 1]) { const x = s * ex0 + fx; ell(x, ey0, 31 * eS, 38 * eS * (1 - 0.92 * bl), "#ffffff", 5);
    if (bl < 0.7) { ell(x + lk[0] * 10 + tn * 0.2, ey0 + lk[1] * 10 + 5, 16 * eS, 20 * eS * (1 - bl), "#24120a", 0); ell(x + lk[0] * 10 + tn * 0.2 + 6, ey0 + lk[1] * 10 - 3, 6 * eS, 6 * eS, "#ffffff", 0); }
    if (K.female) { g.strokeStyle = OL; g.lineWidth = 5; g.beginPath(); g.moveTo(x + s * 30 * eS, ey0 - 30 * eS); g.lineTo(x + s * 40 * eS, ey0 - 40 * eS); g.stroke(); } }
  if (K.glasses) { g.strokeStyle = "#2a1a1a"; g.lineWidth = 8; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * ex0 + fx, ey0, 50 * eS, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(fx - ex0 + 50 * eS, ey0); g.lineTo(fx + ex0 - 50 * eS, ey0); g.stroke(); }
  const bc = K.hairS === "bald" ? K.hair : "#1c1010", bv = P.brows || 0;
  for (const s of [-1, 1]) { const x = s * ex0 + fx, y = ey0 - 54 * eS - (bv === 1 ? 16 : 0), inner = bv === -1 ? 18 : bv === 2 ? -14 : 0;
    g.lineCap = "round"; g.strokeStyle = bc; g.lineWidth = 13; g.beginPath(); g.moveTo(x - s * 30, y + inner); g.quadraticCurveTo(x, y - 8 + inner * 0.3, x + s * 30, y - inner * 0.3); g.stroke(); }
  // mouth
  const my = Rh * 0.5, mo = clamp(P.mouth || 0), sm = P.smile ?? 0.4;
  if (K.mustache) { g.strokeStyle = K.mustacheCol || "#1c1010"; g.lineWidth = 20; g.lineCap = "round"; g.beginPath(); g.moveTo(fx - 62, my - 4); g.quadraticCurveTo(fx, my - 38, fx + 62, my - 4); g.stroke(); }
  if (P.laugh) { const d = 40 + 46 * mo, mp = new Path2D(); mp.moveTo(fx * 1.1 - 58, my - 10); mp.quadraticCurveTo(fx * 1.1, my - 2, fx * 1.1 + 58, my - 10); mp.quadraticCurveTo(fx * 1.1 + 40, my + d, fx * 1.1, my + d); mp.quadraticCurveTo(fx * 1.1 - 40, my + d, fx * 1.1 - 58, my - 10); blob(mp, "#7a1010", 5);
    g.save(); g.clip(mp); g.fillStyle = "#ffffff"; g.fillRect(fx * 1.1 - 60, my - 14, 120, 18); ell(fx * 1.1, my + d, 34, 22, "#e0605a", 0); g.restore(); }
  else if (mo > 0.06) { ell(fx * 1.1, my + mo * 8, 30 + mo * 6, 6 + mo * 32, "#7a1010", 5); ell(fx * 1.1, my + mo * 22, 16, 3 + mo * 11, "#e0605a", 0); }
  else if (sm > 0.75) { const mp = new Path2D(); mp.moveTo(fx * 1.1 - 40, my - 4); mp.quadraticCurveTo(fx * 1.1, my + 50, fx * 1.1 + 40, my - 4); mp.closePath(); blob(mp, "#7a1010", 5); g.fillStyle = "#ffffff"; g.fillRect(fx * 1.1 - 28, my - 2, 56, 10); }
  else { g.strokeStyle = OL; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(fx * 1.1 - 30, my); g.quadraticCurveTo(fx * 1.1, my + 24 * sm, fx * 1.1 + 30, my); g.stroke(); }
  if (K.female && mo <= 0.06 && sm <= 0.75) ell(fx * 1.1, my + 4, 18, 7, "#d0405a", 0);
  if (K.female) ell(fx, -Rh * 0.42, 9, 9, "#d62828", 0);
  const m = g.getTransform(), c = m.transformPoint(new DOMPoint(0, 0)), r = Rh * Math.hypot(m.a, m.b) * 1.25;
  g.restore();
  g.restore(); MIRROR = prevM;
  FACES.push([c.x / 2 - r / 2, c.y / 2 - r / 2, c.x / 2 + r / 2, c.y / 2 + r / 2]);
  return { hx: c.x, hy: c.y, r };
}

// ------------------------------------------------------- money props
function coin(x, y, r, spin = 0) { const k = Math.cos(spin); ell(x, y, Math.max(3, Math.abs(r * k)), r, "#ffcf3a", 5); if (Math.abs(k) > 0.35) { g.save(); g.translate(x, y); g.scale(k, 1); outlinedText("₹", 0, 3, r * 1.15, "#e8961a", "#e8961a", 0); g.restore(); } }
function moneyBag(x, y, s, fat = 1, label = "", col = "#8c5be8", mood = 1) { g.save(); g.translate(x, y); g.scale(s, s);
  const w = 170 * fat, h = 190 + 30 * fat, bp = new Path2D(); bp.moveTo(-60, -h - 20); bp.bezierCurveTo(-w * 1.2, -h * 0.75, -w * 1.15, 0, 0, 0); bp.bezierCurveTo(w * 1.15, 0, w * 1.2, -h * 0.75, 60, -h - 20); bp.closePath();
  const gr = g.createLinearGradient(-w, 0, w, 0); gr.addColorStop(0, col); gr.addColorStop(1, "#5a2ab0"); blob(bp, gr, 7);
  poly([[-70, -h - 20], [-95, -h - 85], [-35, -h - 50], [0, -h - 95], [35, -h - 50], [95, -h - 85], [70, -h - 20]], "#b693ff", 6); limb(-70, -h - 18, 70, -h - 18, 18, "#ffd23f");
  outlinedText("₹", 0, -h * 0.42, 120, "#ffd23f", OL, 0.12);
  if (mood) { for (const sd of [-1, 1]) { ell(sd * 50, -h * 0.75, 18, 22, "#ffffff", 4); ell(sd * 50 + 4, -h * 0.73, 8, 11, "#24120a", 0); } g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.arc(0, -h * 0.66, 26, 0.3, Math.PI - 0.3); g.stroke(); }
  if (label) tag(w * 0.75, -h * 0.85, 140, 50, label, 1, "#ffffff", "#5a2ab0", 0.25);
  g.restore(); }
function trophyProp(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); const gg = g.createLinearGradient(-90, 0, 90, 0); gg.addColorStop(0, "#ffe27a"); gg.addColorStop(0.5, "#fff6c8"); gg.addColorStop(1, "#e8a81e");
  for (const sd of [-1, 1]) { g.strokeStyle = OL; g.lineWidth = 26; g.beginPath(); g.arc(sd * 92, -150, 46, sd > 0 ? -1.4 : Math.PI - 1.7, sd > 0 ? 1.7 : Math.PI + 1.4, sd < 0); g.stroke(); g.strokeStyle = "#ffd23f"; g.lineWidth = 14; g.stroke(); }
  const cp = new Path2D(); cp.moveTo(-100, -230); cp.lineTo(100, -230); cp.quadraticCurveTo(100, -60, 0, -50); cp.quadraticCurveTo(-100, -60, -100, -230); blob(cp, gg, 7);
  poly([[-20, -55], [20, -55], [30, 0], [-30, 0]], "#e8a81e", 5); const bp = new Path2D(); bp.roundRect(-80, 0, 160, 50, 10); blob(bp, "#6a3a1a", 5); outlinedText("★", 0, -150, 80, "#ffffff", OL, 0.08); g.restore(); }
function cheque(x, y, s, amt, rot = -0.05) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const cp = new Path2D(); cp.roundRect(-330, -140, 660, 280, 22); blob(cp, "#fff8e6", 8);
  g.fillStyle = "#ffe9a8"; g.fillRect(-322, -132, 644, 70); outlinedText("PRIZE MONEY", 0, -96, 44, "#2a1640", "#2a1640", 0); outlinedText(amt, 0, 30, 130, "#2fa855", OL, 0.08); g.restore(); }
// a glass jar with a coin level and an optional counter label
function jar(x, y, s, fill, label, val) { g.save(); g.translate(x, y); g.scale(s, s);
  const jp = new Path2D(); jp.roundRect(-200, -520, 400, 520, 70); g.fillStyle = "rgba(220,240,255,.35)"; g.fill(jp);
  g.save(); g.clip(jp); const top = -40 - 440 * fill; const cg = g.createLinearGradient(0, top, 0, 0); cg.addColorStop(0, "#ffd84d"); cg.addColorStop(1, "#e89b0c"); g.fillStyle = cg; g.fillRect(-210, top, 420, -top + 10);
  for (let i = 0; i < 14; i++) coin(-160 + (i * 97) % 320, top + 10 + (i % 3) * 14, 22, i); g.restore();
  g.lineWidth = 8; g.strokeStyle = OL; g.stroke(jp); g.fillStyle = "rgba(255,255,255,.45)"; g.fillRect(-170, -480, 26, 360); const lp = new Path2D(); lp.roundRect(-160, -570, 320, 60, 18); blob(lp, "#b8bcd6", 7);
  const bp = new Path2D(); bp.roundRect(-170, -330, 340, val ? 170 : 90, 22); blob(bp, "#ffffff", 6); outlinedText(label, 0, -286, 54, "#5a2ab0", "#5a2ab0", 0); if (val) outlinedText(val, 0, -205, 66, "#2a1640", "#2a1640", 0);
  g.restore(); }
function tvSet(x, y, w, h, content) { const fp = new Path2D(); fp.roundRect(x - w / 2 - 24, y - h / 2 - 24, w + 48, h + 48, 26); blob(fp, "#1e1a30", 8);
  g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip(); g.translate(x, y); content(w, h); g.restore();
  poly([[x - 40, y + h / 2 + 24], [x + 40, y + h / 2 + 24], [x + 70, y + h / 2 + 90], [x - 70, y + h / 2 + 90]], "#2a2540", 6); }
function board(x, y, w, h, l1, l2, k2 = 1) { const bp = new Path2D(); bp.roundRect(x - w / 2, y - h / 2, w, h, 28); blob(bp, "#140b24", 9);
  g.save(); g.globalAlpha = 0.25; g.fillStyle = "#16b5a8"; g.fillRect(x - w / 2 + 12, y - h / 2 + 12, w - 24, 12); g.restore();
  outlinedText(l1, x, y - h * 0.24, h * 0.2, "#ffd23f", "#ffd23f", 0); if (k2 > 0) { g.save(); g.translate(x, y + h * 0.14); g.scale(k2, k2); outlinedText(l2, 0, 0, h * 0.36, "#ffffff", "#ffffff", 0); g.restore(); } }

// ------------------------------------------------------- places
Object.assign(BUILD, {
  auction: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#3a1430"); gr.addColorStop(0.55, "#7e3456"); gr.addColorStop(1, "#4a1c38"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 4; i++) { const x = 140 + i * 270; c.strokeStyle = "#2a0c20"; c.lineWidth = 6; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 380); c.stroke(); c.fillStyle = "#ffc85a"; c.beginPath(); c.moveTo(x - 60, 440); c.quadraticCurveTo(x, 340, x + 60, 440); c.fill();
      const lg = c.createRadialGradient(x, 470, 0, x, 470, 300); lg.addColorStop(0, "rgba(255,210,120,.35)"); lg.addColorStop(1, "rgba(255,210,120,0)"); c.fillStyle = lg; c.fillRect(x - 300, 170, 600, 600); }
    c.fillStyle = "#5a2343"; c.fillRect(0, 1300, CW, 640); c.fillStyle = "#16b5a8"; c.fillRect(0, 1290, CW, 26); c.fillStyle = "#2a0c20"; c.fillRect(0, 1316, CW, 10);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { c.fillStyle = r % 2 ? "#3a1430" : "#43183a"; c.beginPath(); c.roundRect(30 + i * 120 + (r % 2) * 50, 1380 + r * 130, 90, 90, 18); c.fill(); } },
  living: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#f6c98e"); gr.addColorStop(0.7, "#fad7a8"); gr.addColorStop(1, "#f2b97e"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#e8a868"; for (let x = 0; x < CW; x += 120) c.fillRect(x, 0, 6, 1300);
    c.fillStyle = "#8fc8ff"; c.strokeStyle = OL; c.lineWidth = 8; c.beginPath(); c.roundRect(70, 420, 260, 330, 14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(200, 420); c.lineTo(200, 750); c.moveTo(70, 585); c.lineTo(330, 585); c.stroke();
    c.fillStyle = "#b7794d"; c.fillRect(0, 1300, CW, 640); c.fillStyle = "#c98a5a"; for (let y = 1340; y < CH; y += 90) c.fillRect(0, y, CW, 8);
    c.fillStyle = "#e85a4a"; c.beginPath(); c.ellipse(540, 1700, 420, 90, 0, 0, 7); c.fill(); },
  vault: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#1e1650"); gr.addColorStop(0.6, "#3e2a7a"); gr.addColorStop(1, "#2a1f5c"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 7; i++) { const x = 80 + i * 155; c.fillStyle = "rgba(255,255,255,.05)"; c.fillRect(x, 200, 90, 1100); }
    c.fillStyle = "#4a3488"; c.fillRect(0, 1340, CW, 600); c.fillStyle = "#ffd23f"; c.fillRect(0, 1330, CW, 14);
    for (let i = 0; i < 40; i++) { c.fillStyle = "rgba(255,210,80,.18)"; c.beginPath(); c.arc((i * 271) % CW, 220 + (i * 137) % 1000, 10 + (i % 4) * 6, 0, 7); c.fill(); } },
  studio: c => { const gr = c.createRadialGradient(540, 900, 50, 540, 900, 1100); gr.addColorStop(0, "#6a58b8"); gr.addColorStop(1, "#241a4a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#3a2e6a"; c.fillRect(0, 1380, CW, 600); c.fillStyle = "rgba(255,255,255,.1)"; c.beginPath(); c.ellipse(540, 1420, 420, 60, 0, 0, 7); c.fill();
    for (const [x, d] of [[90, 1], [990, -1]]) { c.strokeStyle = OL; c.lineWidth = 8; c.beginPath(); c.moveTo(x, 1420); c.lineTo(x, 900); c.stroke(); c.save(); c.translate(x, 860); c.rotate(d * 0.25); c.fillStyle = "#ffffff"; c.beginPath(); c.roundRect(-90, -110, 180, 220, 18); c.fill(); c.stroke(); c.restore();
      const lg = c.createRadialGradient(x, 860, 0, x, 860, 420); lg.addColorStop(0, "rgba(255,255,255,.35)"); lg.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = lg; c.fillRect(x - 420, 440, 840, 840); } },
  stadium: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#0b0a26"); gr.addColorStop(0.5, "#2a2070"); gr.addColorStop(1, "#14123a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    const cols = ["#16b5a8", "#ffd23f", "#ff4f8b", "#ffffff", "#8c5be8", "#ff8a3d"];
    for (let k = 0; k < 6; k++) { const y = 560 + k * 110; c.fillStyle = k % 2 ? "#2a2266" : "#33287a"; c.fillRect(0, y, CW, 112); for (let i = 0; i < 26; i++) { c.fillStyle = cols[(i * 7 + k * 3) % 6]; c.beginPath(); c.arc(20 + i * 42 + (k % 2) * 20, y + 50, 16, 0, 7); c.fill(); c.fillStyle = "#c98b5e"; c.beginPath(); c.arc(20 + i * 42 + (k % 2) * 20, y + 22, 13, 0, 7); c.fill(); } }
    for (const x of [80, 1000]) { c.fillStyle = "#5b638f"; c.fillRect(x - 10, 120, 20, 440); c.fillStyle = "#fff6c8"; c.beginPath(); c.roundRect(x - 90, 70, 180, 90, 12); c.fill(); const lg = c.createRadialGradient(x, 115, 0, x, 115, 380); lg.addColorStop(0, "rgba(255,246,200,.5)"); lg.addColorStop(1, "rgba(255,246,200,0)"); c.fillStyle = lg; c.fillRect(x - 380, 0, 760, 600); }
    const fg = c.createLinearGradient(0, 1220, 0, CH); fg.addColorStop(0, "#3aa85a"); fg.addColorStop(1, "#1f7a3a"); c.fillStyle = fg; c.fillRect(0, 1220, CW, 700); c.fillStyle = "rgba(255,255,255,.08)"; for (let x = 0; x < CW; x += 160) c.fillRect(x, 1220, 80, 700);
    c.fillStyle = "#ffffff"; c.fillRect(0, 1214, CW, 10); },
  gate: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#2b1e5c"); gr.addColorStop(0.6, "#b84c7a"); gr.addColorStop(1, "#f59a6a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    c.fillStyle = "#2e2160"; c.fillRect(0, 700, CW, 700); c.fillStyle = "#43358a"; c.fillRect(0, 680, CW, 40);
    for (let x = -100; x < CW; x += 360) { c.fillStyle = "#241a52"; c.beginPath(); c.moveTo(x, 1400); c.lineTo(x, 980); c.quadraticCurveTo(x + 120, 860, x + 240, 980); c.lineTo(x + 240, 1400); c.fill(); }
    c.fillStyle = "#7a5a4a"; c.fillRect(0, 1400, CW, 600); c.fillStyle = "#6a4a3a"; for (let x = 0; x < CW; x += 140) c.fillRect(x, 1400, 6, 600); },
  street: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#7ec8f0"); gr.addColorStop(0.5, "#ffe2b0"); gr.addColorStop(1, "#f3b97a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH); cloud(c, 220, 300, 1.0); cloud(c, 860, 420, 0.8);
    for (const [x, w, h, col] of [[100, 200, 520, "#e8a868"], [330, 220, 640, "#d98a5a"], [580, 200, 480, "#f0b878"], [820, 240, 600, "#d9905e"], [1040, 200, 520, "#e8a868"]]) { c.fillStyle = col; c.fillRect(x - w / 2, 1300 - h, w, h); c.fillStyle = "rgba(255,255,255,.35)"; for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) c.fillRect(x - w / 2 + 30 + k * (w / 2), 1300 - h + 50 + r * 130, w / 2 - 60, 80); }
    c.fillStyle = "#c98a5a"; c.fillRect(0, 1300, CW, 640); c.fillStyle = "#b07a4a"; c.fillRect(0, 1300, CW, 20); },
  office: c => { const gr = c.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, "#14123a"); gr.addColorStop(0.55, "#6a3a8a"); gr.addColorStop(1, "#f08a6a"); c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
    for (let i = 0; i < 11; i++) { const x = i * 105, h = 300 + ((i * 137) % 400); c.fillStyle = i % 2 ? "#2a2560" : "#352f72"; c.fillRect(x, 1300 - h, 95, h); c.fillStyle = "rgba(255,230,140,.5)"; for (let r = 0; r < h / 60 - 1; r++) for (let k = 0; k < 2; k++) if ((i + r + k) % 3) c.fillRect(x + 14 + k * 40, 1300 - h + 24 + r * 60, 22, 26); }
    c.strokeStyle = "#1e1a40"; c.lineWidth = 26; c.strokeRect(40, 180, CW - 80, 1140); c.lineWidth = 14; c.beginPath(); c.moveTo(CW / 2, 180); c.lineTo(CW / 2, 1320); c.moveTo(40, 760); c.lineTo(CW - 40, 760); c.stroke();
    c.fillStyle = "#4a3f8a"; c.fillRect(0, 1320, CW, 620); c.fillStyle = "#3a2f72"; c.fillRect(0, 1320, CW, 24); },
});

// Flat 2D paper cut-out characters, in the style of the owner's "Hanuman never dies" reference:
// bowling-pin bodies, thin stick legs, big round heads, thick dark outlines, rich patterned costumes.
// CUT.draw(c, kind, x, y, s, o): (x, y) = point between the feet, s = pixels per unit (a grown-up is ~3.4 units tall).
// o: { t, face: "smile|talk|wow|closed|sad|laugh|shock|calm", pose: "idle|open|namaste|point|lift|read|bow|chin|bless|fly|hold", flip, look }
(function () {
  const INK = "#22140f", LW = 0.07;
  const P = { gold: "#f2b632", goldD: "#c8861a", red: "#d8262e", green: "#2e9a5a", cream: "#fbe7c0", pearl: "#fff6e6" };
  const KINDS = {
    hanuman: { fur: "#e57a2a", furD: "#c4601c", mask: "#f9dcae", dhoti: "#d8262e", dhotiP: P.gold, crown: "tall", tail: 1, gada: 1, sash: P.gold, beads: 3, h: 1 },
    baby:    { fur: "#e88a3a", furD: "#c86a22", mask: "#fbe2b8", dhoti: "#d8262e", dhotiP: P.gold, crown: "none", tail: 0.8, sash: null, beads: 1, h: 0.62, big: 1.25 },
    oldm:    { fur: "#a8a09a", furD: "#868078", mask: "#efe4d4", dhoti: "#e08a2a", dhotiP: "#fff0c8", crown: "none", tail: 0, sash: null, beads: 1, brows: 1, stick: 1, h: 0.95 },
    rama:    { skin: "#4a8ae8", skinD: "#2f6ac0", hair: "#1a1220", dhoti: "#f0a21a", dhotiP: P.red, crown: "bun", sash: P.green, beads: 2, bow: 1, h: 1, tilak: 1 },
    bhima:   { skin: "#c98a58", skinD: "#a86a3c", hair: "#1a1220", dhoti: "#2a5ac8", dhotiP: P.gold, crown: "band", sash: P.gold, beads: 2, gada: 1, must: 1, h: 1.08, wide: 1.15 },
    sage:    { skin: "#e6ac7c", skinD: "#c88a5a", hair: "#d8d4d0", dhoti: "#f08a1a", dhotiP: "#fff0c8", crown: "sagebun", sash: null, beads: 1, beard: 1, h: 0.95 },
    man:     { skin: "#c98a58", skinD: "#a86a3c", hair: "#1a1220", dhoti: "#f4f0e6", dhotiP: "#e08a2a", top: "#2e9a5a", crown: "hair", beads: 0, h: 0.92 },
    ravana:  { skin: "#c98a58", skinD: "#a86a3c", hair: "#1a1220", dhoti: "#5a2070", dhotiP: "#f2b632", crown: "band", sash: "#f2b632", beads: 2, must: 1, heads: 4, h: 1.05, wide: 1.1 },
    shiva:   { skin: "#6ea4e4", skinD: "#4a80c8", hair: "#2a1a30", dhoti: "#f0a030", dhotiP: "#2a1a10", stripes: 1, crown: "jata", sash: null, beads: 2, rudra: 1, snake: 1, tripund: 1, h: 1 },
    krishna: { skin: "#3a7ad8", skinD: "#2a5cb4", hair: "#1a1220", dhoti: "#f6c21a", dhotiP: "#d8262e", crown: "mor", sash: "#2e9a5a", beads: 2, tilak: 1, h: 1 },
    barbarika: { skin: "#c08050", skinD: "#9a6034", hair: "#1a1220", dhoti: "#8a1a2a", dhotiP: "#f2b632", crown: "band", sash: "#f2b632", beads: 1, bow: 1, quiver: 1, h: 1.02, tilak: 1 },
    brahmin: { skin: "#e0a678", skinD: "#c08458", hair: "#d8d4d0", dhoti: "#f6efe0", dhotiP: "#e08a2a", crown: "sagebun", sash: "#e08a2a", beads: 1, beard: 1, stick: 1, tilak: 1, h: 0.95 },
    raju:    { skin: "#c98a58", skinD: "#a86a3c", hair: "#1a1220", dhoti: "#24406e", top: "#2c4c80", plain: 1, sleeve: "#2c4c80", crown: "kullu", muffler: "#d8262e", zip: 1, stubble: 1, beads: 0, h: 0.94 },
    rajuY:   { skin: "#c98a58", skinD: "#a86a3c", hair: "#1a1220", dhoti: "#5a4a3a", top: "#6a7a8a", plain: 1, sleeve: "#6a7a8a", crown: "kullu", muffler: "#d8262e", beads: 0, h: 0.94 },
    landlord:{ skin: "#d8a070", skinD: "#b88050", hair: "#d8d4d0", dhoti: "#7a4a2a", top: "#8a5a32", plain: 1, sleeve: "#8a5a32", shawlP: 1, crown: "kullu", beard: 1, glasses: 1, beads: 0, h: 0.92 },
    tourist: { skin: "#d8a070", skinD: "#b88050", hair: "#1a1220", dhoti: "#e8601a", top: "#f07a2a", plain: 1, sleeve: "#f07a2a", puffer: 1, crown: "beanie", capCol: "#2a7ac8", zip: 1, beads: 0, h: 0.95 },
    touristW:{ skin: "#e0a878", skinD: "#c08858", hair: "#1a1220", dhoti: "#d83a7a", top: "#e8508a", plain: 1, sleeve: "#e8508a", puffer: 1, crown: "beanie", capCol: "#fff4e0", zip: 1, beads: 0, h: 0.9, lashes: 1 },
    kidT:    { skin: "#e0a878", skinD: "#c08858", hair: "#1a1220", dhoti: "#e8b81a", top: "#f2c832", plain: 1, sleeve: "#f2c832", puffer: 1, crown: "beanie", capCol: "#d8262e", zip: 1, beads: 0, h: 0.62 },
    kamla:   { skin: "#d89a68", skinD: "#b87a48", hair: "#1a1220", dhoti: "#7a1a3a", top: "#9a2450", plain: 1, sleeve: "#9a2450", shawlP: 1, crown: "bunW", beads: 1, h: 0.9, lashes: 1 },
    harish:  { skin: "#b87a48", skinD: "#98602e", hair: "#1a1220", dhoti: "#3a3a4a", top: "#5a6a3a", plain: 1, sleeve: "#5a6a3a", crown: "kullu", muffler: "#e8a020", stubble: 1, must: 1, beads: 0, h: 0.94 },
    pilgrim: { skin: "#d8a070", skinD: "#b88050", hair: "#1a1220", dhoti: "#2a4a8a", top: "#3a5aa0", plain: 1, sleeve: "#3a5aa0", puffer: 1, crown: "hair", muffler: "#f2861a", zip: 1, stick: 1, beads: 0, h: 0.95 },
    pilgrimW:{ skin: "#e0a878", skinD: "#c08858", hair: "#1a1220", dhoti: "#2e8a6a", top: "#38a07a", plain: 1, sleeve: "#38a07a", puffer: 1, crown: "bunW", muffler: "#d8262e", zip: 1, beads: 0, h: 0.9, lashes: 1 },
    oldP:    { skin: "#d8a070", skinD: "#b88050", hair: "#d8d4d0", dhoti: "#8a7a62", top: "#b8a888", plain: 1, sleeve: "#b8a888", shawlP: 1, crown: "hair", beard: 1, stick: 1, beads: 0, h: 0.9 },
    worker:  { skin: "#b87a48", skinD: "#98602e", hair: "#1a1220", dhoti: "#4a4a52", top: "#f07a1a", plain: 1, sleeve: "#f07a1a", crown: "beanie", capCol: "#f2c81a", stubble: 1, beads: 0, h: 0.94 },
    vendor:  { skin: "#c98a58", skinD: "#a86a3c", hair: "#1a1220", dhoti: "#5a3a2a", top: "#8a6a4a", plain: 1, sleeve: "#8a6a4a", crown: "kullu", must: 1, beads: 0, h: 0.92 },
    aman:    { skin: "#d8a070", skinD: "#b88050", hair: "#1a1220", dhoti: "#2a3a5a", top: "#3a7ad8", plain: 1, sleeve: "#3a7ad8", crown: "hair", glasses: 1, beads: 0, h: 0.95 },
    rohit:   { skin: "#b87a48", skinD: "#98602e", hair: "#1a1220", dhoti: "#3a3a42", top: "#f4f4f0", plain: 1, sleeve: "#f4f4f0", crown: "beanie", capCol: "#ffffff", stubble: 1, must: 1, beads: 0, h: 0.96 },
    student: { skin: "#d8a070", skinD: "#b88050", hair: "#1a1220", dhoti: "#2a2a3a", top: "#d8402a", plain: 1, sleeve: "#d8402a", puffer: 1, crown: "hair", zip: 1, beads: 0, h: 0.9 },
    studentW:{ skin: "#e0a878", skinD: "#c08858", hair: "#1a1220", dhoti: "#3a2a5a", top: "#8a4ac8", plain: 1, sleeve: "#8a4ac8", puffer: 1, crown: "bunW", zip: 1, beads: 0, h: 0.86, lashes: 1 },
    staff:   { skin: "#c98a58", skinD: "#a86a3c", hair: "#1a1220", dhoti: "#2a2a32", top: "#2a2a3a", plain: 1, sleeve: "#2a2a3a", crown: "hair", beads: 0, h: 0.93 },
    woman:   { skin: "#d89a68", skinD: "#b87a48", hair: "#1a1220", dhoti: "#c8206a", dhotiP: P.gold, crown: "bunW", sash: P.gold, beads: 1, h: 0.9, lashes: 1 },
  };
  const blink = t => { const q = (t * 0.37 + 0.13) % 1; return q < 0.03; };
  function outlineFill(c, fill, lw) { c.fillStyle = fill; c.fill(); c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); }
  function bodyPath(c, w) { c.beginPath(); c.moveTo(-0.27 * w, -1.92); c.bezierCurveTo(-0.34 * w, -1.5, -0.6 * w, -1.25, -0.58 * w, -0.78); c.bezierCurveTo(-0.57 * w, -0.42, -0.3 * w, -0.3, 0, -0.3);
    c.bezierCurveTo(0.3 * w, -0.3, 0.57 * w, -0.42, 0.58 * w, -0.78); c.bezierCurveTo(0.6 * w, -1.25, 0.34 * w, -1.5, 0.27 * w, -1.92); c.closePath(); }
  function pattern(c, k, w) {   // dhoti pattern: rows of small gold crosses and dots, with a border band
    if (k.plain) { if (k.puffer) { c.strokeStyle = "rgba(0,0,0,0.22)"; c.lineWidth = 0.03; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-1, -1.75 + i * 0.27); c.quadraticCurveTo(0, -1.70 + i * 0.27, 1, -1.75 + i * 0.27); c.stroke(); } }
      if (k.shawlP) { c.strokeStyle = "#e8c070"; c.lineWidth = 0.05; for (const y of [-1.0, -0.88]) { c.beginPath(); c.moveTo(-1, y); c.lineTo(1, y); c.stroke(); } c.fillStyle = "#c8302a"; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 0.16, -0.98); c.lineTo(i * 0.16 + 0.06, -0.94); c.lineTo(i * 0.16, -0.9); c.lineTo(i * 0.16 - 0.06, -0.94); c.closePath(); c.fill(); } }
      if (k.zip) { c.strokeStyle = "rgba(0,0,0,0.35)"; c.lineWidth = 0.025; c.beginPath(); c.moveTo(0, -1.9); c.lineTo(0, -0.35); c.stroke(); c.fillStyle = "#d8d8d8"; c.fillRect(-0.025, -1.75, 0.05, 0.08); }
      return; }
    if (k.stripes) { c.strokeStyle = k.dhotiP; c.lineWidth = 0.05; c.lineCap = "round"; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 0.17 * w, -1.18); c.quadraticCurveTo(i * 0.17 * w + 0.08, -0.95, i * 0.17 * w - 0.02, -0.75); c.stroke(); c.beginPath(); c.moveTo(i * 0.17 * w + 0.07, -0.65); c.lineTo(i * 0.17 * w + 0.02, -0.45); c.stroke(); } return; }
    c.fillStyle = k.dhotiP; for (let r = 0; r < 4; r++) for (let i = -4; i <= 4; i++) { const x = (i + (r % 2) * 0.5) * 0.19 * w, y = -1.08 + r * 0.17; c.fillRect(x - 0.035, y - 0.012, 0.07, 0.024); c.fillRect(x - 0.012, y - 0.035, 0.024, 0.07); }
    c.fillStyle = k.dhotiP; c.fillRect(-0.7 * w, -1.2, 1.4 * w, 0.07); c.fillStyle = INK; c.globalAlpha = 0.25; c.fillRect(-0.7 * w, -1.13, 1.4 * w, 0.015); c.globalAlpha = 1;
    c.fillStyle = k.dhotiP; c.fillRect(-0.7 * w, -0.44, 1.4 * w, 0.06); }
  function arm(c, k, sx, ang, len, skin, lw, hold) {   // a thin rounded arm from the shoulder; ang 0 = straight down, + = outward
    const ex = sx + Math.sin(ang) * len * Math.sign(sx || 1), ey = -1.62 + Math.cos(ang) * len;
    c.lineCap = "round"; c.strokeStyle = INK; c.lineWidth = 0.2 + lw; c.beginPath(); c.moveTo(sx, -1.62); c.lineTo(ex, ey); c.stroke();
    c.strokeStyle = k.sleeve || skin; c.lineWidth = 0.2 - lw * 0.2; c.beginPath(); c.moveTo(sx, -1.62); c.lineTo(ex, ey); c.stroke();
    c.beginPath(); c.arc(ex, ey, 0.11, 0, 7); outlineFill(c, skin, lw); return [ex, ey]; }
  function eyes(c, k, f, t, y = -2.33, sp = 0.2) {
    const closed = f === "closed" || f === "laugh" || f === "calm" || blink(t);
    for (const s of [-1, 1]) { const x = s * sp;
      if (closed) { c.beginPath(); if (f === "laugh") c.arc(x, y + 0.03, 0.08, Math.PI * 1.1, Math.PI * 1.9); else c.arc(x, y - 0.03, 0.08, Math.PI * 0.15, Math.PI * 0.85); c.lineWidth = 0.05; c.strokeStyle = INK; c.lineCap = "round"; c.stroke(); continue; }
      c.beginPath(); c.ellipse(x, y, 0.125, f === "wow" || f === "shock" ? 0.17 : 0.145, 0, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 0.035; c.strokeStyle = INK; c.stroke();
      const lx = (k.lookX || 0) * 0.035, ly = (k.lookY || 0) * 0.035; c.beginPath(); c.arc(x + lx, y + 0.02 + ly, 0.08, 0, 7); c.fillStyle = INK; c.fill(); c.beginPath(); c.arc(x + lx - 0.03, y + 0.06 + ly, 0.014, 0, 7); c.fillStyle = "#fff"; c.fill(); c.beginPath(); c.arc(x + lx + 0.028, y - 0.02 + ly, 0.03, 0, 7); c.fillStyle = "#fff"; c.fill();
      if (k.lashes) { c.beginPath(); c.moveTo(x + s * 0.09, y - 0.1); c.lineTo(x + s * 0.16, y - 0.15); c.lineWidth = 0.03; c.strokeStyle = INK; c.stroke(); } }
    const bw = k.brows ? 0.07 : 0.055; c.strokeStyle = k.brows ? "#fff" : INK; c.lineWidth = bw; c.lineCap = "round";
    const lift = f === "shock" || f === "wow" ? 0.09 : f === "laugh" ? 0.04 : 0, arch = f === "smile" || f === "laugh" || f === "talk" || f === "calm" ? 0.05 : 0;
    for (const s of [-1, 1]) { const yy = y - 0.23 - lift, x0 = s * sp - 0.1, x1 = s * sp + 0.1; c.beginPath();
      if (f === "sad") { c.moveTo(s * sp - s * 0.1, yy + 0.04); c.lineTo(s * sp + s * 0.1, yy - 0.04); }
      else if (f === "angry") { c.moveTo(s * sp - s * 0.1, yy + 0.05); c.lineTo(s * sp + s * 0.1, yy - 0.02); }
      else { c.moveTo(x0, yy + 0.02); c.quadraticCurveTo(s * sp, yy - 0.03 - arch, x1, yy + 0.02); }
      c.stroke(); }
    if (k.brows) { c.strokeStyle = INK; c.lineWidth = 0.02; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * sp - 0.11, y - 0.24); c.lineTo(s * sp + 0.11, y - 0.24); c.stroke(); } } }
  function mouth(c, f, t, y = -2.08, talk = 0) {
    c.strokeStyle = INK; c.lineWidth = 0.04; c.lineCap = "round"; c.fillStyle = "#7a1a1a";
    const open = f === "talk" ? 0.04 + 0.08 * Math.abs(Math.sin(t * 17)) : f === "laugh" ? 0.13 : f === "wow" || f === "shock" ? 0.09 : 0;
    if (open > 0.01) { c.beginPath(); if (f === "wow" || f === "shock") c.ellipse(0, y + 0.02, 0.06, open, 0, 0, 7); else { c.moveTo(-0.13, y - 0.02); c.quadraticCurveTo(0, y - 0.02 + open * 2.2, 0.13, y - 0.02); c.closePath(); } c.fill(); c.stroke(); return; }
    c.beginPath(); if (f === "sad") c.arc(0, y + 0.1, 0.1, Math.PI * 1.2, Math.PI * 1.8); else c.arc(0, y - 0.08, 0.12, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); }
  function cheeks(c, y = -2.18, sp = 0.3) { c.fillStyle = "rgba(255,110,120,0.45)"; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * sp, y, 0.08, 0.05, 0, 0, 7); c.fill(); } }
  function crown(c, k, lw) {
    if (k.crown === "tall") {   // tall tiered gold crown with red and green bands
      c.beginPath(); c.moveTo(-0.4, -2.62); c.lineTo(-0.26, -3.55); c.lineTo(0.26, -3.55); c.lineTo(0.4, -2.62); c.closePath(); outlineFill(c, P.gold, lw);
      c.save(); c.clip(); const bands = [[-2.78, P.red], [-2.98, P.green], [-3.18, P.red], [-3.36, P.green]]; for (const [y, col] of bands) { c.fillStyle = col; c.fillRect(-0.5, y, 1, 0.07); }
      c.fillStyle = "#fff4c8"; for (let r = 0; r < 4; r++) for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * 0.12, -2.7 - r * 0.2 + 0.1, 0.022, 0, 7); c.fill(); } c.restore();
      c.beginPath(); c.moveTo(-0.26, -3.55); c.quadraticCurveTo(0, -3.95, 0.26, -3.55); c.closePath(); outlineFill(c, P.gold, lw); c.beginPath(); c.arc(0, -3.84, 0.07, 0, 7); outlineFill(c, P.red, lw * 0.8);
      c.beginPath(); c.ellipse(0, -2.62, 0.44, 0.08, 0, 0, 7); outlineFill(c, P.goldD, lw); c.beginPath(); c.arc(0, -2.85, 0.07, 0, 7); outlineFill(c, P.red, lw * 0.7); }
    else if (k.crown === "band") { c.beginPath(); c.moveTo(-0.46, -2.58); for (let i = 0; i <= 6; i++) { const x = -0.46 + i * 0.153; c.lineTo(x, -2.58 - (i % 2 ? 0.12 : 0.3)); } c.lineTo(0.46, -2.58); c.closePath(); outlineFill(c, P.gold, lw); c.beginPath(); c.arc(0, -2.72, 0.06, 0, 7); outlineFill(c, P.red, lw * 0.7); }
    else if (k.crown === "bun") { c.beginPath(); c.arc(0, -2.95, 0.26, 0, 7); outlineFill(c, k.hair, lw); c.beginPath(); c.ellipse(0, -2.76, 0.3, 0.06, 0, 0, 7); outlineFill(c, P.gold, lw * 0.8); c.beginPath(); c.arc(0, -3.24, 0.06, 0, 7); outlineFill(c, P.gold, lw * 0.7); }
    else if (k.crown === "jata") { c.beginPath(); c.moveTo(-0.3, -2.62); c.quadraticCurveTo(-0.36, -3.2, 0, -3.35); c.quadraticCurveTo(0.36, -3.2, 0.3, -2.62); c.closePath(); outlineFill(c, k.hair, lw);
      c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 0.03; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, -2.95 + i * 0.12, 0.22 - i * 0.03, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
      c.beginPath(); c.arc(0.2, -3.1, 0.14, Math.PI * 0.6, Math.PI * 1.9); c.arc(0.26, -3.13, 0.1, Math.PI * 1.9, Math.PI * 0.6, true); c.closePath(); c.fillStyle = "#fffbe8"; c.fill(); c.lineWidth = 0.025; c.strokeStyle = INK; c.stroke();
      c.beginPath(); c.moveTo(-0.12, -3.3); c.quadraticCurveTo(-0.3, -3.6, -0.1, -3.75); c.lineWidth = 0.05; c.strokeStyle = "#bfe6ff"; c.stroke(); }
    else if (k.crown === "mor") {   // Krishna: gold mukut with a peacock feather
      c.beginPath(); c.moveTo(-0.42, -2.6); c.lineTo(-0.3, -3.05); c.lineTo(0, -3.18); c.lineTo(0.3, -3.05); c.lineTo(0.42, -2.6); c.closePath(); outlineFill(c, P.gold, lw);
      c.fillStyle = P.red; c.beginPath(); c.arc(0, -2.86, 0.07, 0, 7); c.fill(); c.fillStyle = "#fff4c8"; for (const x of [-0.22, 0.22]) { c.beginPath(); c.arc(x, -2.78, 0.035, 0, 7); c.fill(); }
      c.save(); c.translate(0.12, -3.1); c.rotate(0.35); c.beginPath(); c.ellipse(0, -0.42, 0.17, 0.42, 0, 0, 7); outlineFill(c, "#1e8a6a", lw * 0.8);
      c.beginPath(); c.ellipse(0, -0.55, 0.1, 0.14, 0, 0, 7); c.fillStyle = "#f2c23a"; c.fill(); c.beginPath(); c.ellipse(0, -0.55, 0.06, 0.09, 0, 0, 7); c.fillStyle = "#1a3a9a"; c.fill(); c.restore(); }
    else if (k.crown === "kullu") {   // Himachali Kullu cap: flat round top, a patterned maroon/green front band
      c.beginPath(); c.moveTo(-0.5, -2.5); c.quadraticCurveTo(-0.52, -2.86, -0.3, -2.92); c.lineTo(0.3, -2.92); c.quadraticCurveTo(0.52, -2.86, 0.5, -2.5); c.closePath(); outlineFill(c, "#4a4a52", lw);
      c.save(); c.beginPath(); c.rect(-0.5, -2.68, 1, 0.18); c.clip(); c.fillStyle = "#8a1a3a"; c.fillRect(-0.6, -2.68, 1.2, 0.18);
      const cols = ["#2e9a5a", "#f2b632", "#fff4e0"]; for (let i = -6; i <= 6; i++) { c.fillStyle = cols[(i + 9) % 3]; c.beginPath(); c.moveTo(i * 0.09, -2.68); c.lineTo(i * 0.09 + 0.045, -2.59); c.lineTo(i * 0.09, -2.5); c.lineTo(i * 0.09 - 0.045, -2.59); c.closePath(); c.fill(); } c.restore();
      c.beginPath(); c.rect(-0.5, -2.68, 1, 0.18); c.lineWidth = lw * 0.7; c.strokeStyle = INK; c.stroke(); }
    else if (k.crown === "beanie") {   // knit beanie with a pompom
      c.beginPath(); c.moveTo(-0.5, -2.44); c.quadraticCurveTo(-0.52, -3.02, 0, -3.02); c.quadraticCurveTo(0.52, -3.02, 0.5, -2.44); c.closePath(); outlineFill(c, k.capCol, lw);
      c.strokeStyle = "rgba(0,0,0,.18)"; c.lineWidth = 0.03; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 0.13, -2.5); c.lineTo(i * 0.1, -2.95); c.stroke(); }
      c.beginPath(); c.rect(-0.52, -2.6, 1.04, 0.15); outlineFill(c, k.capCol, lw * 0.8); c.beginPath(); c.arc(0, -3.08, 0.12, 0, 7); outlineFill(c, "#fff8ec", lw * 0.8); }
    else if (k.crown === "sagebun") { c.beginPath(); c.arc(0, -2.92, 0.2, 0, 7); outlineFill(c, k.hair, lw); }
    else if (k.crown === "bunW") { c.beginPath(); c.arc(0, -2.9, 0.22, 0, 7); outlineFill(c, k.hair, lw); c.fillStyle = "#fff"; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(-0.18 + i * 0.09, -2.97 + Math.abs(i - 2) * 0.04, 0.03, 0, 7); c.fill(); } } }
  function head(c, k, kind, o, lw) {
    const t = o.t || 0, f = o.face || "smile", monkey = !!k.fur, skin = k.fur || k.skin, skinD = k.furD || k.skinD;
    if (k.heads) for (let i = k.heads; i >= 1; i--) for (const sd of [-1, 1]) { const hx = sd * (0.25 + i * 0.27), hy = -2.32 - i * 0.03, r = 0.34 - i * 0.02;
      c.beginPath(); c.moveTo(hx - r * 0.9, hy - r * 0.6); for (let j = 0; j <= 4; j++) c.lineTo(hx - r * 0.9 + j * r * 0.45, hy - r * (j % 2 ? 0.9 : 1.25)); c.lineTo(hx + r * 0.9, hy - r * 0.6); c.closePath(); outlineFill(c, P.gold, lw * 0.8);
      c.beginPath(); c.arc(hx, hy, r, 0, 7); outlineFill(c, k.skinD, lw * 0.8); c.fillStyle = INK; for (const e of [-1, 1]) { c.beginPath(); c.arc(hx + e * r * 0.35 + sd * 0.03, hy - r * 0.08, r * 0.11, 0, 7); c.fill(); }
      c.beginPath(); c.moveTo(hx - r * 0.4, hy + r * 0.3); c.quadraticCurveTo(hx, hy + r * 0.15, hx + r * 0.4, hy + r * 0.3); c.lineWidth = 0.05; c.strokeStyle = INK; c.stroke(); }
    if (monkey) for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 0.5, -2.28, 0.16, 0, 7); outlineFill(c, skin, lw); c.beginPath(); c.arc(s * 0.5, -2.28, 0.08, 0, 7); c.fillStyle = k.mask; c.fill(); }
    else for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 0.47, -2.24, 0.08, 0.12, 0, 0, 7); outlineFill(c, skin, lw); }
    if (!monkey && k.hair && k.crown !== "sagebun") { c.beginPath(); c.arc(0, -2.27, 0.52, Math.PI, 0); c.closePath(); outlineFill(c, k.hair, lw); }
    c.beginPath(); c.arc(0, -2.25, 0.48, 0, 7); outlineFill(c, skin, lw);
    c.save(); c.beginPath(); c.arc(0, -2.25, 0.48, 0, 7); c.clip(); { const g = c.createRadialGradient(-0.2, -2.48, 0.02, -0.05, -2.3, 0.62); g.addColorStop(0, "rgba(255,250,230,0.38)"); g.addColorStop(0.55, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(30,6,0,0.32)"); c.fillStyle = g; c.fillRect(-0.6, -2.8, 1.2, 1.2); } c.restore();
    c.beginPath(); c.arc(0, -2.25, 0.48, 0, 7); c.lineWidth = lw; c.strokeStyle = INK; c.stroke();
    if (!monkey && k.hair && k.crown !== "sagebun") { c.beginPath(); c.moveTo(-0.48, -2.3); c.quadraticCurveTo(-0.3, -2.7, 0, -2.72); c.quadraticCurveTo(0.3, -2.7, 0.48, -2.3); c.quadraticCurveTo(0.2, -2.55, 0, -2.5); c.quadraticCurveTo(-0.2, -2.55, -0.48, -2.3); c.fillStyle = k.hair; c.fill(); }
    if (k.crown === "sagebun") { c.beginPath(); c.arc(0, -2.27, 0.49, Math.PI * 1.05, Math.PI * 1.95); c.lineWidth = 0.12; c.strokeStyle = k.hair; c.stroke(); }
    c.save(); c.translate((o.look || 0) * 0.05, 0);
    if (monkey) { c.beginPath(); c.moveTo(0, -2.47); c.bezierCurveTo(-0.22, -2.66, -0.44, -2.42, -0.36, -2.16); c.bezierCurveTo(-0.3, -1.88, 0.3, -1.88, 0.36, -2.16); c.bezierCurveTo(0.44, -2.42, 0.22, -2.66, 0, -2.47); c.fillStyle = k.mask; c.fill();
      c.beginPath(); c.ellipse(0, -2.16, 0.05, 0.03, 0, 0, 7); c.fillStyle = INK; c.fill(); }
    c.restore();
    k = Object.assign({}, k, { lookX: o.look || 0, lookY: o.lookY || 0 }); c.save(); c.translate((o.look || 0) * 0.07, 0);
    if (f !== "none") { eyes(c, k, f, t, monkey ? -2.32 : -2.3, monkey ? 0.17 : 0.19); mouth(c, f, t, monkey ? -2.02 : -2.04); cheeks(c, monkey ? -2.12 : -2.12, monkey ? 0.27 : 0.3); }   // face "none": statues and murtis
    if (k.tilak) { c.fillStyle = P.red; c.fillRect(-0.02, -2.6, 0.04, 0.1); }
    if (k.tripund) { c.strokeStyle = "#fffbe8"; c.lineWidth = 0.035; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-0.2, -2.6 + i * 0.05); c.lineTo(0.2, -2.6 + i * 0.05); c.stroke(); } c.beginPath(); c.ellipse(0, -2.5, 0.03, 0.055, 0, 0, 7); c.fillStyle = "#d8262e"; c.fill(); }
    if (k.must) { c.beginPath(); c.moveTo(0, -2.12); c.quadraticCurveTo(-0.16, -2.2, -0.24, -2.06); c.quadraticCurveTo(-0.12, -2.13, 0, -2.08); c.quadraticCurveTo(0.12, -2.13, 0.24, -2.06); c.quadraticCurveTo(0.16, -2.2, 0, -2.12); c.fillStyle = INK; c.fill(); }
    if (k.beard) { c.beginPath(); c.moveTo(-0.36, -2.12); c.quadraticCurveTo(-0.3, -1.6, 0, -1.45); c.quadraticCurveTo(0.3, -1.6, 0.36, -2.12); c.quadraticCurveTo(0, -1.96, -0.36, -2.12); outlineFill(c, "#f4f2ee", lw * 0.8); mouth(c, f, t, -2.04); }
    if (kind === "oldm") { c.beginPath(); c.moveTo(-0.14, -1.86); c.quadraticCurveTo(0, -1.66, 0.14, -1.86); c.closePath(); outlineFill(c, "#f4f2ee", lw * 0.7); }
    c.restore(); crown(c, k, lw); }
  function tail(c, k, t, lw, fire) { if (!k.tail) return; const sw = Math.sin(t * 1.6) * 0.12; c.lineCap = "round";
    const path = () => { c.beginPath(); c.moveTo(0.35, -0.6); c.bezierCurveTo(1.1, -0.5, 1.2, -1.5, 0.85 + sw, -2.2); c.bezierCurveTo(0.6 + sw, -2.7, 0.95 + sw, -3.05, 1.15 + sw, -2.9); };
    path(); c.strokeStyle = INK; c.lineWidth = 0.17 * k.tail + 2 * lw; c.stroke(); path(); c.strokeStyle = k.fur; c.lineWidth = 0.17 * k.tail; c.stroke();
    if (fire) { const fx = 1.15 + sw, fy = -2.95; for (const [r, col, ph] of [[0.42, "#ff5a1a", 0], [0.3, "#ffb020", 1.3], [0.17, "#fff2a0", 2.1]]) { const fl = 1 + 0.15 * Math.sin(t * 14 + ph);
      c.beginPath(); c.moveTo(fx - r, fy); c.quadraticCurveTo(fx - r, fy - r * 1.2, fx, fy - r * 2.4 * fl); c.quadraticCurveTo(fx + r, fy - r * 1.2, fx + r, fy); c.arc(fx, fy, r, 0, Math.PI); c.closePath(); c.fillStyle = col; c.fill(); if (r > 0.4) { c.lineWidth = 0.05; c.strokeStyle = INK; c.stroke(); } } } }
  function gada(c, x, y, s = 1, lw) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.rect(-0.04, -1.1, 0.08, 1.2); outlineFill(c, "#8a5a2a", lw);
    c.beginPath(); c.arc(0, -1.3, 0.3, 0, 7); outlineFill(c, P.gold, lw); c.fillStyle = P.red; c.fillRect(-0.3, -1.33, 0.6, 0.06); c.beginPath(); c.arc(-0.1, -1.42, 0.07, 0, 7); c.fillStyle = "rgba(255,255,255,0.6)"; c.fill(); c.beginPath(); c.moveTo(0, -1.6); c.lineTo(0, -1.72); c.lineWidth = 0.08; c.strokeStyle = INK; c.stroke(); c.restore(); }
  function draw(c, kind, x, y, s, o = {}) {
    const k = KINDS[kind], t = o.t || 0, lw = LW, w = k.wide || 1, sc = s * k.h, skin = k.fur || k.skin;
    c.save(); c.translate(x, y); c.scale(sc * (o.flip ? -1 : 1), sc); c.lineJoin = "round";
    const bob = o.pose === "fly" || o.pose === "carry" ? 0 : Math.abs(Math.sin(t * 2.2)) * 0.02; c.translate(0, -bob);
    if (o.rot) { c.translate(0, -1.5); c.rotate(o.rot); c.translate(0, 1.5); }
    const sitting = o.pose === "sit" || o.sit; if (sitting) { c.translate(0, 0.3); c.beginPath(); c.ellipse(0, -0.36, 0.78 * w, 0.2, 0, 0, 7); outlineFill(c, k.dhoti, lw); c.fillStyle = k.dhotiP; for (let i = -3; i <= 3; i++) { c.beginPath(); c.arc(i * 0.2 * w, -0.36, 0.03, 0, 7); c.fill(); } }
    const LEG = sitting ? 0 : (o.legs || 0); c.translate(0, -LEG);   // o.legs: extra stick-leg length (reference look)
    tail(c, k, t, lw, o.fire);
    if (!sitting) { c.lineCap = "round"; for (const s2 of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 0.1 + lw; c.beginPath(); c.moveTo(s2 * 0.17, -0.4); c.lineTo(s2 * 0.2, -0.04 + LEG); c.stroke(); c.strokeStyle = skin; c.lineWidth = 0.08; c.beginPath(); c.moveTo(s2 * 0.17, -0.4); c.lineTo(s2 * 0.2, -0.04 + LEG); c.stroke();
      c.beginPath(); c.ellipse(s2 * 0.26, -0.02 + LEG, 0.13, 0.06, 0, 0, 7); outlineFill(c, skin, lw * 0.8); } }
    if (k.quiver) { c.save(); c.translate(-0.42 * w, -1.4); c.rotate(-0.35); const cols = ["#ff4a3a", "#ffd23a", "#4ab0ff"];
      for (let i = 0; i < 3; i++) { const x = -0.07 + i * 0.07; c.lineWidth = 0.035; c.strokeStyle = INK; c.beginPath(); c.moveTo(x, -0.4); c.lineTo(x, -1.05); c.stroke();
        c.beginPath(); c.moveTo(x - 0.06, -1.0); c.lineTo(x, -1.16); c.lineTo(x + 0.06, -1.0); c.closePath(); outlineFill(c, cols[i], lw * 0.6); }
      c.beginPath(); c.rect(-0.14, -0.55, 0.28, 0.95); outlineFill(c, "#7a4a22", lw); c.fillStyle = P.gold; c.fillRect(-0.14, -0.5, 0.28, 0.06); c.fillRect(-0.14, 0.25, 0.28, 0.06); c.restore(); }
    // arms behind the body for some poses come after; body first
    bodyPath(c, w); c.fillStyle = k.dhoti; c.fill(); c.save(); bodyPath(c, w); c.clip();
    c.fillStyle = k.top || skin; c.fillRect(-1, -2.1, 2, 0.9); if (k.top) { c.fillStyle = "rgba(255,255,255,0.18)"; c.fillRect(-1, -2.1, 2, 0.12); }
    else if (k.fur) { c.fillStyle = k.mask; c.beginPath(); c.ellipse(0, -1.42, 0.24, 0.2, 0, 0, 7); c.fill(); }
    pattern(c, k, w);
    if (k.sash) { c.strokeStyle = k.sash; c.lineWidth = 0.13; c.beginPath(); c.moveTo(-0.4 * w, -1.85); c.lineTo(0.5 * w, -1.18); c.stroke(); c.strokeStyle = "rgba(0,0,0,0.25)"; c.lineWidth = 0.02; c.beginPath(); c.moveTo(-0.4 * w, -1.79); c.lineTo(0.5 * w, -1.12); c.stroke(); }
    for (let b = 0; b < (k.beads || 0); b++) { const r = 0.22 + b * 0.09; for (let i = 0; i <= 12; i++) { const a = Math.PI * (0.15 + 0.7 * i / 12); c.beginPath(); c.arc(Math.cos(a) * r, -1.94 + Math.sin(a) * r * 1.1, 0.032, 0, 7); c.fillStyle = b % 2 ? P.red : P.pearl; c.fill(); } }
    { const g = c.createLinearGradient(-0.7 * w, -1.9, 0.7 * w, -0.4); g.addColorStop(0, "rgba(255,244,214,0.32)"); g.addColorStop(0.45, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(40,8,0,0.34)"); c.fillStyle = g; c.fillRect(-1, -2.2, 2, 2);
      const g2 = c.createLinearGradient(0, -0.9, 0, -0.3); g2.addColorStop(0, "rgba(0,0,0,0)"); g2.addColorStop(1, "rgba(30,6,0,0.22)"); c.fillStyle = g2; c.fillRect(-1, -0.9, 2, 0.7); } c.restore();
    bodyPath(c, w); c.lineWidth = lw; c.strokeStyle = INK; c.stroke();
    if (k.snake) { c.lineCap = "round"; const sn = () => { c.beginPath(); c.moveTo(-0.42 * w, -1.55); c.quadraticCurveTo(-0.3, -1.95, 0, -1.92); c.quadraticCurveTo(0.32, -1.95, 0.4 * w, -1.6); c.quadraticCurveTo(0.48 * w, -1.4, 0.36 * w, -1.3); };
      sn(); c.strokeStyle = INK; c.lineWidth = 0.13; c.stroke(); sn(); c.strokeStyle = "#3aa05a"; c.lineWidth = 0.08; c.stroke(); c.beginPath(); c.ellipse(0.34 * w, -1.27, 0.08, 0.06, 0.5, 0, 7); outlineFill(c, "#3aa05a", lw * 0.6); }
    if (k.rudra) for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.2 + 0.6 * i / 14); c.beginPath(); c.arc(Math.cos(a) * 0.4, -1.98 + Math.sin(a) * 0.5, 0.04, 0, 7); c.fillStyle = "#7a3a1a"; c.fill(); }
    // arms
    const p = o.pose || "idle", sw = Math.sin(t * 3) * 0.05, R = 0.5 * w, L = -0.5 * w;
    let hands = [];
    if (p === "namaste") { hands = [arm(c, k, L, -0.9, 0.5, skin, lw), arm(c, k, R, -0.9, 0.5, skin, lw)]; c.beginPath(); c.ellipse(0, -1.3, 0.09, 0.16, 0, 0, 7); outlineFill(c, skin, lw * 0.8); }
    else if (p === "open") hands = [arm(c, k, L, 1.9 + sw, 0.6, skin, lw), arm(c, k, R, 1.9 - sw, 0.6, skin, lw)];
    else if (p === "lift") hands = [arm(c, k, L, 2.75, 0.62, skin, lw), arm(c, k, R, 2.75, 0.62, skin, lw)];
    else if (p === "point") hands = [arm(c, k, L, 0.35, 0.55, skin, lw), arm(c, k, R, 1.55 + sw, 0.62, skin, lw)];
    else if (p === "bless") hands = [arm(c, k, L, 0.35, 0.55, skin, lw), arm(c, k, R, 2.2 + sw, 0.55, skin, lw)];
    else if (p === "chin") { hands = [arm(c, k, L, -0.9, 0.45, skin, lw), arm(c, k, R, -2.45, 0.5, skin, lw)]; }
    else if (p === "carry") hands = [arm(c, k, L, 0.9, 0.55, skin, lw), arm(c, k, R, 2.55, 0.8, skin, lw)];
    else if (p === "read" || p === "hold") hands = [arm(c, k, L, -0.7, 0.5, skin, lw), arm(c, k, R, -0.7, 0.5, skin, lw)];
    else if (p === "fly") hands = [arm(c, k, L, 0.6, 0.55, skin, lw), arm(c, k, R, 2.9, 0.62, skin, lw)];
    else hands = [arm(c, k, L, 0.3 + sw, 0.58, skin, lw), arm(c, k, R, 0.3 - sw, 0.58, skin, lw)];
    if (k.gada && o.gada !== false && p !== "namaste" && p !== "lift" && p !== "carry" && p !== "chin" && p !== "read" && p !== "hold") gada(c, hands[1][0] + 0.05, hands[1][1] + 0.55, 0.85, lw);
    if (k.stick) { c.beginPath(); c.moveTo(hands[1][0] + 0.05, hands[1][1] - 0.2); c.lineTo(hands[1][0] + 0.12, 0); c.lineWidth = 0.09; c.strokeStyle = "#8a5a2a"; c.stroke(); }
    if (k.bow && o.bow !== false) { c.beginPath(); c.arc(hands[0][0] - 0.35, hands[0][1] - 0.35, 0.85, -1.2, 1.2); c.lineWidth = 0.09; c.strokeStyle = INK; c.stroke(); c.lineWidth = 0.05; c.strokeStyle = "#a8682a"; c.stroke(); c.beginPath(); c.moveTo(hands[0][0] - 0.35 + Math.cos(-1.2) * 0.85, hands[0][1] - 0.35 + Math.sin(-1.2) * 0.85); c.lineTo(hands[0][0] - 0.35 + Math.cos(1.2) * 0.85, hands[0][1] - 0.35 + Math.sin(1.2) * 0.85); c.lineWidth = 0.015; c.strokeStyle = "#fff"; c.stroke(); }
    if (p === "read") { c.beginPath(); c.rect(-0.36, -1.42, 0.72, 0.36); outlineFill(c, "#c8302a", lw); c.fillStyle = "#fff4d8"; c.fillRect(-0.32, -1.4, 0.3, 0.3); c.fillRect(0.02, -1.4, 0.3, 0.3); }
    if (k.muffler) { c.beginPath(); c.ellipse(0, -1.86, 0.36, 0.09, 0, 0, 7); outlineFill(c, k.muffler, lw); c.beginPath(); c.moveTo(0.14, -1.84); c.lineTo(0.3, -1.36); c.lineTo(0.16, -1.34); c.lineTo(0.04, -1.82); c.closePath(); outlineFill(c, k.muffler, lw * 0.8);
      c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 0.03; for (const y of [-1.5, -1.42]) { c.beginPath(); c.moveTo(0.1, y); c.lineTo(0.26, y); c.stroke(); } }
    head(c, k, kind, o, lw);
    if (k.stubble) { c.save(); c.translate((o.look || 0) * 0.07, 0); c.fillStyle = "rgba(30,15,10,0.35)"; for (let i = 0; i < 26; i++) { const a = Math.PI * (0.12 + 0.76 * ((i * 0.618) % 1)), r = 0.36 + (i % 3) * 0.035; c.beginPath(); c.arc(Math.cos(a) * r, -2.22 + Math.sin(a) * r * 0.95, 0.014, 0, 7); c.fill(); } c.restore(); }
    if (k.glasses) { c.save(); c.translate((o.look || 0) * 0.07, 0); c.strokeStyle = INK; c.lineWidth = 0.035; for (const e of [-1, 1]) { c.beginPath(); c.arc(e * 0.19, -2.3, 0.15, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(-0.04, -2.3); c.lineTo(0.04, -2.3); c.stroke(); c.restore(); }
    c.restore();
    if (o.hands) o.hands(hands.map(([hx, hy]) => [x + hx * sc * (o.flip ? -1 : 1), y + (hy - bob - LEG) * sc]));
    return { headY: y - (2.25 + LEG) * sc, headR: (k.crown === "tall" ? 0.55 : 0.5) * sc, topY: y - ((k.crown === "tall" ? 3.9 : 2.9) + LEG) * sc }; }
  window.CUT = { draw, KINDS, INK, P, gada };
})();

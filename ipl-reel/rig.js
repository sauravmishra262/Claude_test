// Shared drawing kit (character rig, props, mascot, sets) – extracted from reel2.html

// ---------------------------------------------------------------------------
// "How IPL teams make money" – character-driven 2D explainer reel (1080x1920)
// render(t) draws the frame at t seconds. Timings follow the voiceover in VO.
// ---------------------------------------------------------------------------
const W = 1080, H = 1920, GY = 1420;            // GY = floor line of every set
const cv = document.getElementById('c'); let ctx = cv.getContext('2d');
let SHOW_SAFE = false;
const OUT = '#2A1640', YEL = '#FFD23F', TEAL = '#16B5A8', TEAL_D = '#0E7C73', PURP = '#8C5BE8', PINK = '#FF4F8B', GREEN = '#2FA866';
const FONT = `'Baloo', 'Noto Color Emoji', sans-serif`;

// voiceover timeline (from vo.py -> out/vo/timeline.json)
let VO = { total: 47.17, lines: [
  { id: 'hook1', start: 0.35, dur: 4.46 }, { id: 'hook2', start: 4.96, dur: 2.08 }, { id: 'tv1', start: 7.40, dur: 1.63 },
  { id: 'tv2', start: 9.12, dur: 5.08 }, { id: 'tv3', start: 14.33, dur: 3.59 }, { id: 'sp1', start: 18.21, dur: 4.24 },
  { id: 'tk1', start: 22.75, dur: 5.54 }, { id: 'mr1', start: 28.60, dur: 4.21 }, { id: 'win1', start: 33.11, dur: 3.32 },
  { id: 'win2', start: 36.58, dur: 5.27 }, { id: 'out1', start: 42.15, dur: 2.85 }, { id: 'out2', start: 45.12, dur: 1.45 }] };
// on-screen captions per VO line: [text, fraction of the line where this page starts]. *word* = yellow
const CAPS = {
  hook1: [['IPL teams spend up to *₹120 Cr*', 0], ['on *players*, every season 💸', 0.66]],
  hook2: [['So how do the owners still make *crazy money?* 🤔', 0]],
  tv1: [['Secret #1: *TV rights* 📺', 0]],
  tv2: [['Broadcasters paid BCCI *₹48,390 Cr*', 0], ['for *5 years* of IPL (2023–27)', 0.6]],
  tv3: [['*Half* of it goes to all *10 teams*', 0], ["That's their *biggest income!*", 0.58]],
  sp1: [['Secret #2: *Sponsors* 🤝', 0], ['Every inch of the jersey is *rented to brands*', 0.32]],
  tk1: [['Secret #3: *Tickets* 🎟️', 0], ['*7 packed* home games…', 0.24], ['and the home team keeps *most of the gate money*', 0.47]],
  mr1: [['Secret #4: *Merch* 🧢', 0], ['Fans happily pay for *jerseys, caps & flags*', 0.3]],
  win1: [['Secret #5: *Winning* 🏆', 0], ['Champions take home *₹20 Cr*', 0.48]],
  win2: [['Team values keep *exploding* 🚀', 0], ['Gujarat Titans was bought for *₹5,625 Cr* in 2021', 0.4]],
  out1: [["IPL isn't just cricket…", 0], ["It's a *money machine!* 💰", 0.52]],
  out2: [['*Follow* for more money secrets! 👉', 0]],
};
const L = id => VO.lines.find(l => l.id === id);
const P = (id, f = 0) => { const l = L(id); return l.start + l.dur * f; };   // time at fraction f of a VO line

// ---------- maths ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, a, d) => clamp((t - a) / d);
const eOut = t => 1 - Math.pow(1 - clamp(t), 3);
const eIn = t => Math.pow(clamp(t), 3);
const eIO = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eBack = t => { t = clamp(t); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const eEl = t => { t = clamp(t); if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1; };
const qb = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
const wave = (t, f = 1, p = 0) => Math.sin(t * f * Math.PI * 2 + p);
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; }
const RND = mulberry32(5);
const COINS = [...Array(40)].map(() => ({ x: RND(), d: RND(), v: RND(), s: RND(), w: RND() }));
const CONF = [...Array(110)].map(() => ({ vx: (RND() - .5) * 1500, vy: -700 - RND() * 1100, c: ['#FF4F8B', '#FFD23F', '#16B5A8', '#8C5BE8', '#FF8A3D', '#fff'][Math.floor(RND() * 6)], r: RND() * 6, w: (RND() - .5) * 14, sz: 12 + RND() * 12 }));

// ---------- primitives ----------
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function ol(w = 5) { ctx.lineWidth = w; ctx.strokeStyle = OUT; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; }
function fo(col, w = 5) { ctx.fillStyle = col; ctx.fill(); if (w) { ol(w); ctx.stroke(); } }
function at(x, y, s, r, fn, a = 1) { if (s <= 0.001 || a <= 0.001) return; ctx.save(); ctx.translate(x, y); if (r) ctx.rotate(r); ctx.scale(s, s); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function star(x, y, r, n = 5) { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); }
function T(s, x, y, o = {}) {           // plain text
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1); ctx.translate(x, y); if (o.r) ctx.rotate(o.r);
  ctx.font = `${o.w || 800} ${o.size || 40}px ${FONT}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = (o.ls || 0) + 'px';
  let sc = o.s ?? 1; if (o.maxW) { const m = ctx.measureText(s).width; if (m > o.maxW) sc *= o.maxW / m; } ctx.scale(sc, sc);
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.sw || 10; ctx.strokeStyle = o.stroke; ctx.strokeText(s, 0, 3); }
  ctx.fillStyle = o.col || '#fff'; ctx.fillText(s, 0, 3); ctx.restore();
}
function coin(x, y, r, spin = 0, a = 1) {
  if (a <= 0) return; const sx = Math.cos(spin); ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a; ctx.scale(Math.max(Math.abs(sx), .12), 1);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); fo('#F4B41A', Math.max(2, r * .14));
  ctx.beginPath(); ctx.arc(0, -r * .08, r * .72, 0, 7); ctx.fillStyle = '#FFD84D'; ctx.fill();
  ctx.fillStyle = '#C07A06'; ctx.font = `800 ${r * 1.1}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₹', 0, r * .02);
  ctx.restore();
}
function note(x, y, w, rot, a = 1) {
  if (a <= 0) return; const h = w * .5; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
  rr(-w / 2, -h / 2, w, h, 6); fo('#3DBE73', 4);
  ctx.beginPath(); ctx.arc(0, 0, h * .27, 0, 7); ctx.fillStyle = '#A8F0C4'; ctx.fill();
  ctx.fillStyle = '#1D7A45'; ctx.font = `800 ${h * .36}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₹', 0, 2);
  ctx.restore();
}
function chip(x, y, text, p, bg = GREEN, fg = '#fff', size = 36, rot = 0) {   // ref-style rounded pill
  if (p <= 0) return; const s = eBack(p);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= clamp(p * 4);
  ctx.font = `800 ${size}px ${FONT}`; const w = ctx.measureText(text).width + size * 1.3, h = size * 1.7;
  rr(-w / 2, -h / 2 + 5, w, h, h / 2); ctx.fillStyle = 'rgba(42,22,64,0.35)'; ctx.fill();
  rr(-w / 2, -h / 2, w, h, h / 2); fo(bg, 5);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3);
  ctx.restore();
}
function sparkle(x, y, t, t0, col = '#fff', len = 50, n = 8) {
  const p = t - t0; if (p < 0 || p > .4) return; const q = eOut(p / .4);
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 7 * (1 - q); ctx.globalAlpha *= 1 - q;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r0 = len * .5 + q * len; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * (r0 + len * .45 * (1 - q)), y + Math.sin(a) * (r0 + len * .45 * (1 - q))); ctx.stroke(); }
  ctx.restore();
}
function coinArc(t, t0, n, from, to, dur = .55, gapT = .07, r = 20, lift = 160) {
  for (let i = 0; i < n; i++) { const p = prog(t, t0 + i * gapT, dur); if (p <= 0 || p >= 1) continue; const q = eIO(p);
    coin(qb(from[0], (from[0] + to[0]) / 2, to[0], q), qb(from[1], Math.min(from[1], to[1]) - lift, to[1], q), r, p * 9 + i); }
}

// =================== CHARACTER RIG ===================
// person(x, y=feet, scale, opts, t). Arm angles: 0 = hanging down, +PI/2 = pointing screen-right, PI = up.
function person(x, y, s, o, t) {
  o = { skin: '#C98B5E', hair: '#22161C', hairStyle: 'short', top: 'shirt', topCol: '#3D7BD9', trim: YEL, pants: '#2C3E7A', shoes: '#3A2A22',
    armL: [-.18, -.08], armR: [.18, .08], mouth: 'smile', brow: 0, look: [0, 0], ph: 0, tilt: 0, ...o };
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bob = (o.bob ?? 1) * Math.sin(t * 3.4 + o.ph) * 3 - (o.jump || 0) - (o.walk ? Math.abs(Math.sin(t * 9)) * 8 : 0);
  const hipY = o.sit ? -118 : -168, sh = hipY - 150;
  if (!o.noLegs) {
    if (!o.sit) {
      ctx.save(); ctx.translate(0, -(o.jump || 0));
      for (const sx of [-1, 1]) { const a = o.walk ? Math.sin(t * 9 + (sx < 0 ? 0 : Math.PI)) * .42 : (o.legSpread || 0) * sx; ctx.save(); ctx.translate(sx * 28, hipY + 8); ctx.rotate(a); const len = -hipY - 24; rr(-22, -10, 44, len + 10, 14); fo(o.pants); ctx.beginPath(); ctx.ellipse(sx * 4, len + 2, 31, 15, 0, 0, 7); fo(o.shoes); ctx.restore(); }
      ctx.restore();
    } else {
      for (const sx of [-1, 1]) { rr(sx < 0 ? -48 : 8, hipY + 26, 40, -hipY - 40, 12); fo(o.pants); }
      rr(-60, hipY - 10, 120, 54, 24); fo(o.pants);
      for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 30, -11, 29, 14, 0, 0, 7); fo(o.shoes); }
    }
  }
  ctx.translate(0, bob);
  // neck
  rr(-15, sh - 30, 30, 40, 8); fo(o.skin, 5);
  // torso
  ctx.beginPath(); ctx.moveTo(-64, sh + 20); ctx.quadraticCurveTo(-64, sh, -42, sh - 3); ctx.lineTo(42, sh - 3); ctx.quadraticCurveTo(64, sh, 64, sh + 20);
  ctx.lineTo(58, hipY + 14); ctx.quadraticCurveTo(0, hipY + 24, -58, hipY + 14); ctx.closePath(); fo(o.topCol);
  torsoDetail(o, sh, hipY, t);
  // head
  const hy = sh - 84;
  const drawHead = () => { ctx.save(); ctx.translate(0, hy + 40); ctx.rotate(o.tilt); ctx.translate(0, -40); head(o, t); ctx.restore(); };
  if (!o.headLast) drawHead();
  // arms
  for (const side of [-1, 1]) {
    const [a1, a2] = side < 0 ? o.armL : o.armR; const sx = side * 58, sy = sh + 18;
    const ex = sx + Math.sin(a1) * 80, ey = sy + Math.cos(a1) * 80, hx = ex + Math.sin(a2) * 74, hy2 = ey + Math.cos(a2) * 74;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy2);
    ctx.strokeStyle = OUT; ctx.lineWidth = 38; ctx.stroke(); ctx.strokeStyle = o.longSleeve ? o.topCol : o.skin; ctx.lineWidth = 28; ctx.stroke();
    if (!o.longSleeve) { const mx = sx + Math.sin(a1) * 44, my = sy + Math.cos(a1) * 44; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(mx, my); ctx.strokeStyle = OUT; ctx.lineWidth = 44; ctx.stroke(); ctx.strokeStyle = o.sleeveCol || o.topCol; ctx.lineWidth = 34; ctx.stroke(); if (o.top === 'jersey') { ctx.strokeStyle = o.trim; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(mx - Math.cos(a1) * 15, my + Math.sin(a1) * 15); ctx.lineTo(mx + Math.cos(a1) * 15, my - Math.sin(a1) * 15); ctx.stroke(); } }
    const item = side < 0 ? o.itemL : o.itemR;
    if (item) { ctx.save(); ctx.translate(hx, hy2); item(a2, t); ctx.restore(); }
    ctx.beginPath(); ctx.arc(hx, hy2, 17, 0, 7); fo(o.skin, 5);
    if (o.logoSleeve && o.logoSleeve[side < 0 ? 0 : 1] > 0) { const p = o.logoSleeve[side < 0 ? 0 : 1]; const mx = sx + Math.sin(a1) * 26, my = sy + Math.cos(a1) * 26; at(mx, my, eBack(p), -a1, () => { rr(-15, -11, 30, 22, 5); fo('#fff', 3); T('AD', 0, 0, { size: 15, col: PINK }); }); }
  }
  if (o.headLast) drawHead();
  ctx.restore();
}
function torsoDetail(o, sh, hipY, t) {
  if (o.top === 'suit') {
    ctx.beginPath(); ctx.moveTo(-26, sh - 3); ctx.lineTo(26, sh - 3); ctx.lineTo(0, sh + 78); ctx.closePath(); fo('#F4F1EA', 4);
    ctx.beginPath(); ctx.moveTo(-7, sh + 4); ctx.lineTo(7, sh + 4); ctx.lineTo(10, sh + 62); ctx.lineTo(0, sh + 74); ctx.lineTo(-10, sh + 62); ctx.closePath(); fo(o.trim, 3.5);
    ol(4); ctx.beginPath(); ctx.moveTo(-26, sh - 3); ctx.lineTo(-6, sh + 82); ctx.moveTo(26, sh - 3); ctx.lineTo(6, sh + 82); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, sh + 82); ctx.lineTo(0, hipY + 18); ctx.stroke();
    for (const by of [sh + 100, sh + 128]) { ctx.beginPath(); ctx.arc(-10, by, 4.5, 0, 7); ctx.fillStyle = OUT; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(28, sh + 40); ctx.lineTo(48, sh + 40); ctx.lineTo(44, sh + 30); ctx.lineTo(32, sh + 28); ctx.closePath(); fo(o.trim, 3);
  } else if (o.top === 'jersey') {
    ctx.strokeStyle = o.trim; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-22, sh - 1); ctx.lineTo(0, sh + 26); ctx.lineTo(22, sh - 1); ctx.stroke();
    ctx.fillStyle = hexA(o.trim, .9); ctx.fillRect(-58, sh + 40, 9, hipY - sh - 30); ctx.fillRect(49, sh + 40, 9, hipY - sh - 30);
    ctx.beginPath(); ctx.moveTo(-64, sh + 20); ctx.quadraticCurveTo(-64, sh, -42, sh - 3); ctx.lineTo(42, sh - 3); ctx.quadraticCurveTo(64, sh, 64, sh + 20); ctx.lineTo(58, hipY + 14); ctx.quadraticCurveTo(0, hipY + 24, -58, hipY + 14); ctx.closePath(); ol(5); ctx.stroke();
    if (o.chestLogo > 0) at(0, sh + 72, eBack(o.chestLogo), 0, () => { rr(-46, -20, 92, 40, 9); fo('#fff', 4); T('BRAND', 0, 0, { size: 25, col: PINK }); });
    else if (o.num) T(o.num, 0, sh + 78, { size: 46, col: o.trim, stroke: OUT, sw: 6 });
  } else if (o.top === 'shirt') {
    ctx.beginPath(); ctx.moveTo(-26, sh - 4); ctx.lineTo(0, sh + 16); ctx.lineTo(-6, sh + 30); ctx.lineTo(-30, sh + 12); ctx.closePath(); fo(o.collar || '#EAF2FF', 4);
    ctx.beginPath(); ctx.moveTo(26, sh - 4); ctx.lineTo(0, sh + 16); ctx.lineTo(6, sh + 30); ctx.lineTo(30, sh + 12); ctx.closePath(); fo(o.collar || '#EAF2FF', 4);
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, sh + 40 + i * 28, 4, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
    rr(22, sh + 40, 26, 26, 4); ol(3.5); ctx.stroke();
  } else if (o.top === 'tee') {
    ctx.beginPath(); ctx.arc(0, sh - 6, 24, .15 * Math.PI, .85 * Math.PI); ol(5); ctx.stroke();
    if (o.teeArt) T(o.teeArt, 0, sh + 70, { size: 34, col: hexA('#ffffff', .85) });
  } else if (o.top === 'kurta') {
    ctx.beginPath(); ctx.moveTo(0, sh); ctx.lineTo(0, sh + 70); ol(4); ctx.stroke();
    ctx.lineWidth = 16; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(-40, sh - 2); ctx.lineTo(40, hipY + 5); ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#FF8A3D'; ctx.stroke();
  }
}
function head(o, t) {
  const blink = ((t + o.ph * 1.7) % 3.3) < .12;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 60, 6, 13, 18, 0, 0, 7); fo(o.skin); }
  ctx.beginPath(); ctx.ellipse(0, 0, 61, 69, 0, 0, 7); fo(o.skin);
  hair(o);
  // blush
  ctx.fillStyle = 'rgba(255,110,120,0.35)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 36, 22, 12, 7, 0, 0, 7); ctx.fill(); }
  if (o.facepaint) for (const sx of [-1, 1]) { ctx.lineCap = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = TEAL; ctx.beginPath(); ctx.moveTo(sx * 30, 10); ctx.lineTo(sx * 46, 18); ctx.stroke(); ctx.strokeStyle = YEL; ctx.beginPath(); ctx.moveTo(sx * 30, 21); ctx.lineTo(sx * 46, 29); ctx.stroke(); }
  // eyes
  const [lx, ly] = o.look;
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(sx * 22, -4, 13, blink ? 2 : 15, 0, 0, 7); fo('#fff', 4);
    if (!blink) { ctx.beginPath(); ctx.arc(sx * 22 + lx * 5, -2 + ly * 5, 6.5, 0, 7); ctx.fillStyle = OUT; ctx.fill(); ctx.beginPath(); ctx.arc(sx * 22 + lx * 5 + 2, -5 + ly * 5, 2.2, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
    if (o.glasses) { ctx.beginPath(); ctx.arc(sx * 22, -4, 19, 0, 7); ol(4); ctx.stroke(); }
  }
  if (o.glasses) { ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(4, -6); ol(4); ctx.stroke(); }
  // brows
  ol(5); const b = o.brow;
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    if (b < 0) { ctx.moveTo(sx * 10, -34); ctx.lineTo(sx * 33, -25); }          // worried
    else if (b > 0) { ctx.moveTo(sx * 10, -34 - 6 * b); ctx.quadraticCurveTo(sx * 22, -40 - 6 * b, sx * 34, -33 - 6 * b); } // raised
    else { ctx.moveTo(sx * 10, -27); ctx.lineTo(sx * 34, -29); }
    ctx.stroke();
  }
  // nose
  ctx.beginPath(); ctx.moveTo(-3, 6); ctx.quadraticCurveTo(-8, 16, 2, 17); ol(4); ctx.stroke();
  if (o.mustache) { ctx.beginPath(); ctx.moveTo(-24, 28); ctx.quadraticCurveTo(-12, 16, 0, 22); ctx.quadraticCurveTo(12, 16, 24, 28); ctx.quadraticCurveTo(10, 26, 0, 27); ctx.quadraticCurveTo(-10, 26, -24, 28); fo(o.mustacheCol || o.hair, 3); }
  // mouth
  const m = o.mouth, my = 36;
  if (m === 'smile') { ctx.beginPath(); ctx.arc(0, my - 14, 17, .18 * Math.PI, .82 * Math.PI); ol(5); ctx.stroke(); }
  else if (m === 'grin' || m === 'open') {
    ctx.beginPath(); ctx.moveTo(-22, my - 6); ctx.quadraticCurveTo(0, my - 2, 22, my - 6); ctx.quadraticCurveTo(20, my + (m === 'open' ? 26 : 18), 0, my + (m === 'open' ? 28 : 20)); ctx.quadraticCurveTo(-20, my + (m === 'open' ? 26 : 18), -22, my - 6); fo('#7A1E35', 4);
    ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-22, my - 8, 44, 8); ctx.fillStyle = '#FF7A8A'; ctx.beginPath(); ctx.ellipse(0, my + 20, 12, 7, 0, 0, 7); ctx.fill(); ctx.restore();
  } else if (m === 'o') { ctx.beginPath(); ctx.ellipse(0, my, 9, 12, 0, 0, 7); fo('#7A1E35', 4); }
  else if (m === 'worried') { ctx.beginPath(); ctx.moveTo(-16, my + 2); ctx.quadraticCurveTo(-8, my - 6, 0, my + 1); ctx.quadraticCurveTo(8, my + 7, 16, my - 1); ol(5); ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.arc(0, my + 14, 15, 1.2 * Math.PI, 1.8 * Math.PI); ol(5); ctx.stroke(); }
  if (o.sweat) { ctx.beginPath(); ctx.moveTo(58, -40); ctx.quadraticCurveTo(70, -20, 62, -14); ctx.quadraticCurveTo(50, -16, 58, -40); fo('#8FD3FF', 3); }
  if (o.cap > 0) at(0, -40, eBack(o.cap), 0, () => cap());
}
function hair(o) {
  const c = o.hair; ctx.beginPath();
  if (o.hairStyle === 'short') {
    ctx.moveTo(-62, 0); ctx.bezierCurveTo(-74, -70, -30, -96, 10, -88); ctx.bezierCurveTo(56, -84, 76, -48, 62, 0);
    ctx.quadraticCurveTo(56, -36, 30, -44); ctx.quadraticCurveTo(0, -30, -26, -50); ctx.quadraticCurveTo(-46, -34, -62, 0);
  } else if (o.hairStyle === 'side') {   // neat side parting
    ctx.moveTo(-62, -2); ctx.bezierCurveTo(-72, -78, -10, -100, 30, -84); ctx.bezierCurveTo(66, -72, 72, -36, 62, -2);
    ctx.quadraticCurveTo(58, -40, 40, -48); ctx.quadraticCurveTo(-6, -58, -30, -44); ctx.quadraticCurveTo(-52, -36, -62, -2);
  } else if (o.hairStyle === 'spiky') {
    ctx.moveTo(-62, 0); ctx.lineTo(-66, -52); ctx.lineTo(-48, -60); ctx.lineTo(-44, -88); ctx.lineTo(-20, -76); ctx.lineTo(-6, -102); ctx.lineTo(12, -80); ctx.lineTo(34, -96); ctx.lineTo(42, -70); ctx.lineTo(66, -70); ctx.lineTo(62, 0);
    ctx.quadraticCurveTo(54, -38, 30, -44); ctx.quadraticCurveTo(0, -34, -28, -48); ctx.quadraticCurveTo(-48, -34, -62, 0);
  } else if (o.hairStyle === 'bald') {
    ctx.moveTo(-63, 10); ctx.quadraticCurveTo(-70, -30, -50, -48); ctx.quadraticCurveTo(-56, -20, -52, 10); ctx.closePath();
    ctx.moveTo(63, 10); ctx.quadraticCurveTo(70, -30, 50, -48); ctx.quadraticCurveTo(56, -20, 52, 10); ctx.closePath();
  } else if (o.hairStyle === 'bun') {
    ctx.arc(0, -82, 24, 0, 7); ctx.moveTo(-62, 4); ctx.bezierCurveTo(-74, -70, -30, -92, 0, -86); ctx.bezierCurveTo(30, -92, 74, -70, 62, 4);
    ctx.quadraticCurveTo(50, -40, 0, -46); ctx.quadraticCurveTo(-50, -40, -62, 4);
  }
  fo(c, 5);
  if (o.tilak) { ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(0, -30); ctx.strokeStyle = '#E2312F'; ctx.lineWidth = 5; ctx.stroke(); }
}
function cap() {
  ctx.beginPath(); ctx.moveTo(-64, 0); ctx.bezierCurveTo(-64, -62, 64, -62, 64, 0); ctx.closePath(); fo(TEAL, 5);
  ctx.beginPath(); ctx.ellipse(0, 2, 74, 14, 0, 0, Math.PI); fo(TEAL_D, 5);
  ctx.fillStyle = YEL; star(0, -26, 14); ctx.fill(); ol(3); ctx.stroke();
}

// ---------- props (drawn in hand space) ----------
const paddle = (txt = '07') => () => { ctx.save(); ctx.rotate(Math.PI + .1); rr(-6, -10, 12, 80, 5); fo('#A86A3B', 4); ctx.beginPath(); ctx.arc(0, 100, 42, 0, 7); fo('#fff', 5); ctx.rotate(Math.PI); T(txt, 0, -100, { size: 42, col: TEAL_D }); ctx.restore(); };
const phoneItem = () => () => { ctx.save(); ctx.rotate(-.3); rr(-22, -48, 44, 76, 9); fo('#2B2440', 4); rr(-16, -40, 32, 56, 4); ctx.fillStyle = '#7FE0D6'; ctx.fill(); ctx.restore(); };
const cashItem = () => (a, t) => { note(10, -26, 80, -.5 + Math.sin(t * 8) * .1); note(16, -32, 80, -.3 + Math.sin(t * 8 + 1) * .1); };
const ticketItem = () => () => { ctx.save(); ctx.rotate(-.4); rr(-10, -60, 70, 40, 6); fo(YEL, 4); T('TICKET', 25, -40, { size: 15, col: OUT }); ctx.restore(); };
const flagItem = (t) => () => { ctx.save(); ctx.translate(0, 0); ol(5); ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -150); ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.stroke(); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); for (let i = 0; i <= 12; i++) ctx.lineTo(i * 8, -150 + Math.sin(t * 8 - i * .5) * 6 * i / 12); for (let i = 12; i >= 0; i--) ctx.lineTo(i * 8, -90 + Math.sin(t * 8 - i * .5) * 6 * i / 12); ctx.closePath(); fo(TEAL, 4);
  ctx.fillStyle = YEL; star(48, -120 + Math.sin(t * 8 - 3) * 3, 14); ctx.fill(); ctx.restore(); };
const batItem = (logo) => () => { ctx.save(); ctx.rotate(-.25); rr(-6, -60, 12, 60, 5); fo('#2B2440', 4); ctx.beginPath(); ctx.moveTo(-14, -60); ctx.lineTo(14, -60); ctx.lineTo(16, -230); ctx.quadraticCurveTo(0, -240, -16, -230); ctx.closePath(); fo('#EBCB8B', 4);
  if (logo > 0) at(0, -150, eBack(logo), -Math.PI / 2, () => { rr(-34, -11, 68, 22, 5); fo('#fff', 3); T('BAT CO.', 0, 0, { size: 14, col: '#E2312F' }); }); ctx.restore(); };
const helmetItem = (logo) => () => { ctx.save(); ctx.translate(-6, -30); ctx.beginPath(); ctx.arc(0, 0, 44, Math.PI, 0); ctx.lineTo(44, 10); ctx.lineTo(-44, 10); ctx.closePath(); fo(TEAL_D, 5);
  ol(4); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-30, 18 + i * 10); ctx.lineTo(30, 18 + i * 10); ctx.stroke(); }
  if (logo > 0) at(0, -18, eBack(logo), 0, () => { rr(-30, -11, 60, 22, 5); fo('#fff', 3); T('LOGO', 0, 0, { size: 15, col: '#3D7BD9' }); }); ctx.restore(); };
const trophyItem = () => () => trophy(0, -60, 1.25);
const remoteItem = () => () => { ctx.save(); ctx.rotate(.5); rr(-9, -40, 18, 46, 5); fo('#2B2440', 3); ctx.beginPath(); ctx.arc(0, -30, 4, 0, 7); ctx.fillStyle = '#FF4F4F'; ctx.fill(); ctx.restore(); };
const popcornItem = () => () => { ctx.save(); ctx.translate(0, -30); ctx.fillStyle = '#FFF4D6'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-18 + i * 7, -28 + (i % 2) * 6, 11, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.moveTo(-28, -24); ctx.lineTo(28, -24); ctx.lineTo(20, 26); ctx.lineTo(-20, 26); ctx.closePath(); fo('#E2312F', 4); ctx.fillStyle = '#fff'; ctx.fillRect(-8, -22, 8, 46); ctx.restore(); };
function trophy(x, y, s) {
  at(x, y, s, 0, () => {
    ol(7); ctx.strokeStyle = OUT; ctx.lineWidth = 13; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 36, -26, 17, sx < 0 ? Math.PI * .5 : -Math.PI * .5, sx < 0 ? Math.PI * 1.5 : Math.PI * .5); ctx.stroke(); }
    ctx.strokeStyle = '#E8A817'; ctx.lineWidth = 7; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 36, -26, 17, sx < 0 ? Math.PI * .5 : -Math.PI * .5, sx < 0 ? Math.PI * 1.5 : Math.PI * .5); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-38, -50); ctx.lineTo(38, -50); ctx.quadraticCurveTo(38, 8, 0, 14); ctx.quadraticCurveTo(-38, 8, -38, -50); fo('#FFC93C', 5);
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-16, -22, 7, 20, .1, 0, 7); ctx.fill();
    rr(-7, 12, 14, 18, 3); fo('#E8A817', 4); rr(-28, 28, 56, 20, 5); fo('#7A4A22', 4);
    ctx.fillStyle = '#fff'; star(10, -26, 10); ctx.fill();
  });
}

// ---------- mascot: the team's money bag ----------
function moneyBag(x, y, s, fat, t, mood = 'happy', ph = 0, col = ['#A57BFF', '#7445D8', '#B693FF'], tag = 'TEAM') {
  const sq = 1 + .035 * Math.sin(t * 5 + ph);
  ctx.save(); ctx.translate(x, y); ctx.scale(s / sq * (0.8 + .2 * fat), s * sq);
  const w = 64 + 50 * fat;
  ctx.fillStyle = 'rgba(42,22,64,.22)'; ctx.beginPath(); ctx.ellipse(0, 4, w + 10, 16, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-28, -150); ctx.bezierCurveTo(-40, -120, -w - 14, -110, -w, -48); ctx.bezierCurveTo(-w + 6, -4, -40, 0, 0, 0); ctx.bezierCurveTo(40, 0, w - 6, -4, w, -48); ctx.bezierCurveTo(w + 14, -110, 40, -120, 28, -150); ctx.closePath();
  const g = ctx.createLinearGradient(0, -150, 0, 0); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); fo(g, 6);
  ctx.beginPath(); ctx.moveTo(-28, -148); ctx.lineTo(-52, -192); ctx.quadraticCurveTo(-30, -176, -16, -178); ctx.lineTo(0, -202); ctx.lineTo(16, -178); ctx.quadraticCurveTo(30, -176, 52, -192); ctx.lineTo(28, -148); ctx.closePath(); fo(col[2], 5);
  rr(-36, -160, 72, 18, 9); fo(YEL, 4);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(-w * .55, -80, 10, 26, .3, 0, 7); ctx.fill();
  // face
  const bl = ((t + ph) % 2.9) < .12;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 24, -98, 11, bl ? 2 : 13, 0, 0, 7); fo('#fff', 4); if (!bl) { ctx.beginPath(); ctx.arc(sx * 24 + 2, -96, 5.5, 0, 7); ctx.fillStyle = OUT; ctx.fill(); } }
  ctx.fillStyle = 'rgba(255,120,170,.5)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 44, -80, 10, 6, 0, 0, 7); ctx.fill(); }
  if (mood === 'happy') { ctx.beginPath(); ctx.arc(0, -88, 13, .15 * Math.PI, .85 * Math.PI); ol(5); ctx.stroke(); }
  else if (mood === 'wow') { ctx.beginPath(); ctx.ellipse(0, -76, 9, 11, 0, 0, 7); fo('#7A1E35', 4); }
  else { ctx.beginPath(); ctx.arc(0, -66, 12, 1.2 * Math.PI, 1.8 * Math.PI); ol(5); ctx.stroke(); ctx.beginPath(); ctx.moveTo(w * .6, -120); ctx.quadraticCurveTo(w * .6 + 12, -100, w * .6 + 4, -94); ctx.quadraticCurveTo(w * .6 - 8, -96, w * .6, -120); fo('#8FD3FF', 3); }
  T('₹', 0, -36, { size: 58, col: YEL, stroke: OUT, sw: 8 });
  ctx.restore();
  if (tag) at(x + 40 * s, y - 158 * s, s, .25 + Math.sin(t * 3 + ph) * .08, () => { ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(10, 14); ol(3); ctx.stroke(); rr(2, 10, 62, 28, 6); fo('#fff', 4); T(tag, 33, 25, { size: 19, col: PURP }); });
}

// =================== SETS / BACKGROUNDS ===================
function room(w1, w2, f1, f2) {
  let g = ctx.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, w1); g.addColorStop(1, w2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, GY);
  g = ctx.createLinearGradient(0, GY, 0, H); g.addColorStop(0, f1); g.addColorStop(1, f2); ctx.fillStyle = g; ctx.fillRect(0, GY, W, H - GY);
  ctx.fillStyle = 'rgba(42,22,64,.35)'; ctx.fillRect(0, GY - 4, W, 8);
}
function glow(x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hexA(col, a)); g.addColorStop(1, hexA(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
function vignette() { const g = ctx.createRadialGradient(540, 1000, 420, 540, 1000, 1150); g.addColorStop(0, 'rgba(20,8,30,0)'); g.addColorStop(1, 'rgba(20,8,30,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function windowFrame(x, y, w, h, sky = ['#BFE6FF', '#E8F6FF'], city = false) {
  rr(x - 12, y - 12, w + 24, h + 24, 10); fo('#C98A50', 5);
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); rr(x, y, w, h, 4); fo(g, 4);
  if (city) { ctx.save(); rr(x, y, w, h, 4); ctx.clip(); const r = mulberry32(9); let bx = x; while (bx < x + w) { const bw = 30 + r() * 40, bh = 40 + r() * h * .7; ctx.fillStyle = r() > .5 ? '#7E8FC4' : '#94A6D8'; ctx.fillRect(bx, y + h - bh, bw - 4, bh); ctx.fillStyle = 'rgba(255,240,180,.8)'; for (let wy = y + h - bh + 10; wy < y + h - 10; wy += 18) for (let wx = bx + 6; wx < bx + bw - 12; wx += 12) if (r() > .4) ctx.fillRect(wx, wy, 5, 8); bx += bw; } ctx.restore(); }
  ol(5); ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.strokeStyle = '#C98A50'; ctx.lineWidth = 12; ctx.stroke();
}
function plant(x, y, s = 1) { at(x, y, s, 0, () => { const lv = [[-.5, 70], [-.15, 90], [.2, 85], [.55, 68], [0, 60]]; for (const [a, l] of lv) { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, -60 - l * .3, 14, l * .55, 0, 0, 7); fo('#3FAE5A', 4); ctx.restore(); } ctx.beginPath(); ctx.moveTo(-30, -60); ctx.lineTo(30, -60); ctx.lineTo(22, 0); ctx.lineTo(-22, 0); ctx.closePath(); fo('#D9703F', 5); rr(-34, -68, 68, 14, 5); fo('#E68A55', 4); }); }
function sofa(x, y, w, col = '#2E9C8F') {
  rr(x, y - 230, w, 150, 30); fo(col, 5);
  rr(x + 30, y - 120, w - 60, 60, 14); fo('#38B3A4', 5);
  for (const ax of [x - 14, x + w - 46]) { rr(ax, y - 150, 60, 110, 22); fo('#2A8A7F', 5); }
  rr(x - 14, y - 60, w + 28, 40, 10); fo('#257C72', 5);
  for (const lx of [x + 10, x + w - 30]) { rr(lx, y - 22, 20, 22, 4); fo('#5A3A26', 4); }
}
function tvSet(x, y, w, h, t, on) {    // x,y = centre of screen
  rr(x - 60, y + h / 2 + 10, 120, GY - (y + h / 2 + 10) - 60, 6); fo('#8A5A3A', 5);
  rr(x - 150, GY - 70, 300, 70, 8); fo('#A86E45', 5);
  rr(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28, 16); fo('#2B2440', 5);
  ctx.save(); rr(x - w / 2, y - h / 2, w, h, 6); ctx.clip();
  if (on > 0) {
    ctx.fillStyle = '#2FA855'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
    ctx.fillStyle = '#3BBE63'; for (let i = 0; i < 8; i += 2) ctx.fillRect(x - w / 2 + i * w / 8, y - h / 2, w / 8, h);
    ctx.fillStyle = '#D9C38A'; ctx.beginPath(); ctx.moveTo(x - 18, y - h / 2 + 10); ctx.lineTo(x + 18, y - h / 2 + 10); ctx.lineTo(x + 34, y + h / 2); ctx.lineTo(x - 34, y + h / 2); ctx.closePath(); ctx.fill();
    // tiny batter swinging
    const sw = Math.sin(t * 4) * .8; ctx.save(); ctx.translate(x, y + 8); ctx.fillStyle = '#fff'; ctx.fillRect(-6, -10, 12, 26); ctx.beginPath(); ctx.arc(0, -16, 7, 0, 7); ctx.fillStyle = TEAL; ctx.fill(); ctx.rotate(sw); ctx.fillStyle = '#EBCB8B'; ctx.fillRect(2, -4, 5, 30); ctx.restore();
    ctx.fillStyle = 'rgba(20,10,40,.8)'; ctx.fillRect(x - w / 2, y + h / 2 - 34, w, 34); T('TEAM 186/4  ·  18.2 OV', x - w / 2 + 12, y + h / 2 - 17, { size: 20, align: 'left' });
    rr(x - w / 2 + 10, y - h / 2 + 10, 64, 26, 6); ctx.fillStyle = '#FF3B3B'; ctx.fill(); T('LIVE', x - w / 2 + 42, y - h / 2 + 23, { size: 18 });
    ctx.fillStyle = `rgba(255,255,255,${.6 * (1 - clamp(on * 3))})`; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  } else { ctx.fillStyle = '#1A1530'; ctx.fillRect(x - w / 2, y - h / 2, w, h); }
  ctx.restore();
}
function lockers(x0, n, y, w, h, col) { for (let i = 0; i < n; i++) { const x = x0 + i * w; rr(x, y, w - 8, h, 6); fo(col, 5); ol(4); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + 18, y + 24 + k * 12); ctx.lineTo(x + w - 26, y + 24 + k * 12); ctx.stroke(); } ctx.beginPath(); ctx.arc(x + w - 24, y + h / 2, 5, 0, 7); ctx.fillStyle = OUT; ctx.fill(); } }
function awning(x, y, w, cols = ['#E2312F', '#fff']) { const n = 8, sw = w / n; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(x + i * sw, y); ctx.lineTo(x + (i + 1) * sw, y); ctx.lineTo(x + (i + 1) * sw + 6, y + 80); ctx.quadraticCurveTo(x + i * sw + sw / 2 + 3, y + 104, x + i * sw - (i ? 0 : 6), y + 80); ctx.closePath(); fo(cols[i % 2], 5); } }
function speech(x, y, txt, p, col = '#fff') { chip(x, y, txt, p, col, OUT, 40); }


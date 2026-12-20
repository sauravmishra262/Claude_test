// ===========================================================================
// v3 – cinematic version: keyframed camera (zooms, pans, whips, cranes),
// parallax layers, camera-velocity motion blur, screen shake.
// World is drawn into an offscreen canvas, then composited with blur.
// ===========================================================================
const MAIN = ctx;
const OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; const OCTX = OFF.getContext('2d');
const CX = 540, CY = 1150;                 // screen point the camera centres on
let CAM = { x: 540, y: 1150, z: 1, r: 0 };

// camera keyframes: [time, x, y, zoom, roll, easeFn?]  (zoom interpolated in log space)
function K(t, keys) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], z: keys[0][3], r: keys[0][4] };
  for (let i = 1; i < keys.length; i++) {
    const b = keys[i]; if (t > b[0]) continue; const a = keys[i - 1];
    const p = (b[5] || eIO)((t - a[0]) / (b[0] - a[0]));
    return { x: lerp(a[1], b[1], p), y: lerp(a[2], b[2], p), z: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), p)), r: lerp(a[4], b[4], p) };
  }
  const l = keys[keys.length - 1]; return { x: l[1], y: l[2], z: l[3], r: l[4] };
}
const snap = t => 1 - Math.pow(1 - clamp(t), 4);           // fast-in camera ease
const lin = t => clamp(t);
function whipIn(t, s, c, amt = 900) { const p = prog(t, s, .28); if (p < 1) c.x -= (1 - eOut(p)) * amt / c.z; return c; }
function whipOut(t, e, c, amt = 900) { const p = prog(t, e - .26, .26); if (p > 0) c.x += eIn(p) * amt / c.z; return c; }
function handheld(t, c, a = 1) { c.x += (Math.sin(t * 1.3) * 5 + Math.sin(t * 2.9) * 2) * a / c.z; c.y += (Math.sin(t * 1.7 + 1) * 4 + Math.sin(t * 3.3) * 2) * a / c.z; c.r += Math.sin(t * .9) * .004 * a; return c; }
function shake(t, c, list) { for (const [ti, amp] of list) if (t >= ti) { const d = t - ti, m = amp * Math.exp(-d * 8); c.x += m * Math.sin(d * 63) / c.z; c.y += m * Math.cos(d * 51) / c.z; c.r += m * .0015 * Math.sin(d * 40); } return c; }
function applyCam(c) { ctx.translate(CX, CY); ctx.rotate(c.r); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); }
// parallax layer: f<1 = far (moves/zooms less), f>1 = foreground
function par(f, ref, fn) { const ze = Math.pow(CAM.z, f), cx = ref[0] + (CAM.x - ref[0]) * f, cy = ref[1] + (CAM.y - ref[1]) * f; ctx.save(); ctx.translate(CAM.x, CAM.y); ctx.scale(ze / CAM.z, ze / CAM.z); ctx.translate(-cx, -cy); fn(); ctx.restore(); }
function bigRect(col, y0 = -6000, y1 = 6000) { ctx.fillStyle = col; ctx.fillRect(-6000, y0, 12000, y1 - y0); }
function vgrad(y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; }

// ---------- cast ----------
const OWNER = { skin: '#C98B5E', hair: '#1F1418', hairStyle: 'side', top: 'suit', topCol: '#2F3B78', trim: YEL, longSleeve: true, pants: '#2F3B78', mustache: true, ph: 1 };
const RIVAL1 = { skin: '#E0A97E', hair: '#2A1A1A', hairStyle: 'bun', top: 'suit', topCol: '#B23A48', trim: '#fff', longSleeve: true, pants: '#B23A48', ph: 2.3, noLegs: true };
const RIVAL2 = { skin: '#B97A4F', hair: '#D9D9E0', hairStyle: 'bald', top: 'suit', topCol: '#3A3A44', trim: '#7FE0D6', longSleeve: true, pants: '#3A3A44', mustache: true, mustacheCol: '#D9D9E0', glasses: true, ph: 3.1, noLegs: true };
const FAN = { skin: '#B97A4F', hair: '#22161C', hairStyle: 'spiky', top: 'jersey', topCol: TEAL, trim: YEL, sleeveCol: TEAL, pants: '#2C3E7A', facepaint: true, num: '7', ph: 3 };
const PLAYER = { skin: '#A86B45', hair: '#1A1014', hairStyle: 'short', top: 'jersey', topCol: TEAL, trim: YEL, sleeveCol: TEAL, pants: TEAL_D, shoes: '#fff', ph: .5 };
const raiseArm = r => [lerp(.35, 2.65, r), lerp(.1, 2.95, r)];
const pulse = (t, a, b) => Math.max(0, Math.sin(prog(t, a, b - a) * Math.PI));
function firework(x, y, t, t0, col, n = 36, R = 260) {
  const p = t - t0; if (p < 0 || p > 1.6) return; const q = eOut(p / 1.1);
  ctx.save(); ctx.globalAlpha *= 1 - clamp((p - .9) / .7);
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = q * R, gy = p * p * 90; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + gy;
    ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8 + gy * .8); ctx.stroke(); }
  if (p < .25) glow(x, y, 160, '#FFFFFF', .7 * (1 - p / .25));
  ctx.restore();
}
function crowdRow(x0, x1, y, r, t, seed, cols = ['#16B5A8', '#FFD23F', '#FF4F8B', '#FFFFFF', '#8C5BE8', '#FF8A3D'], jump = 8, step = 2.1) {
  const rn = mulberry32(seed); for (let x = x0; x < x1; x += r * step) { const c = cols[Math.floor(rn() * cols.length)], ph = rn() * 6; const h = Math.max(0, Math.sin(t * 6 + ph)) * jump; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + rn() * r * .6, y - h, r, 0, 7); ctx.fill(); }
}

// ====================== 1 · AUCTION (hook) ======================
const A_END = () => P('tv1') - .1;
function camAuction(t) {
  const h2 = P('hook2');
  let c = K(t, [
    [0, 470, 860, 2.5, -.05], [1.1, 480, 880, 2.25, -.04],
    [1.5, 540, 1040, .6, 0, snap], [2.05, 540, 1050, .64, 0],
    [2.4, 1480, 1110, 1.3, .03, snap], [2.8, 1485, 1110, 1.35, .03],
    [3.05, 430, 1080, 1.35, -.02, snap], [3.45, 430, 1070, 1.42, -.02],
    [3.62, 690, 960, 1.55, 0, snap], [4.05, 690, 960, 1.65, 0],
    [4.35, 820, 1150, 2.2, .02, snap], [h2 - .02, 820, 1160, 2.45, .02],
    [h2, 420, 975, 2.15, -.07], [A_END(), 425, 970, 2.55, -.1, lin]]);
  c = handheld(t, c); c = shake(t, c, [[3.65, 30], [h2, 12]]);
  return whipOut(t, A_END(), c);
}
function bidAt(t) { return 2 + [.5, 1.6, 2.3, 3.05].filter(x => t > x).length * 3.25 + 1.5 * eOut(prog(t, .2, 3.4)); }
function sceneAuction(t) {
  bigRect('#4A1C38');
  par(.55, [540, 1000], () => {
    ctx.fillStyle = vgrad(-400, 1420, ['#2A0E22', '#7E3456', '#5A2343']); ctx.fillRect(-1500, -400, 4200, 1820);
    for (let i = -4; i < 10; i++) { const x = i * 300 + 90; ol(4); ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 480); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 46, 520); ctx.quadraticCurveTo(x, 440, x + 46, 520); ctx.closePath(); fo('#FFC85A', 4); glow(x, 540, 220, '#FFC85A', .35); }
  });
  // LED wall
  par(.85, [540, 1000], () => {
    rr(110, 560, 860, 420, 24); fo('#140B24', 8);
    ctx.save(); rr(110, 560, 860, 420, 24); ctx.clip(); ctx.fillStyle = 'rgba(22,181,168,.08)'; for (let i = 0; i < 44; i++) ctx.fillRect(110 + i * 20, 560, 2, 420); ctx.restore();
    T('PLAYER AUCTION', 540, 615, { size: 46, col: YEL, ls: 6 });
    rr(160, 660, 260, 290, 18); fo('#2A1F48', 5); person(290, 945, .5, { ...PLAYER, mouth: 'grin', noLegs: true, armL: [-.3, 0], armR: [.3, 0] }, t);
    T('STAR', 290, 690, { size: 26, col: '#fff', ls: 4 });
    T('CURRENT BID', 690, 720, { size: 34, col: '#B9A8E0', ls: 4 });
    const b = bidAt(t); T(`₹${b.toFixed(2)} Cr`, 690, 810, { size: 100, col: '#fff', s: 1 + .08 * Math.exp(-((t * 10) % 10)) });
    const sp = prog(t, 3.62, .25); if (sp > 0) at(690, 900, lerp(2.4, 1, eOut(sp)), -.12, () => { rr(-150, -50, 300, 100, 18); fo('#FF3B3B', 6); T('SOLD!', 0, 2, { size: 70 }); }, clamp(sp * 3));
  });
  // rival tables
  const r1 = Math.max(pulse(t, 1.2, 2.2), pulse(t, 3.8, 4.8) * .7), r2 = pulse(t, 2.0, 3.0);
  person(-420, 1400, 1.0, { ...RIVAL1, armR: raiseArm(r1), itemR: paddle('12'), armL: [-.2, 0], mouth: r1 > .4 ? 'grin' : 'smile', brow: r1 > .4 ? -1 : 0, look: [.8, -.2] }, t);
  rr(-760, 1250, 640, 175, 14); fo('#FF8A3D', 6); rr(-560, 1300, 240, 52, 8); fo('#fff', 4); T('TEAM ORANGE', -440, 1327, { size: 24, col: OUT });
  person(1480, 1400, 1.0, { ...RIVAL2, armR: raiseArm(r2), itemR: paddle('03'), armL: [-.2, 0], mouth: r2 > .4 ? 'open' : 'smile', brow: r2 > .4 ? 1 : 0, look: [-.8, -.2] }, t);
  rr(1180, 1250, 640, 175, 14); fo(PINK, 6); rr(1360, 1300, 240, 52, 8); fo('#fff', 4); T('TEAM PINK', 1480, 1327, { size: 24, col: OUT });
  // our owner
  const h2 = P('hook2'), worry = t > h2 - .05;
  const r0 = Math.max(pulse(t, -.6, 1.3), pulse(t, 2.65, 3.6));
  const o = { ...OWNER, noLegs: true };
  if (!worry) Object.assign(o, { armR: raiseArm(r0), armL: [-.2, -.05], itemR: paddle('07'), mouth: r0 > .5 ? 'grin' : (t > 3.7 ? 'o' : 'smile'), brow: r0 > .5 ? 1 : 0, look: [.6, -.4] });
  else { const scr = Math.sin(t * 22) * .08; Object.assign(o, { armR: [2.5, -1.9 + scr], armL: [-.2, -.05], mouth: 'worried', brow: -1, look: [-.3, -.6], sweat: true, tilt: -.08 }); }
  person(420, 1395, 1.05, o, t);
  rr(130, 1250, 820, 175, 14); fo(TEAL, 6); ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fillRect(136, 1300, 808, 10);
  rr(300, 1300, 240, 54, 8); fo('#fff', 4); T('OUR TEAM', 420, 1328, { size: 28, col: OUT });
  const fat = lerp(1.15, .42, eIO(prog(t, .9, 3.8)));
  moneyBag(820, 1262, .9, fat, t, worry ? 'sad' : (t > 2.6 ? 'wow' : 'happy'));
  for (let i = 0; i < 16; i++) { const p = t - (1.0 + i * .22); if (p < 0 || p > 1.3) continue; const vx = (i % 2 ? 1 : -1) * (250 + (i % 3) * 140), vy = -900 - (i % 4) * 90; note(820 + vx * p, 1130 + vy * p + 1300 * p * p, 96, i + p * 6, 1 - clamp((p - 1) * 4)); }
  if (worry) for (let i = 0; i < 3; i++) chip(520 + i * 62, 900 - i * 40 + Math.sin(t * 4 + i) * 6, '?', prog(t, h2 + .2 + i * .25, .35), i === 1 ? YEL : '#fff', OUT, 40 + i * 6);
  // foreground audience heads
  par(1.4, [540, 1100], () => { ctx.fillStyle = '#1A0A16'; for (let i = -6; i < 14; i++) { const x = i * 130 + 40; ctx.beginPath(); ctx.arc(x, 1540 + Math.sin(i * 2) * 14, 70, 0, 7); ctx.fill(); ctx.fillRect(x - 85, 1580, 170, 300); } });
}

// ====================== 2 · TV RIGHTS ======================
const B_END = () => P('tv3') - .1;
function camTV(t) {
  const s = A_END(), s2 = P('tv2');
  let c = K(t, [[s, 800, 1100, 3.5, 0], [s + 1.0, 800, 1100, 3.2, 0, lin], [s + 1.75, 560, 1160, 1.0, 0, eIO], [s2 + .4, 580, 1165, 1.06, 0],
    [s2 + 1.9, 1520, 1110, 1.0, 0], [s2 + 2.8, 1520, 1110, 1.05, 0], [s2 + 3.3, 1520, 975, 1.8, 0, snap], [B_END(), 1520, 980, 2.0, 0, lin]]);
  c = handheld(t, c, .7); c = shake(t, c, [[s2 + 3.0, 14]]);
  return whipOut(t, B_END(), c, 1100);
}
function tvContent(t, s) {   // broadcast inside the TV, local coords (screen 300x190 centred)
  ctx.fillStyle = vgrad(-95, 95, ['#14123A', '#2B2466', '#3A2E7A']); ctx.fillRect(-150, -95, 300, 190);
  for (let k = 0; k < 4; k++) { ctx.fillStyle = ['#262056', '#2E2763', '#372E70', '#3F3680'][k]; ctx.beginPath(); ctx.ellipse(0, 70, 260 - k * 30, 120 - k * 18, 0, Math.PI, 0); ctx.fill(); crowdRow(-240 + k * 30, 240 - k * 30, -36 + k * 17, 3.2, t, 20 + k, undefined, 2, 2.4); }
  for (const fx of [-130, 130]) glow(fx, -80, 60, '#FFF6C8', .5);
  ctx.fillStyle = '#2FA855'; ctx.beginPath(); ctx.ellipse(0, 95, 200, 70, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#D9C38A'; ctx.beginPath(); ctx.moveTo(-14, 32); ctx.lineTo(14, 32); ctx.lineTo(26, 95); ctx.lineTo(-26, 95); ctx.closePath(); ctx.fill();
  const tSix = s + .75, sw = t > tSix - .15 ? -1.6 * eOut(prog(t, tSix - .15, .15)) : Math.sin(t * 3) * .2;
  person(0, 88, .16, { ...PLAYER, armL: [-.8 + sw, -1.2 + sw], armR: [.2 + sw * .4, -.8 + sw], itemR: batItem(0), mouth: 'open', look: [0, -1] }, t);
  if (t > tSix) { const p = t - tSix; coin(lerp(4, 170, p / 1.0), 40 - 260 * p + 200 * p * p, 5, p * 20); }
  const sx = prog(t, tSix + .1, .4); if (sx > 0) T('SIX!', 0, -20, { size: 64, col: YEL, stroke: OUT, sw: 10, s: eEl(sx) });
  ctx.fillStyle = 'rgba(15,8,35,.85)'; ctx.fillRect(-150, 61, 300, 34); T(t > tSix ? 'TEAM 192/4 · 18.3' : 'TEAM 186/4 · 18.2', -138, 78, { size: 19, align: 'left' });
  rr(-140, -86, 52, 22, 5); ctx.fillStyle = '#FF3B3B'; ctx.fill(); T('LIVE', -114, -75, { size: 15 });
}
function jar(x, y, fill, t, val) {
  rr(x - 190, y - 470, 380, 470, 60); ctx.fillStyle = 'rgba(210,240,255,.35)'; ctx.fill();
  ctx.save(); rr(x - 190, y - 470, 380, 470, 60); ctx.clip(); const top = y - 30 - 400 * fill; ctx.fillStyle = vgrad(top, y, ['#FFD84D', '#E89B0C']); ctx.fillRect(x - 200, top, 400, y - top + 10);
  for (let i = 0; i < 28; i++) { const cx = x - 170 + (i * 53) % 340, cy = top + 10 + Math.floor(i / 7) * 34; if (cy < y) coin(cx, cy, 18, i); } ctx.restore();
  rr(x - 190, y - 470, 380, 470, 60); ol(7); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; rr(x - 160, y - 430, 26, 330, 13); ctx.fill();
  rr(x - 150, y - 510, 300, 50, 16); fo('#B8BCD6', 6);
  rr(x - 165, y - 300, 330, 150, 20); fo('#fff', 6); T('BCCI', x, y - 270, { size: 34, col: PURP, ls: 6 }); T(val, x, y - 210, { size: 62, col: OUT, maxW: 300 });
}
function sceneTV(t) {
  const s = A_END(), s2 = P('tv2');
  bigRect('#6B4A6E');
  // living room (left) + BCCI vault room (right)
  par(.9, [560, 1150], () => {
    ctx.fillStyle = vgrad(300, 1420, ['#F6C98E', '#FAD7A8', '#F2B97E']); ctx.fillRect(-800, 300, 1950, 1120);
    windowFrame(90, 880, 200, 220, ['#8FC8FF', '#DDF0FF'], true);
    rr(360, 900, 150, 110, 6); fo('#FFF4E0', 5); ctx.fillStyle = TEAL; star(435, 955, 32); ctx.fill();
    ol(5); ctx.beginPath(); ctx.moveTo(560, 300); ctx.lineTo(560, 760); ctx.stroke(); ctx.beginPath(); ctx.moveTo(500, 820); ctx.lineTo(620, 820); ctx.lineTo(590, 760); ctx.lineTo(530, 760); ctx.closePath(); fo('#FFD58A', 5); glow(560, 840, 220, '#FFE7A8', .5);
    ctx.fillStyle = vgrad(300, 1420, ['#3A3F78', '#5560A0', '#3A3F78']); ctx.fillRect(1150, 300, 1100, 1120);
    rr(1150, 300, 26, 1120, 0); fo('#2A2F5A', 5);
    T('BCCI HQ', 1520, 520, { size: 70, col: YEL, ls: 10, stroke: OUT, sw: 8 });
    for (let i = 0; i < 4; i++) { rr(1230 + i * 200, 600, 120, 60, 10); fo('#6E78B8', 4); }
  });
  ctx.fillStyle = vgrad(1420, 1700, ['#B7794D', '#8E5A38']); ctx.fillRect(-800, 1420, 3000, 600);
  ctx.fillStyle = '#E37A5A'; ctx.beginPath(); ctx.ellipse(420, 1450, 380, 40, 0, 0, 7); ctx.fill();
  const on = prog(t, s - 1, .1);
  tvSet(800, 1105, 300, 190, t, 0);
  ctx.save(); ctx.translate(800, 1105); rr(-150, -95, 300, 190, 6); ctx.clip(); tvContent(t, s); ctx.restore();
  sofa(90, 1420, 470);
  const six = s + .85, ch = t > six && t < six + 2.2;
  person(205, 1408, .92, { sit: true, skin: '#C98B5E', hair: '#22161C', hairStyle: 'short', top: 'shirt', topCol: '#6E9A4A', pants: '#4A4A6A', ph: 2,
    armL: [-.2, .2], armR: ch ? [2.2, 2.8] : [1.3, 2.3], itemR: ch ? null : phoneItem(), mouth: ch ? 'open' : 'smile', look: [.9, 0], brow: ch ? 1 : 0, jump: ch ? Math.abs(Math.sin(t * 8)) * 12 : 0 }, t);
  person(400, 1408, .72, { ...FAN, sit: true, ph: 3, armL: ch ? [-2.4, -2.8] : [-.4, 1.2], armR: ch ? [2.4, 2.8] : [.3, -.6], itemL: ch ? null : popcornItem(), mouth: ch ? 'open' : 'grin', look: [.9, 0], jump: ch ? Math.abs(Math.sin(t * 9)) * 16 : 0 }, t);
  plant(1060, 1420, .9);
  // coins from TV + phone to the BCCI jar
  coinArc(t, s2 + .45, 34, [800, 1100], [1520, 960], .75, .085, 22, 300);
  coinArc(t, s2 + .6, 14, [300, 1010], [1520, 960], .9, .16, 18, 380);
  const v = Math.round(48390 * eOut(prog(t, s2 + 1.2, 1.8)));
  jar(1520, 1410, .15 + .75 * eOut(prog(t, s2 + 1.0, 2.6)), t, `₹${v.toLocaleString('en-IN')} Cr`);
  chip(1520, 1040, '📺 TV + 📱 digital · 2023–27', prog(t, s2 + 3.3, .35), YEL, OUT, 24);
  sparkle(1520, 1180, t, s2 + 3.0, YEL, 150, 12);
}

// ====================== 3 · POOL SPLIT ======================
const C_END = () => P('sp1') - .1;
const BAGX = i => 300 + i * 240;
const BAGC = [['#FFB36B', '#E2721F', '#FFC995'], ['#FF8FB5', '#E2457A', '#FFB0CB'], ['#7FB2FF', '#3D6FD9', '#A6CAFF'], ['#FFE27A', '#E8B10C', '#FFEDA6'], ['#FF8080', '#D93636', '#FFA5A5'], ['#7FE0A0', '#2FA866', '#A8F0C4'], ['#8FE6F0', '#25A8C0', '#B5F2F7'], ['#C98AA8', '#8E3B5E', '#E0AFC4'], ['#D9D9E6', '#8E90A8', '#EDEDF5']];
function camPool(t) {
  const s = B_END(), big = P('tv3', .58);
  let c = K(t, [[s, 40, 1060, 1.35, -.04], [s + .6, 120, 1090, 1.0, 0], [big - .1, 2280, 1110, 1.0, 0], [big + .15, 2560, 1110, 1.55, .03, snap], [C_END(), 2560, 1110, 1.7, .03, lin]]);
  c = handheld(t, c, .8); c = shake(t, c, [[big + .15, 16]]);
  return whipOut(t, C_END(), whipIn(t, s, c, 1100), 1100);
}
const flowX = t => lerp(60, 2520, prog(t, B_END() + .35, P('tv3', .58) - .2 - B_END() - .35));
function scenePool(t) {
  const s = B_END(), big = P('tv3', .58);
  bigRect('#2A1F5C');
  par(.5, [1300, 1100], () => { ctx.fillStyle = vgrad(200, 1420, ['#1E1650', '#4A2F8A', '#7A4FB8']); ctx.fillRect(-1200, 200, 5000, 1220); for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-1000 + i * 160, 200, 6, 1220); } });
  ctx.fillStyle = vgrad(1380, 1700, ['#5A3E9A', '#2A1F5C']); ctx.fillRect(-1200, 1380, 5000, 600);
  // jar tilting into the pipeline
  at(-60, 1000, 1, lerp(0, .9, eIO(prog(t, s, .5))), () => { jar(0, 230, .8, t, '₹48,390 Cr'); });
  // pipeline
  rr(40, 860, 2560, 70, 35); fo('#F4B41A', 6); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(60, 872, 2520, 12);
  ctx.save(); rr(40, 860, Math.max(10, flowX(t) - 40), 70, 35); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.4)'; for (let x = -200 + (t * 600) % 80; x < 2700; x += 80) { ctx.beginPath(); ctx.moveTo(x, 860); ctx.lineTo(x + 30, 860); ctx.lineTo(x + 10, 930); ctx.lineTo(x - 20, 930); ctx.fill(); } ctx.restore();
  chip(260, 800, '½ of the pool → 10 teams', prog(t, s + .3, .35), '#fff', OUT, 28);
  for (let i = 0; i < 10; i++) {
    const x = BAGX(i), ours = i === 9, tRecv = s + .35 + (x - 60) / 2460 * (big - .2 - s - .35);
    rr(x - 24, 925, 48, 50, 8); fo('#E89B0C', 5);
    for (let k = 0; k < 10; k++) { const p = prog(t, tRecv + k * .09, .4); if (p > 0 && p < 1) coin(x + (k % 3 - 1) * 10, lerp(970, ours ? 1200 : 1250, eIn(p)), 16, k + p * 8); }
    const fat = lerp(.45, ours ? 1.4 : 1.05, eOut(prog(t, tRecv + .1, 1.1)));
    moneyBag(x, 1385, ours ? 1.15 : .8, fat, t, t > tRecv + .3 ? 'happy' : 'wow', i * .7, ours ? undefined : BAGC[i], ours ? 'TEAM' : null);
    if (ours) sparkle(x, 1200, t, tRecv + .4, YEL, 140, 12);
  }
  const yay = t > big;
  person(2720, 1405, 1.05, { ...OWNER, armL: yay ? [-2.5, -2.9] : [-.3, -.1], armR: yay ? [2.5, 2.9] : [-1.2, -1.9], mouth: yay ? 'open' : 'grin', brow: 1, look: [-.7, -.2], jump: yay ? Math.abs(Math.sin(t * 7)) * 26 : 0 }, t);
  chip(2560, 1000, '≈ 60% of income', prog(t, big + .2, .35), YEL, OUT, 38, -.05);
}

// ====================== 4 · SPONSORS (photo shoot) ======================
const D_END = () => P('tk1') - .1;
const SP = () => { const s2 = P('sp1', .32); return [s2 + .09, s2 + .53, s2 + .76, s2 + 1.09, s2 + 1.46]; };
function camSponsor(t) {
  const s = C_END(), ts = SP();
  let c = K(t, [[s, 540, 1110, .78, 0], [ts[0] - .26, 540, 1120, .95, 0, lin], [ts[0] - .06, 540, 1128, 2.3, 0, snap], [ts[1] - .2, 540, 1128, 2.4, 0],
    [ts[1] - .05, 458, 1095, 2.7, -.06, snap], [ts[2] - .18, 458, 1095, 2.7, -.06], [ts[2] - .05, 622, 1095, 2.7, .06, snap], [ts[3] - .2, 622, 1095, 2.7, .06],
    [ts[3] - .05, 402, 1170, 2.4, -.03, snap], [ts[4] - .2, 402, 1170, 2.5, -.03], [ts[4] - .05, 628, 1060, 2.3, .05, snap], [ts[4] + .35, 628, 1060, 2.4, .05],
    [ts[4] + .85, 540, 1100, .9, 0, snap], [D_END(), 540, 1100, 1.0, 0, lin]]);
  c = handheld(t, c, .8); c = shake(t, c, ts.map(x => [x, 14]));
  return whipOut(t, D_END(), whipIn(t, s, c));
}
const FLASH = [.25, .7, 1.05, 3.9, 4.05, 4.25, 4.45];
function sceneSponsor(t) {
  const s = C_END(), ts = SP();
  bigRect('#1D1636');
  par(.8, [540, 1100], () => {
    ctx.fillStyle = '#F3EEFF'; ctx.fillRect(-500, 420, 2080, 1000);
    const L = [['BRAND', PINK], ['AD', TEAL_D], ['LOGO', '#3D7BD9'], ['₹', '#E8A817']];
    for (let r = 0; r < 9; r++) for (let k = 0; k < 13; k++) { const [w, c] = L[(r + k) % 4]; T(w, -420 + k * 170 + (r % 2) * 85, 470 + r * 110, { size: 34, col: hexA(c, .45) }); }
    ctx.fillStyle = 'rgba(29,22,54,.12)'; ctx.fillRect(-500, 1380, 2080, 40);
  });
  ctx.fillStyle = vgrad(1420, 1800, ['#3A2E6A', '#1D1636']); ctx.fillRect(-600, 1420, 2300, 600);
  for (const [x, d] of [[60, 1], [1020, -1]]) { ol(6); ctx.beginPath(); ctx.moveTo(x, 1420); ctx.lineTo(x, 900); ctx.stroke(); at(x, 860, 1, d * .25, () => { rr(-90, -110, 180, 220, 16); fo('#fff', 6); glow(0, 0, 200, '#FFFFFF', .5); }); }
  person(540, 1405, 1.12, { ...PLAYER, armL: [-.55, -.25], armR: [.55, .2], itemL: helmetItem(prog(t, ts[3], .25)), itemR: batItem(prog(t, ts[4], .25)), chestLogo: prog(t, ts[0], .25),
    logoSleeve: [prog(t, ts[1], .25), prog(t, ts[2], .25)], mouth: t > ts[0] ? 'grin' : 'smile', brow: t > ts[4] ? 1 : 0, look: [Math.sin(t * 1.3) * .6, 0] }, t);
  const spots = [[540, 1130], [460, 1095], [620, 1095], [400, 1172], [630, 1058]];
  spots.forEach(([x, y], i) => { const p = prog(t, ts[i] - .14, .14); if (p > 0 && p < 1) at(x + (1 - p) * (i % 2 ? 300 : -300), y - (1 - p) * 200, 1 + (1 - p) * 2, (1 - p) * 4, () => { rr(-30, -14, 60, 28, 6); fo('#fff', 4); }); sparkle(x, y, t, ts[i], YEL, 30); coinBurst2(x, y, t, ts[i]); });
  const lbl = ['Chest ₹₹₹', 'Sleeve ₹', 'Sleeve ₹', 'Helmet ₹', 'Bat ₹'], cp = [[540, 1205], [420, 1045], [660, 1045], [400, 1230], [690, 1010]];
  lbl.forEach((l, i) => chip(cp[i][0], cp[i][1], l, prog(t, ts[i] + .08, .25), GREEN, '#fff', 14));
  chip(540, 930, 'Every inch = ₹ crores', prog(t, ts[4] + .9, .35), YEL, OUT, 34, -.04);
  // photographers in the foreground
  par(1.3, [540, 1100], () => { for (const [x, d] of [[120, 1], [960, -1]]) { at(x, 1560, 1, d * .15, () => { rr(-90, -60, 180, 120, 18); fo('#151022', 6); ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); fo('#2E2848', 5); ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fillStyle = '#5A63A8'; ctx.fill(); }); } });
}
function coinBurst2(x, y, t, t0) { const p = t - t0; if (p < 0 || p > .6) return; const q = eOut(p / .6); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28 + t0; coin(x + Math.cos(a) * (20 + q * 70), y + Math.sin(a) * (20 + q * 70), 9 * (1 - q * .4), p * 12 + i, 1 - eIn(q)); } }
function flashes(t) { const s = C_END(); let a = 0; for (const f of FLASH) { const p = t - (s + f); if (p >= 0 && p < .15) a = Math.max(a, .45 * (1 - p / .15)); } return a; }

// ====================== 5 · TICKETS (track + crane) ======================
const E_END = () => P('mr1') - .1;
function camTickets(t) {
  const s = D_END(), up = P('tk1', .24), dn = P('tk1', .47);
  let c = K(t, [[s, 2150, 1150, 1.0, 0], [up - .05, 560, 1150, 1.0, 0], [up + .7, 900, 520, .74, 0], [dn - .05, 900, 540, .77, 0], [dn + .7, 330, 1175, 1.3, 0], [E_END(), 300, 1180, 1.5, 0, lin]]);
  c = handheld(t, c, .8);
  return whipOut(t, E_END(), whipIn(t, s, c));
}
const QUEUE = [
  { x: 560, o: { ...FAN }, pay: true },
  { x: 790, o: { skin: '#D6A27A', hair: '#3A2420', hairStyle: 'bun', top: 'tee', topCol: PINK, pants: '#4A4A6A', ph: 5 }, flag: true },
  { x: 1020, o: { skin: '#B97A4F', hair: '#CFCFD8', hairStyle: 'bald', mustache: true, mustacheCol: '#CFCFD8', top: 'shirt', topCol: '#6E9A4A', pants: '#4A4A6A', ph: 1.2, cap: 1 } },
  { x: 1230, o: { ...FAN, num: '1', ph: 2.2 }, s: .72 },
  { x: 1440, o: { skin: '#C98B5E', hair: '#22161C', hairStyle: 'short', top: 'jersey', topCol: YEL, trim: TEAL, sleeveCol: YEL, pants: '#2C3E7A', num: '10', ph: 4 } },
  { x: 1670, o: { skin: '#E0A97E', hair: '#2A1A1A', hairStyle: 'bun', top: 'jersey', topCol: TEAL, trim: YEL, sleeveCol: TEAL, pants: '#2C3E7A', facepaint: true, ph: 6 }, flag: true },
  { x: 1900, o: { skin: '#A86B45', hair: '#22161C', hairStyle: 'spiky', top: 'tee', topCol: '#3D7BD9', pants: '#4A4A6A', ph: .3 } },
  { x: 2130, o: { skin: '#C98B5E', hair: '#22161C', hairStyle: 'short', top: 'jersey', topCol: TEAL, trim: YEL, sleeveCol: TEAL, pants: TEAL_D, num: '18', ph: 2.8, cap: 1 } },
];
function sceneTickets(t) {
  const s = D_END(), up = P('tk1', .24), dn = P('tk1', .47);
  bigRect('#1A1240');
  par(.25, [900, 900], () => { ctx.fillStyle = vgrad(-1500, 1420, ['#0E0A2A', '#2B1E5C', '#B84C7A', '#F59A6A']); ctx.fillRect(-3000, -1500, 8000, 2920); const rn = mulberry32(3); ctx.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { ctx.globalAlpha = .3 + rn() * .6; ctx.beginPath(); ctx.arc(-1500 + rn() * 5000, -1400 + rn() * 1600, 2 + rn() * 3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; });
  // stadium bowl behind the wall
  par(.92, [900, 900], () => {
    for (let k = 0; k < 6; k++) { const y = 860 - k * 120; ctx.fillStyle = ['#3A2A6A', '#42307A', '#4A3688', '#523C96', '#5A42A4', '#6248B2'][k]; ctx.fillRect(-700, y - 120, 3300, 125); crowdRow(-680, 2580, y - 40, 15, t, 30 + k, undefined, 8, 2.05); crowdRow(-660, 2580, y - 90, 15, t + .5, 60 + k, undefined, 8, 2.05); }
    rr(560, 120, 680, 300, 20); fo('#140B24', 8); T('HOME GAMES THIS SEASON', 900, 175, { size: 34, col: YEL, ls: 3 });
    for (let i = 0; i < 7; i++) { const p = prog(t, up + .55 + i * .1, .3); at(660 + i * 80, 300, eBack(p), 0, () => { ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); fo(TEAL, 5); T(String(i + 1), 0, 2, { size: 34 }); }); }
    for (const fx of [-300, 900, 2100]) { ol(10); ctx.beginPath(); ctx.moveTo(fx, 900); ctx.lineTo(fx, -200); ctx.stroke(); rr(fx - 70, -260, 140, 80, 10); fo('#5B638F', 5); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(fx - 48 + i * 24, -220, 9, 0, 7); ctx.fillStyle = '#FFF6C8'; ctx.fill(); } glow(fx, -220, 380, '#FFF6C8', .4); }
    const hf = prog(t, up + .9, .4); if (hf > 0) { rr(300, 470, 1200, 90, 20); fo(PINK, 6); T('★  HOUSEFULL  ★', 900, 517, { size: 60, s: eEl(hf) }); }
  });
  // outer wall
  ctx.fillStyle = '#2E2160'; ctx.fillRect(-700, 880, 3400, 540); ol(6); ctx.strokeRect(-700, 880, 3400, 540);
  rr(-700, 860, 3400, 40, 10); fo('#43358A', 6);
  for (let x = -600; x < 2700; x += 330) { ctx.beginPath(); ctx.moveTo(x, 1420); ctx.lineTo(x, 1050); ctx.quadraticCurveTo(x + 100, 960, x + 200, 1050); ctx.lineTo(x + 200, 1420); fo('#1E1545', 5); }
  ctx.fillStyle = vgrad(1420, 1800, ['#7A5A4A', '#4A3428']); ctx.fillRect(-700, 1420, 3400, 600);
  // booth
  rr(160, 1050, 300, 370, 12); fo('#E2312F', 6); rr(180, 1000, 260, 64, 10); fo(YEL, 5); T('TICKETS', 310, 1034, { size: 38, col: OUT });
  rr(200, 1110, 220, 150, 10); fo('#FFE9C9', 5);
  ctx.save(); rr(200, 1110, 220, 150, 10); ctx.clip(); person(310, 1420, .62, { skin: '#C98B5E', hair: '#3A2A22', hairStyle: 'bun', top: 'shirt', topCol: '#3D7BD9', ph: 4, armL: [-.2, 0], armR: [1.6, 1.4], itemR: ticketItem(), noLegs: true, look: [.8, 0], mouth: 'smile' }, t); ctx.restore();
  rr(180, 1255, 260, 26, 6); fo('#A86E45', 5);
  const hf2 = eEl(prog(t, dn + .3, .7)); at(310, 1340, hf2, -.08, () => { rr(-110, -30, 220, 60, 10); fo('#fff', 5); T('SOLD OUT!', 0, 0, { size: 34, col: '#E2312F' }); });
  for (const q of QUEUE) {
    const o = { ...q.o, mouth: 'grin', look: [-.6, 0] };
    if (q.pay) Object.assign(o, { armL: [-1.4, -1.5], itemL: cashItem(), armR: [.3, .1] });
    else if (q.flag) Object.assign(o, { armL: [-2.3, -2.9], itemL: flagItem(t), armR: [.3, .1], mouth: 'open' });
    else { const w = Math.max(0, Math.sin(t * 3 + q.x)); Object.assign(o, { armR: [lerp(.3, 2.6, w), lerp(.1, 3, w)], mouth: w > .5 ? 'open' : 'grin' }); }
    person(q.x, 1408, (q.s || 1) * .95, o, t);
  }
  moneyBag(70, 1410, .85, lerp(.6, 1.3, eOut(prog(t, dn + .4, 1.8))), t, 'happy', 1.4);
  coinArc(t, dn + .45, 14, [300, 1150], [70, 1290], .55, .11, 18, 140);
  // foreground rope barrier
  par(1.25, [900, 1150], () => { for (let x = -600; x < 2800; x += 400) { rr(x - 10, 1360, 20, 140, 6); fo('#C9A44A', 4); } ctx.strokeStyle = '#E2312F'; ctx.lineWidth = 12; ctx.beginPath(); for (let x = -600; x < 2400; x += 400) { ctx.moveTo(x, 1375); ctx.quadraticCurveTo(x + 200, 1430, x + 400, 1375); } ctx.stroke(); });
}

// ====================== 6 · MERCH STREET (tracking a walking fan) ======================
const F_END = () => P('win1') - .1;
function fanX(t) { const s = E_END(), s2 = P('mr1', .3); return t < s2 ? lerp(0, 430, eIO(prog(t, s, s2 - s))) : t < s2 + .9 ? 430 : t < s2 + 1.3 ? lerp(430, 1130, eIO(prog(t, s2 + .9, .4))) : t < s2 + 1.6 ? 1130 : lerp(1130, 1830, eIO(prog(t, s2 + 1.6, .45))); }
function camMerch(t) {
  const s = E_END(), s2 = P('mr1', .3), up = [s2 + .2, s2 + 1.35, s2 + 2.1];
  const fx = fanX(t); let z = 1.1; for (const u of up) z += .45 * pulse(t, u - .1, u + .7);
  if (t > s2 + 2.6) z = lerp(z, .78, eIO(prog(t, s2 + 2.6, .8)));
  let c = { x: fx + 140, y: 1130 - (z - 1.1) * 120, z, r: 0 };
  if (t > s2 + 2.6) { const p = eIO(prog(t, s2 + 2.6, .8)); c.x = lerp(c.x, 1300, p); c.y = lerp(c.y, 1080, p); }
  c = handheld(t, c, .7);
  return whipOut(t, F_END(), whipIn(t, s, c));
}
function stall(x, cols, kind, t, keeper) {
  rr(x - 260, 990, 520, 430, 6); fo('#6B3A22', 6); awning(x - 280, 930, 560, cols);
  if (kind === 'jersey') { ol(4); ctx.beginPath(); ctx.moveTo(x - 240, 1040); ctx.lineTo(x + 240, 1040); ctx.stroke(); for (let i = 0; i < 5; i++) at(x - 200 + i * 100, 1085, .55, Math.sin(t * 2 + i) * .06, () => { ctx.beginPath(); ctx.moveTo(-40, -40); ctx.lineTo(-18, -46); ctx.quadraticCurveTo(0, -32, 18, -46); ctx.lineTo(40, -40); ctx.lineTo(58, -14); ctx.lineTo(40, -4); ctx.lineTo(36, 46); ctx.lineTo(-36, 46); ctx.lineTo(-40, -4); ctx.lineTo(-58, -14); ctx.closePath(); fo([TEAL, YEL, PINK, TEAL, YEL][i], 6); }); }
  if (kind === 'cap') for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) at(x - 165 + i * 110, 1060 + r * 80, .6, 0, cap);
  if (kind === 'flag') for (let i = 0; i < 5; i++) at(x - 200 + i * 100, 1160, .9, 0, flagItem(t + i));
  if (keeper) person(x + 120, 1330, .8, keeper, t);
  rr(x - 250, 1250, 500, 170, 8); fo('#A86E45', 6); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x - 244, 1262, 488, 10);
}
function poof(x, y, t, t0) { const p = prog(t, t0 - .05, .45); if (p <= 0 || p >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - p; ctx.fillStyle = '#fff'; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 70 * eOut(p), y + Math.sin(a) * 70 * eOut(p), 30 * (1 - p * .5), 0, 7); ctx.fill(); } ctx.restore(); }
function sceneMerch(t) {
  const s = E_END(), s2 = P('mr1', .3), up = [s2 + .2, s2 + 1.35, s2 + 2.1];
  bigRect('#F3B97A');
  par(.6, [900, 1100], () => { ctx.fillStyle = vgrad(300, 1420, ['#F7C88E', '#FBD9A6', '#F3B97A']); ctx.fillRect(-1500, 300, 5000, 1120); for (let i = -3; i < 12; i++) { rr(i * 330, 560, 220, 300, 10); fo('#E8A86A', 5); windowFrame(i * 330 + 40, 600, 140, 160, ['#FFE0A8', '#FFF2D6']); } ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); for (let i = -3; i < 12; i++) ctx.quadraticCurveTo(i * 330 + 165, 520, i * 330 + 330, 480); ctx.stroke(); for (let i = -3; i < 24; i++) { ctx.beginPath(); ctx.moveTo(i * 165, 490); ctx.lineTo(i * 165 + 26, 490); ctx.lineTo(i * 165 + 13, 530); ctx.closePath(); fo([TEAL, YEL, PINK][(i + 9) % 3], 3); } });
  ctx.fillStyle = vgrad(1420, 1800, ['#C98A5A', '#8E5A38']); ctx.fillRect(-1500, 1420, 5000, 600);
  const kp = { skin: '#B97A4F', hair: '#E8E8EE', hairStyle: 'bald', top: 'kurta', topCol: '#F5F2EA', mustache: true, mustacheCol: '#E8E8EE', tilak: true, glasses: true, ph: 6, noLegs: true, armL: [-.3, -.1], armR: [-1.5, -1.7], mouth: 'grin', look: [-.8, 0], sleeveCol: '#F5F2EA' };
  stall(520, [TEAL, '#fff'], 'jersey', t, kp);
  stall(1220, ['#FF8A3D', '#fff'], 'cap', t, { skin: '#E0A97E', hair: '#2A1A1A', hairStyle: 'bun', top: 'tee', topCol: '#8C5BE8', ph: 2, noLegs: true, armL: [-.3, -.1], armR: [-1.5, -1.7], mouth: 'smile', look: [-.8, 0] });
  stall(1920, [PINK, '#fff'], 'flag', t, { skin: '#A86B45', hair: '#22161C', hairStyle: 'short', top: 'shirt', topCol: '#3D7BD9', ph: 4, noLegs: true, armL: [-.3, -.1], armR: [-1.5, -1.7], mouth: 'grin', look: [-.8, 0] });
  const fx = fanX(t), walking = Math.abs(fanX(t + .03) - fx) > .5;
  const kJ = t > up[0], kC = prog(t, up[1], .3), kF = t > up[2];
  [[up[0], fx, 1180], [up[1], fx, 950], [up[2], fx + 80, 1000]].forEach(([u, x, y]) => poof(x, y, t, u));
  const cheer = t > up[2] + .3;
  person(fx, 1408, 1.0, { skin: '#C98B5E', hair: '#22161C', hairStyle: 'short', top: kJ ? 'jersey' : 'tee', topCol: kJ ? TEAL : '#9AA3B5', trim: YEL, sleeveCol: kJ ? TEAL : '#9AA3B5', pants: '#2C3E7A', num: '7', cap: kC, facepaint: kJ, ph: 2, walk: walking,
    armL: kF ? [-2.3, -2.9] : walking ? [-.2 + Math.sin(t * 9) * .35, -.1 + Math.sin(t * 9) * .35] : [-.25, -.05], armR: walking ? [.2 - Math.sin(t * 9) * .35, .1 - Math.sin(t * 9) * .35] : [1.4, 1.2],
    itemL: kF ? flagItem(t) : null, itemR: !kJ && !walking ? cashItem() : null, mouth: kJ ? 'open' : 'smile', brow: kJ ? 1 : 0, look: [walking ? .9 : .7, 0], jump: cheer ? Math.abs(Math.sin(t * 6)) * 16 : 0 }, t);
  chip(fx + 200, 1150, '✓ ₹ paid', prog(t, up[0] + .15, .3) * (1 - prog(t, up[0] + 1.2, .2)), GREEN, '#fff', 30);
  chip(fx + 200, 1000, '+ cap ✓', prog(t, up[1] + .15, .3) * (1 - prog(t, up[1] + .9, .2)), GREEN, '#fff', 30);
  chip(fx + 230, 1060, '+ flag ✓', prog(t, up[2] + .15, .3), GREEN, '#fff', 30);
  moneyBag(2250, 1410, .9, lerp(.7, 1.3, eOut(prog(t, up[2] + .3, 1.2))), t, 'happy', 2.2);
  coinArc(t, up[2] + .3, 10, [1920, 1150], [2250, 1290], .5, .1, 16, 120);
}

// ====================== 7 · CHAMPIONS (night, fireworks) ======================
const G_END = () => P('win2') - .1;
function camTrophy(t) {
  const s = F_END(), s2 = P('win1', .48);
  let c = K(t, [[s, 560, 1250, .62, .05], [s + 1.0, 545, 990, 1.45, -.03, eIO], [s2 - .05, 540, 975, 1.6, -.04, lin], [s2 + .25, 1270, 1150, 1.55, .02, snap], [G_END(), 1270, 1150, 1.95, .02, lin]]);
  c = handheld(t, c); c = shake(t, c, [[s + .35, 22]]);
  return whipOut(t, G_END(), whipIn(t, s, c));
}
function sceneTrophy(t) {
  const s = F_END(), s2 = P('win1', .48);
  bigRect('#0B0A26');
  par(.25, [800, 1000], () => { ctx.fillStyle = vgrad(-600, 1420, ['#05051A', '#121446', '#2A2070']); ctx.fillRect(-2500, -600, 6000, 2020);
    [[s + .4, 300, 300, YEL], [s + .7, 1100, 200, PINK], [s + 1.1, 700, 80, TEAL], [s + 1.6, 1400, 360, '#FF8A3D'], [s + 2.0, 100, 120, '#fff'], [s + 2.4, 900, 300, YEL], [s + 2.8, 1500, 150, PINK]].forEach(([t0, x, y, c]) => firework(x, y, t, t0, c)); });
  par(.55, [800, 1000], () => { for (let k = 0; k < 5; k++) { ctx.fillStyle = ['#120F33', '#16123D', '#1B1647', '#201A52', '#251E5C'][k]; ctx.fillRect(-1600, 640 + k * 110, 4800, 120); const rn = mulberry32(80 + k); for (let x = -1600; x < 3200; x += 36) { if (rn() > .8) { ctx.fillStyle = `rgba(255,255,230,${.4 + .6 * Math.max(0, Math.sin(t * 5 + x))})`; ctx.fillRect(x, 670 + k * 110 + rn() * 50, 6, 10); } } } });
  for (const [x, a] of [[100, .3], [1000, -.3], [1500, -.15]]) { ctx.save(); ctx.translate(x, 500); ctx.rotate(a + Math.sin(t * 1.4 + x) * .15); const g = ctx.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.lineTo(260, 1000); ctx.lineTo(-260, 1000); ctx.closePath(); ctx.fill(); ctx.restore(); }
  rr(-300, 1360, 2200, 70, 10); fo('#3B2F7A', 6); for (let x = -260; x < 1900; x += 60) { ctx.fillStyle = Math.sin(t * 8 + x) > 0 ? YEL : PINK; ctx.beginPath(); ctx.arc(x, 1395, 7, 0, 7); ctx.fill(); }
  ctx.fillStyle = vgrad(1430, 1800, ['#2A2050', '#0B0A26']); ctx.fillRect(-1500, 1430, 5000, 600);
  const lift = eBack(prog(t, s + .2, .5));
  person(400, 1400, .95, { ...PLAYER, num: '7', armL: [lerp(-.3, -2.75, lift), lerp(-.1, -3.2, lift)], armR: [lerp(.3, 2.75, lift), lerp(.1, 3.2, lift)], mouth: 'open', brow: 1, look: [0, -.8], jump: Math.abs(Math.sin(t * 4)) * 10 * lift }, t);
  person(690, 1400, .9, { ...PLAYER, hairStyle: 'spiky', skin: '#C98B5E', num: '18', ph: 2, armL: [-2.4, -2.9], armR: [.4, .2], mouth: 'open', brow: 1, look: [-.7, -.6], jump: Math.abs(Math.sin(t * 5 + 1)) * 18 }, t);
  person(130, 1400, .9, { ...PLAYER, hairStyle: 'side', skin: '#E0A97E', num: '45', ph: 3, armL: [-.4, -.2], armR: [2.4, 2.9], mouth: 'grin', brow: 1, look: [.7, -.6], jump: Math.abs(Math.sin(t * 5 + 2)) * 18 }, t);
  if (lift > 0) { const jy = Math.abs(Math.sin(t * 4)) * 10 * lift * .95, bob = Math.sin(t * 3.4 + .5) * 3 * .95; const hy = 1400 - jy + bob + .95 * lerp(-146, -454, lift); glow(400, hy - 60, 170, '#FFD23F', .55 * lift); trophy(400, hy - 50, 1.4); }
  for (const c of CONF) { const p = t - (s + .4); if (p < 0) break; const x = 400 + c.vx * p * .8, y = 880 + c.vy * p * .8 + 900 * p * p; if (y > 1500) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(c.r + c.w * p); ctx.scale(1, Math.cos(p * 8 + c.r)); ctx.fillStyle = c.c; ctx.fillRect(-c.sz / 2, -c.sz / 4, c.sz, c.sz / 2); ctx.restore(); }
  const cp = prog(t, s2 + .2, .45);
  at(1270, 1170, eBack(cp), -.06 + Math.sin(t * 2) * .02, () => {
    rr(-230, -130, 460, 260, 16); fo('#FFF8E6', 7); ctx.fillStyle = '#FFE9A8'; ctx.fillRect(-223, -123, 446, 48);
    T('PRIZE CHEQUE', 0, -99, { size: 28, col: OUT, ls: 4 }); T('Pay: CHAMPIONS', -205, -40, { size: 28, col: OUT, align: 'left' });
    rr(-205, -2, 410, 86, 12); fo('#fff', 5); T('₹20,00,00,000', 0, 42, { size: 60, col: GREEN });
  });
  sparkle(1270, 1170, t, s2 + .55, YEL, 190, 12);
  par(1.4, [700, 1100], () => { ctx.fillStyle = '#05040F'; for (let i = -8; i < 16; i++) { const x = i * 120, h = Math.sin(t * 5 + i) * 14; ctx.beginPath(); ctx.arc(x, 1530 + h, 62, 0, 7); ctx.fill(); ctx.fillRect(x - 80, 1570 + h, 160, 400); if (i % 3 === 0) { ctx.lineWidth = 34; ctx.strokeStyle = '#05040F'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 50, 1600 + h); ctx.lineTo(x + 90, 1420 + h); ctx.stroke(); } } });
}

// ====================== 8 · TEAM VALUE (rocket through the roof) ======================
const H_END = () => P('out1') - .1;
const R0 = () => P('win2') + .35, R1 = () => P('win2', .4) + .05;      // rocket flight window
function rocketPt(sv) { if (sv < .3) { const u = sv / .3; return [560 + 340 * u, 1250 - 330 * Math.pow(u, 2.2)]; } const u = (sv - .3) / .7; return [900 + 30 * Math.sin(u * 9) * (1 - u), 920 - 1820 * u]; }
const rocketS = t => eIn(prog(t, R0(), R1() - R0())) * .55 + prog(t, R0(), R1() - R0()) * .45;
function camValue(t) {
  const s = G_END(), b = R1();
  const tip = rocketPt(rocketS(t));
  let c;
  if (t < R0()) c = K(t, [[s, 380, 1120, 1.15, 0], [R0(), 560, 1110, 1.0, 0]]);
  else if (t < b + .1) { const p = prog(t, R0(), .4); c = { x: lerp(560, 880, eIO(p)), y: Math.min(1110, tip[1] + 260 * (1 - p)), z: lerp(1.0, 1.1, p), r: 0 }; }
  else c = K(t, [[b + .1, 880, -640, 1.1, 0], [b + 1.6, 890, -650, 1.25, 0, lin], [b + 2.6, 640, 300, .3, 0, eIO], [H_END(), 640, 300, .29, 0, lin]]);
  c = handheld(t, c, .6); c = shake(t, c, [[b, 26]]);
  return whipOut(t, H_END(), whipIn(t, s, c), 600);
}
function sceneValue(t) {
  const s = G_END(), b = R1(), sv = rocketS(t), tip = rocketPt(sv);
  par(.35, [640, 300], () => { ctx.fillStyle = vgrad(-3500, 1500, ['#05051A', '#1A1450', '#6A3A8A', '#F08A6A', '#FFC48A']); ctx.fillRect(-6000, -3500, 13000, 5000); const rn = mulberry32(12); ctx.fillStyle = '#fff'; for (let i = 0; i < 160; i++) { ctx.globalAlpha = .3 + rn() * .7; ctx.beginPath(); ctx.arc(-3000 + rn() * 7000, -3400 + rn() * 3000, 2 + rn() * 4, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; });
  par(.7, [640, 300], () => { const rn = mulberry32(5); for (let i = -14; i < 20; i++) { if (i > -2 && i < 7) continue; const x = i * 190, h = 900 + rn() * 1500; ctx.fillStyle = rn() > .5 ? '#2A2560' : '#352F72'; ctx.fillRect(x, 1420 - h, 170, h + 3000); ctx.fillStyle = 'rgba(255,225,150,.7)'; for (let y = 1420 - h + 30; y < 3500; y += 60) for (let k = 0; k < 3; k++) if (rn() > .45) ctx.fillRect(x + 25 + k * 48, y, 22, 30); } });
  // our building (cut-away penthouse)
  ctx.fillStyle = '#4A3F8A'; ctx.fillRect(-160, 1420, 1400, 3000); ctx.fillStyle = 'rgba(255,225,150,.7)'; for (let y = 1480; y < 4300; y += 110) for (let x = -120; x < 1200; x += 120) ctx.fillRect(x, y, 70, 60);
  ctx.fillStyle = vgrad(520, 1420, ['#F6E2C6', '#F0D2AA']); ctx.fillRect(-120, 520, 1320, 900);
  rr(-160, 470, 1400, 60, 6); fo('#3A2F72', 6); rr(-160, 1410, 1400, 30, 4); fo('#3A2F72', 6);
  ol(6); ctx.strokeRect(-160, 470, 1400, 970);
  windowFrame(-60, 640, 420, 400, ['#FF9E7A', '#FFD3A0'], true);
  // hole in the roof once the rocket passes
  if (tip[1] < 520) { ctx.fillStyle = '#1A1450'; ctx.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28, r = (i % 2 ? 46 : 70); ctx.lineTo(900 + Math.cos(a) * r, 500 + Math.sin(a) * r * .6); } ctx.closePath(); fo('#1A1450', 5); for (let i = 0; i < 10; i++) { const p = t - (R0() + .55); if (p < 0 || p > 1.4) break; rr(900 + Math.cos(i) * 90 * p * 3, 500 - 300 * p + 700 * p * p * (1 + i % 3), 22, 16, 3); fo('#3A2F72', 3); } }
  // chart screen
  rr(500, 880, 520, 420, 16); fo('#1E1A40', 6); T('TEAM VALUE', 600, 915, { size: 26, col: YEL, ls: 3 });
  ol(4); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(540, 960); ctx.lineTo(540, 1260); ctx.lineTo(990, 1260); ctx.stroke();
  T('2008', 570, 1282, { size: 22, col: '#B9A8E0' }); T('TODAY', 950, 1282, { size: 22, col: '#B9A8E0' });
  if (t > R0() - .05) {
    const N = 120, pts = []; for (let i = 0; i <= N; i++) { const u = i / N * sv; pts.push(rocketPt(u)); }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = OUT; ctx.lineWidth = 22; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.strokeStyle = GREEN; ctx.lineWidth = 13; ctx.stroke();
    if (t < b) { const p2 = rocketPt(Math.max(0, sv - .01)); const ang = Math.atan2(tip[1] - p2[1], tip[0] - p2[0]); at(tip[0], tip[1], 1.4, ang + Math.PI / 4, () => T('🚀', 0, 0, { size: 70 })); for (let k = 0; k < 6; k++) { const q = (t * 6 + k / 6) % 1; ctx.fillStyle = `rgba(255,${180 - q * 120},60,${1 - q})`; ctx.beginPath(); ctx.arc(tip[0] - Math.cos(ang) * (40 + q * 90), tip[1] - Math.sin(ang) * (40 + q * 90), 16 * (1 - q) + 4, 0, 7); ctx.fill(); } }
  }
  if (t > b) { firework(900, -900, t, b, YEL, 40, 380); firework(900, -900, t, b + .15, PINK, 30, 260); const p = prog(t, b, .5); at(900, -900, eEl(p), -.05, () => { rr(-330, -95, 660, 190, 30); fo(YEL, 7); T('₹5,625 Cr', 0, -12, { size: 96, col: OUT }); T('Gujarat Titans · 2021', 0, 58, { size: 32, col: OUT }); }); }
  const point = t < R0() + .3 ? [2.0, 2.2 + Math.sin(t * 6) * .08] : [2.6, 2.9];
  person(300, 1405, 1.05, { ...OWNER, armR: point, armL: [-.4, .4], itemL: phoneItem(), mouth: t > R0() ? 'open' : 'grin', brow: 1, look: t > R0() + .3 ? [.5, -1] : [.8, -.3] }, t);
  moneyBag(470, 1410, .75, 1.2, t, t > R0() ? 'wow' : 'happy', 1);
}

// ====================== 9 · OUTRO (coin mountain) ======================
function camOutro(t) {
  const s = H_END(), mm = P('out1', .52), e = P('out2');
  let c = K(t, [[s, 440, 790, 2.5, .04], [mm - .1, 470, 800, 2.1, -.02, lin], [mm + .9, 560, 960, .6, 0, eIO], [e - .1, 560, 960, .63, 0, lin], [e + .6, 680, 1060, 1.6, 0, eIO], [e + 3, 680, 1060, 1.8, 0, lin]]);
  c = handheld(t, c); return whipIn(t, s, c, 600);
}
const PILE = (() => { const r = mulberry32(21), a = []; for (let i = 0; i < 260; i++) { const x = -900 + r() * 2900; const top = 1180 + Math.pow(Math.abs(x - 560) / 1000, 1.6) * 900; a.push([x, top + r() * 1200, r()]); } return a.sort((p, q) => p[1] - q[1]); })();
function sceneOutro(t) {
  const s = H_END();
  par(0, [560, 960], () => { ctx.fillStyle = vgrad(0, 1920, ['#FF9E5A', '#FFC48A', '#FFE2B0']); ctx.fillRect(-100, -100, 1300, 2200); ctx.save(); ctx.translate(540, 900); ctx.rotate(t * .25); ctx.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, 1600); ctx.lineTo(120, 1600); ctx.closePath(); ctx.fill(); } ctx.restore(); });
  ctx.beginPath(); ctx.moveTo(-1200, 3500); for (let x = -1200; x <= 2300; x += 40) ctx.lineTo(x, 1180 + Math.pow(Math.abs(x - 560) / 1000, 1.6) * 900 + 20); ctx.lineTo(2300, 3500); ctx.closePath(); fo(vgrad(1150, 2600, ['#FFC93C', '#E89B0C']), 7);
  for (const [x, y, r] of PILE) coin(x, y, 30 + r * 18, r * 3 + (r > .9 ? t * 4 : 0));
  for (const c of COINS) { const p = ((t - s) * .9 + c.d) % 1.6; const y = -200 + p * 1700 * (.7 + c.v * .5); coin(-300 + c.x * 1700, y, 22 + c.s * 14, t * (3 + c.w * 6)); }
  moneyBag(690, 1205, 1.25, 1.5 + .05 * Math.sin(t * 6), t, 'happy', 2);
  const d = Math.sin(t * 7);
  person(440, 1195, 1.0, { ...OWNER, armL: [-2.2 - d * .3, -2.8 - d * .3], armR: [2.2 - d * .3, 2.8 - d * .3], mouth: 'open', brow: 1, look: [.3, -.2], tilt: d * .08, jump: Math.abs(d) * 18 }, t);
  person(-80, 1420, .9, { ...FAN, armL: [-2.4, -2.9], itemL: flagItem(t), armR: [2.4, 2.9], mouth: 'open', jump: Math.abs(Math.sin(t * 6)) * 20 }, t);
  person(1180, 1420, .9, { ...PLAYER, armL: [-.4, -.2], armR: [2.4, 2.9], itemR: trophyItem(), mouth: 'open', brow: 1, jump: Math.abs(Math.sin(t * 6 + 1)) * 20 }, t);
}

// ====================== timeline & compositing ======================
const SCN = [
  { f: sceneAuction, cam: camAuction, e: A_END, pill: ['MONEY SECRETS 💰', YEL] },
  { f: sceneTV, cam: camTV, e: B_END, pill: ['SECRET #1', '#fff'] },
  { f: scenePool, cam: camPool, e: C_END, pill: ['SECRET #1', '#fff'] },
  { f: sceneSponsor, cam: camSponsor, e: D_END, pill: ['SECRET #2', '#fff'] },
  { f: sceneTickets, cam: camTickets, e: E_END, pill: ['SECRET #3', '#fff'] },
  { f: sceneMerch, cam: camMerch, e: F_END, pill: ['SECRET #4', '#fff'] },
  { f: sceneTrophy, cam: camTrophy, e: G_END, pill: ['SECRET #5', '#fff'] },
  { f: sceneValue, cam: camValue, e: H_END, pill: ['SECRET #5', '#fff'] },
  { f: sceneOutro, cam: camOutro, e: () => 1e9, pill: ['MONEY SECRETS 💰', YEL] },
];
function DURATION() { return VO.total + .45; }
function sceneIdx(t) { let k = 0; while (k < SCN.length - 1 && t >= SCN[k].e()) k++; return k; }

function captions(t) {
  const pages = []; for (const l of VO.lines) CAPS[l.id].forEach(([txt, f], i, arr) => pages.push({ txt, st: l.start + l.dur * f, en: i < arr.length - 1 ? l.start + l.dur * arr[i + 1][1] : l.start + l.dur }));
  pages.forEach((p, i) => p.hold = i < pages.length - 1 ? pages[i + 1].st : DURATION());
  const pg = pages.find(p => t >= p.st - .05 && t < p.hold); if (!pg) return;
  const size = 68, maxW = 900, lh = 1.12, cy = 740;
  ctx.font = `800 ${size}px ${FONT}`; ctx.letterSpacing = '0px';
  let hl = false; const words = pg.txt.split(' ').map(w => { const s = hl || w.startsWith('*'); if (w.startsWith('*')) { hl = true; w = w.slice(1); } if (/\*[^\w₹]*$/.test(w)) { w = w.replace('*', ''); hl = false; } return { w, hl: s, wd: ctx.measureText(w).width }; });
  const sp = size * .28, lines = []; let cur = [], cw = 0;
  for (const wd of words) { if (cur.length && cw + sp + wd.wd > maxW) { lines.push({ ws: cur, w: cw }); cur = []; cw = 0; } cw += (cur.length ? sp : 0) + wd.wd; cur.push(wd); }
  if (cur.length) lines.push({ ws: cur, w: cw });
  const bh = lines.length * size * lh;
  ctx.save(); const g = ctx.createRadialGradient(540, cy, 30, 540, cy, 560); g.addColorStop(0, 'rgba(25,8,40,.5)'); g.addColorStop(1, 'rgba(25,8,40,0)'); ctx.translate(540, cy); ctx.scale(1, (bh + 200) / 1120); ctx.translate(-540, -cy); ctx.fillStyle = g; ctx.fillRect(0, cy - 560, W, 1120); ctx.restore();
  const n = words.length, span = Math.max(.25, (pg.en - pg.st) * .8); let i = 0;
  lines.forEach((ln, li) => { let x = 540 - ln.w / 2; const y = cy + (li - (lines.length - 1) / 2) * size * lh;
    ln.ws.forEach(wd => { const p = prog(t, pg.st + span * (i / n), .2);
      if (p > 0) { ctx.save(); ctx.translate(x + wd.wd / 2, y + (1 - eOut(p)) * 16); const sc = lerp(.7, 1, eBack(p)); ctx.scale(sc, sc); ctx.globalAlpha = clamp(p * 4); ctx.font = `800 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        if (!EMOJI.test(wd.w)) { ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(42,22,64,.55)'; ctx.lineWidth = 16; ctx.strokeText(wd.w, 0, 9); ctx.strokeStyle = OUT; ctx.lineWidth = 14; ctx.strokeText(wd.w, 0, 4); }
        ctx.fillStyle = wd.hl ? YEL : '#fff'; ctx.fillText(wd.w, 0, 4); ctx.restore(); }
      x += wd.wd + sp; i++; }); });
  const k = sceneIdx(t), ks = k ? SCN[k - 1].e() : 0, pill = SCN[k].pill;
  at(540, cy - bh / 2 - 62, eBack(prog(t, ks + .05, .35)), 0, () => { ctx.font = `800 30px ${FONT}`; ctx.letterSpacing = '4px'; const w = ctx.measureText(pill[0]).width + 50; ctx.letterSpacing = '0px'; rr(-w / 2, -24, w, 48, 24); fo(pill[1], 4); T(pill[0], 0, 0, { size: 30, col: OUT, ls: 4 }); });
}
const EMOJI = /\p{Extended_Pictographic}/u;

function drawWorld(t, k) {
  ctx = OCTX; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px'; ctx.clearRect(0, 0, W, H);
  CAM = SCN[k].cam(t); ctx.save(); applyCam(CAM); SCN[k].f(t); ctx.restore();
  ctx = MAIN;
}
function render(t) {
  const k = sceneIdx(t);
  drawWorld(t, k);
  // camera-velocity motion blur (screen-space smear + zoom smear)
  const c0 = SCN[k].cam(t), c1 = SCN[k].cam(t - 1 / 30);
  const dx = (c1.x - c0.x) * c0.z, dy = (c1.y - c0.y) * c0.z, zr = c1.z / c0.z, mag = Math.hypot(dx, dy), zmag = Math.abs(Math.log(zr)) * 900;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  const n = (mag > 5 || zmag > 5) && mag < 900 ? Math.min(10, Math.ceil(Math.max(mag, zmag) / 12)) : 0;
  ctx.drawImage(OFF, 0, 0);
  for (let i = 1; i <= n; i++) { const f = i / n * .9; ctx.save(); ctx.globalAlpha = 1 / (i + 1); ctx.translate(CX + dx * f, CY + dy * f); const zs = Math.pow(zr, f); ctx.scale(zs, zs); ctx.translate(-CX, -CY); ctx.drawImage(OFF, 0, 0); ctx.restore(); }
  // grade + vignette
  const vg = ctx.createRadialGradient(540, 1050, 430, 540, 1050, 1200); vg.addColorStop(0, 'rgba(20,8,30,0)'); vg.addColorStop(1, 'rgba(20,8,30,.6)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if (k === 3) { const f = flashes(t); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); } }
  const e = prog(t, P('out2') - .1, .35); if (e > 0) { ctx.fillStyle = `rgba(24,10,40,${.55 * e})`; ctx.fillRect(0, 0, W, H); }
  captions(t);
  if (e > 0) chip(540, 1160, 'Follow for more ➜', prog(t, P('out2', .15), .4), PINK, '#fff', 54);
  if (SHOW_SAFE) { ctx.fillStyle = 'rgba(255,0,0,.25)'; ctx.fillRect(0, 0, W, 250); ctx.fillRect(0, H - 420, W, 420); ctx.fillRect(W - 130, 900, 130, H - 1320); }
}
window.render = render; window.DURATION = DURATION; window.setSafe = v => SHOW_SAFE = v; window.setVO = v => VO = v;
if (!location.search.includes('capture')) document.fonts.load(`800 60px Baloo`).then(() => { const t0 = performance.now(); (function loop() { render(((performance.now() - t0) / 1000) % DURATION()); requestAnimationFrame(loop); })(); });

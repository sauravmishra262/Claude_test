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


// ---- shared props from v3 ----
const BAGC = [['#FFB36B', '#E2721F', '#FFC995'], ['#FF8FB5', '#E2457A', '#FFB0CB'], ['#7FB2FF', '#3D6FD9', '#A6CAFF'], ['#FFE27A', '#E8B10C', '#FFEDA6'], ['#FF8080', '#D93636', '#FFA5A5'], ['#7FE0A0', '#2FA866', '#A8F0C4'], ['#8FE6F0', '#25A8C0', '#B5F2F7'], ['#C98AA8', '#8E3B5E', '#E0AFC4'], ['#D9D9E6', '#8E90A8', '#EDEDF5']];
function stall(x, cols, kind, t, keeper) {
  rr(x - 260, 990, 520, 430, 6); fo('#6B3A22', 6); awning(x - 280, 930, 560, cols);
  if (kind === 'jersey') { ol(4); ctx.beginPath(); ctx.moveTo(x - 240, 1040); ctx.lineTo(x + 240, 1040); ctx.stroke(); for (let i = 0; i < 5; i++) at(x - 200 + i * 100, 1085, .55, Math.sin(t * 2 + i) * .06, () => { ctx.beginPath(); ctx.moveTo(-40, -40); ctx.lineTo(-18, -46); ctx.quadraticCurveTo(0, -32, 18, -46); ctx.lineTo(40, -40); ctx.lineTo(58, -14); ctx.lineTo(40, -4); ctx.lineTo(36, 46); ctx.lineTo(-36, 46); ctx.lineTo(-40, -4); ctx.lineTo(-58, -14); ctx.closePath(); fo([TEAL, YEL, PINK, TEAL, YEL][i], 6); }); }
  if (kind === 'cap') for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) at(x - 165 + i * 110, 1060 + r * 80, .6, 0, cap);
  if (kind === 'flag') for (let i = 0; i < 5; i++) at(x - 200 + i * 100, 1160, .9, 0, flagItem(t + i));
  if (keeper) person(x + 120, 1330, .8, keeper, t);
  rr(x - 250, 1250, 500, 170, 8); fo('#A86E45', 6); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x - 244, 1262, 488, 10);
}
function poof(x, y, t, t0) { const p = prog(t, t0 - .05, .45); if (p <= 0 || p >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - p; ctx.fillStyle = '#fff'; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 70 * eOut(p), y + Math.sin(a) * 70 * eOut(p), 30 * (1 - p * .5), 0, 7); ctx.fill(); } ctx.restore(); }
function rocketPt(sv) { if (sv < .3) { const u = sv / .3; return [560 + 340 * u, 1250 - 330 * Math.pow(u, 2.2)]; } const u = (sv - .3) / .7; return [900 + 30 * Math.sin(u * 9) * (1 - u), 920 - 1820 * u]; }
const rocketS = t => eIn(prog(t, R0(), R1() - R0())) * .55 + prog(t, R0(), R1() - R0()) * .45;
const PILE = (() => { const r = mulberry32(21), a = []; for (let i = 0; i < 260; i++) { const x = -900 + r() * 2900; const top = 1180 + Math.pow(Math.abs(x - 560) / 1000, 1.6) * 900; a.push([x, top + r() * 1200, r()]); } return a.sort((p, q) => p[1] - q[1]); })();
// ===========================================================================
// v4 – calmer direction: 1–2 smooth camera moves per scene, soft dissolves,
// minimal in-scene text, clean fixed caption card. Action is framed below
// the caption zone (screen y > 780).
// ===========================================================================
const OFF2 = document.createElement('canvas'); OFF2.width = W; OFF2.height = H; const OCTX2 = OFF2.getContext('2d');
const calm = (t, c) => handheld(t, c, .25);
function smoothX(fn, t, win = .5, n = 8) { let s = 0; for (let i = 0; i < n; i++) s += fn(t - win * i / (n - 1)); return s / n; }

// ---------- 1 · AUCTION ----------
const A_END = () => P('tv1') - .1;
function camAuction(t) {
  const h2 = P('hook2');
  return calm(t, K(t, [[0, 560, 1120, 1.0, 0], [3.3, 540, 1120, 1.18, 0, lin], [4.2, 720, 1150, 1.4, 0], [h2 - .15, 740, 1160, 1.45, 0, lin], [h2 + .55, 430, 1060, 1.75, 0], [A_END() + .3, 425, 1050, 1.9, 0, lin]]));
}
function sceneAuction(t) {
  bigRect('#4A1C38');
  par(.6, [540, 1100], () => {
    ctx.fillStyle = vgrad(0, 1420, ['#3A1430', '#7E3456', '#5A2343']); ctx.fillRect(-1500, 0, 4200, 1420);
    for (let i = -3; i < 7; i++) { const x = i * 360 + 180; ol(4); ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 640); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 46, 680); ctx.quadraticCurveTo(x, 600, x + 46, 680); ctx.closePath(); fo('#FFC85A', 4); glow(x, 700, 240, '#FFC85A', .3); }
  });
  // compact LED board on the right
  rr(585, 880, 360, 250, 22); fo("#140B24", 7);
  T("PLAYER AUCTION", 765, 930, { size: 28, col: YEL, ls: 4 });
  const b = 2 + 15.5 * eOut(prog(t, .3, 3.2)); T(`₹${b.toFixed(1)} Cr`, 765, 1010, { size: 76, col: '#fff' });
  const sp = prog(t, 3.55, .3); if (sp > 0) at(765, 1080, lerp(1.6, 1, eOut(sp)), -.08, () => { rr(-100, -32, 200, 64, 14); fo('#FF3B3B', 5); T('SOLD', 0, 2, { size: 44 }); }, clamp(sp * 3));
  const h2 = P('hook2'), worry = t > h2 - .05, r0 = Math.max(pulse(t, -.2, 1.5), pulse(t, 2.0, 3.4));
  const o = { ...OWNER, noLegs: true };
  if (!worry) Object.assign(o, { armR: [lerp(.35, 2.2, r0), lerp(.1, 2.6, r0)], armL: [-.2, -.05], itemR: paddle('07'), mouth: r0 > .5 ? 'grin' : 'smile', brow: r0 > .5 ? 1 : 0, look: [.6, -.2] });
  else Object.assign(o, { armR: [2.5, -1.9 + Math.sin(t * 16) * .06], armL: [-.2, -.05], mouth: 'worried', brow: -1, look: [-.3, -.6], sweat: true, tilt: -.06 });
  person(330, 1395, 1.05, o, t);
  rr(120, 1250, 860, 175, 14); fo(TEAL, 6); ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fillRect(126, 1300, 848, 10);
  moneyBag(790, 1262, .9, lerp(1.15, .45, eIO(prog(t, 1.0, 3.6))), t, worry ? 'sad' : (t > 2.8 ? 'wow' : 'happy'));
  if (worry) chip(520, 880 + Math.sin(t * 3) * 5, '?', prog(t, h2 + .4, .35), YEL, OUT, 54);
}

// ---------- 2 · TV RIGHTS ----------
const B_END = () => P('tv3') - .1;
function camTV(t) {
  const s = A_END(), s2 = P('tv2');
  return calm(t, K(t, [[s, 800, 1060, 2.5, 0], [s + .8, 800, 1060, 2.35, 0, lin], [s + 2.1, 570, 1150, 1.0, 0], [s2 + 1.0, 600, 1150, 1.03, 0, lin], [s2 + 2.8, 1500, 1150, 1.0, 0], [B_END() + .3, 1510, 1140, 1.12, 0, lin]]));
}
function tvContent(t, s) {
  ctx.fillStyle = vgrad(-95, 95, ['#14123A', '#2B2466']); ctx.fillRect(-150, -95, 300, 190);
  for (let k = 0; k < 3; k++) { ctx.fillStyle = ['#2A2360', '#332A6E', '#3B317C'][k]; ctx.beginPath(); ctx.ellipse(0, 70, 240 - k * 35, 115 - k * 20, 0, Math.PI, 0); ctx.fill(); }
  ctx.fillStyle = '#2FA855'; ctx.beginPath(); ctx.ellipse(0, 95, 200, 70, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#D9C38A'; ctx.beginPath(); ctx.moveTo(-14, 32); ctx.lineTo(14, 32); ctx.lineTo(26, 95); ctx.lineTo(-26, 95); ctx.closePath(); ctx.fill();
  const tSix = s + .7, sw = t > tSix - .15 ? -1.6 * eOut(prog(t, tSix - .15, .15)) : 0;
  person(0, 88, .16, { ...PLAYER, armL: [-.8 + sw, -1.2 + sw], armR: [.2 + sw * .4, -.8 + sw], itemR: batItem(0), mouth: 'open', look: [0, -1], bob: 0 }, t);
  if (t > tSix && t < tSix + 1) { const p = t - tSix; coin(lerp(4, 170, p), 40 - 260 * p + 200 * p * p, 5, p * 20); }
  const sx = prog(t, tSix + .1, .4); if (sx > 0) T('SIX!', 0, -25, { size: 56, col: YEL, stroke: OUT, sw: 9, s: eBack(sx) });
  rr(-140, -86, 52, 22, 5); ctx.fillStyle = '#FF3B3B'; ctx.fill(); T('LIVE', -114, -75, { size: 15 });
}
function jar4(x, y, fill, val) {
  rr(x - 190, y - 470, 380, 470, 60); ctx.fillStyle = 'rgba(210,240,255,.35)'; ctx.fill();
  ctx.save(); rr(x - 190, y - 470, 380, 470, 60); ctx.clip(); const top = y - 30 - 400 * fill; ctx.fillStyle = vgrad(top, y, ['#FFD84D', '#E89B0C']); ctx.fillRect(x - 200, top, 400, y - top + 10); ctx.restore();
  rr(x - 190, y - 470, 380, 470, 60); ol(7); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; rr(x - 160, y - 430, 24, 330, 12); ctx.fill();
  rr(x - 150, y - 510, 300, 50, 16); fo('#B8BCD6', 6);
  rr(x - 150, y - 290, 300, val ? 150 : 80, 20); fo('#fff', 6); T('BCCI', x, y - 252, { size: 40, col: PURP, ls: 6 }); if (val) T(val, x, y - 190, { size: 56, col: OUT, maxW: 270 });
}
function sceneTV(t) {
  const s = A_END(), s2 = P('tv2');
  bigRect('#6B4A6E');
  par(.9, [570, 1150], () => {
    ctx.fillStyle = vgrad(300, 1420, ['#F6C98E', '#FAD7A8', '#F2B97E']); ctx.fillRect(-800, 300, 1950, 1120);
    windowFrame(110, 880, 200, 220, ['#8FC8FF', '#DDF0FF']);
    ctx.fillStyle = vgrad(300, 1420, ['#3E4580', '#5560A0']); ctx.fillRect(1150, 300, 1100, 1120); rr(1150, 300, 24, 1120, 0); fo('#2A2F5A', 5);
  });
  ctx.fillStyle = vgrad(1420, 1700, ['#B7794D', '#8E5A38']); ctx.fillRect(-800, 1420, 3000, 600);
  tvSet(800, 1105, 300, 190, t, 0);
  ctx.save(); ctx.translate(800, 1105); rr(-150, -95, 300, 190, 6); ctx.clip(); tvContent(t, s); ctx.restore();
  sofa(90, 1420, 470);
  const six = s + .9, ch = t > six && t < six + 1.8;
  person(205, 1408, .92, { sit: true, skin: '#C98B5E', hair: '#22161C', hairStyle: 'short', top: 'shirt', topCol: '#6E9A4A', pants: '#4A4A6A', ph: 2, armL: [-.2, .2], armR: ch ? [2.2, 2.8] : [1.3, 2.3], itemR: ch ? null : phoneItem(), mouth: ch ? 'open' : 'smile', look: [.9, 0], brow: ch ? 1 : 0 }, t);
  person(400, 1408, .72, { ...FAN, sit: true, ph: 3, armL: ch ? [-2.4, -2.8] : [-.4, 1.2], armR: ch ? [2.4, 2.8] : [.3, -.6], itemL: ch ? null : popcornItem(), mouth: ch ? 'open' : 'grin', look: [.9, 0], jump: ch ? Math.abs(Math.sin(t * 7)) * 12 : 0 }, t);
  plant(1060, 1420, .9);
  coinArc(t, s2 + .6, 16, [800, 1100], [1500, 1000], .9, .16, 22, 260);
  const v = Math.round(48390 * eOut(prog(t, s2 + 1.6, 1.8)));
  jar4(1500, 1410, .15 + .75 * eOut(prog(t, s2 + 1.4, 2.6)), `₹${v.toLocaleString('en-IN')} Cr`);
}

// ---------- 3 · POOL SPLIT ----------
const C_END = () => P('sp1') - .1;
const BAGX = i => 420 + i * 175;
function camPool(t) {
  const s = B_END(), big = P('tv3', .58);
  return calm(t, K(t, [[s, 480, 1170, .72, 0], [s + .35, 480, 1170, .72, 0], [big, 1700, 1170, .74, 0], [C_END() + .3, 1880, 1180, .9, 0, lin]]));
}
const flowX = t => lerp(120, 2050, prog(t, B_END() + .3, P('tv3', .58) - B_END() - .2));
function scenePool(t) {
  const s = B_END();
  bigRect('#2A1F5C');
  par(.5, [1200, 1150], () => { ctx.fillStyle = vgrad(200, 1420, ['#1E1650', '#3E2A7A', '#6A48A8']); ctx.fillRect(-1500, 200, 5500, 1220); });
  ctx.fillStyle = vgrad(1400, 1800, ['#4A3488', '#2A1F5C']); ctx.fillRect(-1500, 1400, 5500, 600);
  at(60, 1170, .8, lerp(0, .85, eIO(prog(t, s, .6))), () => jar4(0, 230, .8, ''));
  rr(120, 900, 1980, 60, 30); fo('#F4B41A', 6); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(140, 910, 1940, 10);
  for (let i = 0; i < 10; i++) {
    const x = BAGX(i), ours = i === 9, tRecv = s + .3 + (x - 120) / 1930 * (P('tv3', .58) - s - .5);
    rr(x - 20, 955, 40, 40, 8); fo('#E89B0C', 5);
    for (let k = 0; k < 4; k++) { const p = prog(t, tRecv + k * .15, .45); if (p > 0 && p < 1) coin(x, lerp(990, ours ? 1240 : 1280, eIn(p)), 15, k + p * 6); }
    moneyBag(x, 1400, ours ? 1.0 : .62, lerp(.45, ours ? 1.35 : 1.0, eOut(prog(t, tRecv + .1, 1.0))), t, 'happy', i * .7, ours ? undefined : BAGC[i], ours ? 'TEAM' : null);
  }
  const yay = t > P('tv3', .58);
  person(2130, 1405, 1.0, { ...OWNER, armL: yay ? [-2.5, -2.9] : [-.3, -.1], armR: yay ? [2.5, 2.9] : [.3, .1], mouth: yay ? 'open' : 'grin', brow: 1, look: [-.7, -.2], jump: yay ? Math.abs(Math.sin(t * 6)) * 18 : 0 }, t);
}

// ---------- 4 · SPONSORS ----------
const D_END = () => P('tk1') - .1;
const SP = () => { const s2 = P('sp1', .32); return [s2 + .1, s2 + .55, s2 + .8, s2 + 1.15, s2 + 1.5]; };
function camSponsor(t) {
  const s = C_END(), ts = SP();
  return calm(t, K(t, [[s, 540, 1140, .95, 0], [ts[0] - .5, 540, 1140, 1.0, 0, lin], [ts[1] + .2, 540, 1170, 1.35, 0], [ts[4] + .4, 540, 1170, 1.4, 0, lin], [D_END() + .3, 540, 1150, 1.05, 0]]));
}
function sceneSponsor(t) {
  const s = C_END(), ts = SP();
  bigRect('#2A2050');
  par(.8, [540, 1150], () => { const g = ctx.createRadialGradient(540, 1050, 50, 540, 1050, 900); g.addColorStop(0, '#5C4AA8'); g.addColorStop(1, '#241A4A'); ctx.fillStyle = g; ctx.fillRect(-600, 300, 2300, 1120); });
  ctx.fillStyle = vgrad(1420, 1800, ['#3A2E6A', '#1D1636']); ctx.fillRect(-600, 1420, 2300, 600);
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.ellipse(540, 1420, 360, 40, 0, 0, 7); ctx.fill();
  for (const [x, d] of [[90, 1], [990, -1]]) { ol(6); ctx.beginPath(); ctx.moveTo(x, 1420); ctx.lineTo(x, 960); ctx.stroke(); at(x, 920, 1, d * .25, () => { rr(-80, -100, 160, 200, 16); fo('#fff', 6); glow(0, 0, 220, '#FFFFFF', .35); }); }
  person(540, 1405, 1.0, { ...PLAYER, armL: [-.55, -.25], armR: [.55, .2], itemL: helmetItem(prog(t, ts[3], .3)), itemR: batItem(prog(t, ts[4], .3)), chestLogo: prog(t, ts[0], .3),
    logoSleeve: [prog(t, ts[1], .3), prog(t, ts[2], .3)], mouth: t > ts[0] ? 'grin' : 'smile', brow: t > ts[4] ? 1 : 0, look: [0, 0] }, t);
  const spots = [[540, 1160], [468, 1128], [612, 1128], [416, 1190], [620, 1090]];
  spots.forEach(([x, y], i) => sparkle(x, y, t, ts[i], YEL, 34, 8));
}
function flashes(t) { const s = C_END(); let a = 0; for (const f of [.3, 4.0]) { const p = t - (s + f); if (p >= 0 && p < .2) a = Math.max(a, .22 * (1 - p / .2)); } return a; }

// ---------- 5 · TICKETS ----------
const E_END = () => P('mr1') - .1;
function camTickets(t) {
  const s = D_END(), up = P('tk1', .24), dn = P('tk1', .47);
  return calm(t, K(t, [[s, 1080, 1160, 1.0, 0], [up - .1, 640, 1160, 1.0, 0], [up + 1.0, 820, 640, .8, 0], [dn + .1, 820, 650, .8, 0, lin], [dn + 1.5, 360, 1170, 1.15, 0], [E_END() + .3, 340, 1170, 1.22, 0, lin]]));
}
const QUEUE4 = [
  { x: 600, o: { ...FAN }, pay: true },
  { x: 830, o: { skin: '#D6A27A', hair: '#3A2420', hairStyle: 'bun', top: 'tee', topCol: PINK, pants: '#4A4A6A', ph: 5 }, flag: true },
  { x: 1050, o: { ...FAN, num: '1', ph: 2.2 }, s: .72 },
  { x: 1260, o: { skin: '#C98B5E', hair: '#22161C', hairStyle: 'short', top: 'jersey', topCol: YEL, trim: TEAL, sleeveCol: YEL, pants: '#2C3E7A', num: '10', ph: 4 } },
];
function sceneTickets(t) {
  const s = D_END(), up = P('tk1', .24), dn = P('tk1', .47);
  bigRect('#1A1240');
  par(.25, [820, 900], () => { ctx.fillStyle = vgrad(-1200, 1420, ['#120C34', '#2B1E5C', '#B84C7A', '#F59A6A']); ctx.fillRect(-3000, -1200, 8000, 2620); });
  par(.92, [820, 900], () => {
    for (let k = 0; k < 3; k++) { const y = 860 - k * 120; ctx.fillStyle = ['#3A2A6A', '#42307A', '#4A3688', '#523C96'][k]; ctx.fillRect(-700, y - 120, 3000, 125); crowdRow(-680, 2280, y - 55, 15, t * .5, 30 + k, undefined, 3, 2.3); }
    rr(520, 260, 600, 190, 22); fo('#140B24', 7);
    for (let i = 0; i < 7; i++) { const p = prog(t, up + .7 + i * .12, .35); at(580 + i * 80, 355, eBack(p), 0, () => { ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); fo(TEAL, 5); T(String(i + 1), 0, 2, { size: 34 }); }); }
    for (const fx of [-200, 1800]) { ol(10); ctx.beginPath(); ctx.moveTo(fx, 900); ctx.lineTo(fx, 100); ctx.stroke(); rr(fx - 70, 40, 140, 80, 10); fo('#5B638F', 5); glow(fx, 80, 320, '#FFF6C8', .35); }
  });
  ctx.fillStyle = '#2E2160'; ctx.fillRect(-700, 880, 3200, 540); rr(-700, 860, 3200, 40, 10); fo('#43358A', 6);
  for (let x = -600; x < 2400; x += 420) { ctx.beginPath(); ctx.moveTo(x, 1420); ctx.lineTo(x, 1060); ctx.quadraticCurveTo(x + 110, 970, x + 220, 1060); ctx.lineTo(x + 220, 1420); fo('#241A52', 5); }
  ctx.fillStyle = vgrad(1420, 1800, ['#7A5A4A', '#4A3428']); ctx.fillRect(-700, 1420, 3200, 600);
  rr(200, 1050, 300, 370, 12); fo('#E2312F', 6); rr(220, 1000, 260, 64, 10); fo(YEL, 5); T('TICKETS', 350, 1034, { size: 38, col: OUT });
  rr(240, 1110, 220, 150, 10); fo('#FFE9C9', 5);
  ctx.save(); rr(240, 1110, 220, 150, 10); ctx.clip(); person(350, 1420, .62, { skin: '#C98B5E', hair: '#3A2A22', hairStyle: 'bun', top: 'shirt', topCol: '#3D7BD9', ph: 4, armL: [-.2, 0], armR: [1.6, 1.4], itemR: ticketItem(), noLegs: true, look: [.8, 0], mouth: 'smile' }, t); ctx.restore();
  rr(220, 1255, 260, 26, 6); fo('#A86E45', 5);
  for (const q of QUEUE4) {
    const o = { ...q.o, mouth: 'grin', look: [-.6, 0] };
    if (q.pay) Object.assign(o, { armL: [-1.4, -1.5], itemL: cashItem(), armR: [.3, .1] });
    else if (q.flag) Object.assign(o, { armL: [-2.3, -2.9], itemL: flagItem(t), armR: [.3, .1], mouth: 'open' });
    person(q.x, 1408, (q.s || 1) * .95, o, t);
  }
  moneyBag(90, 1410, .85, lerp(.6, 1.3, eOut(prog(t, dn + .9, 1.8))), t, 'happy', 1.4);
  coinArc(t, dn + .9, 8, [340, 1160], [90, 1290], .6, .18, 18, 140);
}

// ---------- 6 · MERCH ----------
const F_END = () => P('win1') - .1;
function fanX(t) { const s = E_END(), s2 = P('mr1', .3); return t < s2 ? lerp(60, 430, eIO(prog(t, s, s2 - s))) : t < s2 + .8 ? 430 : t < s2 + 1.4 ? lerp(430, 1130, eIO(prog(t, s2 + .8, .6))) : t < s2 + 1.7 ? 1130 : lerp(1130, 1830, eIO(prog(t, s2 + 1.7, .6))); }
function camMerch(t) {
  const s2 = P('mr1', .3); let c = { x: smoothX(fanX, t, .7) + 120, y: 1160, z: 1.05, r: 0 };
  const p = eIO(prog(t, s2 + 2.5, 1.0)); c.x = lerp(c.x, 1500, p); c.z = lerp(1.05, .82, p); c.y = lerp(1160, 1130, p);
  return calm(t, c);
}
function sceneMerch(t) {
  const s2 = P('mr1', .3), up = [s2 + .2, s2 + 1.45, s2 + 2.35];
  bigRect('#F3B97A');
  par(.6, [900, 1150], () => { ctx.fillStyle = vgrad(300, 1420, ['#F7C88E', '#FBD9A6', '#F3B97A']); ctx.fillRect(-1500, 300, 5000, 1120); });
  ctx.fillStyle = vgrad(1420, 1800, ['#C98A5A', '#8E5A38']); ctx.fillRect(-1500, 1420, 5000, 600);
  const kp = { skin: '#B97A4F', hair: '#E8E8EE', hairStyle: 'bald', top: 'kurta', topCol: '#F5F2EA', mustache: true, mustacheCol: '#E8E8EE', tilak: true, glasses: true, ph: 6, noLegs: true, armL: [-.3, -.1], armR: [-.3, -.1], mouth: 'grin', look: [-.8, 0], sleeveCol: '#F5F2EA' };
  stall(520, [TEAL, '#fff'], 'jersey', t, kp);
  stall(1220, ['#FF8A3D', '#fff'], 'cap', t, { skin: '#E0A97E', hair: '#2A1A1A', hairStyle: 'bun', top: 'tee', topCol: '#8C5BE8', ph: 2, noLegs: true, armL: [-.3, -.1], armR: [-.3, -.1], mouth: 'smile', look: [-.8, 0] });
  stall(1920, [PINK, '#fff'], 'flag', t, { skin: '#A86B45', hair: '#22161C', hairStyle: 'short', top: 'shirt', topCol: '#3D7BD9', ph: 4, noLegs: true, armL: [-.3, -.1], armR: [-.3, -.1], mouth: 'grin', look: [-.8, 0] });
  const fx = fanX(t), walking = Math.abs(fanX(t + .03) - fx) > .5;
  const kJ = t > up[0], kC = prog(t, up[1], .3), kF = t > up[2];
  [[up[0], fx, 1180], [up[1], fx, 950], [up[2], fx + 80, 1000]].forEach(([u, x, y]) => poof(x, y, t, u));
  const cheer = t > up[2] + .4;
  person(fx, 1408, 1.0, { skin: '#C98B5E', hair: '#22161C', hairStyle: 'short', top: kJ ? 'jersey' : 'tee', topCol: kJ ? TEAL : '#9AA3B5', trim: YEL, sleeveCol: kJ ? TEAL : '#9AA3B5', pants: '#2C3E7A', num: '7', cap: kC, facepaint: kJ, ph: 2, walk: walking,
    armL: kF ? [-2.3, -2.9] : walking ? [-.2 + Math.sin(t * 9) * .3, -.1 + Math.sin(t * 9) * .3] : [-.25, -.05], armR: walking ? [.2 - Math.sin(t * 9) * .3, .1 - Math.sin(t * 9) * .3] : [.3, .1],
    itemL: kF ? flagItem(t) : null, mouth: kJ ? 'open' : 'smile', brow: kJ ? 1 : 0, look: [.8, 0], jump: cheer ? Math.abs(Math.sin(t * 5)) * 12 : 0 }, t);
}

// ---------- 7 · CHAMPIONS ----------
const G_END = () => P('win2') - .1;
function camTrophy(t) {
  const s = F_END(), s2 = P('win1', .48);
  return calm(t, K(t, [[s, 560, 1180, .85, 0], [s2, 470, 1110, 1.2, 0, lin], [s2 + 1.0, 1050, 1170, 1.15, 0], [G_END() + .3, 1080, 1170, 1.22, 0, lin]]));
}
function sceneTrophy(t) {
  const s = F_END(), s2 = P('win1', .48);
  bigRect('#0B0A26');
  par(.25, [800, 1100], () => { ctx.fillStyle = vgrad(0, 1420, ['#05051A', '#121446', '#2A2070']); ctx.fillRect(-2500, -600, 6000, 2020); [[s + .5, 250, 420, YEL], [s + 1.3, 1150, 380, PINK], [s + 2.3, 700, 300, TEAL]].forEach(([t0, x, y, c]) => firework(x, y, t, t0, c, 28, 200)); });
  par(.55, [800, 1100], () => { for (let k = 0; k < 3; k++) { ctx.fillStyle = ['#15123A', '#1B1647', '#221B56'][k]; ctx.fillRect(-1600, 820 + k * 130, 4800, 140); } });
  for (const [x, a] of [[160, .28], [1000, -.28]]) { ctx.save(); ctx.translate(x, 640); ctx.rotate(a + Math.sin(t * .8 + x) * .06); const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(255,240,200,.28)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.lineTo(240, 900); ctx.lineTo(-240, 900); ctx.closePath(); ctx.fill(); ctx.restore(); }
  rr(-300, 1360, 2200, 70, 10); fo('#3B2F7A', 6);
  ctx.fillStyle = vgrad(1430, 1800, ['#2A2050', '#0B0A26']); ctx.fillRect(-1500, 1430, 5000, 600);
  const lift = eBack(prog(t, s + .2, .6));
  person(400, 1400, .95, { ...PLAYER, num: '7', armL: [lerp(-.3, -2.75, lift), lerp(-.1, -3.2, lift)], armR: [lerp(.3, 2.75, lift), lerp(.1, 3.2, lift)], mouth: 'open', brow: 1, look: [0, -.8] }, t);
  person(660, 1400, .88, { ...PLAYER, hairStyle: 'spiky', skin: '#C98B5E', num: '18', ph: 2, armL: [-2.4, -2.9], armR: [.4, .2], mouth: 'open', brow: 1, look: [-.7, -.6], jump: Math.abs(Math.sin(t * 4 + 1)) * 10 }, t);
  if (lift > 0) { const bob = Math.sin(t * 3.4 + .5) * 3 * .95; const hy = 1400 + bob + .95 * lerp(-146, -454, lift); glow(400, hy - 60, 160, '#FFD23F', .5 * lift); trophy(400, hy - 50, 1.4); }
  for (const c of CONF.slice(0, 60)) { const p = t - (s + .5); if (p < 0) break; const x = 400 + c.vx * p * .6, y = 900 + c.vy * p * .6 + 800 * p * p; if (y > 1500) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(c.r + c.w * p * .5); ctx.scale(1, Math.cos(p * 6 + c.r)); ctx.fillStyle = c.c; ctx.fillRect(-c.sz / 2, -c.sz / 4, c.sz, c.sz / 2); ctx.restore(); }
  const cp = prog(t, s2 + .5, .5);
  at(1080, 1190, eBack(cp), -.04, () => {
    rr(-220, -110, 440, 220, 16); fo('#FFF8E6', 7); ctx.fillStyle = '#FFE9A8'; ctx.fillRect(-213, -103, 426, 50);
    T('PRIZE MONEY', 0, -78, { size: 30, col: OUT, ls: 4 }); rr(-190, -20, 380, 100, 14); fo('#fff', 5); T('₹20 Crore', 0, 31, { size: 64, col: GREEN });
  });
}

// ---------- 8 · TEAM VALUE ----------
const H_END = () => P('out1') - .1;
const R0 = () => P('win2') + .45, R1 = () => P('win2', .4) + .2;
function camValue(t) {
  const s = G_END(), b = R1(), tip = rocketPt(rocketS(t));
  if (t < R0()) return calm(t, K(t, [[s, 520, 1150, 1.0, 0], [R0(), 600, 1150, 1.0, 0]]));
  if (t < b + .2) { const p = eIO(prog(t, R0(), .6)); return calm(t, { x: lerp(600, 880, p), y: Math.min(1150, lerp(1150, tip[1] + 260, p)), z: 1.0, r: 0 }); }
  return calm(t, K(t, [[b + .2, 880, -640, 1.0, 0], [b + 1.3, 880, -640, 1.05, 0, lin], [b + 2.6, 640, 500, .42, 0], [H_END() + .3, 640, 500, .41, 0, lin]]));
}
function sceneValue(t) {
  const s = G_END(), b = R1(), sv = rocketS(t), tip = rocketPt(sv);
  par(.35, [640, 500], () => { ctx.fillStyle = vgrad(-3000, 1500, ['#05051A', '#1A1450', '#6A3A8A', '#F08A6A', '#FFC48A']); ctx.fillRect(-6000, -3000, 13000, 4500); const rn = mulberry32(12); ctx.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { ctx.globalAlpha = .3 + rn() * .5; ctx.beginPath(); ctx.arc(-3000 + rn() * 7000, -2900 + rn() * 2500, 2 + rn() * 3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; });
  par(.7, [640, 500], () => { const rn = mulberry32(5); for (let i = -12; i < 18; i++) { if (i > -2 && i < 7) continue; const x = i * 190, h = 900 + rn() * 1400; ctx.fillStyle = rn() > .5 ? '#2A2560' : '#352F72'; ctx.fillRect(x, 1420 - h, 170, h + 3000); } });
  ctx.fillStyle = '#4A3F8A'; ctx.fillRect(-160, 1420, 1400, 3000);
  ctx.fillStyle = vgrad(520, 1420, ['#F6E2C6', '#F0D2AA']); ctx.fillRect(-120, 520, 1320, 900);
  rr(-160, 470, 1400, 60, 6); fo('#3A2F72', 6); rr(-160, 1410, 1400, 30, 4); fo('#3A2F72', 6); ol(6); ctx.strokeRect(-160, 470, 1400, 970);
  windowFrame(-60, 700, 360, 340, ['#FF9E7A', '#FFD3A0'], true);
  if (tip[1] < 500) { ctx.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28, r = (i % 2 ? 46 : 70); ctx.lineTo(900 + Math.cos(a) * r, 500 + Math.sin(a) * r * .6); } ctx.closePath(); fo('#1A1450', 5); }
  rr(500, 900, 520, 400, 16); fo('#1E1A40', 6); T('TEAM VALUE', 640, 940, { size: 28, col: YEL, ls: 3 });
  ol(4); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(540, 980); ctx.lineTo(540, 1260); ctx.lineTo(990, 1260); ctx.stroke();
  if (t > R0() - .05) {
    const N = 120, pts = []; for (let i = 0; i <= N; i++) pts.push(rocketPt(i / N * sv));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = OUT; ctx.lineWidth = 22; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke(); ctx.strokeStyle = GREEN; ctx.lineWidth = 13; ctx.stroke();
    if (t < b) { const p2 = rocketPt(Math.max(0, sv - .01)); const ang = Math.atan2(tip[1] - p2[1], tip[0] - p2[0]); at(tip[0], tip[1], 1.4, ang + Math.PI / 4, () => T('🚀', 0, 0, { size: 70 })); }
  }
  if (t > b) { firework(900, -900, t, b, YEL, 36, 360); const p = prog(t, b, .5); coin(900, -900, 110 * eBack(p), 0); }
  person(300, 1405, 1.05, { ...OWNER, armR: t < R0() + .3 ? [2.0, 2.2] : [2.6, 2.9], armL: [-.4, .4], mouth: t > R0() ? 'open' : 'grin', brow: 1, look: t > R0() + .3 ? [.5, -1] : [.8, -.3] }, t);
}

// ---------- 9 · OUTRO ----------
function camOutro(t) {
  const s = H_END(), mm = P('out1', .52), e = P('out2');
  return calm(t, K(t, [[s, 450, 930, 1.65, 0], [mm - .1, 460, 920, 1.78, 0, lin], [mm + 1.2, 560, 1080, .78, 0], [e - .1, 560, 1080, .8, 0, lin], [e + 1.0, 690, 1150, 1.25, 0], [e + 3, 690, 1150, 1.3, 0, lin]]));
}
function sceneOutro(t) {
  const s = H_END();
  par(0, [560, 1080], () => { ctx.fillStyle = vgrad(0, 1920, ['#FF9E5A', '#FFC48A', '#FFE2B0']); ctx.fillRect(-100, -100, 1300, 2200); ctx.save(); ctx.translate(540, 1000); ctx.rotate(t * .12); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, 1600); ctx.lineTo(120, 1600); ctx.closePath(); ctx.fill(); } ctx.restore(); });
  ctx.beginPath(); ctx.moveTo(-1200, 3500); for (let x = -1200; x <= 2300; x += 40) ctx.lineTo(x, 1180 + Math.pow(Math.abs(x - 560) / 1000, 1.6) * 900 + 20); ctx.lineTo(2300, 3500); ctx.closePath(); fo(vgrad(1150, 2600, ['#FFC93C', '#E89B0C']), 7);
  for (const [x, y, r] of PILE) coin(x, y, 30 + r * 18, r * 3);
  for (const c of COINS.slice(0, 18)) { const p = ((t - s) * .6 + c.d) % 1.6; coin(-200 + c.x * 1500, 300 + p * 1300, 22 + c.s * 10, t * (2 + c.w * 3)); }
  moneyBag(690, 1205, 1.25, 1.5, t, 'happy', 2);
  const d = Math.sin(t * 5);
  person(440, 1195, 1.0, { ...OWNER, armL: [-2.3 - d * .2, -2.8 - d * .2], armR: [2.3 - d * .2, 2.8 - d * .2], mouth: 'open', brow: 1, look: [.3, -.2], tilt: d * .05, jump: Math.abs(d) * 12 }, t);
}

// ====================== timeline & compositing ======================
const SCN = [
  { f: sceneAuction, cam: camAuction, e: A_END, pill: 'MONEY SECRETS' },
  { f: sceneTV, cam: camTV, e: B_END, pill: 'SECRET #1' },
  { f: scenePool, cam: camPool, e: C_END, pill: 'SECRET #1' },
  { f: sceneSponsor, cam: camSponsor, e: D_END, pill: 'SECRET #2' },
  { f: sceneTickets, cam: camTickets, e: E_END, pill: 'SECRET #3' },
  { f: sceneMerch, cam: camMerch, e: F_END, pill: 'SECRET #4' },
  { f: sceneTrophy, cam: camTrophy, e: G_END, pill: 'SECRET #5' },
  { f: sceneValue, cam: camValue, e: H_END, pill: 'SECRET #5' },
  { f: sceneOutro, cam: camOutro, e: () => 1e9, pill: 'MONEY SECRETS' },
];
function DURATION() { return VO.total + .45; }
function sceneIdx(t) { let k = 0; while (k < SCN.length - 1 && t >= SCN[k].e()) k++; return k; }

// clean caption card: one phrase at a time, fixed position, gentle fade/rise
const CAP_Y = 650;
function captions(t) {
  const pages = []; for (const l of VO.lines) CAPS[l.id].forEach(([txt, f], i, arr) => pages.push({ txt, st: l.start + l.dur * f }));
  pages.forEach((p, i) => p.en = i < pages.length - 1 ? pages[i + 1].st : DURATION());
  const pg = pages.find(p => t >= p.st - .08 && t < p.en); if (!pg) return;
  const size = 58, maxW = 820, lh = 1.18;
  ctx.font = `800 ${size}px ${FONT}`; ctx.letterSpacing = '0px';
  let hl = false; const words = pg.txt.split(' ').map(w => { const s = hl || w.startsWith('*'); if (w.startsWith('*')) { hl = true; w = w.slice(1); } if (/\*[^\w₹]*$/.test(w)) { w = w.replace('*', ''); hl = false; } return { w, hl: s, wd: ctx.measureText(w).width }; });
  for (let i = words.length - 1; i > 0; i--) if (EMOJI.test(words[i].w) && !/\w/.test(words[i].w)) { const a = words[i - 1]; a.tail = words[i]; a.wd += size * .27 + words[i].wd; words.splice(i, 1); }
  const sp = size * .27, lines = []; let cur = [], cw = 0;
  for (const wd of words) { if (cur.length && cw + sp + wd.wd > maxW) { lines.push({ ws: cur, w: cw }); cur = []; cw = 0; } cw += (cur.length ? sp : 0) + wd.wd; cur.push(wd); }
  if (cur.length) lines.push({ ws: cur, w: cw });
  const bw = Math.max(...lines.map(l => l.w)) + 80, bh = lines.length * size * lh + 46;
  const a = eOut(prog(t, pg.st - .08, .22)) * (1 - prog(t, pg.en - .1, .1)), dy = (1 - eOut(prog(t, pg.st - .08, .25))) * 14;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, dy);
  rr(540 - bw / 2, CAP_Y - bh / 2 + 6, bw, bh, 28); ctx.fillStyle = 'rgba(10,4,20,.25)'; ctx.fill();
  rr(540 - bw / 2, CAP_Y - bh / 2, bw, bh, 28); ctx.fillStyle = 'rgba(28,14,48,.86)'; ctx.fill();
  lines.forEach((ln, li) => { let x = 540 - ln.w / 2; const y = CAP_Y + (li - (lines.length - 1) / 2) * size * lh + 4;
    ln.ws.forEach(wd => { ctx.font = `800 ${size}px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = wd.hl ? YEL : '#fff'; ctx.fillText(wd.w, x, y); if (wd.tail) { ctx.fillStyle = wd.tail.hl ? YEL : '#fff'; ctx.fillText(wd.tail.w, x + wd.wd - wd.tail.wd, y); } x += wd.wd + sp; }); });
  ctx.restore();
  // small section label above the card (only changes between scenes)
  const k = sceneIdx(t), ks = k ? SCN[k - 1].e() : 0, label = SCN[k].pill;
  ctx.save(); ctx.globalAlpha = eOut(prog(t, ks, .4)); ctx.font = `800 32px ${FONT}`; ctx.letterSpacing = '5px'; const lw = ctx.measureText(label).width + 50; ctx.letterSpacing = '0px';
  rr(540 - lw / 2, CAP_Y - bh / 2 - 74, lw, 52, 26); ctx.fillStyle = YEL; ctx.fill(); T(label, 540, CAP_Y - bh / 2 - 47, { size: 32, col: OUT, ls: 5 }); ctx.restore();
}
const EMOJI = /\p{Extended_Pictographic}/u;

function drawWorldTo(c2d, t, k) {
  ctx = c2d; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px'; ctx.clearRect(0, 0, W, H);
  CAM = SCN[k].cam(t); ctx.save(); applyCam(CAM); SCN[k].f(t); ctx.restore(); ctx = MAIN;
}
const XF = .45;   // dissolve length
function render(t) {
  const k = sceneIdx(t);
  drawWorldTo(OCTX, t, k);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  // gentle motion blur only for faster camera moves
  const c0 = SCN[k].cam(t), c1 = SCN[k].cam(t - 1 / 30);
  const dx = (c1.x - c0.x) * c0.z, dy = (c1.y - c0.y) * c0.z, zr = c1.z / c0.z, m = Math.max(Math.hypot(dx, dy), Math.abs(Math.log(zr)) * 900);
  const n = m > 18 ? Math.min(4, Math.ceil(m / 24)) : 0;
  ctx.drawImage(OFF, 0, 0);
  for (let i = 1; i <= n; i++) { const f = i / n * .4; ctx.save(); ctx.globalAlpha = 1 / (i + 1); ctx.translate(CX + dx * f, CY + dy * f); const zs = Math.pow(zr, f); ctx.scale(zs, zs); ctx.translate(-CX, -CY); ctx.drawImage(OFF, 0, 0); ctx.restore(); }
  // soft dissolve into the next scene
  if (k < SCN.length - 1) { const e = SCN[k].e(), p = prog(t, e - XF, XF); if (p > 0) { drawWorldTo(OCTX2, t, k + 1); ctx.save(); ctx.globalAlpha = eIO(p); ctx.drawImage(OFF2, 0, 0); ctx.restore(); } }
  const vg = ctx.createRadialGradient(540, 1100, 450, 540, 1100, 1200); vg.addColorStop(0, 'rgba(20,8,30,0)'); vg.addColorStop(1, 'rgba(20,8,30,.5)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if (k === 3) { const f = flashes(t); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); } }
  captions(t);
  if (SHOW_SAFE) { ctx.fillStyle = 'rgba(255,0,0,.25)'; ctx.fillRect(0, 0, W, 250); ctx.fillRect(0, H - 420, W, 420); ctx.fillRect(W - 130, 900, 130, H - 1320); }
}
window.render = render; window.DURATION = DURATION; window.setSafe = v => SHOW_SAFE = v; window.setVO = v => VO = v;
if (!location.search.includes('capture')) document.fonts.load(`800 60px Baloo`).then(() => { const t0 = performance.now(); (function loop() { render(((performance.now() - t0) / 1000) % DURATION()); requestAnimationFrame(loop); })(); });

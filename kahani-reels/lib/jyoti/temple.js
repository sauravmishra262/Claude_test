// Temples 2-12 of the Jyotirlinga long video, each built in 3D at its place, plus the story props
// (divine lights for gods and demons, the race round the earth, Ravana's linga, Sita's sand linga, the corridor,
// the city under the sea, Kashi on the trident, Kedarnath's flood, Ghushma's lake). One scene; each temple is a group.
import { THREE, renderer, seg, lerp, ease, easeIn, easeOut, rnd, v, canvasTex, grainIt, strokes, glowTex, GLOW, FLAME, SMOKE, addSprite, stoneTex, skyDome, stars, particles } from "./common.js";
const ST = new THREE.Scene();
export const CT = new THREE.PerspectiveCamera(36, 960 / 540, 0.1, 5000);
const sky = skyDome(3000, 0x2a4a90, 0x7a90c8, 0xffc890, v(-0.6, 0.12, -0.8)); ST.add(sky);
const starPts = stars(ST, 600, 2800, 2, 0.15, 0.8);
ST.fog = new THREE.Fog(0x8a9ac0, 120, 900);
const hemi = new THREE.HemisphereLight(0xc8d0ff, 0x6a5040, 1.1); ST.add(hemi);
const sun = new THREE.DirectionalLight(0xffd8a8, 2.4); sun.position.set(30, 40, 40); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -20, near: 1, far: 160 }); sun.shadow.bias = -0.0006; ST.add(sun);
const rim = new THREE.DirectionalLight(0xff9a60, 1.4); rim.position.set(-40, 10, -50); ST.add(rim);
const fxL = new THREE.PointLight(0xffc070, 0, 120, 1.3); ST.add(fxL);
const G = {}; const grp = k => { const g = new THREE.Group(); g.visible = false; ST.add(g); G[k] = g; return g; };
const MATS = {}; const mat = (c, r = 0.9, o = {}) => { const k = c + "_" + r + JSON.stringify(o); return MATS[k] || (MATS[k] = new THREE.MeshStandardMaterial({ color: c, roughness: r, ...o })); };
const texMat = (tex, rx, ry, o = {}) => { const m = tex.clone(); m.needsUpdate = true; m.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: m, roughness: 0.92, ...o }); };
const STONES = {}; const stone = (k, b, d, l, carve) => STONES[k] || (STONES[k] = [stoneTex(b, d, l, 8), stoneTex(b, d, l, 9, true)]);
function box(g, w, h, d, x, y, z, m) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; }
const sbox = (g, st, w, h, d, x, y, z, carve = true, rep = 0.22) => box(g, w, h, d, x, y, z, texMat(st[carve ? 1 : 0], Math.max(1, Math.round(w * rep)), Math.max(1, Math.round(h * rep))));
const GOLD = new THREE.MeshStandardMaterial({ color: 0xffc23a, roughness: 0.25, metalness: 1, emissive: 0x6a3a00, emissiveIntensity: 0.5 });
const kal = [[0, 0], [0.55, 0], [0.75, 0.4], [0.6, 0.85], [0.3, 1.0], [0.42, 1.15], [0.15, 1.6], [0.05, 2.2], [0, 2.3]].map(([a, b]) => new THREE.Vector2(a, b));
const kalash = (g, s, x, y, z) => { const k = new THREE.Mesh(new THREE.LatheGeometry(kal, 24), GOLD); k.scale.setScalar(s); k.position.set(x, y, z); g.add(k); return k; };
function flag(g, x, y, z, col = 0xff7a10) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4), GOLD); pole.position.set(x, y + 2, z); g.add(pole);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.5, 14, 3), new THREE.MeshStandardMaterial({ color: col, side: THREE.DoubleSide, roughness: 0.7, emissive: 0x802000, emissiveIntensity: 0.3 })); f.position.set(x + 1.5, y + 3.3, z); g.add(f);
  FLAGS.push([f, f.geometry.attributes.position.array.slice()]); return f; }
const FLAGS = [];
// a north-Indian (nagara) temple: sanctum with a curved shikhara and small ones round it, a mandapa with a dome, a porch
function shTex(c0, c1, c2) { const t = canvasTex(512, 1024, (g, w, h) => { g.fillStyle = c0; g.fillRect(0, 0, w, h); strokes(g, w, h, [c1, c2], 400, 30, 8, 0);
  for (let r = 0; r < 18; r++) { const y = r * h / 18; g.fillStyle = "rgba(60,40,20,.45)"; g.fillRect(0, y + h / 18 - 7, w, 7); g.fillStyle = "rgba(255,245,220,.4)"; g.fillRect(0, y, w, 4); }
  for (let k = 0; k < 4; k++) { const cx = (k + 0.5) / 4 * w; g.fillStyle = "rgba(255,240,200,.35)"; g.fillRect(cx - 18, 0, 36, h); for (let y = 10; y < h; y += 22) { g.fillStyle = "rgba(60,40,20,.45)"; g.beginPath(); g.ellipse(cx, y, 9, 7, 0, 0, 7); g.fill(); } } grainIt(g, w, h, 0.08); });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; }
function nagara(g, o) {
  const { x = 0, z = 0, B = 1.5, s = 1, cols = ["#e2c08a", "#9a7046", "#f8e0b0"], shGold = false, mandapa = true, flagCol = 0xff7a10, dome = true } = o;
  const st = stone(cols.join(), ...cols); const gz = z - 9 * s;
  sbox(g, st, 20 * s, B, 30 * s, x, 0, z - 3 * s, false, 0.4);
  for (let i = 0; i < 4; i++) sbox(g, st, 6 * s, B / 4, 1, x, i * B / 4, z + 12.5 * s + (3 - i) * 0.9, false, 0.6);
  sbox(g, st, 8 * s, 7 * s, 8 * s, x, B, gz); sbox(g, st, 10 * s, 7 * s, 3.6 * s, x, B, gz); sbox(g, st, 3.6 * s, 7 * s, 10 * s, x, B, gz);
  sbox(g, st, 10.6 * s, 0.6 * s, 10.6 * s, x, B + 7 * s, gz, false, 0.6);
  const shm = shGold ? GOLD : new THREE.MeshStandardMaterial({ map: shTex(cols[0], cols[2], cols[1]), roughness: 0.9, flatShading: true });
  const sh = (hw, h, xx, y, zz) => { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push(new THREE.Vector2(hw * Math.SQRT2 * (1 - 0.8 * Math.pow(u, 1.9)), u * h)); }
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 4), shm); m.rotation.y = Math.PI / 4; m.position.set(xx, y, zz); m.castShadow = m.receiveShadow = true; g.add(m);
    const r = hw * 0.32, am = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.35, r * 1.35, r * 0.6, 24), shGold ? GOLD : mat(new THREE.Color(cols[0]).getHex(), 0.8)); am.position.set(xx, y + h + r * 0.25, zz); g.add(am); return y + h + r * 0.55; };
  const ty = B + 7.6 * s, top = sh(4.6 * s, (o.sh || 15) * s, x, ty, gz);
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { sh(2.4 * s, 9.5 * s * (o.sh || 15) / 15, x + dx * 3.4 * s, ty, gz + dz * 3.4 * s); sh(1.5 * s, 5.8 * s, x + dx * 4.6 * s, ty, gz + dz * 4.6 * s); }
  for (const [dx, dz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) sh(1.25 * s, 4.6 * s, x + dx * 4.2 * s, ty, gz + dz * 4.2 * s);
  kalash(g, s, x, top, gz); flag(g, x + 0.5, top + 0.6, gz, flagCol);
  const mz = z + 0.5 * s;
  if (mandapa) { sbox(g, st, 12 * s, 6 * s, 11 * s, x, B, mz); let ry = B + 6 * s;
    for (let i = 0; i < 5; i++) { sbox(g, st, (12.6 - i * 2.2) * s, 0.55 * s, (11.6 - i * 2.1) * s, x, ry, mz, false, 0.6); ry += 0.55 * s; }
    if (dome) { const bd = new THREE.Mesh(new THREE.SphereGeometry(2.4 * s, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), shGold ? GOLD : mat(new THREE.Color(cols[0]).getHex(), 0.85, { flatShading: true })); bd.scale.y = 1.25; bd.position.set(x, ry, mz); bd.castShadow = true; g.add(bd); kalash(g, 0.7 * s, x, ry + 2.9 * s, mz); }
    const pz = z + 8.2 * s; sbox(g, st, 6.6 * s, 0.6 * s, 4.2 * s, x, B + 4.6 * s, pz, false, 0.6);
    for (const xx of [-2.8, -1, 1, 2.8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.32 * s, 4.6 * s, 12), texMat(st[1], 1, 3)); p.position.set(x + xx * s, B + 2.3 * s, pz + 1.7 * s); p.castShadow = true; g.add(p); }
    const door = new THREE.Mesh(new THREE.PlaneGeometry(2.4 * s, 3.8 * s), new THREE.MeshBasicMaterial({ color: 0xffb050 })); door.position.set(x, B + 1.9 * s, mz + 5.52 * s); g.add(door); }
  return { top, gz };
}
// a south-Indian (dravida) temple: a stepped vimana over the sanctum and tall gopuram gateways in an enclosure wall
function gopuram(g, x, z, w, h, cols, ry = 0) { const st = stone(cols.join(), ...cols), gg = new THREE.Group(); gg.position.set(x, 0, z); gg.rotation.y = ry; g.add(gg);
  sbox(gg, st, w, h * 0.22, w * 0.45, 0, 0, 0); const door = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.22, h * 0.16), mat(0x1a0e08)); door.position.set(0, h * 0.08, w * 0.226); gg.add(door);
  let y = h * 0.22; const n = 8; for (let i = 0; i < n; i++) { const k = 1 - i / n * 0.55, hh = h * 0.68 / n; sbox(gg, st, w * k, hh, w * 0.45 * (1 - i / n * 0.35), 0, y, 0, true, 0.5);
    for (const s of [-1, 1]) { const kd = new THREE.Mesh(new THREE.SphereGeometry(hh * 0.32, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(new THREE.Color(cols[2]).getHex(), 0.8)); kd.position.set(s * w * k * 0.38, y + hh, w * 0.45 * (1 - i / n * 0.35) / 2); gg.add(kd); }
    y += hh; }
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.13, w * 0.13, w * 0.48, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), mat(new THREE.Color(cols[0]).getHex(), 0.8)); vault.rotation.set(0, 0, 0); vault.position.set(0, y, 0);
  const vb = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.13, w * 0.13, w * 0.46, 16, 1, false, -Math.PI / 2, Math.PI), mat(new THREE.Color(cols[0]).getHex(), 0.8)); vb.rotation.z = Math.PI / 2; vb.position.set(0, y, 0); gg.add(vb);
  for (let i = -3; i <= 3; i++) kalash(gg, 0.35 * w / 8, i * w * 0.065, y + w * 0.12, 0); return y + w * 0.2; }
function vimana(g, x, z, w, h, cols, gold = false) { const st = stone(cols.join(), ...cols); sbox(g, st, w, h * 0.35, w, x, 1.5, z); let y = 1.5 + h * 0.35;
  for (let i = 0; i < 4; i++) { const k = 1 - i * 0.2; sbox(g, st, w * k, h * 0.12, w * k, x, y, z, true, 0.5); y += h * 0.12; }
  const dm = new THREE.Mesh(new THREE.SphereGeometry(w * 0.22, 8, 6), gold ? GOLD : mat(new THREE.Color(cols[0]).getHex(), 0.8, { flatShading: true })); dm.scale.y = 0.8; dm.position.set(x, y + w * 0.12, z); g.add(dm); kalash(g, w / 14, x, y + w * 0.28, z); return y + w * 0.4; }
// terrain helpers
function groundPlane(g, col, cols, size = 900, rep = 60) { const t = canvasTex(512, 512, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); strokes(c, w, h, cols, 900, 30, 10); grainIt(c, w, h, 0.1); }, rep, rep);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: t, roughness: 1 })); m.receiveShadow = true; g.add(m); return m; }
function hills(g, cols, r0, r1, n, h0, h1, snow = false, arc = [0, Math.PI * 2]) { for (let i = 0; i < n; i++) { const a = lerp(arc[0], arc[1], (i + rnd() * 0.5) / n), r = lerp(r0, r1, rnd()), h = lerp(h0, h1, rnd());
  const geo = new THREE.ConeGeometry(h * (0.6 + rnd() * 0.35), h, 9, 4); const P = geo.attributes.position, C = [];
  for (let j = 0; j < P.count; j++) { const y = P.getY(j) + h / 2; if (y > 0.05 && y < h * 0.98) { P.setX(j, P.getX(j) * (0.85 + rnd() * 0.3)); P.setZ(j, P.getZ(j) * (0.85 + rnd() * 0.3)); }
    const c = new THREE.Color(snow && y > h * 0.45 ? "#f4f8ff" : cols[(j + i) % cols.length]); C.push(c.r, c.g, c.b); }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true })); m.position.set(Math.cos(a) * r, h / 2 - 0.5, Math.sin(a) * r); g.add(m); } }
function trees(g, n, area, avoid = 26, cols = ["#2e6a3a", "#3a8a3a", "#245a2a", "#4a9a3a"]) { const trunk = mat(0x5a3a24, 1);
  for (let i = 0; i < n; i++) { let x, z; do { x = (rnd() - 0.5) * area[0] + (area[2] || 0); z = (rnd() - 0.5) * area[1] + (area[3] || 0); } while (Math.hypot(x, z + 4) < avoid);
    const s = 1.5 + rnd() * 2.2, t = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * s, 0.22 * s, 1.6 * s, 6), trunk); t.position.set(x, 0.8 * s, z); g.add(t);
    const c = mat(new THREE.Color(cols[i % cols.length]).getHex(), 0.9, { flatShading: true }); for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(s * (0.9 - k * 0.18), 0), c); b.position.set(x + (rnd() - 0.5) * s * 0.6, s * (1.9 + k * 0.7), z + (rnd() - 0.5) * s * 0.6); b.castShadow = true; g.add(b); } } }
const WATERS = [];
function water(g, col, w, d, x, z, y = 0.05, cols = null, flow = [0.01, 0.004]) { const t = canvasTex(512, 512, (c, ww, h) => { c.fillStyle = col; c.fillRect(0, 0, ww, h); strokes(c, ww, h, cols || ["#ffffff", "#203a60"], 700, 46, 5, 0); grainIt(c, ww, h, 0.06); }, w / 26, d / 26);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: t, roughness: 0.3, metalness: 0.3 })); m.position.set(x, y, z); g.add(m); WATERS.push([t, flow]); return m; }
function palm(g, x, z, h) { const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, h, 8), mat(0x6a4a30, 1)); tr.position.set(x, h / 2, z); tr.rotation.z = 0.06; g.add(tr);
  for (let i = 0; i < 9; i++) { const fg = new THREE.PlaneGeometry(3.8, 0.8, 8, 2).rotateX(-Math.PI / 2); fg.translate(1.9, 0, 0); const P = fg.attributes.position;
    for (let j = 0; j < P.count; j++) { const xx = P.getX(j), w = 1 - xx / 3.8; P.setZ(j, P.getZ(j) * (0.25 + w)); P.setY(j, 0.5 * xx - 0.22 * xx * xx); } fg.computeVertexNormals();
    const fr = new THREE.Mesh(fg, mat(0x2e6a3a, 0.9, { side: THREE.DoubleSide })); fr.position.set(x + 0.15, h, z); fr.rotation.set(0, i / 9 * Math.PI * 2 + 0.3, 0); g.add(fr); } }
const DIYAS = [];
function diyaRow(g, x0, x1, z, y, n) { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, i / (n - 1)); DIYAS.push(addSprite(g, FLAME, 0.5, v(x, y, z), 0.95)); addSprite(g, GLOW, 1.6, v(x, y, z + 0.05), 0.3, 0xffa040); } }
// a small Shivling (black stone, ash lines, kumkum dot; no face)
const LT = canvasTex(512, 256, (g, w, h) => { g.fillStyle = "#1e1c22"; g.fillRect(0, 0, w, h); strokes(g, w, h, ["#3a3640", "#121014"], 150, 30, 5, Math.PI / 2); g.fillStyle = "#f4ecdc"; for (let i = 0; i < 3; i++) { g.beginPath(); g.roundRect(w / 2 - 75, 80 + i * 17, 150, 9, 4); g.fill(); } g.fillStyle = "#d4141a"; g.beginPath(); g.arc(w / 2, 98, 8, 0, 7); g.fill(); }, 1, 1);
const LTM = new THREE.MeshStandardMaterial({ map: LT, roughness: 0.2, metalness: 0.3 });
export function linga(s = 1, m = LTM) { const g = new THREE.Group(); const lp = []; for (let i = 0; i <= 6; i++) lp.push(new THREE.Vector2(0.62, 0.7 + i * 0.2)); for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; lp.push(new THREE.Vector2(0.62 * Math.cos(a), 1.9 + 0.66 * Math.sin(a))); }
  const l = new THREE.Mesh(new THREE.LatheGeometry(lp, 32), m); l.rotation.y = Math.PI; g.add(l);
  const yp = [[0, 0], [1.6, 0], [1.6, 0.25], [1.45, 0.45], [1.6, 0.6], [1.5, 0.72], [0, 0.72]].map(([x, y]) => new THREE.Vector2(x, y)); g.add(new THREE.Mesh(new THREE.LatheGeometry(yp, 32), m === LTM ? new THREE.MeshStandardMaterial({ color: 0xe0a83a, roughness: 0.25, metalness: 0.9 }) : m));
  g.scale.setScalar(s); return g; }
// divine lights (gods, demons, devotees): a glowing head, a trail and dust, moved along a path
const LIGHTS = [];
export function light(col, core, size = 1) { const g0 = new THREE.Group(); ST.add(g0);
  const head = addSprite(g0, glowTex("255,255,255", col), 5 * size, v(0, 0, 0), 1), halo = addSprite(g0, glowTex(col, col), 15 * size, v(0, 0, 0), 0.6);
  const N = 90, cl = new Float32Array(N * 3), c = new THREE.Color(core); for (let i = 0; i < N; i++) { const f = 1 - i / N; cl.set([c.r * f, c.g * f, c.b * f], i * 3); }
  const trail = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3)).setAttribute("color", new THREE.BufferAttribute(cl, 3)), new THREE.PointsMaterial({ map: GLOW, size: 1.5 * size, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); ST.add(trail);
  const L = { g0, head, halo, trail, size, on: false }; LIGHTS.push(L); return L; }
export function lightAt(L, path, k, t, op = 1, tl = 0.006) { L.on = op > 0.01; L.g0.visible = L.trail.visible = L.on; if (!L.on) return;
  L.g0.position.copy(path(k)); L.head.scale.setScalar(5 * L.size * (1 + 0.1 * Math.sin(t * 20))); L.head.material.opacity = op; L.halo.material.opacity = 0.6 * op; L.trail.material.opacity = op;
  const P = L.trail.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const q = path(k - i * tl); P.setXYZ(i, q.x, q.y, q.z); } P.needsUpdate = true; }

// ================================================================== the temples
const T = {};
// 2. Mallikarjun: Srisailam, a dravida temple with gopurams on forested Nallamala hills
{ const g = grp(2); groundPlane(g, "#7a8a4a", ["#6a7a3a", "#8a9a5a", "#5a6a2a"]); hills(g, ["#3a6a3a", "#2e5a32", "#4a7a3a", "#5a6a3a"], 120, 260, 26, 30, 80);
  trees(g, 90, [200, 200], 34); const cols = ["#e8d8b0", "#a89068", "#fff0d0"];
  T[2] = { top: vimana(g, 0, -8, 9, 15, cols, true) }; gopuram(g, 0, 16, 12, 26, cols); gopuram(g, -20, -8, 9, 18, cols, Math.PI / 2);
  const wall = stone(cols.join(), ...cols); sbox(g, wall, 46, 4, 1.2, 0, 0, 16, false); sbox(g, wall, 46, 4, 1.2, 0, 0, -30, false); sbox(g, wall, 1.2, 4, 46, -23, 0, -7, false); sbox(g, wall, 1.2, 4, 46, 23, 0, -7, false);
  const mand = stone("m2", "#d8c8a0", "#8a7050", "#f0e0c0"); sbox(g, mand, 10, 5, 9, 0, 1.5, 3); sbox(g, mand, 30, 1.5, 36, 0, 0, -6, false); flag(g, 2, T[2].top, -8); diyaRow(g, -8, 8, 7.8, 1.9, 14); }
// 3. Mahakaleshwar: Ujjain, a tiered nagara temple with a big courtyard, night-blue
{ const g = grp(3); groundPlane(g, "#8a7a68", ["#9a8a78", "#7a6a58"]); const r = nagara(g, { cols: ["#e8d0a8", "#9a7856", "#fff0d8"], sh: 17 }); T[3] = r;
  const st = stone("c3", "#c8b090", "#7a6048", "#e8d8b8"); for (const s of [-1, 1]) sbox(g, st, 2, 5, 60, s * 28, 0, -5, false); sbox(g, st, 58, 5, 2, 0, 0, -34, false);
  hills(g, ["#3a4a5a", "#4a5a6a"], 300, 400, 20, 15, 30); diyaRow(g, -9, 9, 12.05, 1.15, 22);
  // the compass on the courtyard floor for "the linga faces south"
  T.compass = new THREE.Group(); const ct = canvasTex(1024, 1024, (c, w, h) => { c.translate(512, 512); c.strokeStyle = "#ffd84a"; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 440, 0, 7); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 400, 0, 7); c.stroke();
    for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * Math.PI / 2); c.fillStyle = i === 2 ? "#ff3a2a" : "#ffe8a0"; c.beginPath(); c.moveTo(0, -390); c.lineTo(40, -60); c.lineTo(-40, -60); c.fill(); c.restore(); }
    c.font = "800 90px 'Baloo 2'"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff3c0"; c.fillText("उ", 0, -470 + 120); c.fillText("पू", 330, 0); c.fillText("प", -330, 0); c.fillStyle = "#ff6a4a"; c.font = "800 110px 'Baloo 2'"; c.fillText("द", 0, 330); }, 1, 1);
  ct.wrapS = ct.wrapT = THREE.ClampToEdgeWrapping; T.compassM = new THREE.Mesh(new THREE.PlaneGeometry(26, 26).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: ct, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); T.compassM.position.set(0, 1.62, 22); T.compassM.rotation.y = Math.PI; g.add(T.compassM); }
// 4. Omkareshwar: a white temple on the island bank of the Narmada, with forested hills
{ const g = grp(4); water(g, "#2a7a8a", 900, 900, 0, -100, 0.02, ["#4aa0b0", "#1a5a6a", "#8ad0d8"], [0.012, 0.02]);
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(70, 80, 4, 40), mat(0x6a8a4a, 1, { flatShading: true })); isl.position.set(0, -1.6, -40); g.add(isl);
  T[4] = nagara(g, { cols: ["#f4ece0", "#a89a88", "#ffffff"], sh: 14 }); trees(g, 70, [120, 70, 0, -50], 24); hills(g, ["#3a6a4a", "#4a7a4a"], 240, 400, 18, 30, 60, false, [Math.PI * 1.1, Math.PI * 1.9]);
  const ghat = stone("g4", "#d8c8b0", "#8a7a68", "#f0e8d8"); for (let i = 0; i < 6; i++) sbox(g, ghat, 40, 0.4, 2, 0, -0.4 + i * 0.25, 24 - i * 1.6, false); diyaRow(g, -9, 9, 12.05, 1.15, 22); }
// 5. Vaidyanath: Deoghar, a tall white temple with a red-gold top on flat plains; and the road of kanwariyas
{ const g = grp(5); groundPlane(g, "#8a9a5a", ["#7a8a4a", "#9aaa6a", "#a89a5a"]); T[5] = nagara(g, { cols: ["#f2ead8", "#b0a088", "#ffffff"], sh: 20, flagCol: 0xd81a1a });
  hills(g, ["#4a6a3a", "#5a7a4a"], 280, 420, 22, 18, 40); trees(g, 50, [260, 260], 40); palm(g, -18, 10, 9); palm(g, 20, 6, 8);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(6, 600).rotateX(-Math.PI / 2), mat(0xb89a6a, 1)); road.position.set(0, 0.03, 300); road.rotation.y = 0; g.add(road); T.road = road;
  T.vlinga = linga(0.9); T.vlinga.position.set(0, 0, 24); g.add(T.vlinga); T.kanwar = particles(g, 900, GLOW, 0xff9a20, 1.1); T.kanwar.pts.visible = false; diyaRow(g, -9, 9, 12.05, 1.15, 22); }
// 6. Bhimashankar: a dark stone (hemadpanti) temple deep in the misty Sahyadri forest
{ const g = grp(6); groundPlane(g, "#4a6a3a", ["#3a5a2a", "#5a7a4a", "#2a4a22"]); T[6] = nagara(g, { cols: ["#6a625e", "#2e2a2a", "#9a928a"], sh: 12, dome: false });
  trees(g, 260, [260, 260], 30, ["#1e5a2a", "#2a6a2a", "#18482a", "#3a7a2a"]); hills(g, ["#2a4a2a", "#355a30", "#1e3a22"], 160, 320, 30, 40, 90);
  T.river6 = water(g, "#3a7aa0", 6, 300, 26, -150, 0.06, ["#8ac0e0", "#1a4a70"], [0, -0.05]); T.river6.rotation.y = 0; diyaRow(g, -9, 9, 12.05, 1.15, 22); }
// 7. Rameswaram: an island temple by the sea with a great gopuram; and the long pillared corridor
{ const g = grp(7); groundPlane(g, "#e0cc9a", ["#d0bc8a", "#f0dcaa", "#c8b080"], 300, 30); water(g, "#2a6aa0", 2400, 2400, 0, -1300, -0.3, ["#5a9ad0", "#1a4a80", "#9ad0f0"]);
  const cols = ["#efe0bc", "#a8906a", "#fff4d8"]; T[7] = { top: gopuram(g, 0, 10, 16, 36, cols) }; vimana(g, 0, -18, 10, 16, cols, true); gopuram(g, 34, -10, 10, 22, cols, -Math.PI / 2);
  const wall = stone(cols.join(), ...cols); sbox(g, wall, 70, 5, 1.5, 0, 0, 10, false); sbox(g, wall, 1.5, 5, 60, -35, 0, -20, false);
  for (const [x, z, h] of [[-50, 30, 9], [-58, 18, 8], [52, 34, 10], [60, 22, 8.5], [-44, 44, 7.5]]) palm(g, x, z, h);
  // Sita's sand linga on the beach (made of sand grains that gather), and Hanuman's linga
  T.sand = particles(g, 700, GLOW, 0xf0d8a0, 0.5); T.sandL = linga(1.3, mat(0xd8c090, 1)); T.sandL.position.set(-10, 0, 40); g.add(T.sandL);
  T.hanL = linga(1.3); T.hanL.position.set(-4, 0, 40); g.add(T.hanL); }
{ const g = grp("corr"); const st = stone("corr", "#e8d4a8", "#8a6a44", "#fff0cc"); const ceil = canvasTex(512, 512, (c, w, h) => { c.fillStyle = "#e8d8b0"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = ["#c8202a", "#2a6ac8", "#ffb020", "#2a9a4a"][(i + j) % 4]; c.beginPath(); c.arc(32 + i * 64, 32 + j * 64, 20, 0, 7); c.fill(); c.strokeStyle = "#5a3a20"; c.lineWidth = 3; c.stroke(); } grainIt(c, w, h); }, 4, 60);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 400).rotateX(-Math.PI / 2), mat(0xc8b088, 0.5, { metalness: 0.2 })); fl.position.set(0, 0, -190); g.add(fl);
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(14, 400).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ map: ceil, roughness: 1 })); cl.position.set(0, 8, -190); g.add(cl);
  for (let i = 0; i < 70; i++) for (const s of [-1, 1]) { const z = 10 - i * 5.5; sbox(g, st, 1.3, 6.4, 1.3, s * 4.6, 0, z, true, 1); sbox(g, st, 2.2, 0.8, 2.2, s * 4.6, 6.4, z, false, 1); sbox(g, st, 1.2, 0.4, 5.5, s * 5.6, 7.2, z - 2.75, false, 1);
    sbox(g, st, 3, 1.2, 4.5, s * 6.5, 0, z - 2.75, false, 1); }
  for (let i = 0; i < 30; i++) addSprite(g, glowTex("255,210,140", "255,160,60"), 5, v((i % 2 ? -1 : 1) * 4, 5.8, 8 - i * 13), 0.35); g.position.set(600, 0, 0); }
// 8. Nageshwar: a white temple near Dwarka with the great seated blue Shiva statue; and the city under the sea
{ const g = grp(8); groundPlane(g, "#c8b48a", ["#b8a47a", "#d8c49a"], 400, 30); water(g, "#2a5a90", 2400, 2400, 0, -1300, -0.3, ["#4a7ab0", "#1a3a70"]);
  T[8] = nagara(g, { cols: ["#f4ece0", "#a89a88", "#ffffff"], sh: 13, x: -18, z: -6 });
  // the statue: a seated figure in meditation seen as a big blue form (no fine face), with a white jata bun and a trident
  const blue = mat(0x2a5ab8, 0.6, { emissive: 0x0a1a40 }), st = new THREE.Group(); st.position.set(22, 0, -14); g.add(st);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(9, 10, 4, 24), mat(0xe8e0d0, 0.9)); base.position.y = 2; st.add(base);
  const legs = new THREE.Mesh(new THREE.SphereGeometry(8, 24, 12), blue); legs.scale.set(1.1, 0.42, 0.8); legs.position.y = 6.5; st.add(legs);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 5.6, 11, 20), blue); body.position.y = 13; st.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(3.2, 20, 14), blue); head.scale.set(0.9, 1.1, 0.95); head.position.y = 21.5; st.add(head);
  const bun = new THREE.Mesh(new THREE.SphereGeometry(2.0, 14, 10), mat(0x2a1a20, 0.8)); bun.position.set(0, 25.2, -0.6); bun.scale.y = 1.3; st.add(bun);
  for (const s of [-1, 1]) { const arm = new THREE.Mesh(new THREE.CapsuleGeometry(1.3, 8, 6, 10), blue); arm.position.set(s * 5.8, 11, 1.4); arm.rotation.z = s * 0.35; arm.rotation.x = -0.4; st.add(arm); }
  const tri = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 30, 8), GOLD); sh.position.y = 15; tri.add(sh); for (const x of [-1.4, 0, 1.4]) { const p = new THREE.Mesh(new THREE.ConeGeometry(0.45, 3, 8), GOLD); p.position.set(x, 31 - Math.abs(x) * 0.5, 0); tri.add(p); }
  const bar = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.22, 6, 16, Math.PI), GOLD); bar.rotation.z = Math.PI; bar.position.y = 30; tri.add(bar); tri.position.set(10, 0, -2); st.add(tri); T.statue = st;
  for (const x of [-46, -38, 40, 50]) palm(g, x, 14, 8 + rnd() * 2); }
{ const g = grp("sea"); groundPlane(g, "#2a5a6a", ["#1a4a5a", "#3a6a7a"], 600, 40); g.position.set(-600, 0, 0);   // the city of Daruka under the sea
  const st = stone("sea", "#5a8a9a", "#1a3a4a", "#8ab0c0");
  for (let i = 0; i < 30; i++) { const a = rnd() * Math.PI * 2, r = 14 + rnd() * 60, h = 4 + rnd() * 10; sbox(g, st, 4 + rnd() * 4, h, 4 + rnd() * 4, Math.cos(a) * r, 0, Math.sin(a) * r - 10, true, 0.5);
    const d = new THREE.Mesh(new THREE.SphereGeometry(2.5, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x4a7a8a, 0.8)); d.position.set(Math.cos(a) * r, h, Math.sin(a) * r - 10); g.add(d); }
  T.cage = new THREE.Group(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, b = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 7, 6), mat(0x2a2a30, 0.5, { metalness: 0.8 })); b.position.set(Math.cos(a) * 2.6, 3.5, Math.sin(a) * 2.6); T.cage.add(b); }
  const lid = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.15, 6, 30).rotateX(Math.PI / 2), mat(0x2a2a30, 0.5, { metalness: 0.8 })); lid.position.y = 7; T.cage.add(lid); T.cage.position.set(0, 0, 0); g.add(T.cage);
  T.bubbles = particles(g, 300, GLOW, 0xbfe8ff, 0.5); T.sealinga = linga(1.6); T.sealinga.position.set(0, 0, 0); T.sealinga.visible = false; g.add(T.sealinga); }
// 9. Kashi: the golden-spired temple above the ghats of the Ganga, the city on Shiva's trident
{ const g = grp(9); groundPlane(g, "#b8a080", ["#a89070", "#c8b090"], 600, 40); water(g, "#4a6a8a", 1600, 900, 0, 480, 0.02, ["#8aa0c0", "#2a4a6a", "#ffc070"], [0.008, 0]);
  T[9] = nagara(g, { cols: ["#e0c8a0", "#8a6a48", "#f8e4c0"], sh: 13, shGold: true });
  const gh = stone("gh", "#d8b890", "#8a6a48", "#f0dcc0"); for (let i = 0; i < 12; i++) sbox(g, gh, 400, 0.5, 3, 0, -0.5 + (12 - i) * 0.0, 30 + i * 2.6, false);
  for (let i = 0; i < 12; i++) sbox(g, gh, 400, 0.4, 2.6, 0, -0.1 - i * 0.4, 31 + i * 2.6, false);
  const hc = ["#e8a050", "#e8d8b0", "#d86a4a", "#f0c070", "#c8a0d0", "#a0c8d0"];
  for (let i = 0; i < 46; i++) { const x = -180 + i * 8 + rnd() * 3; if (Math.abs(x) < 26) continue; const h = 8 + rnd() * 14; box(g, 6 + rnd() * 2, h, 8, x, 0, 18 + rnd() * 6, mat(new THREE.Color(hc[i % hc.length]).getHex(), 0.9)); if (i % 4 === 0) { const d = new THREE.Mesh(new THREE.SphereGeometry(2.5, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xf0e0c0, 0.8)); d.position.set(x, h, 22); g.add(d); } }
  T.floatDiyas = particles(g, 160, FLAME, 0xffc060, 1.1); T.floatDiyas.pts.visible = false;
  T.trident = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 140, 16), GOLD); sh.position.y = -40; T.trident.add(sh);
  for (const x of [-16, 0, 16]) { const p = new THREE.Mesh(new THREE.ConeGeometry(4, 34, 12), GOLD); p.position.set(x, 44 - Math.abs(x) * 0.6, 0); T.trident.add(p); }
  const cr = new THREE.Mesh(new THREE.TorusGeometry(16, 2.2, 10, 30, Math.PI), GOLD); cr.rotation.z = Math.PI; cr.position.y = 32; T.trident.add(cr); T.trident.position.set(0, -200, -40); T.tridentGlow = addSprite(T.trident, glowTex("255,220,140", "255,160,40"), 120, v(0, 30, 0), 0.6); g.add(T.trident); }
// 10. Trimbakeshwar: a black stone temple under the Brahmagiri hills, where the Godavari begins
{ const g = grp(10); groundPlane(g, "#6a7a4a", ["#5a6a3a", "#7a8a5a"]); T[10] = nagara(g, { cols: ["#4a4440", "#1e1a18", "#7a726a"], sh: 15, dome: false });
  const bg = new THREE.Group(); g.add(bg); hills(bg, ["#4a5a3a", "#5a6a4a", "#3a4a30", "#6a6a4a"], 120, 170, 12, 50, 95, false, [Math.PI * 1.25, Math.PI * 1.75]); hills(g, ["#5a6a4a", "#4a5a3a"], 250, 400, 20, 30, 60);
  T.godavari = water(g, "#4a8ab0", 5, 160, -24, -70, 0.08, ["#9ad0f0", "#2a5a80"], [0, -0.06]); T.godavari.rotation.y = -0.3; trees(g, 60, [220, 220], 30); diyaRow(g, -9, 9, 12.05, 1.15, 22); }
// 11. Kedarnath: a grey stone temple in a snowy valley; the Bhim Shila behind it; the flood
{ const g = grp(11); T.snowGround = groundPlane(g, "#8a8a7a", ["#7a7a6a", "#9a9a8a", "#6a6a5a"]); T[11] = nagara(g, { cols: ["#8a8682", "#3a3634", "#b8b4ae"], sh: 9, dome: false, mandapa: true });
  hills(g, ["#4a4856", "#5a5866", "#3e3c4a"], 150, 230, 22, 80, 150, true, [Math.PI * 1.05, Math.PI * 1.95]); hills(g, ["#4a4856", "#5a5866"], 300, 500, 20, 120, 240, true);
  T.shila = new THREE.Mesh(new THREE.DodecahedronGeometry(7, 1), mat(0x5a5650, 1, { flatShading: true })); T.shila.scale.set(1.5, 0.8, 1); T.shila.position.set(0, 3.5, -36); T.shila.castShadow = true; g.add(T.shila);
  T.flood = water(g, "#7a6a50", 200, 400, 0, -120, 0, ["#b8a888", "#5a4a30", "#e0d8c8"], [0, 0.25]); T.flood.visible = false;
  T.foam = particles(g, 900, GLOW, 0xe8e0d0, 1.2, { normal: true, op: 0.8 }); T.foam.pts.visible = false; T.snow = particles(g, 1400, GLOW, 0xffffff, 0.45); T.snow.pts.visible = false;
  T.snowCap = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.9, transparent: true, opacity: 0 })); T.snowCap.position.y = 0.06; g.add(T.snowCap); }
// 12. Grishneshwar: a red stone temple near the Ellora cliffs, and Ghushma's lake with 101 small lingas
{ const g = grp(12); groundPlane(g, "#9a7a5a", ["#8a6a4a", "#aa8a6a", "#7a5a3a"]); T[12] = nagara(g, { cols: ["#b85a44", "#5a2018", "#e08a6a"], sh: 12, dome: false, mandapa: true });
  const cl = stone("cliff", "#8a6a52", "#4a3022", "#b8987a"); for (let i = 0; i < 9; i++) { sbox(g, cl, 30, 26 + rnd() * 10, 14, -130 + i * 30, 0, -80 - rnd() * 8, true, 0.12);
    for (let k = 0; k < 2; k++) { const c = new THREE.Mesh(new THREE.PlaneGeometry(6, 9), mat(0x1a100a)); c.position.set(-138 + i * 30 + k * 14, 4.5, -72.9 - 0); g.add(c); } }
  trees(g, 40, [260, 200], 36); T.lake = water(g, "#3a7a8a", 40, 26, 34, 18, 0.04, ["#7ab8c8", "#1a4a5a"]);
  T.small = new THREE.Group(); const sm = mat(0x7a5a3a, 1); for (let i = 0; i < 101; i++) { const a = i / 101 * Math.PI * 2, r = 22 + (i % 3) * 1.4; const l = linga(0.32, sm); l.position.set(34 + Math.cos(a) * r, 0, 18 + Math.sin(a) * r * 0.65); T.small.add(l); } g.add(T.small); diyaRow(g, -9, 9, 12.05, 1.15, 22); }

// ================================================================== the cosmos (for the race round the earth)
const SC = new THREE.Scene(); SC.background = new THREE.Color(0x04030c); const CC = new THREE.PerspectiveCamera(40, 960 / 540, 0.1, 3000);
stars(SC, 1500, 1500, 2, -1, 0.85);
const earthT = canvasTex(1024, 512, (c, w, h) => { c.fillStyle = "#1a4a9a"; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.fillStyle = ["#3a8a3a", "#5a9a4a", "#a8945a"][i % 3]; c.beginPath(); c.ellipse(rnd() * w, h * 0.15 + rnd() * h * 0.7, 30 + rnd() * 90, 20 + rnd() * 60, rnd() * 3, 0, 7); c.fill(); }
  c.fillStyle = "rgba(255,255,255,.5)"; for (let i = 0; i < 40; i++) { c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 60, 5 + rnd() * 10, 0, 0, 7); c.fill(); } }, 1, 1);
const EARTH = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), new THREE.MeshStandardMaterial({ map: earthT, roughness: 0.8 })); EARTH.position.set(-16, 0, 0); SC.add(EARTH);
addSprite(SC, glowTex("120,170,255"), 30, v(-16, 0, -1), 0.5);
SC.add(new THREE.HemisphereLight(0xffffff, 0x202040, 1.2)); const csun = new THREE.DirectionalLight(0xfff0d0, 2); csun.position.set(20, 10, 20); SC.add(csun);
const PAR = [addSprite(SC, glowTex("255,250,230", "140,180,255"), 9, v(18, 0.5, 0), 1), addSprite(SC, glowTex("255,240,240", "255,110,160"), 9, v(23, 0.5, 0), 1)];
const parH = [addSprite(SC, glowTex("140,180,255"), 22, v(18, 0.5, -0.5), 0.5), addSprite(SC, glowTex("255,110,160"), 22, v(23, 0.5, -0.5), 0.5)];
function cLight(col, core) { const L = light(col, core, 1.2); ST.remove(L.g0, L.trail); SC.add(L.g0, L.trail); return L; }
const KART = cLight("120,170,255", 0x8ab8ff), GANE = cLight("255,170,60", 0xffb040);
// u = seconds; k: 0..1 of the race; win: 0..1 of Ganesha's win glow
export function renderRace(u, t, k, win) { EARTH.rotation.y = t * 0.2;
  lightAt(KART, q => { const a = q * Math.PI * 2 * 1.0 - Math.PI / 2; return v(-16 + Math.cos(a) * 14, Math.sin(a * 2) * 2, Math.sin(a) * 14); }, k * 0.8, t, 1, 0.01);
  lightAt(GANE, q => { const a = q * Math.PI * 2; return v(20.5 + Math.cos(a) * 6, 0.5 + Math.sin(a) * 1, Math.sin(a) * 6); }, Math.min(1, k * 1.6), t, 1, 0.012);
  PAR.forEach((p, i) => p.scale.setScalar(9 * (1 + 0.08 * Math.sin(t * 3 + i)))); parH.forEach(h => h.material.opacity = 0.5 + 0.6 * win);
  GANE.head.scale.setScalar(3.6 * (1 + win)); const kk = ease(seg(u, 0, 8)); CC.position.set(lerp(2, 4, kk), lerp(10, 14, kk), lerp(52, 46, kk)); CC.lookAt(2, 0, 0); CC.fov = 40; CC.updateProjectionMatrix();
  renderer.render(SC, CC); }

// ================================================================== environments: sky, light and fog per temple
const ENV = {
  2: { sky: [0x3a6ab8, 0x9ab8e0, 0xffe0b0], fog: [0xa8b8c8, 150, 700], hemi: 1.1, sun: [0xffe0b8, 2.4], stars: 0 },
  3: { sky: [0x0a1030, 0x2a2a6a, 0xa05a6a], fog: [0x2a2a4a, 120, 600], hemi: 0.55, sun: [0xffc080, 1.4], stars: 0.8 },
  4: { sky: [0x4a80c8, 0xa8c8e8, 0xffe8c0], fog: [0xb8c8d8, 160, 800], hemi: 1.2, sun: [0xfff0d0, 2.4], stars: 0 },
  5: { sky: [0x3a5aa8, 0xa0a8d8, 0xffb070], fog: [0xb0a8b8, 150, 800], hemi: 1.0, sun: [0xffc890, 2.4], stars: 0 },
  6: { sky: [0x4a6a8a, 0x9ab0b8, 0xd8e0d0], fog: [0xa8b8b0, 50, 320], hemi: 1.0, sun: [0xfff0d8, 1.8], stars: 0 },
  7: { sky: [0x2a6ac8, 0x8ac0f0, 0xfff0d0], fog: [0xb8d0e8, 200, 1200], hemi: 1.2, sun: [0xfff0d8, 2.6], stars: 0 },
  8: { sky: [0x2a3a8a, 0xd07a6a, 0xffb060], fog: [0xc89080, 160, 1000], hemi: 0.9, sun: [0xffb070, 2.4], stars: 0.2 },
  sea: { sky: [0x02101a, 0x0a3048, 0x14506a], fog: [0x0a3a50, 10, 120], hemi: 0.9, sun: [0x8ad0ff, 1.4], stars: 0 },
  9: { sky: [0x1a2050, 0x6a4a8a, 0xff9a6a], fog: [0x6a5a7a, 150, 900], hemi: 0.8, sun: [0xffb880, 2.2], stars: 0.4 },
  10: { sky: [0x4a6ab0, 0xa8b8d8, 0xffd8b0], fog: [0xb0b8c8, 150, 800], hemi: 1.1, sun: [0xfff0d0, 2.4], stars: 0 },
  11: { sky: [0x3a5a9a, 0xa8c0e0, 0xf0f4ff], fog: [0xc0ccd8, 160, 900], hemi: 1.2, sun: [0xffffff, 2.6], stars: 0 },
  12: { sky: [0x4a70b8, 0xc0b0c8, 0xffc890], fog: [0xc0a8a8, 150, 800], hemi: 1.1, sun: [0xffe0b0, 2.4], stars: 0 },
};
ENV.corr = { ...ENV[7], fog: [0x3a2a1a, 20, 160], hemi: 0.7, sun: [0xffd8a0, 0.6] };
export function setEnv(k, mix = null) { const e = ENV[k]; const u = sky.material.uniforms; u.top.value.set(e.sky[0]); u.mid.value.set(e.sky[1]); u.low.value.set(e.sky[2]);
  ST.fog.color.set(e.fog[0]); ST.fog.near = e.fog[1]; ST.fog.far = e.fog[2]; hemi.intensity = e.hemi; sun.color.set(e.sun[0]); sun.intensity = e.sun[1]; starPts.material.opacity = e.stars;
  Object.entries(G).forEach(([n, g]) => g.visible = String(n) === String(k)); sky.visible = k !== "sea"; ST.background = k === "sea" ? new THREE.Color(0x0a3048) : null;
  const off = G[k] ? G[k].position : v(0, 0, 0); sun.position.set(off.x + 30, 40, off.z + 40); sun.target.position.copy(off); sun.target.updateMatrixWorld(); }
export { T, G, ST };
export const orbit = (top, u, D, o = {}) => { const { az0 = -0.45, az1 = -0.15, d0 = 50, d1 = 42, y0 = 6, y1 = 7, ly = 0.55, cx = 0, cz = 6, lz = -4 } = o; const k = ease(seg(u, 0, D)), az = lerp(az0, az1, k), d = lerp(d0, d1, k);
  return [v(cx + Math.sin(az) * d, lerp(y0, y1, k), cz + Math.cos(az) * d), v(cx, top * ly, lz), o.fov || 36]; };
export function renderTemple(k, cam, t, o = {}) {
  setEnv(k); WATERS.forEach(([tx, f]) => tx.offset.set(t * f[0], t * f[1])); FLAGS.forEach(([f, p0]) => { const P = f.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const x = p0[i * 3] + 1.5; P.setZ(i, Math.sin(x * 2.2 - t * 6) * 0.18 * x / 3); } P.needsUpdate = true; });
  DIYAS.forEach((d, i) => { const f = 1 + 0.12 * Math.sin(t * 13 + i); d.scale.set(0.5 * f, 0.75 * f, 1); });
  LIGHTS.forEach(L => { if (!L.keep) L.g0.visible = L.trail.visible = false; }); fxL.intensity = 0;
  if (o.fx) o.fx(t);
  let [p, l, fov] = cam; if (o.shake) p = p.clone().add(v(Math.sin(t * 61) * o.shake, Math.cos(t * 53) * o.shake, 0));
  CT.position.copy(p); CT.lookAt(l); CT.fov = fov; CT.updateProjectionMatrix(); renderer.render(ST, CT);
}
export { fxL, sky, hemi, sun };

// The glowing Shivling in a dark sanctum (brass jaladhari, black stone, tripund, garland, diyas), in three moods:
// "ash" (Mahakal's bhasma aarti), "hole" (Trimbakeshwar: a hollow with three small lingas, no tall linga), "calm".
// Plus the Om-shaped island (Omkareshwar) seen from above.
import { THREE, renderer, seg, lerp, ease, rnd, v, canvasTex, grainIt, strokes, glowTex, GLOW, FLAME, addSprite, stoneTex } from "./common.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
const S1 = new THREE.Scene(); S1.background = new THREE.Color(0x0c0822); S1.fog = new THREE.Fog(0x140a2a, 10, 24);
{ const pm = new THREE.PMREMGenerator(renderer); S1.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; S1.environmentIntensity = 0.55; }
export const C1 = new THREE.PerspectiveCamera(30, 960 / 540, 0.1, 100);
const OPEN = { lg: [] };
{
  const floorT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#2a1e3a"; g.fillRect(0, 0, w, h); strokes(g, w, h, ["#3a2a4e", "#1a1228", "#4a3660"], 400, 60, 12);
    g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } grainIt(g, w, h); }, 6, 6);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.55, metalness: 0.15 })); fl.receiveShadow = true; S1.add(fl);
  const wallT = stoneTex("#4a1a30", "#1e0a1a", "#7a3048", 10, true); wallT.repeat.set(4, 2);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(26, 12), new THREE.MeshStandardMaterial({ map: wallT, roughness: 1, color: 0x6a4a78, envMapIntensity: 0 })); wall.position.set(0, 6, -5); S1.add(wall);
  const yp = [[0, 0], [1.75, 0], [1.75, 0.18], [1.6, 0.24], [1.45, 0.42], [1.58, 0.5], [1.62, 0.66], [1.5, 0.72], [0.8, 0.74], [0.8, 0.68], [0, 0.68]].map(([x, y]) => new THREE.Vector2(x, y));
  const brass = new THREE.MeshStandardMaterial({ color: 0xe0a83a, roughness: 0.22, metalness: 0.95 });
  const yoni = new THREE.Mesh(new THREE.LatheGeometry(yp, 64), brass); yoni.castShadow = yoni.receiveShadow = true; S1.add(yoni);
  const spSh = new THREE.Shape(); spSh.moveTo(-0.45, 0); spSh.lineTo(0.45, 0); spSh.lineTo(0.2, 0.95); spSh.quadraticCurveTo(0, 1.15, -0.2, 0.95); spSh.lineTo(-0.45, 0);
  const spout = new THREE.Mesh(new THREE.ExtrudeGeometry(spSh, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }), brass);
  spout.rotation.set(-Math.PI / 2, 0, -Math.PI / 2 - 0.55); spout.position.set(1.3, 0.52, 0.85); spout.castShadow = true; S1.add(spout);
  const lt = canvasTex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#1e1c20"); gr.addColorStop(0.5, "#2e2b30"); gr.addColorStop(1, "#1e1c20"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    strokes(g, w, h, ["#3a3640", "#141216"], 200, 50, 6, Math.PI / 2);
    g.fillStyle = "#f4ecdc"; for (let i = 0; i < 3; i++) { g.beginPath(); g.roundRect(w / 2 - 150, 170 + i * 34, 300, 18, 9); g.fill(); }
    g.fillStyle = "#d4141a"; g.beginPath(); g.arc(w / 2, 205, 15, 0, 7); g.fill(); g.fillStyle = "#ffb020"; g.beginPath(); g.ellipse(w / 2, 150, 9, 15, 0, 0, 7); g.fill(); grainIt(g, w, h, 0.06); }, 1, 1);
  const lp = []; for (let i = 0; i <= 10; i++) lp.push(new THREE.Vector2(0.62, 0.7 + i * 0.12)); for (let i = 1; i <= 14; i++) { const a = i / 14 * Math.PI / 2; lp.push(new THREE.Vector2(0.62 * Math.cos(a), 1.9 + 0.66 * Math.sin(a))); }
  OPEN.lingaMat = new THREE.MeshStandardMaterial({ map: lt, roughness: 0.18, metalness: 0.35 });
  const linga = new THREE.Mesh(new THREE.LatheGeometry(lp, 64), OPEN.lingaMat); linga.rotation.y = Math.PI; linga.castShadow = true; S1.add(linga); OPEN.lg.push(linga); OPEN.linga = linga;
  const mg = new THREE.SphereGeometry(0.075, 8, 6), cols = [0xffa010, 0xffd020, 0xff7a10];
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2; const m = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ color: cols[i % 3], roughness: 0.8, emissive: cols[i % 3], emissiveIntensity: 0.15 }));
    m.position.set(Math.sin(a) * 0.68, 1.02 + 0.03 * Math.sin(a * 5), Math.cos(a) * 0.68); S1.add(m); OPEN.lg.push(m); }
  for (let i = 0; i <= 26; i++) { const u = i / 26, a = lerp(-1.1, 1.1, u); const m = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ color: cols[i % 3], roughness: 0.8, emissive: cols[i % 3], emissiveIntensity: 0.15 }));
    m.position.set(Math.sin(a) * 0.72, 1.0 - 0.42 * Math.sin(Math.PI * u), Math.cos(a) * 0.72 + 0.05); S1.add(m); OPEN.lg.push(m); }
  const leafSh = new THREE.Shape(); leafSh.moveTo(0, 0); leafSh.quadraticCurveTo(0.12, 0.16, 0, 0.36); leafSh.quadraticCurveTo(-0.12, 0.16, 0, 0);
  const leafG = new THREE.ShapeGeometry(leafSh), leafM = new THREE.MeshStandardMaterial({ color: 0x3e9a3a, side: THREE.DoubleSide, roughness: 0.6 });
  for (const r of [-0.7, 0, 0.7]) { const l = new THREE.Mesh(leafG, leafM); l.position.set(0, 2.53, 0.1); l.rotation.set(-1.1, 0, r); S1.add(l); OPEN.lg.push(l); }
  for (let i = 0; i < 16; i++) { const a = rnd() * Math.PI * 2, r = 0.95 + rnd() * 0.5; const f = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 5), new THREE.MeshStandardMaterial({ color: [0xe01830, 0xffffff, 0xffa010][i % 3], roughness: 0.7 }));
    f.scale.y = 0.6; f.position.set(Math.sin(a) * r, 0.76, Math.cos(a) * r); S1.add(f); }
  const dp = [[0, 0], [0.22, 0], [0.3, 0.1], [0.26, 0.16], [0.08, 0.12], [0, 0.12]].map(([x, y]) => new THREE.Vector2(x, y));
  OPEN.flames = [];
  for (const [x, z] of Array.from({ length: 12 }, (_, i) => { const a = (i + 0.5) / 12 * Math.PI * 2; return [Math.sin(a) * 2.7, Math.cos(a) * 2.2 - 0.2]; })) {
    const d = new THREE.Mesh(new THREE.LatheGeometry(dp, 24), new THREE.MeshStandardMaterial({ color: 0xc89030, roughness: 0.3, metalness: 0.8 })); d.position.set(x, 0, z); d.castShadow = true; S1.add(d);
    const f = addSprite(S1, FLAME, 0.42, v(x, 0.4, z), 1); const h = addSprite(S1, GLOW, 1.4, v(x, 0.42, z), 0.5, 0xff8a20); OPEN.flames.push([f, h]); }
  S1.add(new THREE.HemisphereLight(0x8a70c0, 0x200a10, 0.8));
  const blueRim = new THREE.DirectionalLight(0x7a9aff, 2.2); blueRim.position.set(-3, 3, -6); S1.add(blueRim);
  const key = new THREE.SpotLight(0xffc070, 90, 20, 0.55, 0.6, 1.4); key.position.set(-2.5, 5, 5); key.target.position.set(0, 1.4, 0); key.castShadow = true; S1.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xffd890, 3.5); rim.position.set(1.5, 4, -5); S1.add(rim);
  const fill = new THREE.PointLight(0xff9a40, 8, 8, 1.5); fill.position.set(0, 0.8, 2.6); S1.add(fill); OPEN.fill = fill;
  OPEN.aura = addSprite(S1, glowTex("255,236,170", "255,170,50"), 6.5, v(0, 1.7, -1.2), 0.85);
  // ash falling (Mahakal) and the hollow with three small lingas and water (Trimbakeshwar)
  const ashT = glowTex("235,230,240", "160,150,170"); OPEN.ash = [];
  for (let i = 0; i < 70; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ashT, transparent: true, opacity: 0, depthWrite: false })); sp.userData = [(rnd() - 0.5) * 2.4, 3.8 + rnd() * 1.5, (rnd() - 0.5) * 1.6, 0.6 + rnd() * 1.6, rnd()]; S1.add(sp); OPEN.ash.push(sp); }
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.62, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0a0a10, roughness: 0.1, metalness: 0.6 })); hole.position.y = 0.745; S1.add(hole); OPEN.hole = [hole];
  OPEN.water = new THREE.Mesh(new THREE.CircleGeometry(0.6, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a4a68, roughness: 0.05, metalness: 0.5, transparent: true, opacity: 0.3, emissive: 0x0a1a2a })); OPEN.water.position.y = 0.77; S1.add(OPEN.water); OPEN.hole.push(OPEN.water);
  const tl = []; for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; tl.push(new THREE.Vector2(0.07 * Math.cos(a) + (i === 0 ? 0.01 : 0), 0.09 * Math.sin(a))); } tl.unshift(new THREE.Vector2(0.08, -0.05));
  OPEN.small = []; for (const [x, z] of [[-0.2, 0.05], [0, -0.12], [0.2, 0.05]]) { const m = new THREE.Mesh(new THREE.LatheGeometry(tl, 16), new THREE.MeshStandardMaterial({ color: 0x2a2830, roughness: 0.2, metalness: 0.3 })); m.position.set(x, 0.75, z); S1.add(m); OPEN.hole.push(m); OPEN.small.push(m); }
  OPEN.holeGlow = addSprite(S1, glowTex("190,220,255", "120,170,255"), 1.6, v(0, 0.8, 0), 0); OPEN.hole.forEach(m => m.visible = false); OPEN.ash.forEach(sp => sp.visible = false);
  OPEN.smallGlow = [[-0.2, 0.05, "255,220,120"], [0, -0.12, "140,190,255"], [0.2, 0.05, "255,255,255"]].map(([x, z, c]) => addSprite(S1, glowTex(c, c), 0.4, v(x, 0.9, z), 0));
}
// Omkareshwar's night chaupar board (a cross of squares with dice) and Kedarnath's triangular rock linga
{ const ct = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = "rgba(0,0,0,0)"; g.clearRect(0, 0, w, h); const sq = 1024 / 8;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const arm = (i >= 3 && i < 5) || (j >= 3 && j < 5); if (!arm) continue; g.fillStyle = (i + j) % 2 ? "#c8202a" : "#f2c23a"; g.fillRect(i * sq + 3, j * sq + 3, sq - 6, sq - 6); g.strokeStyle = "#3a1a08"; g.lineWidth = 6; g.strokeRect(i * sq + 3, j * sq + 3, sq - 6, sq - 6); }
    g.fillStyle = "#2a6a3a"; g.fillRect(3 * sq + 3, 3 * sq + 3, 2 * sq - 6, 2 * sq - 6); }, 1, 1); ct.wrapS = ct.wrapT = THREE.ClampToEdgeWrapping;
  OPEN.chaupar = new THREE.Group(); const cloth = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: ct, transparent: true, roughness: 0.9 })); cloth.position.set(0, 0.02, 2.4); OPEN.chaupar.add(cloth);
  for (const [x, z] of [[-0.3, 2.9], [0.15, 3.1], [0.4, 2.8]]) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.14), new THREE.MeshStandardMaterial({ color: 0xfff4e0, roughness: 0.5 })); d.position.set(x, 0.09, z); d.rotation.y = x * 2; OPEN.chaupar.add(d); }
  for (let i = 0; i < 8; i++) { const pc = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 12), new THREE.MeshStandardMaterial({ color: [0xd81a1a, 0x1a5ad8, 0x1a9a3a, 0xf2c23a][i % 4], roughness: 0.4 })); pc.position.set(-0.9 + (i % 4) * 0.6, 0.12, 1.6 + Math.floor(i / 4) * 1.6); OPEN.chaupar.add(pc); }
  S1.add(OPEN.chaupar); OPEN.chaupar.visible = false;
  const kg = new THREE.DodecahedronGeometry(1, 1); const P = kg.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i); P.setY(i, Math.max(-0.2, y) * 0.9 + 0.2); P.setX(i, P.getX(i) * (1.25 - 0.35 * Math.max(0, y))); P.setZ(i, P.getZ(i) * 0.8); } kg.computeVertexNormals();
  OPEN.kedar = new THREE.Mesh(kg, new THREE.MeshStandardMaterial({ color: 0x3a3834, roughness: 0.35, metalness: 0.2, flatShading: true })); OPEN.kedar.position.set(0, 0.72, 0); OPEN.kedar.scale.set(0.75, 0.95, 0.6); S1.add(OPEN.kedar); OPEN.kedar.visible = false;
  OPEN.kedarFl = []; for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 5), new THREE.MeshStandardMaterial({ color: [0xffa010, 0xffffff, 0xe01830][i % 3] })); f.position.set(Math.sin(i * 1.7) * 0.55, 0.98 + Math.cos(i * 2.3) * 0.06, 0.25 + Math.cos(i * 1.7) * 0.3); OPEN.kedar.add(f); } }
// mood: "ash" | "hole" | "calm" | "chaupar" | "kedar"; cam: [pos, look, fov]; extra: { smallGlow: 0..1 }
export function renderShrine(mood, u, t, cam, extra = {}) {
  const ash = mood === "ash", hole = mood === "hole", ked = mood === "kedar";
  OPEN.lg.forEach(m => m.visible = !hole && !ked); OPEN.kedar.visible = ked; OPEN.chaupar.visible = mood === "chaupar"; OPEN.hole.forEach(m => m.visible = hole); OPEN.holeGlow.material.opacity = hole ? 0.55 + 0.2 * Math.sin(t * 5) : 0;
  OPEN.smallGlow.forEach((s, i) => { s.material.opacity = (extra.smallGlow || 0) * (0.8 + 0.2 * Math.sin(t * 4 + i)); s.scale.setScalar(0.35 + 0.15 * (extra.smallGlow || 0)); });
  OPEN.aura.material.opacity = ash ? 0.35 : hole ? 0.2 : 0.7 + 0.1 * Math.sin(t * 2);
  OPEN.ash.forEach(sp => { const [x, y, z, s, ph] = sp.userData, k = (u * 0.9 + ph) % 1; sp.visible = ash; sp.position.set(x * (1 + k), y - k * 3.2, z); sp.scale.setScalar(s * (0.6 + k * 1.6)); sp.material.opacity = ash ? 0.5 * Math.sin(k * Math.PI) : 0; });
  OPEN.lingaMat.color.set(ash ? 0xbab4ae : 0xffffff);
  OPEN.flames.forEach(([f, h], i) => { const fl = 1 + 0.12 * Math.sin(t * 13 + i * 2); f.scale.set(0.42 * fl, 0.66 * fl, 1); h.material.opacity = 0.5 * fl; });
  OPEN.fill.intensity = 8 * (1 + 0.08 * Math.sin(t * 11));
  const [p, l, fov] = cam; C1.fov = fov; C1.position.copy(p); C1.lookAt(l); C1.updateProjectionMatrix();
  renderer.render(S1, C1);
}
export const shrineCam = {
  ash: u => [v(0.6, 1.3, 6.4 - u * 0.4), v(0, 1.7, 0), 30 - 3 * u],
  hole: u => [v(0, 4.2 - u * 0.4, 2.6 - u * 0.3), v(0, 0.7, 0), 30 - 3 * u],
};

// ------------------------------------------------------------------ the Om-shaped island, seen from above
const S5 = new THREE.Scene(); S5.background = new THREE.Color(0x0a1a2a);
const C5 = new THREE.PerspectiveCamera(40, 960 / 540, 0.1, 500);
const OM = {};
{
  OM.water = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#1a6a8a"; g.fillRect(0, 0, w, h); strokes(g, w, h, ["#2a8aaa", "#145a7a", "#4ab0c8", "#0e4a6a"], 900, 40, 5, 0.2); grainIt(g, w, h, 0.06); }, 10, 10);
  const wm = new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: OM.water, roughness: 0.3, metalness: 0.2 })); S5.add(wm);
  const omTex = (fill, pad) => { const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d"); g.font = "900px Rozha"; g.textAlign = "center"; g.textBaseline = "middle";
    if (pad) { g.lineWidth = pad; g.lineJoin = "round"; g.strokeStyle = fill; g.strokeText("ॐ", 512, 560); } g.fillStyle = fill; g.fillText("ॐ", 512, 560); return new THREE.CanvasTexture(c); };
  const forest = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#3a8a3a"; g.fillRect(0, 0, w, h); strokes(g, w, h, ["#4aa04a", "#2a6a2a", "#6ab84a", "#225a22"], 1200, 14, 10); grainIt(g, w, h, 0.1); });
  OM.shore = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe8cc90, alphaMap: omTex("#fff", 60), transparent: true, roughness: 1 })); OM.shore.position.y = 0.2; S5.add(OM.shore);
  OM.land = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: forest, alphaMap: omTex("#fff", 0), transparent: true, roughness: 1 })); OM.land.position.y = 0.4; S5.add(OM.land);
  OM.glow = addSprite(S5, glowTex("255,230,160", "255,170,60"), 46, v(0, 1, 0), 0.0);
  S5.add(new THREE.HemisphereLight(0xffffff, 0x204060, 1.3)); const sun = new THREE.DirectionalLight(0xffe0b0, 1.6); sun.position.set(-20, 30, 10); S5.add(sun);
}
export function renderOm(u, t, cam) { OM.water.offset.set(t * 0.02, t * 0.01);
  if (cam) { C5.position.copy(cam[0]); C5.lookAt(cam[1]); C5.fov = cam[2]; } else { const k = seg(u, 0, 1.5); C5.fov = 40; C5.position.set(Math.sin(0.2 + k * 0.25) * 10, lerp(40, 33, k), Math.cos(0.2 + k * 0.25) * 10 + 12); C5.lookAt(0, 0, 1); }
  C5.updateProjectionMatrix(); OM.glow.material.opacity = 0.25 + 0.15 * Math.sin(t * 4); renderer.render(S5, C5); }

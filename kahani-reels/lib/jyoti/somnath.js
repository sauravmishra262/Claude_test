// 1. Somnath: the temple at dusk by the sea, built in 3D. Shots: establishing orbit, the moon waning and healed,
// the temple broken again and again (fire, smoke, falling pieces), rebuilt (pieces fly back), the Baan Stambh and
// the arrow that flies south over open sea all the way to the Antarctic ice.
import { THREE, renderer, seg, lerp, ease, easeIn, easeOut, rnd, v, canvasTex, grainIt, strokes, glowTex, GLOW, FLAME, SMOKE, addSprite, stoneTex, skyDome, stars, particles } from "./common.js";
const S3 = new THREE.Scene();
export const C3 = new THREE.PerspectiveCamera(34, 960 / 540, 0.1, 4000);
const SOM = { parts: [] };
const B = 1.5, gz = -9;   // top of the platform; z of the sanctum
{
  SOM.sky = skyDome(3000, 0x101a50, 0x5a3c8a, 0xff9a5a, v(-0.55, 0.05, -0.83)); S3.add(SOM.sky);
  SOM.stars = stars(S3, 500, 2800, 2, 0.3, 0.7);
  S3.fog = new THREE.Fog(0x7a5a8a, 120, 700);
  const seaT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#2a4a7a"; g.fillRect(0, 0, w, h); strokes(g, w, h, ["#4a6aa0", "#1e3866", "#6a8ac0", "#ffb070"], 700, 50, 5, 0); grainIt(g, w, h, 0.08); }, 60, 110);
  SOM.seaT = seaT;
  SOM.seaM = new THREE.MeshStandardMaterial({ map: seaT, roughness: 0.35, metalness: 0.3, color: 0xb0b8d8 });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3200, 5600).rotateX(-Math.PI / 2), SOM.seaM); sea.position.set(0, -0.6, -2800 + 10); S3.add(sea);
  SOM.sunGlow = addSprite(S3, glowTex("255,190,120"), 260, v(-300, 20, -700), 0.5);
  const sandT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#c9a878"; g.fillRect(0, 0, w, h); strokes(g, w, h, ["#d8b888", "#b89464", "#e4c898"], 500, 50, 12);
    g.strokeStyle = "rgba(90,60,30,.35)"; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } grainIt(g, w, h); }, 16, 16);
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(240, 120).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: sandT, roughness: 1 })); plaza.position.set(0, 0, 30); plaza.receiveShadow = true; S3.add(plaza);
  const SANDST = stoneTex("#e2c08a", "#9a7046", "#f8e0b0", 8), CARVE = stoneTex("#e0bc84", "#8a6038", "#fae4b8", 9, true);
  const M = (map, rx, ry, o = {}) => { const m = map.clone(); m.needsUpdate = true; m.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: m, roughness: 0.92, ...o }); };
  let T = false;   // while true, new meshes are temple parts (they fall in the ruin and fly back in the rebuild)
  const add = m => { S3.add(m); if (T) SOM.parts.push(m); return m; };
  const box = (w, h, d, x, y, z, map = CARVE, rep = 0.22) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(map, Math.max(1, Math.round(w * rep)), Math.max(1, Math.round(h * rep)))); b.position.set(x, y + h / 2, z); b.castShadow = b.receiveShadow = true; return add(b); };
  box(240, 1.2, 1.2, 0, 0, -16, SANDST, 0.3);
  box(20, 1.0, 30, 0, 0, -3, SANDST, 0.4); box(18.6, 0.5, 28.6, 0, 1.0, -3, SANDST, 0.4);
  for (let i = 0; i < 4; i++) box(6, 0.375, 1, 0, i * 0.375, 12.5 + (3 - i) * 0.9, SANDST, 0.6);
  T = true;
  box(8, 7, 8, 0, B, gz); box(10, 7, 3.6, 0, B, gz); box(3.6, 7, 10, 0, B, gz);
  box(10.6, 0.6, 10.6, 0, B + 7, gz, SANDST, 0.6);
  const shT = canvasTex(512, 1024, (g, w, h) => { g.fillStyle = "#e6c48c"; g.fillRect(0, 0, w, h); strokes(g, w, h, ["#f4dcae", "#b48a58"], 400, 30, 8, 0);
    for (let r = 0; r < 18; r++) { const y = r * h / 18; g.fillStyle = "rgba(120,80,40,.55)"; g.fillRect(0, y + h / 18 - 7, w, 7); g.fillStyle = "rgba(255,240,200,.55)"; g.fillRect(0, y, w, 4); }
    for (let k = 0; k < 4; k++) { const cx = (k + 0.5) / 4 * w; g.fillStyle = "rgba(255,236,190,.55)"; g.fillRect(cx - 18, 0, 36, h);
      for (let y = 10; y < h; y += 22) { g.fillStyle = "rgba(110,70,30,.55)"; g.beginPath(); g.ellipse(cx, y, 9, 7, 0, 0, 7); g.fill(); }
      g.fillStyle = "rgba(120,80,40,.35)"; g.fillRect(k / 4 * w, 0, 6, h); } grainIt(g, w, h, 0.08); });
  shT.wrapS = shT.wrapT = THREE.ClampToEdgeWrapping;
  const shMat = new THREE.MeshStandardMaterial({ map: shT, roughness: 0.9, flatShading: true });
  function shikhara(hw, h, x, y, z) { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push(new THREE.Vector2(hw * Math.SQRT2 * (1 - 0.8 * Math.pow(u, 1.9)), u * h)); }
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 4), shMat); m.rotation.y = Math.PI / 4; m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; add(m);
    const top = y + h, r = hw * 0.32;
    const am = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.35, r * 1.35, r * 0.6, 24), new THREE.MeshStandardMaterial({ color: 0xe8c890, roughness: 0.8 })); am.position.set(x, top + r * 0.25, z); am.castShadow = true; add(am);
    return top + r * 0.55; }
  const tw = 4.6, th = 15, ty = B + 7.6;
  const top = shikhara(tw, th, 0, ty, gz); SOM.top = top;
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { shikhara(2.4, 9.5, dx * 3.4, ty, gz + dz * 3.4); shikhara(1.5, 5.8, dx * 4.6, ty, gz + dz * 4.6); }
  for (const [dx, dz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) shikhara(1.25, 4.6, dx * 4.2, ty, gz + dz * 4.2);
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc23a, roughness: 0.25, metalness: 1, emissive: 0x6a3a00, emissiveIntensity: 0.5 }); SOM.gold = gold;
  const kal = [[0, 0], [0.55, 0], [0.75, 0.4], [0.6, 0.85], [0.3, 1.0], [0.42, 1.15], [0.15, 1.6], [0.05, 2.2], [0, 2.3]].map(([a, b]) => new THREE.Vector2(a, b));
  const kalash = (s, x, y, z) => { const k = new THREE.Mesh(new THREE.LatheGeometry(kal, 24), gold); k.scale.setScalar(s); k.position.set(x, y, z); add(k); };
  kalash(1, 0, top, gz);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.5), gold); pole.position.set(0.5, top + 2.6, gz); add(pole);
  SOM.flag = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6, 16, 4), new THREE.MeshStandardMaterial({ color: 0xff7a10, side: THREE.DoubleSide, roughness: 0.7, emissive: 0x802000, emissiveIntensity: 0.3 }));
  SOM.flag.position.set(0.5 + 1.6, top + 4.0, gz); add(SOM.flag); SOM.flag0 = SOM.flag.geometry.attributes.position.array.slice();
  const mz = 0.5;
  box(12, 6, 11, 0, B, mz); for (const s of [-1, 1]) { box(1.6, 3, 6, s * 6.6, B + 2.2, mz, CARVE); box(2.2, 0.4, 6.6, s * 6.6, B + 5.2, mz, SANDST); }
  const domeG = new THREE.SphereGeometry(0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), domeM = new THREE.MeshStandardMaterial({ color: 0xe8c88e, roughness: 0.85, flatShading: true });
  let ry = B + 6;
  for (let i = 0; i < 6; i++) { const w = 12.6 - i * 1.9, d = 11.6 - i * 1.8; box(w, 0.55, d, 0, ry, mz, SANDST, 0.6); ry += 0.55;
    const n = Math.max(2, Math.round(w / 1.3)), m = Math.max(2, Math.round(d / 1.3));
    for (let a = 0; a < n; a++) for (const s of [-1, 1]) { const dm = new THREE.Mesh(domeG, domeM); dm.scale.set(0.9, 1.3, 0.9); dm.position.set(-w / 2 + 0.5 + a * (w - 1) / (n - 1), ry, mz + s * (d / 2 - 0.5)); dm.castShadow = true; add(dm); }
    for (let a = 1; a < m - 1; a++) for (const s of [-1, 1]) { const dm = new THREE.Mesh(domeG, domeM); dm.scale.set(0.9, 1.3, 0.9); dm.position.set(s * (w / 2 - 0.5), ry, mz - d / 2 + 0.5 + a * (d - 1) / (m - 1)); dm.castShadow = true; add(dm); } }
  const bd = new THREE.Mesh(new THREE.SphereGeometry(2.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), domeM); bd.scale.y = 1.25; bd.position.set(0, ry, mz); bd.castShadow = true; add(bd);
  kalash(0.7, 0, ry + 2.7, mz);
  const pz = 8.2; box(6.6, 0.6, 4.2, 0, B + 4.6, pz, SANDST, 0.6);
  for (const x of [-2.8, -1, 1, 2.8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 4.6, 12), M(CARVE, 1, 3)); p.position.set(x, B + 2.3, pz + 1.7); p.castShadow = true; add(p); }
  for (let i = 0; i < 3; i++) box(6 - i * 1.6, 0.5, 3.8 - i * 1, 0, B + 5.2 + i * 0.5, pz, SANDST, 0.6);
  kalash(0.45, 0, B + 6.7, pz);
  T = false;
  SOM.door = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.8), new THREE.MeshBasicMaterial({ color: 0xffb050 })); SOM.door.position.set(0, B + 1.9, mz + 5.52); S3.add(SOM.door);
  addSprite(S3, GLOW, 4.5, v(0, B + 2, mz + 6), 0.3, 0xffa040);
  // the Baan Stambh: a carved pillar on the sea wall with a gold arrow on top pointing south (out to sea, -z)
  const bs = box(1.1, 7, 1.1, 15, 0, -14.5, CARVE, 1); box(1.6, 0.5, 1.6, 15, 7, -14.5, SANDST, 1); box(2.2, 1.2, 2.2, 15, 0, -14.5, SANDST, 1);
  SOM.arrowG = new THREE.Group(); { const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3, 10).rotateX(Math.PI / 2), gold); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.2, 10).rotateX(-Math.PI / 2), gold); tip.position.z = -2.0;
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.8, 4).rotateX(-Math.PI / 2), gold); fl.position.z = 1.5; SOM.arrowG.add(shaft, tip, fl); }
  SOM.arrowG.scale.setScalar(1.5); SOM.arrowG.position.set(15, 8.1, -14.5); S3.add(SOM.arrowG);
  SOM.fly = SOM.arrowG.clone(); S3.add(SOM.fly); SOM.fly.visible = false;
  SOM.flyGlow = addSprite(SOM.fly, glowTex("255,240,190", "255,190,60"), 6, v(0, 0, 0), 0.9);
  SOM.trail = particles(S3, 220, GLOW, 0xffd070, 0.9);
  // the Antarctic ice at the end of the arrow's flight
  const iceM = new THREE.MeshStandardMaterial({ color: 0xe8f4ff, roughness: 0.6, flatShading: true, emissive: 0x2a4a6a, emissiveIntensity: 0.25 });
  SOM.ice = new THREE.Group(); for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(60 + rnd() * 90, 50 + rnd() * 60, 40 + rnd() * 40), iceM); m.position.set(-700 + i * 56 + rnd() * 20, 0, -rnd() * 40); m.rotation.y = (rnd() - 0.5) * 0.3; SOM.ice.add(m); }
  for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(4 + rnd() * 8, 0), iceM); m.position.set((rnd() - 0.5) * 300, 0, 60 + rnd() * 200); m.scale.y = 0.6; SOM.ice.add(m); }
  SOM.ice.position.set(15, 0, -2330); S3.add(SOM.ice);
  // palms and diyas
  const trunkM = new THREE.MeshStandardMaterial({ color: 0x6a4a30, roughness: 1 }), frondM = new THREE.MeshStandardMaterial({ color: 0x2e6a3a, roughness: 0.9, side: THREE.DoubleSide });
  function palm(x, z, h) { const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, h, 8), trunkM); tr.position.set(x, h / 2, z); tr.rotation.z = 0.06; tr.castShadow = true; S3.add(tr);
    for (let i = 0; i < 9; i++) { const fg = new THREE.PlaneGeometry(3.8, 0.8, 8, 2).rotateX(-Math.PI / 2); fg.translate(1.9, 0, 0); const P = fg.attributes.position;
      for (let j = 0; j < P.count; j++) { const xx = P.getX(j), w = 1 - xx / 3.8; P.setZ(j, P.getZ(j) * (0.25 + w)); P.setY(j, 0.5 * xx - 0.22 * xx * xx); } fg.computeVertexNormals(); const fr = new THREE.Mesh(fg, frondM);
      fr.position.set(x + 0.15, h, z); fr.rotation.set(0, i / 9 * Math.PI * 2 + 0.3, 0); fr.castShadow = true; S3.add(fr); } }
  palm(-17, 6, 8); palm(-21, -2, 9.5); palm(19, 8, 7.5); palm(23, 0, 9);
  SOM.diyas = []; for (let i = 0; i < 22; i++) { const x = -9 + i * (18 / 21); SOM.diyas.push(addSprite(S3, FLAME, 0.5, v(x, 1.15, 12.05), 0.95), addSprite(S3, GLOW, 1.6, v(x, 1.15, 12.1), 0.3, 0xffa040)); }
  // light: dusk sky + warm floodlights that make the sandstone glow gold against the blue
  SOM.hemi = new THREE.HemisphereLight(0x8a90d0, 0x6a4a30, 1.0); S3.add(SOM.hemi);
  SOM.flood = new THREE.DirectionalLight(0xffc888, 2.4); SOM.flood.position.set(14, 18, 30); SOM.flood.castShadow = true; SOM.flood.shadow.mapSize.set(2048, 2048);
  Object.assign(SOM.flood.shadow.camera, { left: -30, right: 30, top: 30, bottom: -10, near: 1, far: 100 }); SOM.flood.shadow.bias = -0.0006; SOM.flood.shadow.radius = 4; S3.add(SOM.flood);
  const rimL = new THREE.DirectionalLight(0xff9a50, 1.6); rimL.position.set(-30, 8, -40); S3.add(rimL);
  SOM.up = new THREE.SpotLight(0xffb060, 260, 60, 0.5, 0.7, 1.5); SOM.up.position.set(-6, 1, 24); SOM.up.target.position.set(0, 14, gz); S3.add(SOM.up, SOM.up.target);
  SOM.fireL = new THREE.PointLight(0xff5a1a, 0, 80, 1.4); SOM.fireL.position.set(0, 10, 6); S3.add(SOM.fireL);
  // the moon (a lit disc with a moving terminator) and its halo, high over the sea behind the shikhara
  SOM.moon = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { c: { value: -1 }, glow: { value: 1 } },
    vertexShader: "varying vec2 p; void main(){ p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform float c, glow; varying vec2 p; float h(vec2 q){ return fract(sin(dot(q, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){ float r = length(p); if (r > 1.0) discard; float xt = c * sqrt(max(0.0, 1.0 - p.y * p.y)); float lit = smoothstep(xt - 0.04, xt + 0.04, p.x);
        float m = 1.0; vec3 B[6]; B[0] = vec3(-0.3, 0.35, 0.28); B[1] = vec3(0.25, 0.3, 0.22); B[2] = vec3(0.05, -0.05, 0.3); B[3] = vec3(-0.35, -0.3, 0.2); B[4] = vec3(0.4, -0.35, 0.16); B[5] = vec3(0.0, 0.62, 0.12);
        for (int i = 0; i < 6; i++) m -= 0.13 * exp(-pow(length(p - B[i].xy) / B[i].z, 2.0)); m -= 0.06 * smoothstep(0.6, 1.0, r); vec3 col = vec3(1.0, 0.97, 0.86) * m * (0.75 + 0.25 * glow);
        vec3 dark = vec3(0.07, 0.08, 0.14); gl_FragColor = vec4(mix(dark, col, lit), smoothstep(1.0, 0.97, r));
        #include <colorspace_fragment>
      }` }));
  SOM.moon.position.set(-30, 70, -150); SOM.moon.scale.setScalar(16); S3.add(SOM.moon);
  SOM.moonHalo = addSprite(S3, glowTex("255,248,220", "200,210,255"), 60, v(-30, 70, -151), 0.6); SOM.moonHalo.material.fog = false;
  SOM.tapas = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 2.4, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc860, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); S3.add(SOM.tapas);
  // fire, smoke and embers for the ruin shots
  SOM.fires = []; const FIRE = glowTex("255,230,150", "255,90,10"); for (let i = 0; i < 34; i++) { const p = v((rnd() - 0.5) * 16, B + 0.5 + rnd() * 8, gz + 6 + (rnd() - 0.5) * 18); SOM.fires.push([addSprite(S3, FIRE, 3, p, 0), rnd() * 6, 2.5 + rnd() * 3.5]); }
  SOM.smoke = particles(S3, 120, SMOKE, 0x6a5a6a, 14, { normal: true, op: 0.6 });
  SOM.embers = particles(S3, 260, GLOW, 0xff8a30, 0.6);
  SOM.sparkle = particles(S3, 260, GLOW, 0xffe0a0, 0.7);
  SOM.parts.forEach((m, i) => { m.userData.base = [m.position.clone(), m.rotation.clone()]; m.userData.r = [rnd(), rnd(), rnd(), rnd()]; });
}
// how broken the temple is (0 whole .. 1 ruined); pieces fall one after another, highest first
function ruin(k) {
  for (const m of SOM.parts) { const [p0, r0] = m.userData.base, [a, b, c, d] = m.userData.r; const hgt = Math.max(0, p0.y - B);
    const th = 0.55 * (1 - Math.min(1, hgt / 24)) * 0.8 + a * 0.2, q = easeIn(seg(k, th, th + 0.45));
    const drop = hgt * (0.55 + 0.4 * b);
    m.position.set(p0.x + (c - 0.5) * 6 * q, p0.y - drop * q, p0.z + (d - 0.5) * 6 * q);
    m.rotation.set(r0.x + (a - 0.5) * 1.4 * q, r0.y + (b - 0.5) * 0.8 * q, r0.z + (c - 0.5) * 1.6 * q); }
}
// mood 0 = dusk, 1 = night with fire (red), 2 = golden dawn
function mood(m, fire) {
  const sk = SOM.sky.material.uniforms; const pick = (a, b, c) => m < 1 ? new THREE.Color(a).lerp(new THREE.Color(b), m) : new THREE.Color(b).lerp(new THREE.Color(c), m - 1);
  sk.top.value.copy(pick(0x101a50, 0x0a0410, 0x3a6ab0)); sk.mid.value.copy(pick(0x5a3c8a, 0x3a0a14, 0x9ab0e0)); sk.low.value.copy(pick(0xff9a5a, 0xa02a10, 0xffd090));
  SOM.hemi.intensity = m < 1 ? lerp(1.0, 0.45, m) : lerp(0.45, 1.4, m - 1); SOM.flood.intensity = m < 1 ? lerp(2.4, 0.5, m) : lerp(0.5, 2.8, m - 1);
  SOM.flood.color.copy(m < 1 ? new THREE.Color(0xffc888) : new THREE.Color(0xffc888).lerp(new THREE.Color(0xffe0b0), m - 1));
  SOM.fireL.intensity = 700 * fire; S3.fog.color.copy(pick(0x7a5a8a, 0x3a1010, 0xc0b0c0));
  SOM.stars.material.opacity = m < 1 ? lerp(0.7, 0.9, m) : lerp(0.9, 0, m - 1); SOM.sunGlow.material.opacity = m < 1 ? 0.5 * (1 - m) : 0.7 * (m - 1);
  SOM.seaM.color.copy(m < 1 ? new THREE.Color(0xb0b8d8).lerp(new THREE.Color(0x6a3030), m) : new THREE.Color(0x6a3030).lerp(new THREE.Color(0xd8e0f0), m - 1));
}
const camOrbit = (u, d0 = 46, d1 = 41, az0 = -0.42, az1 = -0.2, D = 8) => { const k = seg(u, 0, D), az = lerp(az0, az1, ease(k)), d = lerp(d0, d1, ease(k));
  return [v(Math.sin(az) * d, lerp(5.5, 6.5, k), 6 + Math.cos(az) * d), v(0, lerp(10.5, 11, k), -3), 34]; };
function base(t) {
  SOM.seaT.offset.set(t * 0.01, t * 0.004);
  const P = SOM.flag.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const x = SOM.flag0[i * 3] + 1.6; P.setZ(i, Math.sin(x * 2.2 - t * 6) * 0.18 * x / 3.2); P.setY(i, SOM.flag0[i * 3 + 1] * (1 - 0.35 * x / 3.2) - 0.1 * x); } P.needsUpdate = true;
  SOM.diyas.forEach((d, i) => { if (i % 2 === 0) { const f = 1 + 0.12 * Math.sin(t * 13 + i); d.scale.set(0.5 * f, 0.75 * f, 1); } });
}
// shot: "est" | "moon" | "ruin" | "photo" | "rebuild" | "stambh" | "arrow" | "montage"; u = seconds into the shot; o = per-shot values
export function renderSomnath(shot, u, t, o = {}) {
  base(t);
  const fire = o.fire || 0; mood(o.mood || 0, fire); ruin(o.ruin || 0);
  SOM.moon.visible = SOM.moonHalo.visible = shot === "moon"; SOM.tapas.material.opacity = 0;
  SOM.fires.forEach(([s, ph, sz]) => { s.material.opacity = fire * (0.6 + 0.3 * Math.sin(t * 9 + ph)); s.scale.set(sz * (1 + 0.2 * Math.sin(t * 11 + ph)), sz * 1.6, 1); });
  SOM.smoke.pts.visible = SOM.embers.pts.visible = fire > 0.01; SOM.smoke.pts.material.opacity = 0.55 * fire;
  if (fire > 0.01) { SOM.smoke.step(t, ([a, b, c, d], t) => { const k = (t * 0.12 + a) % 1; return [(b - 0.5) * 20 + k * 12, B + 4 + k * 40, gz + (c - 0.5) * 16]; });
    SOM.embers.step(t, ([a, b, c, d], t) => { const k = (t * 0.35 + a) % 1; return [(b - 0.5) * 18 + Math.sin(t * 3 + d * 9) * 2, B + 2 + k * 28, gz + 2 + (c - 0.5) * 16]; }); }
  SOM.sparkle.pts.visible = !!o.sparkle; if (o.sparkle) { SOM.sparkle.pts.material.opacity = o.sparkle; SOM.sparkle.step(t, ([a, b, c, d], t) => { const k = (t * 0.25 + a) % 1; return [(b - 0.5) * 24, B + k * 30, gz + 4 + (c - 0.5) * 20]; }); }
  SOM.fly.visible = SOM.trail.pts.visible = false; SOM.ice.visible = shot === "arrow"; SOM.arrowG.visible = shot !== "arrow" || u < 0.05;
  S3.fog.near = 120; S3.fog.far = 700;
  let cam;
  if (shot === "est" || shot === "montage" || shot === "ruin" || shot === "rebuild" || shot === "photo") cam = camOrbit(o.orbit ?? u, o.d0, o.d1, o.az0, o.az1, o.D);
  if (shot === "montage") cam[2] = 34 - 4 * u;
  if (shot === "moon") {   // low, looking up past the shikhara to the moon; o.phase: c of the terminator (-1 full .. 1 new), o.tapas, o.burst
    const k = ease(seg(u, 0, o.D || 11)); cam = [v(lerp(-10, -4, k), lerp(3, 2.2, k), lerp(44, 38, k)), v(lerp(-8, -11, k), lerp(26, 30, k), -40), 40];
    SOM.moon.material.uniforms.c.value = o.phase ?? -1; SOM.moon.material.uniforms.glow.value = 1 + (o.burst || 0);
    SOM.moon.lookAt(cam[0]); SOM.moonHalo.material.opacity = (0.15 + 0.55 * Math.max(0, -(o.phase ?? -1) * 0.5 + 0.5)) * (1 + 1.5 * (o.burst || 0)); SOM.moonHalo.scale.setScalar(60 * (1 + 0.6 * (o.burst || 0)));
    if (o.tapas) { const a = v(0, SOM.top + 1.5, gz), b = SOM.moon.position.clone(), m = a.clone().lerp(b, 0.5), len = a.distanceTo(b); SOM.tapas.position.copy(m); SOM.tapas.scale.set(1, len, 1);
      SOM.tapas.quaternion.setFromUnitVectors(v(0, 1, 0), b.clone().sub(a).normalize()); SOM.tapas.material.opacity = 0.85 * o.tapas * (0.8 + 0.2 * Math.sin(t * 8)); }
  }
  if (shot === "stambh") {   // close on the Baan Stambh with the sea behind
    const k = ease(seg(u, 0, o.D || 3)); cam = [v(lerp(30, 24, k), lerp(5, 7.5, k), lerp(-6, -11, k)), v(14, lerp(6.5, 8.2, k), -17.5), 36];
  }
  if (shot === "arrow") {   // the arrow flies south over open sea; the ice comes at the end
    const D = o.D || 5, k = seg(u, 0, D), z = -14.5 - 2210 * ease(k), y = 8.6 + 4 * Math.sin(Math.min(1, k * 3) * Math.PI / 2);
    SOM.fly.visible = SOM.trail.pts.visible = true; SOM.fly.position.set(15, y, z); SOM.fly.rotation.set(0, 0, 0); SOM.sunGlow.material.opacity = 0.15;
    SOM.trail.step(t, ([a, b, c], t) => [15 + (b - 0.5) * 0.6, y + (c - 0.5) * 0.6, z + 1.5 + a * 40]);
    S3.fog.near = 200; S3.fog.far = 1400;
    const e0 = ease(seg(u, 0, 1)); cam = [v(15 + lerp(9, 5, e0), y + lerp(0.5, 1.8, e0), z + lerp(1, 5, e0)), v(15 - lerp(2, 1, e0), y - 1, z - lerp(4, 22, e0)), 44];
  }
  let [p, l, fov] = cam; if (o.shake) { p = p.clone().add(v(Math.sin(t * 61) * o.shake, Math.cos(t * 53) * o.shake, 0)); }
  C3.position.copy(p); C3.lookAt(l); C3.fov = fov; C3.updateProjectionMatrix();
  renderer.render(S3, C3);
}

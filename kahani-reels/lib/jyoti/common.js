// Shared helpers for the 12 Jyotirlinga long video (jyotirlinga-9min.html): renderer, maths, painted textures.
import * as THREE from "three";
export { THREE };
export const W = 960, H = 540;
export const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), lerp = (a, b, k) => a + (b - a) * k;
export const ease = k => k * k * (3 - 2 * k), easeOut = k => 1 - (1 - k) * (1 - k), easeIn = k => k * k;
export const pulse = (t, a, b, f = 0.25) => seg(t, a, a + f) * (1 - seg(t, b - f, b));   // 0 -> 1 -> 0 over [a, b]
let sd = 11; export const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
export const seed = s => { sd = s; };
export const v = (x, y, z) => new THREE.Vector3(x, y, z);
export let renderer = null;
export function initRenderer(canvas) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(2); renderer.setSize(W, H, false); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; return renderer;
}
export const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
export function canvasTex(w, h, draw, rx = 1, ry = 1) { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; }
export function grainIt(g, w, h, a = 0.12) { const im = g.getImageData(0, 0, w, h); for (let i = 0; i < im.data.length; i += 4) { const n = (rnd() - 0.5) * 255 * a; im.data[i] += n; im.data[i + 1] += n; im.data[i + 2] += n; } g.putImageData(im, 0, 0); }
export function strokes(g, w, h, cols, n, len, wid, ang = null) { g.lineCap = "round"; for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, a = ang ?? rnd() * Math.PI, l = len * (0.5 + rnd());
  g.strokeStyle = cols[(rnd() * cols.length) | 0]; g.globalAlpha = 0.25 + rnd() * 0.45; g.lineWidth = wid * (0.5 + rnd()); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } g.globalAlpha = 1; }
export function glowTex(c0 = "255,226,150", c1 = null) { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d"); const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, `rgba(${c0},1)`); r.addColorStop(0.22, `rgba(${c1 || c0},.5)`); r.addColorStop(1, `rgba(${c1 || c0},0)`); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(cv); }
export const GLOW = glowTex(), FLAME = glowTex("255,250,220", "255,150,40"), SMOKE = glowTex("70,60,70", "40,34,44");
export const addSprite = (sc, map, s, pos, op = 1, col = 0xffffff, normal = false) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: col, transparent: true, opacity: op, depthWrite: false, blending: normal ? THREE.NormalBlending : THREE.AdditiveBlending })); sp.scale.set(s, s, 1); sp.position.copy(pos); sc.add(sp); return sp; };
// sandstone: horizontal masonry courses with carved bands
export function stoneTex(base, dark, light, rows = 8, carve = false) { return canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h); strokes(g, w, h, [dark, light, base], 500, 40, 10, 0);
  const rh = h / rows; for (let r = 0; r < rows; r++) { const y = r * rh; g.fillStyle = dark; g.globalAlpha = 0.55; g.fillRect(0, y + rh - 4, w, 4); g.fillStyle = light; g.globalAlpha = 0.5; g.fillRect(0, y, w, 3); g.globalAlpha = 1;
    if (carve && r % 3 === 1) for (let x = 20; x < w; x += 128) { g.fillStyle = dark; g.globalAlpha = 0.55; g.beginPath(); g.roundRect(x, y + 8, 88, rh * 1.7, [44, 44, 3, 3]); g.fill();
      g.fillStyle = light; g.globalAlpha = 0.35; g.beginPath(); g.ellipse(x + 44, y + rh * 0.95, 14, rh * 0.6, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
    if (carve && r % 3 === 0) for (let x = 0; x < w; x += 32) { g.fillStyle = light; g.globalAlpha = 0.35; g.beginPath(); g.moveTo(x + 16, y + 6); g.lineTo(x + 28, y + rh / 2); g.lineTo(x + 16, y + rh - 6); g.lineTo(x + 4, y + rh / 2); g.fill(); g.globalAlpha = 1; } }
  grainIt(g, w, h, 0.1); }); }
// a gradient sky dome with an optional sun glow; returns the mesh (uniforms can be changed per frame)
export function skyDome(r, top, mid, low, sunD = null, sunCol = [1, 0.6, 0.25]) {
  return new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, low: { value: new THREE.Color(low) }, sunD: { value: (sunD || v(0, -1, 0)).clone().normalize() }, sunK: { value: sunD ? 1 : 0 }, sunC: { value: new THREE.Vector3(...sunCol) } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "uniform vec3 top, mid, low, sunD, sunC; uniform float sunK; varying vec3 d; void main(){ float h = d.y; vec3 c = mix(low, mid, smoothstep(0.0, 0.22, h)); c = mix(c, top, smoothstep(0.2, 0.6, h));\n float s = max(dot(d, sunD), 0.0); c += sunK * sunC * (pow(s, 12.0) * 0.6 + pow(s, 400.0) * 2.0); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}" }));
}
export function stars(sc, n, r, size = 2, yMin = 0.3, op = 0.7) { const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, uu = yMin + rnd() * (1 - yMin); p.set([Math.cos(a) * r * Math.sqrt(1 - uu * uu), uu * r, Math.sin(a) * r * Math.sqrt(1 - uu * uu)], i * 3); }
  const pts = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(p, 3)), new THREE.PointsMaterial({ color: 0xffffff, size, sizeAttenuation: false, transparent: true, opacity: op, fog: false })); sc.add(pts); return pts; }
// a field of particles (fire embers, smoke, dust): returns { pts, step(t, fn) } where fn(i, t) -> [x, y, z]
export function particles(sc, n, map, color, size, opts = {}) {
  const p = new Float32Array(n * 3); const pts = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(p, 3)),
    new THREE.PointsMaterial({ map, color, size, transparent: true, opacity: opts.op ?? 1, depthWrite: false, blending: opts.normal ? THREE.NormalBlending : THREE.AdditiveBlending, sizeAttenuation: opts.att ?? true }));
  sc.add(pts); const seeds = Array.from({ length: n }, () => [rnd(), rnd(), rnd(), rnd()]);
  return { pts, step(t, fn) { const P = pts.geometry.attributes.position; for (let i = 0; i < n; i++) { const [x, y, z] = fn(seeds[i], t, i); P.setXYZ(i, x, y, z); } P.needsUpdate = true; } };
}

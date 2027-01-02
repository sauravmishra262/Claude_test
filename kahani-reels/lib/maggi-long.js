// Shared engine for the 16:9 "पहाड़ों वाली मैगी" long videos (Kedarnath trek story and the friends' café story).
// Flat 2D paper cut-out characters (lib/cutout.js), places painted in code with a paper overlay, a relief-map dive (Three.js),
// and the video's own overlay look: a CHALK MENU BOARD (dark slate, wooden frame, chalk text in Kalam) for every cost card.
// The page imports this module, then calls start({ VO, PLACES, HOOK, CHAPTERS, SHOTS: () => [[t, shot], ...] }).
// A shot: { art(lt, t), zoom: [z0, z1], fx, fy }  or  { map: 1, run(lt, t), cam(lt) }.  Helpers are put on globalThis.
import * as THREE from "three";

export const W = 960, H = 540;
const Q = new URLSearchParams(location.search);
const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), lerp = (a, b, k) => a + (b - a) * k;
const ease = k => k * k * (3 - 2 * k), easeOut = k => 1 - (1 - k) * (1 - k), easeIn = k => k * k, backE = k => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
function RNG(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let q = Math.imul(a ^ a >>> 15, 1 | a); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; }
const rnd = RNG(7);

// ================================================================== stage
const stage = document.getElementById("stage");
stage.innerHTML = `<canvas id="map"></canvas><canvas id="art" width="${W * 2}" height="${H * 2}"></canvas><div class="ov" id="vig"></div>
<div class="ov" id="hookbg"></div><div class="ov" id="hook"></div><div class="ov" id="tag"></div><div class="ov" id="chap"></div>
<div class="ov" id="card"></div><div class="ov" id="stamp"></div><div class="ov" id="cap"></div><div class="ov" id="flash"></div>`;
if (Q.get("clean")) stage.classList.add("clean");
const art = document.getElementById("art"); const c = art.getContext("2d"); const INK = CUT.INK;

// ================================================================== relief map
let PLACES = [];
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("map"), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(2); renderer.setSize(W, H, false); renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.background = new THREE.Color("#04050c");
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 500);
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const LO0 = 64, LO1 = 100, LA0 = 2, LA1 = 40, CLO = 82, CLA = 21, HS = 1.15, RC = 58;
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
let HGT = null;
function heightAt(lo, la) { if (!HGT) return 0; const u = (lo - LO0) / (LO1 - LO0), w = (LA1 - la) / (LA1 - LA0); const x = Math.min(1023, Math.max(0, Math.round(u * 1023))), y = Math.min(1023, Math.max(0, Math.round(w * 1023))); return HGT[(y * 1024 + x) * 4] / 255; }
const curv = (x, z) => (x * x + z * z) / (2 * RC);
function geo(lo, la, lift = 0) { const x = lo - CLO, z = CLA - la; return v(x, heightAt(lo, la) * HS - curv(x, z) + lift, z); }
const MAP = new THREE.Group(); scene.add(MAP); const BEAMS = [], ROUTES = [];
const beamMat = op => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { op: { value: op }, col: { value: new THREE.Color("#ffd98a") } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
  fragmentShader: "uniform float op; uniform vec3 col; varying vec2 vUv; void main(){ float a = op * pow(1.0 - vUv.y, 1.6) * (0.55 + 0.45 * pow(1.0 - abs(vUv.x * 2.0 - 1.0) , 0.3)); gl_FragColor = vec4(col * 1.2, a); }" });
function glowTex(c0 = "255,226,150") { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d"); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, `rgba(${c0},1)`); r.addColorStop(0.25, `rgba(${c0},.55)`); r.addColorStop(1, `rgba(${c0},0)`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(cv); }
async function buildMap() {
  const [col, hgt, IND] = await Promise.all([loadImg("assets/hanuman/map/color.jpg"), loadImg("assets/hanuman/map/height.png"), fetch("assets/hanuman/india-map.json").then(r => r.json())]);
  const hc = document.createElement("canvas"); hc.width = hc.height = 1024; const hg = hc.getContext("2d"); hg.drawImage(hgt, 0, 0, 1024, 1024); HGT = hg.getImageData(0, 0, 1024, 1024).data;
  const cc = document.createElement("canvas"); cc.width = cc.height = 2048; const g = cc.getContext("2d"); g.drawImage(col, 0, 0, 2048, 2048);
  const px = (lo, la) => [(lo - LO0) / (LO1 - LO0) * 2048, (LA1 - la) / (LA1 - LA0) * 2048];
  for (const [lw, blur, st] of [[7, 26, "rgba(255,190,90,.55)"], [3, 8, "rgba(255,224,150,.95)"]]) { g.lineWidth = lw; g.shadowBlur = blur; g.shadowColor = "rgba(255,180,60,1)"; g.strokeStyle = st; g.lineJoin = "round";
    for (const ring of IND.IN) { g.beginPath(); ring.forEach(([lo, la], i) => { const [x, y] = px(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.stroke(); } }
  const tex = new THREE.CanvasTexture(cc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const ac = document.createElement("canvas"); ac.width = ac.height = 256; const a = ac.getContext("2d"); const rg = a.createRadialGradient(128, 128, 40, 128, 128, 132);
  rg.addColorStop(0, "#fff"); rg.addColorStop(0.72, "#fff"); rg.addColorStop(1, "#000"); a.fillStyle = rg; a.fillRect(0, 0, 256, 256);
  const geom = new THREE.PlaneGeometry(LO1 - LO0, LA1 - LA0, 288, 304); geom.rotateX(-Math.PI / 2); geom.translate((LO0 + LO1) / 2 - CLO, 0, CLA - (LA0 + LA1) / 2);
  const P = geom.attributes.position, UV = geom.attributes.uv;
  for (let i = 0; i < P.count; i++) { const lo = LO0 + UV.getX(i) * (LO1 - LO0), la = LA0 + UV.getY(i) * (LA1 - LA0); P.setY(i, heightAt(lo, la) * HS - curv(P.getX(i), P.getZ(i))); }
  geom.computeVertexNormals();
  MAP.add(new THREE.Mesh(geom, new THREE.MeshStandardMaterial({ map: tex, alphaMap: new THREE.CanvasTexture(ac), transparent: true, roughness: 1, metalness: 0 })));
  scene.add(new THREE.HemisphereLight("#fff4e0", "#20263a", 1.9));
  const sun = new THREE.DirectionalLight("#ffe2b8", 1.5); sun.position.set(-20, 14, -12); scene.add(sun);
  const sg = new THREE.BufferGeometry(), sp = []; for (let i = 0; i < 1400; i++) { const th = rnd() * Math.PI * 2, ph = Math.acos(rnd() * 2 - 1), r = 160; sp.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) - 40, r * Math.sin(ph) * Math.sin(th)); }
  sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: "#c8d4ff", size: 0.5, transparent: true, opacity: 0.8 })));
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex("90,140,255"), transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(95, 95, 1); halo.position.set(0, -14, -4); scene.add(halo);
  const gt = glowTex();
  PLACES.forEach(p => { const g0 = new THREE.Group(); g0.position.copy(geo(p.lo, p.la, 0.02));
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 11, 20, 1, true).translate(0, 5.5, 0), beamMat(1));
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 11, 24, 1, true).translate(0, 5.5, 0), beamMat(0.35));
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); spr.scale.set(3.2, 3.2, 1); spr.position.y = 0.25;
    g0.add(core, glow, spr); g0.userData = { core, glow, spr }; MAP.add(g0); BEAMS.push(g0); });
  for (let i = 0; i < PLACES.length - 1; i++) { const A = geo(PLACES[i].lo, PLACES[i].la, 0.1), B = geo(PLACES[i + 1].lo, PLACES[i + 1].la, 0.1), d = A.distanceTo(B), pts = [];
    for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push(A.clone().lerp(B, u).add(v(0, Math.sin(Math.PI * u) * (0.8 + d * 0.22), 0))); }
    const curve = new THREE.CatmullRomCurve3(pts);
    const t1 = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.07, 6), new THREE.MeshBasicMaterial({ color: "#ffd66a" }));
    const t2 = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.24, 8), new THREE.MeshBasicMaterial({ color: "#ffb030", transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }));
    MAP.add(t1, t2); ROUTES.push([t1, t2]); }
}
function mapState(beams, routes, t) {
  BEAMS.forEach((b, i) => { const a = beams[i] || 0; b.visible = a > 0.01; const fl = 0.9 + 0.1 * Math.sin(t * 6 + i);
    b.userData.core.material.uniforms.op.value = a * fl; b.userData.glow.material.uniforms.op.value = 0.35 * a * fl; b.userData.spr.material.opacity = a; b.scale.set(1, 0.2 + 0.8 * easeOut(Math.min(1, a * 1.5)), 1); });
  ROUTES.forEach(([t1, t2], i) => { const u = routes[i] || 0; for (const m of [t1, t2]) { m.visible = u > 0.01; const n = m.geometry.parameters.radialSegments * 6; m.geometry.setDrawRange(0, Math.floor(u * 80) * n); } });
}
const PL = i => geo(PLACES[i].lo, PLACES[i].la);
const OVER = () => [v(0, 44, 40), v(0, 0, -1.5)];
const ABOVE = i => { const P = PL(i); return [P.clone().add(v(0, 13, 12)), P.clone().add(v(0, 0, -1.2))]; };
function glideDive(from, to, lt, dur, glide) {
  const [p0, l0] = from === "over" ? OVER() : ABOVE(from), [p1, l1] = ABOVE(to), P = PL(to);
  const g = ease(seg(lt, 0, dur * glide)), d = easeIn(seg(lt, dur * glide, dur));
  const pos = p0.clone().lerp(p1, g), look = l0.clone().lerp(l1, g);
  return [pos.lerp(P.clone().add(v(0, 1.4, 1.2)), d * 0.92), look.lerp(P.clone().add(v(0, 0.6, 0)), d), 40 - 6 * d];
}

// ================================================================== paper texture, basic painting
const paper = (() => { const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const g = cv.getContext("2d"), im = g.createImageData(W, H);
  for (let i = 0; i < im.data.length; i += 4) { const n = 128 + (rnd() - 0.5) * 44; im.data[i] = im.data[i + 1] = im.data[i + 2] = n; im.data[i + 3] = 255; } g.putImageData(im, 0, 0);
  g.globalAlpha = 0.07; for (let i = 0; i < 420; i++) { g.strokeStyle = rnd() < 0.5 ? "#fff" : "#000"; g.lineWidth = 0.6; g.beginPath(); const x = rnd() * W, y = rnd() * H; g.moveTo(x, y); g.quadraticCurveTo(x + rnd() * 30 - 15, y + rnd() * 30 - 15, x + rnd() * 40 - 20, y + rnd() * 40 - 20); g.stroke(); }
  for (let i = 0; i < 60; i++) { const x = rnd() * W, y = rnd() * H, r = 30 + rnd() * 90, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rnd() < 0.5 ? "rgba(255,255,255,.5)" : "rgba(0,0,0,.4)"); gr.addColorStop(1, "rgba(128,128,128,0)"); g.globalAlpha = 0.25; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  return cv; })();
function paperOver(a = 0.4) { c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = a; c.drawImage(paper, 0, 0, W, H); c.restore(); }
function lin(y0, y1, stops) { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; }
function shape(pts, fill, edge, lw = 2.5) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } c.lineTo(...pts[pts.length - 1]); c.closePath(); c.fillStyle = fill; c.fill(); if (edge) { c.lineWidth = lw; c.strokeStyle = edge; c.stroke(); } }
function glow(x, y, r, col, a = 1) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace("A", a)); g.addColorStop(1, col.replace("A", 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function ol(fill, lw = 2.5) { c.fillStyle = fill; c.fill(); c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); }
function back(px, fn) { const cv = back.cv || (back.cv = document.createElement("canvas")); cv.width = W * 2; cv.height = H * 2; const g = cv.getContext("2d"); g.setTransform(2, 0, 0, 2, 0, 0);
  const prev = cur; cur = g; fn(); cur = prev; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = `blur(${px * 2}px)`; c.drawImage(cv, 0, 0); c.restore(); }
let cur = null;   // (back() swaps the drawing context for the helpers that use ctx())
const ctx = () => cur || c;

const SKY = { day: ["#3a92dc", "#8ccaf0", "#eaf6fa"], cold: ["#5a86c0", "#a4c4e4", "#eef2f8"], dusk: ["#24305e", "#6a5a92", "#e8a080"], night: ["#060a1e", "#12224a", "#2a3a62"],
  rain: ["#3a4452", "#5a6672", "#8a949a"], fog: ["#9aa8b4", "#c4ccd2", "#e4e8ea"], snow: ["#8a9ab0", "#c0ccd8", "#eef2f6"], dawn: ["#3a4a8a", "#e08a6a", "#ffd8a0"], sun: ["#4a2e78", "#e0605a", "#ffc070"] };
function sky(mood) { const g = ctx(); g.fillStyle = (() => { const gr = g.createLinearGradient(0, 0, 0, H); SKY[mood].forEach((s, i) => gr.addColorStop(i / 2, s)); return gr; })(); g.fillRect(0, 0, W, H);
  if (mood === "night") { const q = RNG(11); g.fillStyle = "#fff"; for (let i = 0; i < 90; i++) { g.globalAlpha = 0.3 + q() * 0.6; g.beginPath(); g.arc(q() * W, q() * H * 0.55, 0.6 + q() * 1.2, 0, 7); g.fill(); } g.globalAlpha = 1; } }
function peaks(y, mood = "day", seed = 3, scale = 1) {   // snow peaks band (Kedarnath massif / Himalaya)
  const g = ctx(), q = RNG(seed), dark = mood === "night" || mood === "rain" ? 0.55 : mood === "dusk" ? 0.75 : 1;
  const rock = mood === "night" ? "#2a3450" : mood === "dusk" ? "#6a5a7a" : "#7a8aa8", snow = mood === "night" ? "#9aaac8" : mood === "dusk" ? "#f2c8b0" : "#f8fbff";
  const pts = [[-40, y + 60]]; let x = -40; while (x < W + 60) { x += (70 + q() * 90) * scale; pts.push([x, y - (40 + q() * 120) * scale]); x += (40 + q() * 60) * scale; pts.push([x, y - q() * 30 * scale]); }
  g.beginPath(); g.moveTo(-40, y + 80); pts.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(W + 60, y + 80); g.closePath(); g.fillStyle = rock; g.fill();
  g.save(); g.clip(); g.beginPath(); for (let i = 1; i < pts.length; i += 2) { const [px, py] = pts[i]; g.moveTo(px, py); g.lineTo(px - 40 * scale, py + 48 * scale); g.lineTo(px - 14 * scale, py + 38 * scale); g.lineTo(px, py + 56 * scale); g.lineTo(px + 18 * scale, py + 36 * scale); g.lineTo(px + 44 * scale, py + 50 * scale); g.closePath(); } g.fillStyle = snow; g.fill(); g.restore();
  if (dark < 1) { g.fillStyle = `rgba(10,14,40,${(1 - dark) * 0.6})`; g.fillRect(0, y - 200, W, 300); } }
function hill(y, amp, col, seed = 1, n = 7) { const g = ctx(), q = RNG(seed); g.beginPath(); g.moveTo(-20, H + 10); for (let i = 0; i <= n; i++) g.lineTo(-20 + i * (W + 40) / n, y - amp * q()); g.lineTo(W + 20, H + 10); g.closePath(); g.fillStyle = col; g.fill(); }
function pine(x, y, h, col = "#2f6a4a", dark = "#24523a") { const g = ctx(); g.fillStyle = "#5a3a22"; g.fillRect(x - 2, y - h * 0.18, 4, h * 0.2); for (let i = 0; i < 4; i++) { const w = h * (0.36 - i * 0.07), yy = y - h * 0.15 - i * h * 0.2; g.beginPath(); g.moveTo(x - w, yy); g.lineTo(x, yy - h * 0.36); g.lineTo(x + w, yy); g.closePath(); g.fillStyle = i % 2 ? col : dark; g.fill(); } }
function pines(y, n, h, seed, col, dark) { const q = RNG(seed); for (let i = 0; i < n; i++) pine(q() * (W + 40) - 20, y + q() * 14, h * (0.7 + q() * 0.5), col, dark); }
function mist(t, y, a = 0.5, col = "255,255,255") { const g = ctx(); for (let i = 0; i < 6; i++) { const x = ((i * 230 + t * 12) % (W + 400)) - 200; const gr = g.createRadialGradient(x, y + (i % 3) * 14, 0, x, y, 220); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(x - 220, y - 220, 440, 440); } }
function rain(t, n = 140, a = 0.45) { c.strokeStyle = `rgba(210,225,240,${a})`; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < n; i++) { const x = (i * 71.3 + t * 90) % (W + 80) - 40, y = (i * 53.7 + t * 620) % (H + 60) - 30; c.moveTo(x, y); c.lineTo(x - 7, y + 20); } c.stroke(); }
function snowfall(t, n = 60) { c.fillStyle = "#fff"; for (let i = 0; i < n; i++) { const x = (i * 97 + t * 14 + Math.sin(t + i) * 8) % (W + 20), y = (i * 61 + t * 34) % H; c.globalAlpha = 0.7; c.beginPath(); c.arc(x, y, 1.4 + (i % 3) * 0.8, 0, 7); c.fill(); } c.globalAlpha = 1; }
function lightning(t, at, x) { const k = t - at; if (k < 0 || k > 0.45) return 0; const a = k < 0.08 ? 1 : k < 0.16 ? 0.3 : k < 0.24 ? 0.9 : Math.max(0, 1 - (k - 0.24) / 0.2);
  c.save(); c.strokeStyle = `rgba(255,255,240,${a})`; c.lineWidth = 3; c.shadowBlur = 18; c.shadowColor = "#cfe0ff"; c.beginPath(); let px = x, py = 0; c.moveTo(px, py); const q = RNG(Math.floor(at * 10)); while (py < H * 0.55) { px += (q() - 0.5) * 60; py += 30 + q() * 30; c.lineTo(px, py); } c.stroke(); c.restore(); return a; }
function tint(col) { c.fillStyle = col; c.fillRect(0, 0, W, H); }

// ================================================================== characters
let FACEBOX = [], NOWT = 0;
function who(kind, x, y, s, o = {}) { const r = CUT.draw(c, kind, x, y, s * 0.8, Object.assign({ t: NOWT + x * 0.01, legs: 0.6 }, o)); FACEBOX.push([x - r.headR * 1.3, r.headY - r.headR * 1.35, x + r.headR * 1.3, r.headY + r.headR * 1.4]); return r; }
function shadowE(x, y, w) { c.beginPath(); c.ellipse(x, y, w, w * 0.15, 0, 0, 7); c.fillStyle = "rgba(30,15,8,.25)"; c.fill(); }

// ================================================================== props
function pot(x, y, s, t, steam = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  if (steam) for (let i = 0; i < 3; i++) { const ph = (t * 0.45 + i / 3) % 1; c.globalAlpha = 0.55 * (1 - ph); c.fillStyle = "#fff"; c.beginPath(); c.arc(-10 + i * 10 + Math.sin(t * 2 + i) * 5, -34 - ph * 60, 7 + ph * 14, 0, 7); c.fill(); } c.globalAlpha = 1;
  c.beginPath(); c.moveTo(-26, -30); c.lineTo(26, -30); c.lineTo(22, 0); c.lineTo(-22, 0); c.closePath(); ol("#b8c0c8"); c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(-20, -26, 8, 22);
  c.beginPath(); c.ellipse(0, -30, 26, 6, 0, 0, 7); ol("#e8b840", 2); c.strokeStyle = "#c8902a"; c.lineWidth = 1.2; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 6 - 4, -31); c.quadraticCurveTo(i * 6, -27, i * 6 + 4, -31); c.stroke(); } c.restore(); }
function bowl(x, y, s, t, steam = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  if (steam) for (let i = 0; i < 2; i++) { const ph = (t * 0.5 + i / 2) % 1; c.globalAlpha = 0.5 * (1 - ph); c.fillStyle = "#fff"; c.beginPath(); c.arc(-4 + i * 8, -14 - ph * 34, 4 + ph * 8, 0, 7); c.fill(); } c.globalAlpha = 1;
  c.beginPath(); c.moveTo(-16, -8); c.quadraticCurveTo(0, 14, 16, -8); c.closePath(); ol("#f4e8cc", 2); c.beginPath(); c.ellipse(0, -8, 16, 4.5, 0, 0, 7); ol("#f0b83a", 1.5); c.fillStyle = "#e0542a"; c.beginPath(); c.arc(-5, -9, 1.8, 0, 7); c.arc(5, -8, 1.6, 0, 7); c.fill(); c.fillStyle = "#3aa04a"; c.beginPath(); c.arc(1, -9.5, 1.5, 0, 7); c.fill(); c.restore(); }
function tea(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); const ph = (t * 0.5) % 1; c.globalAlpha = 0.45 * (1 - ph); c.fillStyle = "#fff"; c.beginPath(); c.arc(0, -20 - ph * 24, 3 + ph * 6, 0, 7); c.fill(); c.globalAlpha = 1;
  c.beginPath(); c.moveTo(-7, -16); c.lineTo(7, -16); c.lineTo(5.5, 0); c.lineTo(-5.5, 0); c.closePath(); ol("rgba(235,240,245,.9)", 1.5); c.fillStyle = "#c88a4a"; c.fillRect(-6.2, -12, 12.4, 11); c.restore(); }
function note(x, y, s, a = 0) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.fillStyle = "#c8a0d8"; c.fillRect(-20, -10, 40, 20); c.strokeStyle = "#5a3a6a"; c.lineWidth = 1.5; c.strokeRect(-20, -10, 40, 20); c.beginPath(); c.arc(6, 0, 5, 0, 7); c.stroke(); c.fillStyle = "#8a5aa0"; c.fillRect(-16, -6, 10, 3); c.restore(); }
function wad(x, y, s, n = 6) { for (let i = 0; i < n; i++) note(x + (i % 2) * 2, y - i * 3 * s, s, -0.08 + (i % 3) * 0.05); }
function packet(x, y, s, a = 0) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); rr(-26, -34, 52, 68, 4); ol("#f6c21a"); c.fillStyle = "#d8262e"; c.fillRect(-26, -34, 52, 18); c.fillStyle = "#fff"; c.font = "800 11px 'Baloo 2'"; c.textAlign = "center"; c.fillText("NOODLES", 0, -21); c.fillStyle = "#e8a020"; c.beginPath(); c.ellipse(0, 8, 18, 13, 0, 0, 7); c.fill(); c.strokeStyle = "#b8701a"; c.lineWidth = 1.2; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-14, 8 + i * 4); c.quadraticCurveTo(0, 4 + i * 4, 14, 8 + i * 4); c.stroke(); } c.restore(); }
function butter(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-26, 0); c.lineTo(-18, -18); c.lineTo(30, -18); c.lineTo(22, 0); c.closePath(); ol("#ffe46a"); c.fillStyle = "#fff6b0"; c.fillRect(-14, -16, 30, 4); c.restore(); }
function veg(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.ellipse(-16, -12, 14, 12, 0, 0, 7); ol("#c8406a"); c.beginPath(); c.arc(14, -12, 13, 0, 7); ol("#e83a2a"); c.fillStyle = "#3aa04a"; c.fillRect(11, -27, 6, 5); c.beginPath(); c.moveTo(-6, 2); c.quadraticCurveTo(10, -8, 30, 2); c.lineWidth = 5; c.strokeStyle = "#2e8a3a"; c.stroke(); c.restore(); }
function flame(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#3a3a42"; c.fillRect(-34, 0, 68, 10); for (let i = -2; i <= 2; i++) { const h = 16 + 5 * Math.sin(t * 13 + i * 2); c.beginPath(); c.moveTo(i * 11 - 5, 0); c.quadraticCurveTo(i * 11, -h * 1.3, i * 11 + 5, 0); c.fillStyle = "#3a7aff"; c.fill(); c.beginPath(); c.moveTo(i * 11 - 2.5, 0); c.quadraticCurveTo(i * 11, -h * 0.7, i * 11 + 2.5, 0); c.fillStyle = "#bfe0ff"; c.fill(); } c.restore(); }
function paperBowl(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-22, -20); c.lineTo(22, -20); c.lineTo(15, 4); c.lineTo(-15, 4); c.closePath(); ol("#f2e6c8"); c.strokeStyle = "#c8a878"; c.lineWidth = 1; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 8, -20); c.lineTo(i * 6, 4); c.stroke(); }
  c.beginPath(); c.moveTo(26, 6); c.lineTo(36, -34); c.lineWidth = 4; c.strokeStyle = "#c89a5a"; c.stroke(); c.restore(); }
function waterCan(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); rr(-18, -50, 36, 50, 6); ol("rgba(120,190,240,.85)"); c.fillStyle = "#2a6ad8"; c.fillRect(-8, -60, 16, 10); c.strokeRect(-8, -60, 16, 10); c.fillStyle = "rgba(255,255,255,.4)"; c.fillRect(-12, -44, 5, 36); c.restore(); }
function cylinder(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); rr(-16, -58, 32, 58, 10); ol("#d8262e"); c.fillStyle = "#3a3a42"; c.fillRect(-6, -68, 12, 10); c.fillStyle = "rgba(255,255,255,.3)"; c.fillRect(-11, -50, 5, 42); c.restore(); }
function sack(x, y, s, col = "#c8a870") { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-18, 0); c.quadraticCurveTo(-24, -26, -12, -38); c.lineTo(12, -38); c.quadraticCurveTo(24, -26, 18, 0); c.closePath(); ol(col, 2); c.beginPath(); c.moveTo(-10, -38); c.lineTo(10, -38); c.lineWidth = 3; c.strokeStyle = "#8a5a2a"; c.stroke(); c.restore(); }
function phone(x, y, s, txt, col = "#2a9a4a") { c.save(); c.translate(x, y); c.scale(s, s); rr(-20, -38, 40, 76, 7); ol("#1a1a22"); c.fillStyle = "#f4f6f8"; c.fillRect(-16, -30, 32, 58); c.fillStyle = col; c.font = "800 11px 'Baloo 2'"; c.textAlign = "center"; c.fillText(txt, 0, 2); c.restore(); }
function heater(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); rr(-24, -60, 48, 60, 6); ol("#8a8a92"); for (let i = 0; i < 3; i++) { c.fillStyle = `rgba(255,${90 + i * 30},40,${0.8 + 0.2 * Math.sin(t * 3 + i)})`; c.fillRect(-18, -52 + i * 16, 36, 7); } c.restore(); glow(x, y - 30 * s, 90 * s, "rgba(255,140,60,A)", 0.35); }
function board(x, y, w, h, txt, col = "#f6efe0", ink = "#2a1208", size = 22) {   // painted shop board with text
  c.save(); rr(x - w / 2, y - h / 2, w, h, 4); ol(col, 3); c.fillStyle = ink; c.font = `800 ${size}px 'Baloo 2'`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, x, y + 2); c.restore(); }
function stall(x, y, s, t, o = {}) {   // a mountain tea-and-Maggi stall: tin roof, posts, a shelf of packets, counter with the pot; (x, y) = front bottom centre; o.person draws the keeper behind the counter (taller opening)
  const u = o.person ? 80 : 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = "#5a3a22"; for (const px of [-110, 110]) { c.fillRect(px - 5, -190 - u, 10, 190 + u); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(px - 5, -190 - u, 10, 190 + u); }
  c.fillStyle = "#3a2a22"; c.fillRect(-105, -180 - u, 210, 110 + u);
  c.fillStyle = "#8a6a4a"; c.fillRect(-100, -150 - u, 200, 6); for (let i = 0; i < 7; i++) { c.fillStyle = ["#f6c21a", "#d8262e", "#f6c21a", "#2a9a4a", "#f6c21a", "#d8262e", "#f6c21a"][i]; c.fillRect(-92 + i * 27, -172 - u, 20, 22); }
  c.beginPath(); c.moveTo(-135, -182 - u); c.lineTo(135, -182 - u); c.lineTo(120, -212 - u); c.lineTo(-120, -212 - u); c.closePath(); ol(o.roof || "#5a8ab8", 2.5);
  c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 1.5; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * 20, -212 - u); c.lineTo(i * 22, -182 - u); c.stroke(); }
  c.restore();
  if (o.price) board(x, y - (232 + u) * s, 150 * s, 36 * s, o.price, o.boardCol || "#f6efe0", o.boardInk || "#a8160c", 26 * s);
  if (o.name) board(x, y - (232 + u) * s, 190 * s, 34 * s, o.name, "#fff1c0", "#5a1a0a", 20 * s);
  if (o.person) o.person();
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.rect(-118, -72, 236, 72); ol("#a8743e", 2.5); c.fillStyle = "#c08850"; for (let i = 0; i < 3; i++) c.fillRect(-114, -68 + i * 23, 228, 18);
  c.beginPath(); c.rect(-126, -82, 252, 12); ol("#5a3a22", 2);
  c.restore();
  if (o.pot !== false) pot(x + 60 * s, y - 82 * s, 1.0 * s, t, o.steam ?? 1);
  if (o.bowls) { bowl(x - 50 * s, y - 84 * s, 1.1 * s, t); bowl(x - 86 * s, y - 84 * s, 1.1 * s, t, 0); }
}
function bench(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#6a4426"; c.beginPath(); c.rect(-70, -44, 140, 12); ol("#6a4426"); for (const lx of [-58, 50]) { c.beginPath(); c.rect(lx, -32, 8, 32); ol("#6a4426"); } c.restore(); }
function mule(x, y, s, t, o = {}) {   // side-view mule/pony, (x, y) = hooves; o.load sacks; o.rider; o.walk
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); const ph = t * (o.walk ? 6 : 0), col = o.col || "#8a6a52", dk = "#5a4230";
  for (const [lx, p] of [[-34, 0], [-22, Math.PI], [22, Math.PI / 2], [34, Math.PI * 1.5]]) { const sw = Math.sin(ph + p) * 7; c.beginPath(); c.moveTo(lx, -44); c.lineTo(lx + sw, -4); c.lineWidth = 7; c.strokeStyle = INK; c.lineCap = "round"; c.stroke(); c.lineWidth = 4.5; c.strokeStyle = col; c.stroke(); c.fillStyle = "#2a1a12"; c.fillRect(lx + sw - 4, -5, 8, 5); }
  c.beginPath(); c.ellipse(0, -56, 46, 20, 0, 0, 7); ol(col);
  c.beginPath(); c.moveTo(34, -66); c.quadraticCurveTo(46, -92, 54, -98); c.lineTo(70, -86); c.quadraticCurveTo(58, -72, 44, -50); c.closePath(); ol(col);
  c.beginPath(); c.ellipse(64, -90, 17, 9, 0.5, 0, 7); ol(col); c.beginPath(); c.moveTo(52, -100); c.lineTo(50, -118); c.lineTo(57, -102); c.closePath(); ol(dk, 1.5); c.beginPath(); c.moveTo(58, -98); c.lineTo(60, -115); c.lineTo(63, -99); c.closePath(); ol(dk, 1.5);
  c.fillStyle = INK; c.beginPath(); c.arc(62, -93, 2, 0, 7); c.fill(); c.strokeStyle = dk; c.lineWidth = 3; c.beginPath(); c.moveTo(-44, -60); c.quadraticCurveTo(-56, -50 + Math.sin(t * 3) * 4, -52, -30); c.stroke();
  if (o.bell !== false) { c.fillStyle = "#e8b840"; c.beginPath(); c.arc(48, -64, 4, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke(); }
  if (o.load) { sack(-14, -66, 1.0, "#c8a870"); sack(14, -68, 0.95, "#a8c0a0"); if (o.load === "gas") cylinder(0, -70, 0.8); }
  else { c.beginPath(); c.ellipse(-4, -74, 26, 8, 0, 0, 7); ol("#c8262e", 2); }
  c.restore(); }
function trail(t, mood = "day", o = {}) {   // the trek: peaks, a steep green slope, the stone path climbing with a railing; pilgrims come up it
  sky(mood); back(2.2, () => { peaks(270, mood, o.seed || 5, 1.25); hill(360, 60, mood === "night" || mood === "rain" ? "#2a3a3a" : "#4a7a5a", 4); pines(330, 24, 46, 9, mood === "rain" ? "#2a4a3a" : undefined); });
  if (o.mist !== false) mist(t, 300, mood === "fog" || mood === "rain" ? 0.5 : 0.28);
  shape([[-20, H + 20], [-20, 400], [300, 380], [700, 350], [W + 20, 330], [W + 20, H + 20]], mood === "rain" ? "#3a5a3a" : "#5a9a4a", "rgba(20,40,20,.4)");
  shape([[-20, 478], [-20, 430], [360, 420], [W + 20, 400], [W + 20, 460], [500, 476]], mood === "rain" ? "#6a6a62" : "#b8aa90", "rgba(60,40,20,.5)");   // the stone path
  c.strokeStyle = "rgba(80,60,40,.35)"; c.lineWidth = 1.2; for (let i = 0; i < 24; i++) { const x = i * 42; c.beginPath(); c.moveTo(x, 474 - x * 0.07); c.lineTo(x + 10, 428 - x * 0.03); c.stroke(); }
  c.strokeStyle = "#6a6a72"; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, 436); c.lineTo(W + 10, 394); c.stroke(); for (let i = 0; i < 14; i++) { const x = i * 74; c.beginPath(); c.moveTo(x, 436 - x * 0.044); c.lineTo(x, 462 - x * 0.044); c.stroke(); }
  shape([[-20, H + 20], [-20, 476], [500, 474], [W + 20, 458], [W + 20, H + 20]], mood === "rain" ? "#2e4a2e" : "#4a8a3a", null);
}
function lane(t, mood = "day", n = 6, o = {}) {   // Gaurikund: a lane of identical stalls, all with ₹50 boards
  sky(mood); back(2.4, () => { peaks(230, mood, 8, 1.1); hill(330, 70, "#4a6a5a", 7); });
  shape([[-20, H + 20], [-20, 420], [W + 20, 420], [W + 20, H + 20]], "#a89a88", null); c.fillStyle = "rgba(0,0,0,.06)"; for (let i = 0; i < 12; i++) c.fillRect(i * 90 + (o.pan || 0) % 90, 420, 2, 120);
  const sp = W / (n - 1.2); for (let i = 0; i < n; i++) { const x = ((i * sp + (o.pan || 0)) % (sp * n)) - sp * 0.3; stall(x, 440, 0.78, t + i, { price: "₹50", roof: ["#5a8ab8", "#2e9a5a", "#c8502a", "#8a5ab8"][i % 4], pot: true, steam: 0.6 }); }
}
function village(t) {   // night, a village home interior with a lamp
  sky("night"); c.fillStyle = "#4a2e1e"; c.fillRect(0, 0, W, H); c.fillStyle = "#5a3a26"; for (let i = 0; i < 9; i++) c.fillRect(i * 110, 0, 104, 390);
  c.fillStyle = "rgba(0,0,0,.2)"; for (let i = 0; i < 9; i++) c.fillRect(i * 110 + 104, 0, 6, 390);
  c.fillStyle = "#0a1230"; rr(660, 80, 180, 140, 4); c.fill(); c.save(); c.beginPath(); rr(660, 80, 180, 140, 4); c.clip(); cur = null; peaks(200, "night", 4, 0.6); c.restore(); c.strokeStyle = "#2a1a10"; c.lineWidth = 8; c.strokeRect(660, 80, 180, 140); c.beginPath(); c.moveTo(750, 80); c.lineTo(750, 220); c.stroke();
  c.fillStyle = "#7a5030"; c.fillRect(0, 390, W, 150); c.fillStyle = "rgba(0,0,0,.15)"; for (let i = 0; i < 10; i++) c.fillRect(0, 400 + i * 14, W, 2);
  const f = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3); glow(480, 300, 420, "rgba(255,170,80,A)", 0.45 * f);
  c.fillStyle = "#c8682a"; c.beginPath(); c.moveTo(466, 372); c.quadraticCurveTo(480, 384, 494, 372); c.closePath(); c.fill(); c.beginPath(); c.moveTo(480, 350 - 4 * f); c.quadraticCurveTo(488, 366, 480, 370); c.quadraticCurveTo(472, 366, 480, 350 - 4 * f); c.fillStyle = "#ffd060"; c.fill();
  c.fillStyle = "#5a3a22"; c.fillRect(420, 376, 120, 14); }

// ================================================================== chalk board (the cost cards)
function chalkFont(size, bold = true) { return `${bold ? 700 : 400} ${size}px Kalam, 'Baloo 2'`; }
function slate(x, y, w, h) { c.save(); rr(x - 12, y - 12, w + 24, h + 24, 8); ol("#8a5a32", 3); c.fillStyle = "rgba(255,220,160,.18)"; c.fillRect(x - 10, y - 10, w + 20, 4);
  const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, "#2e3a36"); g.addColorStop(1, "#1e2824"); rr(x, y, w, h, 4); c.fillStyle = g; c.fill();
  c.save(); c.clip(); c.globalAlpha = 0.07; const q = RNG(x + y); for (let i = 0; i < 60; i++) { c.strokeStyle = "#fff"; c.lineWidth = 8 + q() * 20; c.beginPath(); const sx = x + q() * w, sy = y + q() * h; c.moveTo(sx, sy); c.lineTo(sx + 60 + q() * 80, sy + (q() - 0.5) * 20); c.stroke(); } c.restore(); c.restore(); }
function chalkText(txt, x, y, size, col = "#f4f2ea", k = 1, align = "left") {   // chalk text written on from left to right (k = 0..1)
  if (k <= 0) return; c.save(); c.font = chalkFont(size); c.textAlign = align; c.textBaseline = "alphabetic"; const w = c.measureText(txt).width, x0 = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
  c.beginPath(); c.rect(x0 - 4, y - size * 1.3, (w + 8) * Math.min(1, k), size * 1.8); c.clip();
  c.shadowColor = col; c.shadowBlur = 2; c.fillStyle = col; c.globalAlpha = 0.93; c.fillText(txt, x, y); c.globalAlpha = 0.25; c.fillText(txt, x + 0.8, y - 0.6); c.restore(); return w; }
function chalkLine(x0, y0, x1, y1, k = 1, col = "#f4f2ea", lw = 3) { if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round"; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, Math.min(1, k)), lerp(y0, y1, Math.min(1, k))); c.stroke(); c.restore(); }
function chalkCircle(x, y, rx, ry, k = 1, col = "#8aea7a") { if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 3.5; c.globalAlpha = 0.9; c.beginPath(); c.ellipse(x, y, rx, ry, -0.05, -0.4, -0.4 + Math.PI * 2.1 * Math.min(1, k)); c.stroke(); c.restore(); }
// rows: [{ txt, val, at, col, big, circle, strike(at), red }] — each row writes on at its spoken time
function costBoard(t, x, y, w, h, title, rows, o = {}) {
  slate(x, y, w, h); chalkText(title, x + w / 2, y + 44, o.ts || 30, "#ffd86a", 1, "center"); chalkLine(x + 40, y + 58, x + w - 40, y + 58, 1, "rgba(255,216,106,.6)", 2);
  let yy = y + 100; const rowH = o.rowH || 40;
  for (const r of rows) { if (r.gap) { yy += r.gap; continue; } const k = seg(t, r.at, r.at + (r.dur || 0.5)); if (k <= 0) { yy += r.big ? rowH * 1.25 : rowH; continue; }
    const size = r.big ? (o.big || 34) : (o.size || 26), col = r.col || "#f4f2ea";
    if (r.rule) { chalkLine(x + 40, yy - size * 0.9, x + w - 40, yy - size * 0.9, k); }
    chalkText(r.txt, x + 40, yy, size, col, k); if (r.val) chalkText(r.val, x + w - 40, yy, size, r.vcol || col, seg(t, r.at + 0.25, r.at + 0.7), "right");
    if (r.circle) { c.save(); c.font = chalkFont(size); const vw = c.measureText(r.val || r.txt).width; c.restore(); const cx = r.val ? x + w - 40 - vw / 2 : x + 40 + vw / 2; chalkCircle(cx, yy - size * 0.32, vw / 2 + 16, size * 0.72, seg(t, r.at + 0.6, r.at + 1.2), r.ccol); }
    if (r.strike != null && t > r.strike) { c.save(); c.font = chalkFont(size); const tw = c.measureText(r.txt).width; c.restore(); chalkLine(x + 34, yy - size * 0.3, x + 46 + tw, yy - size * 0.36, seg(t, r.strike, r.strike + 0.4), "#ff7a6a", 3); }
    yy += r.big ? rowH * 1.25 : rowH; }
}
function barChart(t, x, y, w, h, bars, line, o = {}) {   // chalk bar chart: bars [{v, lab, at, col}], a dashed red break-even line at `line`
  const max = o.max || Math.max(line, ...bars.map(b => b.v)) * 1.15, bw = w / (bars.length * 1.6);
  chalkLine(x, y + h, x + w, y + h, 1); chalkLine(x, y, x, y + h, 1);
  const ly = y + h - h * line / max; c.save(); c.setLineDash([10, 8]); chalkLine(x, ly, x + w, ly, seg(t, o.lineAt || 0, (o.lineAt || 0) + 0.6), "#ff7a6a", 3); c.restore();
  if (o.lineLab) chalkText(o.lineLab, x + w + 10, ly + 8, 22, "#ff9a8a", seg(t, (o.lineAt || 0) + 0.3, (o.lineAt || 0) + 0.9));
  bars.forEach((b, i) => { const k = easeOut(seg(t, b.at, b.at + 0.7)), bh = h * b.v / max * k, bx = x + bw * 0.6 + i * bw * 1.6;
    c.save(); c.globalAlpha = 0.85; c.fillStyle = b.col || "#8aea7a"; c.fillRect(bx, y + h - bh, bw, bh); c.restore(); chalkText(String(b.v), bx + bw / 2, y + h - bh - 10, 28, "#fff", k, "center"); chalkText(b.lab, bx + bw / 2, y + h + 32, 22, "#ddd", k, "center"); });
}

// ================================================================== overlays (HTML): hook, chalk chapter slate, info card, stamp, captions, corner tag
const $ = id => document.getElementById(id);
const capEl = $("cap"), hookEl = $("hook"), hookBg = $("hookbg"), flashEl = $("flash"), tagEl = $("tag"), stampEl = $("stamp"), cardEl = $("card"), chapEl = $("chap");
let CARD = null, STAMP = null, FLASH = 0, LABEL = null;
const hitsFace = b => FACEBOX.some(f => b[0] < f[2] && b[2] > f[0] && b[1] < f[3] && b[3] > f[1]);
let lastSub = null, SUBS = [], TL = null, CFG = null, SHOTS = [];
function caption(t) {
  const s = t < CFG.HOOK.until || t > TL.duration + 0.3 ? null : SUBS.find(x => t >= x.start && t < x.end);
  if (s !== lastSub) { capEl.innerHTML = s ? s.words.map(w => `<span>${w}</span>`).join(" ") : ""; capEl.style.display = s ? "block" : "none"; lastSub = s; }
  if (!s) return; capEl.querySelectorAll("span").forEach((e, i) => e.classList.toggle("on", t >= s.times[i] - 0.03 && (i + 1 >= s.times.length || t < s.times[i + 1] - 0.03)));
  const y = [474, 420, 20].find(y => !hitsFace([230, y, 730, y + 44])) ?? 474; capEl.style.top = y + "px";
}
function overlays(t) {
  tagEl.textContent = CFG.TAG || "कहानी काल्पनिक · आँकड़े अनुमान";
  if (CARD) { cardEl.innerHTML = `<i>${CARD[0]}</i>${CARD[1]}`; const k = CARD[2] ?? 1; cardEl.style.opacity = k; cardEl.style.transform = `rotate(-1.5deg) scale(${(1.15 - 0.15 * easeOut(k)).toFixed(3)})`;
    const b = [16, 92, 16 + cardEl.offsetWidth, 92 + cardEl.offsetHeight]; cardEl.style.top = (hitsFace(b) ? 300 : 92) + "px"; } else cardEl.style.opacity = 0;
  if (STAMP) { const [txt, k, size] = STAMP; stampEl.textContent = txt; stampEl.style.fontSize = (size || 52) + "px"; stampEl.style.opacity = Math.min(1, k * 3);
    stampEl.style.transform = `translate(-50%,-50%) rotate(-3deg) scale(${(1.6 - 0.6 * backE(k)).toFixed(3)})`;
    const r = stampEl.getBoundingClientRect(), sr = stage.getBoundingClientRect(); let pos = [[480, 110], [480, 250], [250, 120], [710, 120]].find(([x, y]) => { const w = r.width / 2, h = r.height / 2; return !hitsFace([x - w, y - h, x + w, y + h]); }) || [480, 110];
    stampEl.style.left = pos[0] + "px"; stampEl.style.top = pos[1] + "px"; } else stampEl.style.opacity = 0;
  const ch = CFG.CHAPTERS.filter(([a]) => t >= a && t < a + 4.2).pop();
  if (ch) { const k = Math.min(seg(t, ch[0], ch[0] + 0.4), 1 - seg(t, ch[0] + 3.7, ch[0] + 4.2)); chapEl.innerHTML = `<small>${CFG.CHAP || "अध्याय"} ${CFG.CHAPTERS.indexOf(ch) + 1}</small>${ch[1]}`; chapEl.style.opacity = k; chapEl.style.transform = `translateY(${(1 - easeOut(k)) * -30}px) rotate(-1deg)`; } else chapEl.style.opacity = 0;
  flashEl.style.opacity = Math.min(0.85, FLASH).toFixed(3);
}
const STAMPAT = (t, at, txt, size, dur = 99) => t >= at - 0.05 && t < at + dur ? [txt, seg(t, at - 0.05, at + 0.22), size] : null;
const CARDAT = (t, at, a, b) => t >= at - 0.05 ? [a, b, seg(t, at - 0.05, at + 0.3)] : null;

// ================================================================== timing helpers from the timeline
const B = i => TL.paras[i].start, E = i => TL.paras[i].end, T = (i, f) => B(i) + f * (E(i) - B(i)), SB = (i, k) => TL.paras[i].subs[k].start;
function WD(i, needle, nth = 0) {   // time of the word in paragraph i that contains `needle`
  let n = 0; for (const s of TL.paras[i].subs) { const w = s.text.split(" "); for (let j = 0; j < w.length; j++) if (w[j].includes(needle)) { if (n++ === nth) return s.words[j]; } } return B(i); }

// ================================================================== render
async function render(t) {
  await READY; await document.fonts.ready;
  const S = SHOTS.find(s => t < s.t1) || SHOTS[SHOTS.length - 1], { t0, t1, x } = S, lt = t - t0, k = ease(seg(t, t0, t1)); NOWT = t;
  CARD = null; STAMP = null; FLASH = 0; FACEBOX = [];
  c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.textAlign = "left"; c.textBaseline = "alphabetic"; c.filter = "none";
  const isMap = !!x.map; $("map").style.visibility = isMap ? "visible" : "hidden"; $("vig").style.opacity = isMap ? 1 : 0.6;
  if (isMap) { const [p, l, fov] = x.cam(lt); camera.fov = fov || 40; camera.updateProjectionMatrix(); camera.position.copy(p); camera.lookAt(l); camera.updateMatrixWorld(); x.run(lt, t); renderer.render(scene, camera);
    if (LABEL) { const pp = geo(PLACES[LABEL[0]].lo, PLACES[LABEL[0]].la, 0.3).project(camera), lx = (pp.x + 1) / 2 * W + 16, ly = (1 - pp.y) / 2 * H - 20, a = LABEL[1];
      c.save(); c.globalAlpha = a; c.font = "800 26px 'Baloo 2'"; c.fillStyle = "#fff"; c.shadowColor = "rgba(0,0,0,.9)"; c.shadowBlur = 8; c.fillText(PLACES[LABEL[0]].n, lx, ly); c.font = "600 15px 'Baloo 2'"; c.fillStyle = "#ffe0a0"; c.fillText(PLACES[LABEL[0]].st, lx, ly + 20); c.restore(); LABEL = null; } }
  else { const z = lerp(x.zoom ? x.zoom[0] : 1, x.zoom ? x.zoom[1] : 1.06, k) * (1 + 0.035 * (1 - easeOut(seg(lt, 0, 0.35)))), fx = W * (x.fx ?? 0.5), fy = H * (x.fy ?? 0.5), dx = Math.sin(t * 0.6) * 3;
    c.save(); c.translate(fx + dx, fy); c.scale(z, z); c.translate(-fx, -fy); x.art(lt, t); c.restore();
    FACEBOX = FACEBOX.map(([a, b, cc, d]) => [(a - fx) * z + fx + dx, (b - fy) * z + fy, (cc - fx) * z + fx + dx, (d - fy) * z + fy]); paperOver(); }
  caption(t); overlays(t);
  const hv = 1 - seg(t, CFG.HOOK.until - 0.3, CFG.HOOK.until); hookEl.style.opacity = hv; hookBg.style.opacity = hv; tagEl.style.opacity = hv > 0.5 ? 0 : 1;
  if (hv > 0.01) { cardEl.style.opacity = 0; stampEl.style.opacity = 0; }
}

let READY = null;
export function start(cfg) {
  CFG = cfg; PLACES = cfg.PLACES;
  const TK = Q.get("thumb"), TH = TK && cfg.THUMBS && cfg.THUMBS[TK];   // ?thumb=<key>: one custom thumbnail scene, no video overlays, with the page's own thumbnail text
  if (TH) { stage.classList.add("clean"); cfg.SHOTS = () => [[0, { art: TH.art, zoom: [1, 1] }]]; cfg.CHAPTERS = () => []; stage.insertAdjacentHTML("beforeend", `<style>${TH.css || ""}</style><div id="thumbtxt" style="position:absolute;inset:0;z-index:50">${TH.html}</div>`); }
  hookEl.innerHTML = `<div class="ser">${cfg.HOOK.tag}</div><div class="tl">${cfg.HOOK.l1}</div><div class="tl2">${cfg.HOOK.l2}</div>`;
  let EN = null;
  READY = Promise.all([buildMap(), (cfg.EN ? fetch(cfg.EN).then(r => r.text()).then(x => EN = x.split("\n")) : Promise.resolve()).then(() => fetch(cfg.VO + "-timeline.json")).then(r => r.json()).then(d => {
    TL = d; window.DURATION = Math.round((d.duration + (cfg.TAIL ?? 2.5)) * 10) / 10;
    if (EN) d.paras.forEach((p, pi) => {   // English captions: one English line per voice paragraph, its words spread over the Hindi word times
      const H = p.subs.flatMap(s => s.words), w = (EN[pi] || "").trim().split(/\s+/).filter(Boolean), n = w.length, m = H.length;
      const at = k => { const f = k * m / n, i = Math.floor(f), a = H[Math.min(i, m - 1)], b = i + 1 < m ? H[i + 1] : p.end; return a + (f - i) * (b - a); };
      let cur = [];
      w.forEach((x, k) => { cur.push(k); if (cur.length === 3 || /[,.?!:;]$/.test(x) && cur.length >= 2 || k === n - 1 || (/[,.?!:;]$/.test(x) && cur.length === 1 && k + 1 < n && /[,.?!:;]$/.test(w[k + 1]))) { SUBS.push({ words: cur.map(j => w[j]), times: cur.map(at) }); cur = []; } });
    });
    else for (const p of d.paras) for (const s of p.subs) { const w = s.text.split(" "), tm = s.words; for (let i = 0; i < w.length; i += 3) SUBS.push({ words: w.slice(i, i + 3), times: tm.slice(i, i + 3) }); }
    SUBS.forEach((s, i) => { s.start = s.times[0] - 0.05; s.end = i + 1 < SUBS.length ? Math.min(SUBS[i + 1].times[0] - 0.05, s.times[s.times.length - 1] + 0.9) : d.duration + 0.3; });
    CFG.CHAPTERS = cfg.CHAPTERS();
    SHOTS = cfg.SHOTS().map(([a, x]) => ({ t0: a, x })).sort((a, b) => a.t0 - b.t0); SHOTS.forEach((s, i) => s.t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t0 : window.DURATION);
    window.SHOTS = SHOTS.map(s => s.t0); window.CHAPTERS = CFG.CHAPTERS;
  })]);
  window.render = render; window.READY = READY;
  READY.then(() => render(Number(Q.get("t") || 0)));
}
export const setCard = v => CARD = v, setStamp = v => STAMP = v, setFlash = v => FLASH = v, setLabel = v => LABEL = v;
Object.assign(globalThis, { seg, lerp, ease, easeOut, easeIn, RNG, c, W, H, INK, sky, peaks, hill, pine, pines, mist, rain, snowfall, lightning, tint, back, shape, glow, rr, ol, lin,
  who, shadowE, pot, bowl, tea, note, wad, packet, butter, veg, flame, paperBowl, waterCan, cylinder, sack, phone, heater, board, stall, bench, mule, trail, lane, village,
  slate, chalkText, chalkLine, chalkCircle, costBoard, barChart, chalkFont, mapState, glideDive, STAMPAT, CARDAT, B, E, T, SB, WD, setCard, setStamp, setFlash, setLabel, paperOver });

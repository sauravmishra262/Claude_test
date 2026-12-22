// The dark relief map of India on a curved globe (like the Jyotirlinga reference): 12 light beams, gold route tubes,
// labels, a glide between beams and a dive into the next one.
import { THREE, renderer, seg, lerp, ease, easeIn, easeOut, rnd, v, glowTex, GLOW, addSprite, loadImg, W, H } from "./common.js";
const S2 = new THREE.Scene(); S2.background = new THREE.Color("#020309");
const C2 = new THREE.PerspectiveCamera(40, W / H, 0.1, 500);
export const PLACES = JUI.PLACES.map(([n, st, lo, la]) => ({ n, st, lo, la }));
const LO0 = 64, LO1 = 100, LA0 = 2, LA1 = 40, CLO = 82, CLA = 21, HS = 1.15, RC = 58;
let HGT = null;
function heightAt(lo, la) { if (!HGT) return 0; const u = (lo - LO0) / (LO1 - LO0), w = (LA1 - la) / (LA1 - LA0); const x = Math.min(1023, Math.max(0, Math.round(u * 1023))), y = Math.min(1023, Math.max(0, Math.round(w * 1023))); return HGT[(y * 1024 + x) * 4] / 255; }
const curv = (x, z) => (x * x + z * z) / (2 * RC);
export function geo(lo, la, lift = 0) { const x = lo - CLO, z = CLA - la; return v(x, heightAt(lo, la) * HS - curv(x, z) + lift, z); }
export const PL = (i, lift = 0) => geo(PLACES[i].lo, PLACES[i].la, lift);
const BEAMS = [], ROUTES = [], XB = [];
export const EXTRA = [{ n: "औंढा नागनाथ", st: "महाराष्ट्र", lo: 77.04, la: 19.54 }, { n: "जागेश्वर", st: "उत्तराखंड", lo: 79.85, la: 29.64 }, { n: "कैलाश", st: "तिब्बत", lo: 81.31, la: 31.07 }, { n: "लंका", st: "", lo: 80.7, la: 7.9 }];
const beamMat = (op, col = "#ffd98a") => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { op: { value: op }, col: { value: new THREE.Color(col) } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
  fragmentShader: "uniform float op; uniform vec3 col; varying vec2 vUv; void main(){ float a = op * pow(1.0 - vUv.y, 1.6) * (0.55 + 0.45 * pow(1.0 - abs(vUv.x * 2.0 - 1.0), 0.3)); gl_FragColor = vec4(col * 1.2, a); }" });
export const READY = (async () => {
  const [col, hgt, mask, IND] = await Promise.all([loadImg("assets/hanuman/map/color.jpg"), loadImg("assets/hanuman/map/height.png"), loadImg("assets/hanuman/map/india-mask.png"), fetch("assets/hanuman/india-map.json").then(r => r.json())]);
  const hc = document.createElement("canvas"); hc.width = hc.height = 1024; const hg = hc.getContext("2d"); hg.drawImage(hgt, 0, 0, 1024, 1024); HGT = hg.getImageData(0, 0, 1024, 1024).data;
  const cc = document.createElement("canvas"); cc.width = cc.height = 2048; const g = cc.getContext("2d"); g.drawImage(col, 0, 0, 2048, 2048);
  const dc = document.createElement("canvas"); dc.width = dc.height = 2048; const dg = dc.getContext("2d"); dg.fillStyle = "#3c4258"; dg.fillRect(0, 0, 2048, 2048);
  dg.globalCompositeOperation = "lighter"; dg.filter = "blur(6px)"; dg.drawImage(mask, 0, 0, 2048, 2048); dg.filter = "none";
  g.globalCompositeOperation = "multiply"; g.drawImage(dc, 0, 0); g.fillStyle = "#f2dcc0"; g.fillRect(0, 0, 2048, 2048); g.globalCompositeOperation = "source-over";
  const px = (lo, la) => [(lo - LO0) / (LO1 - LO0) * 2048, (LA1 - la) / (LA1 - LA0) * 2048];
  for (const [lw, blur, st] of [[8, 30, "rgba(255,190,90,.6)"], [3, 8, "rgba(255,228,160,.95)"]]) { g.lineWidth = lw; g.shadowBlur = blur; g.shadowColor = "rgba(255,180,60,1)"; g.strokeStyle = st; g.lineJoin = "round";
    for (const ring of IND.IN) { g.beginPath(); ring.forEach(([lo, la], i) => { const [x, y] = px(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.stroke(); } }
  const tex = new THREE.CanvasTexture(cc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const ac = document.createElement("canvas"); ac.width = ac.height = 256; const a = ac.getContext("2d"); const rg = a.createRadialGradient(128, 128, 40, 128, 128, 132);
  rg.addColorStop(0, "#fff"); rg.addColorStop(0.72, "#fff"); rg.addColorStop(1, "#000"); a.fillStyle = rg; a.fillRect(0, 0, 256, 256);
  const geom = new THREE.PlaneGeometry(LO1 - LO0, LA1 - LA0, 288, 304); geom.rotateX(-Math.PI / 2); geom.translate((LO0 + LO1) / 2 - CLO, 0, CLA - (LA0 + LA1) / 2);
  const P = geom.attributes.position, UV = geom.attributes.uv;
  for (let i = 0; i < P.count; i++) { const lo = LO0 + UV.getX(i) * (LO1 - LO0), la = LA0 + UV.getY(i) * (LA1 - LA0); P.setY(i, heightAt(lo, la) * HS - curv(P.getX(i), P.getZ(i))); }
  geom.computeVertexNormals();
  S2.add(new THREE.Mesh(geom, new THREE.MeshStandardMaterial({ map: tex, alphaMap: new THREE.CanvasTexture(ac), transparent: true, roughness: 1, metalness: 0 })));
  S2.add(new THREE.HemisphereLight("#fff0dc", "#141a2c", 1.6));
  const sun = new THREE.DirectionalLight("#ffd8a0", 1.8); sun.position.set(-20, 12, -14); S2.add(sun);
  const sg = new THREE.BufferGeometry(), sp = []; for (let i = 0; i < 1600; i++) { const th = rnd() * Math.PI * 2, ph = Math.acos(rnd() * 2 - 1), r = 160; sp.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) - 40, r * Math.sin(ph) * Math.sin(th)); }
  sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)); S2.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: "#c8d4ff", size: 0.5, transparent: true, opacity: 0.8 })));
  addSprite(S2, glowTex("90,140,255"), 95, v(0, -14, -4), 0.2);
  PLACES.forEach(p => { const g0 = new THREE.Group(); g0.position.copy(geo(p.lo, p.la, 0.02));
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 11, 20, 1, true).translate(0, 5.5, 0), beamMat(1));
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 11, 24, 1, true).translate(0, 5.5, 0), beamMat(0.35));
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending })); spr.scale.set(2.6, 2.6, 1); spr.position.y = 0.25;
    g0.add(core, glow, spr); g0.userData = { core, glow, spr }; S2.add(g0); BEAMS.push(g0); });
  EXTRA.forEach(p => { const g0 = new THREE.Group(); g0.position.copy(geo(p.lo, p.la, 0.02));
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 11, 20, 1, true).translate(0, 5.5, 0), beamMat(1, "#ff8a6a"));
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 11, 24, 1, true).translate(0, 5.5, 0), beamMat(0.35, "#ff8a6a"));
    g0.add(core, glow); g0.userData = { core, glow }; S2.add(g0); XB.push(g0); });
  for (let i = 0; i < PLACES.length - 1; i++) { const A = geo(PLACES[i].lo, PLACES[i].la, 0.1), B = geo(PLACES[i + 1].lo, PLACES[i + 1].la, 0.1), d = A.distanceTo(B), pts = [];
    for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push(A.clone().lerp(B, u).add(v(0, Math.sin(Math.PI * u) * (0.8 + d * 0.22), 0))); }
    const curve = new THREE.CatmullRomCurve3(pts);
    const t1 = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.07, 6), new THREE.MeshBasicMaterial({ color: "#ffd66a", transparent: true }));
    const t2 = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.24, 8), new THREE.MeshBasicMaterial({ color: "#ffb030", transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }));
    S2.add(t1, t2); ROUTES.push([t1, t2, curve]); }
})();
const STRIKE = addSprite(S2, glowTex("255,255,240", "255,200,90"), 8, v(0, 0, 0), 0);
const TOKS = [0, 1].map(() => [addSprite(S2, glowTex("255,255,255", "255,80,40"), 3, v(0, 0, 0), 0), addSprite(S2, glowTex("255,90,50"), 9, v(0, 0, 0), 0)]);
const HEAD = addSprite(S2, glowTex("255,250,220", "255,190,60"), 1.6, v(0, 0, 0), 0);   // a bright spark at the tip of the route being drawn
let labelEls = [];
export function initLabels(stage, before) {
  labelEls = PLACES.map(p => { const e = document.createElement("div"); e.className = "ov pl"; e.innerHTML = `<span>${p.n}</span><small>${p.st}</small>`; stage.insertBefore(e, before); return e; });
  xEls = EXTRA.map(p => { const e = document.createElement("div"); e.className = "ov pl big"; e.innerHTML = `<span>${p.n}</span><small>${p.st}</small>`; stage.insertBefore(e, before); return e; });
}
let xEls = [];
export const hideLabels = () => { labelEls.forEach(e => e.style.opacity = 0); xEls.forEach(e => e.style.opacity = 0); };
// o: { cam: [pos, look, fov], beams: [12 x 0..1], routes: [11 x 0..1], routeOp, strike: [i, d], labels: { i: { op, big, text, left } }, mystery: i, t }
export function renderMap(o, t) {
  const [pos, look, fov] = o.cam; C2.fov = fov; C2.updateProjectionMatrix(); C2.position.copy(pos); C2.lookAt(look); C2.updateMatrixWorld();
  BEAMS.forEach((b, i) => { const a = o.beams[i] || 0; b.visible = a > 0.01; const fl = 0.9 + 0.1 * Math.sin(t * 6 + i);
    const myst = o.mystery === i; const col = myst ? new THREE.Color("#a8d0ff") : new THREE.Color("#ffd98a");
    b.userData.core.material.uniforms.col.value.copy(col); b.userData.glow.material.uniforms.col.value.copy(col);
    b.userData.core.material.uniforms.op.value = a * fl; b.userData.glow.material.uniforms.op.value = 0.35 * a * fl; b.userData.spr.material.opacity = Math.min(1, a); b.scale.set(1, 0.05 + 0.95 * easeOut(Math.min(1, a * 1.5)), 1); });
  let head = null;
  ROUTES.forEach(([t1, t2, curve], i) => { const u = o.routes[i] || 0; for (const m of [t1, t2]) { m.visible = u > 0.01; const n = m.geometry.parameters.radialSegments * 6; m.geometry.setDrawRange(0, Math.floor(u * 80) * n); }
    t1.material.opacity = o.routeOp ?? 1; t2.material.opacity = 0.28 * (o.routeOp ?? 1); if (u > 0.01 && u < 0.999) head = curve.getPoint(u); });
  HEAD.material.opacity = head ? 1 : 0; if (head) { HEAD.position.copy(head); HEAD.scale.setScalar(1.4 + 0.3 * Math.sin(t * 20)); }
  if (o.strike) { const [i, d] = o.strike; STRIKE.position.copy(PL(i, 0.4)); STRIKE.scale.setScalar(3 + d * 18); STRIKE.material.opacity = Math.exp(-d * 6); } else STRIKE.material.opacity = 0;
  XB.forEach((b, i) => { const a = (o.extra || [])[i] || 0; b.visible = a > 0.01; b.userData.core.material.uniforms.op.value = a; b.userData.glow.material.uniforms.op.value = 0.35 * a; b.scale.set(1, 0.05 + 0.95 * easeOut(Math.min(1, a * 1.5)), 1); });
  TOKS.forEach(([h, g], i) => { const tk = (o.tokens || [])[i]; h.material.opacity = g.material.opacity = tk ? tk.op ?? 1 : 0; if (tk) { h.position.copy(tk.p); g.position.copy(tk.p); h.scale.setScalar(3 * (1 + 0.15 * Math.sin(t * 18))); g.material.color.set(tk.col || 0xffffff); h.material.depthTest = g.material.depthTest = false; h.renderOrder = g.renderOrder = 20; } });
  renderer.render(S2, C2);
  xEls.forEach((e, i) => { const a = (o.extra || [])[i] || 0; const pp = geo(EXTRA[i].lo, EXTRA[i].la, 0.3).project(C2); e.style.left = ((pp.x + 1) / 2 * W + 10).toFixed(0) + "px"; e.style.top = ((1 - pp.y) / 2 * H - 12).toFixed(0) + "px"; e.style.transform = "translateY(-50%)"; e.style.opacity = a; });
  labelEls.forEach((e, i) => { const L = (o.labels || {})[i]; if (!L || !(L.op > 0)) { e.style.opacity = 0; return; }
    const pp = PL(i, 0.3).project(C2), x = (pp.x + 1) / 2 * W, y = (1 - pp.y) / 2 * H - 12, left = !!L.left;
    e.style.left = (x + (left ? -10 : 10)).toFixed(0) + "px"; e.style.top = y.toFixed(0) + "px"; e.style.transform = left ? "translate(-100%,-50%)" : "translateY(-50%)"; e.style.textAlign = left ? "right" : "left";
    e.className = "ov pl" + (L.big ? " big" : "") + (o.mystery === i ? " myst" : ""); e.querySelector("span").textContent = L.text || PLACES[i].n; e.querySelector("small").style.display = L.big ? "block" : "none";
    e.style.opacity = (x < 10 || x > 950 || y < 10 || y > 530 || pp.z > 1) ? 0 : L.op; });
}
// camera helpers
export const hoverAbove = (i, h = 9, back = 7, side = 0) => { const P = PL(i); return [P.clone().add(v(side, h, back)), P.clone(), 40]; };
export const diveInto = i => { const P = PL(i); return [P.clone().add(v(0, 1.3, 1.1)), P.clone().add(v(0, 0.6, 0)), 32]; };
export function mixCam(a, b, k) { return [a[0].clone().lerp(b[0], k), a[1].clone().lerp(b[1], k), lerp(a[2], b[2], k)]; }
// the camera for the journey from temple i-1 to temple i over [0, D] seconds: rise out of i-1, glide, settle above i, dive.
export function travelCam(i, u, D) {
  const A = PL(i - 1), B = PL(i), d = A.distanceTo(B), M = A.clone().lerp(B, 0.5);
  const c0 = [A.clone().add(v(0, 6, 5)), A.clone(), 40];
  const c1 = [M.clone().add(v(0, 8 + d * 0.75, 7 + d * 0.55)), M.clone(), 40];
  const c2 = hoverAbove(i, 9, 7);
  const k1 = ease(seg(u, 0, D * 0.42)), k2 = ease(seg(u, D * 0.38, D - 1.5)), kd = easeIn(seg(u, D - 1.5, D));
  let c = mixCam(c0, c1, k1); c = mixCam(c, c2, k2); c = mixCam(c, diveInto(i), kd * 0.94);
  return { cam: c, route: ease(seg(u, D * 0.15, D * 0.7)), kd };
}

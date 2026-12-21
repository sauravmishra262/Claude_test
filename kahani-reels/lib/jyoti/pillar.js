// The endless pillar of fire (Lingodbhava): the earth cracks, the pillar bursts out; Brahma (a gold streak of light)
// flies up and Vishnu (a blue streak) dives down, and neither finds an end. Also used for the ending.
import { THREE, renderer, seg, lerp, ease, easeOut, rnd, v, canvasTex, grainIt, strokes, glowTex, GLOW, addSprite } from "./common.js";
const S4 = new THREE.Scene(); S4.background = new THREE.Color(0x05030f);
const C4 = new THREE.PerspectiveCamera(42, 960 / 540, 0.1, 3000);
const PIL = {};
{
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false,
    uniforms: { top: { value: new THREE.Color(0x05030f) }, low: { value: new THREE.Color(0x2a0e3a) } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "uniform vec3 top, low; varying vec3 d; void main(){ vec3 c = mix(low, top, smoothstep(-0.1, 0.5, abs(d.y))); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}" }));
  S4.add(sky);
  { const n = 2500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const th = rnd() * Math.PI * 2, ph = Math.acos(rnd() * 2 - 1), r = 1400; p.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)], i * 3); }
    S4.add(new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(p, 3)), new THREE.PointsMaterial({ color: 0xd8dcff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.85 }))); }
  const rockT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#1c1424"; g.fillRect(0, 0, w, h); strokes(g, w, h, ["#2a2036", "#120c18", "#342844"], 500, 40, 14); grainIt(g, w, h, 0.12); }, 40, 40);
  const gg = new THREE.PlaneGeometry(1200, 1200, 160, 160).rotateX(-Math.PI / 2); { const P = gg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), r = Math.hypot(x, z);
    P.setY(i, r < 30 ? 0 : (Math.sin(x * 0.03) * Math.cos(z * 0.025) * 6 + Math.sin(x * 0.011 + 2) * 14) * Math.min(1, (r - 30) / 120)); } gg.computeVertexNormals(); }
  PIL.ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ map: rockT, roughness: 1 })); S4.add(PIL.ground);
  PIL.crackT = canvasTex(1024, 1024, (g, w, h) => { g.translate(512, 512); g.lineCap = "round";
    for (let k = 0; k < 14; k++) { let a = k / 14 * Math.PI * 2 + rnd() * 0.3, x = 0, y = 0; g.beginPath(); g.moveTo(0, 0);
      for (let s = 0; s < 22; s++) { a += (rnd() - 0.5) * 0.7; x += Math.cos(a) * 22; y += Math.sin(a) * 22; g.lineTo(x, y); }
      for (const [lw, c] of [[16, "rgba(255,120,20,.35)"], [7, "rgba(255,190,60,.9)"], [2.5, "rgba(255,250,220,1)"]]) { g.lineWidth = lw; g.strokeStyle = c; g.stroke(); } } }, 1, 1);
  PIL.crackT.wrapS = PIL.crackT.wrapT = THREE.ClampToEdgeWrapping;
  PIL.crack = new THREE.Mesh(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: PIL.crackT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); PIL.crack.position.y = 0.15; S4.add(PIL.crack);
  const fireMat = inner => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { t: { value: 0 }, op: { value: 1 } },
    vertexShader: "varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",
    fragmentShader: `uniform float t, op; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ float fr = abs(dot(normalize(vN), normalize(vV))); vec2 p = vec2(vUv.x * 12.0, vUv.y * 400.0 - t * 9.0);
        float q = n(p) * 0.55 + n(p * 2.3 + 7.0) * 0.3 + n(p * 5.1 + 3.0) * 0.15; float body = ${inner ? "pow(fr, 1.5)" : "pow(fr, 2.5) * 0.8"};
        vec3 c = mix(vec3(1.0, 0.22, 0.02), vec3(1.0, 0.78, 0.3), q); c = mix(c, vec3(1.0, 0.95, 0.8), pow(fr, 10.0) * ${inner ? "0.8" : "0.2"});
        gl_FragColor = vec4(c, op * body * (0.2 + 1.2 * q * q)); }` });
  PIL.g = new THREE.Group(); S4.add(PIL.g);
  PIL.mats = [fireMat(false), fireMat(true)];
  PIL.g.add(new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 2400, 48, 1, true), PIL.mats[0]), new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 2400, 48, 1, true), PIL.mats[1]));
  PIL.core = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2400, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })); PIL.g.add(PIL.core);
  PIL.base = addSprite(S4, glowTex("255,240,200", "255,120,30"), 70, v(0, 2, 0), 1); PIL.base.material.depthTest = false;
  PIL.ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 96).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffc060, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); PIL.ring.position.y = 0.4; S4.add(PIL.ring);
  PIL.glows = []; for (let i = 0; i < 24; i++) PIL.glows.push(addSprite(S4, glowTex("255,200,120", "255,90,20"), 34, v(0, (i - 12) * 40, 0), 0.5));
  const n = 700, p = new Float32Array(n * 3); PIL.sp0 = []; for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, r = 6 + rnd() * 22; PIL.sp0.push([Math.cos(a) * r, rnd(), Math.sin(a) * r, 8 + rnd() * 30]); }
  PIL.sparks = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(p, 3)), new THREE.PointsMaterial({ map: GLOW, color: 0xffb050, size: 1.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); S4.add(PIL.sparks);
  const cloudT = glowTex("255,220,230", "180,120,200");
  PIL.clouds = []; for (let i = 0; i < 40; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudT, transparent: true, opacity: 0.22, depthWrite: false })); sp.scale.set(60 + rnd() * 60, 30 + rnd() * 20, 1);
    const a = rnd() * Math.PI * 2, r = 20 + rnd() * 90; sp.userData = [Math.cos(a) * r, 120 + rnd() * 700, Math.sin(a) * r]; S4.add(sp); PIL.clouds.push(sp); }
  const rockM = new THREE.MeshStandardMaterial({ color: 0x3a2e48, roughness: 1, flatShading: true, emissive: 0x401800, emissiveIntensity: 0.4 });
  PIL.rocks = []; for (let i = 0; i < 120; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + rnd() * 4, 0), rockM); const a = rnd() * Math.PI * 2, r = 10 + rnd() * 70;
    m.userData = [Math.cos(a) * r, -40 - rnd() * 800, Math.sin(a) * r, rnd() * 6]; S4.add(m); PIL.rocks.push(m); }
  S4.add(new THREE.HemisphereLight(0x8a7aff, 0x2a1020, 0.8));
  const pl = new THREE.PointLight(0xffa040, 4000, 400, 1.6); pl.position.set(0, 8, 0); S4.add(pl); PIL.light = pl;
  const sideL = new THREE.DirectionalLight(0xffd0a0, 1.5); sideL.position.set(-30, 20, 30); S4.add(sideL);
}
// Brahma and Vishnu as two streaks of divine light spiralling round the pillar (drawn animals looked clumsy)
function comet(col, core) { const g0 = new THREE.Group(); S4.add(g0);
  const head = addSprite(g0, glowTex("255,255,255", col), 12, v(0, 0, 0), 1), halo = addSprite(g0, glowTex(col, col), 34, v(0, 0, 0), 0.55);
  const N = 140, pos = new Float32Array(N * 3), cl = new Float32Array(N * 3), c = new THREE.Color(core);
  for (let i = 0; i < N; i++) { const f = 1 - i / N; cl.set([c.r * f, c.g * f, c.b * f], i * 3); }
  const geo = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pos, 3)).setAttribute("color", new THREE.BufferAttribute(cl, 3));
  const trail = new THREE.Points(geo, new THREE.PointsMaterial({ map: GLOW, size: 3.2, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); S4.add(trail);
  const M = 160, sp = new Float32Array(M * 3), dust = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(sp, 3)), new THREE.PointsMaterial({ map: GLOW, color: core, size: 1.1, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); S4.add(dust);
  return { g0, head, halo, trail, dust }; }
PIL.cg = comet("255,190,60", 0xffc860); PIL.cb = comet("90,150,255", 0x7aa8ff);
function cometAt(C, path, k, t, on) { C.g0.visible = C.trail.visible = C.dust.visible = on; if (!on) return;
  C.g0.position.copy(path(k)); C.head.scale.setScalar(12 + Math.sin(t * 20) * 1.2);
  const P = C.trail.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const q = path(k - i * 0.009); P.setXYZ(i, q.x, q.y, q.z); } P.needsUpdate = true;
  const D = C.dust.geometry.attributes.position; for (let i = 0; i < D.count; i++) { const age = (i / D.count) * 0.8, q = path(k - age); D.setXYZ(i, q.x + Math.sin(i * 7.1) * age * 9, q.y + Math.cos(i * 3.3) * age * 6, q.z + Math.sin(i * 5.7) * age * 9); } D.needsUpdate = true; }
// u = seconds into the scene; b1, b2 = when shot 2 (up) and shot 3 (down) start. mode "end": the pillar only, calm, slow pull-back.
export function renderPillar(u, t, b1 = 4.5, b2 = 8.1, mode = "") {
  const er = mode === "end" ? -5 : 0.35, grow = easeOut(seg(u, er, er + 0.9));
  PIL.mats.forEach(m => { m.uniforms.t.value = t; m.uniforms.op.value = grow; }); PIL.core.material.opacity = 0.3 * grow;
  PIL.g.position.y = u < b2 ? 1200 * grow : 0; PIL.g.scale.y = u < b2 ? Math.max(0.0001, grow) : 1;
  PIL.glows.forEach((s, i) => { s.material.opacity = 0.45 * grow * (0.85 + 0.15 * Math.sin(t * 3 + i)); s.position.y = (i - 12) * 40 + ((t * 25) % 40); });
  PIL.base.material.opacity = grow * (u < b2 ? 1 : 0); PIL.base.scale.setScalar(50 + 25 * Math.exp(-(u - er) * 2) * (u > er));
  const cr = mode === "end" ? 1 : seg(u, 0.05, 0.6); PIL.crack.material.opacity = cr; PIL.crack.scale.setScalar(0.15 + 0.85 * easeOut(cr));
  const rk = seg(u, er, er + 1.6); PIL.ring.scale.setScalar(4 + rk * 90); PIL.ring.material.opacity = (1 - rk) * (u > er);
  PIL.light.intensity = 4000 * (0.2 + grow);
  const P = PIL.sparks.geometry.attributes.position; PIL.sp0.forEach(([x, y, z, s], i) => { const base = u < b1 ? 0 : u < b2 ? 40 : -300; P.setXYZ(i, x * (0.5 + grow), base + ((y * 160 + u * s) % 160) * (grow > 0.05), z * (0.5 + grow)); }); P.needsUpdate = true;
  PIL.ground.visible = PIL.crack.visible = u < b2;
  if (u < b1 || u >= b2) cometAt(PIL.cg, null, 0, t, false); if (u < b2) cometAt(PIL.cb, null, 0, t, false);
  PIL.clouds.forEach(c => c.visible = u >= b1 && u < b2); PIL.rocks.forEach(r => r.visible = u >= b2);
  let shake = 0;
  if (mode === "end") {   // the ending: a slow pull-back from the endless pillar under the stars
    const k = ease(seg(u, 0, 8)); C4.fov = 42; C4.position.set(lerp(10, -4, k), lerp(14, 6, k), lerp(46, 92, k)); C4.lookAt(0, lerp(40, 60, k), 0);
  } else if (u < b1) {   // shot 1: wide, low, the pillar erupts
    shake = 0.9 * Math.exp(-(u - er) * 3) * (u > er); const k = seg(u, 0, b1);
    C4.fov = 42; C4.position.set(lerp(-6, 4, k) + Math.sin(t * 61) * shake, 4 + Math.cos(t * 53) * shake, lerp(72, 58, k)); C4.lookAt(0, lerp(10, 26, ease(seg(u, er, b1))), 0);
  } else if (u < b2) {   // shot 2: fly up beside the pillar with Brahma's light; the top never comes
    const k = u - b1, yc = 60 + k * 90;
    C4.fov = 50; C4.position.set(20, yc - 6, 30); C4.lookAt(0, yc + 6, 0);
    cometAt(PIL.cg, q => { const a = q * 1.5 + 0.2; return v(Math.cos(a) * 15, 60 + q * 90 + 7 + 4 * Math.sin(q * 3), Math.sin(a) * 15); }, k, t, true);
    PIL.clouds.forEach(c => { const [x, yy, z] = c.userData; c.position.set(x, yy - k * 40, z); });
  } else {   // shot 3: dive down beside the pillar with Vishnu's light; the bottom never comes
    const k = u - b2, yc = -40 - k * 90;
    C4.fov = 50; C4.position.set(-20, yc + 6, 30); C4.lookAt(0, yc - 6, 0);
    cometAt(PIL.cb, q => { const a = -q * 1.5 + 2.6; return v(Math.cos(a) * 15, -40 - q * 90 - 7 - 4 * Math.sin(q * 3), Math.sin(a) * 15); }, k, t, true);
    PIL.rocks.forEach(r => { const [x, yy, z, ph] = r.userData; r.position.set(x, yy + k * 90, z); r.scale.setScalar(0.5); r.rotation.set(t * 0.5 + ph, t * 0.3, ph); });
  }
  C4.updateProjectionMatrix(); renderer.render(S4, C4);
}

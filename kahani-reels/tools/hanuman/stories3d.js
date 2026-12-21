// ================================================================== 5 Hanuman stories, 3D toon style (hanuman-stories-3d.html?s=1..5)
// Spliced in by tools/hanuman/build_stories3d.py after the Hanuman characters and places of story.js.
// Clean look: one big character in the hook, plain dark top for the hook text, captions on a dark strip, no clutter effects.
const ST = +(new URLSearchParams(location.search).get("s") || 1);
for (const o of [typeof ash !== "undefined" ? ash : null, typeof rev !== "undefined" ? rev : null, typeof burst !== "undefined" ? burst : null, typeof ghost !== "undefined" ? ghost : null]) if (o) o.visible = false;
if (typeof glyphs !== "undefined") glyphs.forEach(g => g.visible = false);
GHOST.visible = false;

// ------------------------------------------------------------------ new characters
const sideObj = (p, o) => { p.userData.body.add(o); return o; };
function makeMonkey({ skin, css, hair, dhoti, muz = MUZ, beard, crownCol, tailScale = 1.2, shirt, h }) {
  const p = plain({ skin, skinCss: css, hair, dhoti, shirt, trim: "#ffc83a", sash: shirt ? undefined : "#ffd84a", beard, h, faceBase: { muzzle: muz, iris: "#2a1408" } });
  monkeyEars(p, skin); if (tailScale) tail(p, skin, tailScale); if (crownCol) crown(p, 0.6, gold, crownCol); return p;
}
// sindoor Hanuman: the same Hanuman, all orange-red
const HANS = makeMonkey({ skin: 0xff5a14, css: "#ff5a14", hair: 0xd8380a, dhoti: "#d8262e", muz: "#ffb070", tailScale: 1.3, crownCol: 0xd8262e });
{ const mala = new THREE.Group(); for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI; const b = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), toon(i % 2 ? 0xffd84a : 0xd8262e)); b.position.set(Math.cos(a) * 0.42, 1.68 - Math.sin(a) * 0.62, 0.53 - Math.sin(a) * 0.02); mala.add(b); } HANS.userData.body.add(mala);
  const gd = gada(); gd.position.set(-0.05, -0.92, 0.1); gd.rotation.set(0.1, 0, 0.42); HANS.userData.arms[0].add(gd); HANS.userData.gada = gd; }
const BHIMA = plain({ faces: { ...plainFaces, strain: { brow: "sad", mouth: "grin" } }, skin: 0xc8804a, skinCss: "#c8804a", hair: 0x1a1018, dhoti: "#2a5ac8", trim: "#ffc83a", sash: "#ffd84a", faceBase: { mustache: true, iris: "#2a1408" }, h: 1.95 });
crown(BHIMA, 0.6, gold, 0x2a8ad8);
// hair cap wraps past the cheeks and reads as an eye patch on the vertical close-ups: trim it to the back
{ const gd = gada(); gd.position.set(-0.05, -0.92, 0.1); gd.rotation.set(0.1, 0, 0.42); BHIMA.userData.arms[0].add(gd); BHIMA.userData.gada = gd; }
const OLDM = makeMonkey({ skin: 0x9a8a84, css: "#9a8a84", hair: 0xeeeeee, dhoti: "#c8702a", muz: "#e8d8c8", tailScale: 0 });
{ const tf = mesh(new THREE.SphereGeometry(0.2, 14, 10), toon(0xf6f6f6), 0.012); tf.scale.set(1, 1.2, 0.7); tf.position.set(0, -0.55, 0.38); OLDM.userData.head.add(tf); }
for (const k of [-1, 1]) { const b = mesh(new THREE.BoxGeometry(0.34, 0.08, 0.08), toon(0xffffff), 0.01); b.position.set(k * 0.25, 0.34, 0.55); b.rotation.z = k * -0.25; OLDM.userData.head.add(b); }
const MAKAR = makeMonkey({ skin: 0xd8782a, css: "#d8782a", hair: 0x8a3a1a, dhoti: "#1a6a8a", shirt: "#2a5ac8", crownCol: 0x2a8ad8 });
{ const sp = new THREE.Group(); sp.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.4, 8).translate(0, 1.7, 0), toon(0x6a3a1a), 0.01)); sp.add(mesh(new THREE.ConeGeometry(0.14, 0.55, 10).translate(0, 3.6, 0), toon(0xe0e0f0), 0.01));
  sp.position.set(-0.78, 0, 0.35); MAKAR.add(sp); MAKAR.userData.spear = sp; }
const AHI = plain({ skin: 0x7a3ab8, skinCss: "#7a3ab8", hair: 0x10081a, horns: true, shirt: "#2a1238", dhoti: "#8a0a2a", trim: "#ffc83a", sash: "#ffc83a", faceBase: { mustache: true, iris: "#ffd84a" }, h: 1.9 });
crown(AHI, 0.7, gold, 0x2ab84a);
const LAK = plain({ skin: 0xf0b088, skinCss: "#f0b088", dhoti: "#ffc21a", trim: "#d8262e", sash: "#ffd84a", faceBase: { iris: "#2a1a10" } }); crown(LAK, 0.62);
for (const P of [BHIMA, RAMA, LAK, AHI]) P.userData.head.traverse(m => { const g = m.geometry; if (g && g.type === "SphereGeometry" && Math.abs(g.parameters.phiLength - 3.6) < 1e-6) { m.geometry = new THREE.SphereGeometry(g.parameters.radius, 40, 20, Math.PI * 1.5 - 1.3, 2.6, 0, 1.55); } });
const PEO = { H: HANUMAN, HS: HANS, BH: BHIMA, OM: OLDM, MK: MAKAR, AH: AHI, R: RAMA, L: LAK, SI: SITA, VA: SAGE1, V1: VAN1, V2: VAN2 };
Object.values(PEOPLE).forEach(p => p.visible = false);
for (const p of [HANS, BHIMA, OLDM, MAKAR, AHI, LAK]) { p.visible = false; scene.add(shadowy(p)); }

// five heads of Panchmukhi Hanuman (attached around Hanuman's own head)
function eyes(g, y, z, sx = 0.17, r = 0.1) { for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(r, 12, 10), toon(0xffffff), 0.008); e.position.set(s * sx, y, z); g.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(r * 0.55, 10, 8), new THREE.MeshBasicMaterial({ color: 0x140810 })); p.position.set(s * sx, y, z + r * 0.7); g.add(p); } }
function animalHead(kind) { const g = new THREE.Group();
  if (kind === "lion") { const m = mesh(new THREE.TorusGeometry(0.5, 0.26, 12, 24), toon(0xc8641a), 0.02); m.position.z = -0.08; g.add(m); g.add(mesh(new THREE.SphereGeometry(0.5, 24, 18), toon(0xf0b030), 0.02));
    const mz = mesh(new THREE.SphereGeometry(0.24, 16, 12), toon(0xffe0a0), 0.012); mz.scale.set(1.3, 0.8, 0.9); mz.position.set(0, -0.16, 0.42); g.add(mz); const n = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), toon(0x5a2a1a)); n.position.set(0, -0.08, 0.62); g.add(n); eyes(g, 0.1, 0.42);
    for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.12, 10, 8), toon(0xf0b030), 0.01); e.position.set(s * 0.36, 0.42, 0); g.add(e); } }
  if (kind === "garuda") { g.add(mesh(new THREE.SphereGeometry(0.5, 24, 18), toon(0x2ab05a), 0.02)); const b = mesh(new THREE.ConeGeometry(0.17, 0.55, 12), toon(0xffc21a), 0.012); b.rotation.x = Math.PI / 2 + 0.45; b.position.set(0, -0.12, 0.6); g.add(b); eyes(g, 0.12, 0.4, 0.2);
    for (let i = 0; i < 3; i++) { const c = mesh(new THREE.ConeGeometry(0.08, 0.38, 8), toon(0xd8262e), 0.008); c.position.set((i - 1) * 0.14, 0.58, -0.05); c.rotation.z = -(i - 1) * 0.3; g.add(c); } }
  if (kind === "boar") { g.add(mesh(new THREE.SphereGeometry(0.5, 24, 18), toon(0x8a7a8a), 0.02)); const sn = mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.32, 16), toon(0xd89aa0), 0.012); sn.rotation.x = Math.PI / 2; sn.position.set(0, -0.12, 0.52); g.add(sn);
    for (const s of [-1, 1]) { const t = mesh(new THREE.ConeGeometry(0.05, 0.22, 8), toon(0xfffaf0), 0.006); t.position.set(s * 0.18, -0.24, 0.55); t.rotation.z = s * 0.5; g.add(t); const e = mesh(new THREE.ConeGeometry(0.13, 0.3, 8), toon(0x7a6a7a), 0.01); e.position.set(s * 0.3, 0.46, 0); e.rotation.z = -s * 0.4; g.add(e);
      const n = new THREE.Mesh(new THREE.CircleGeometry(0.04, 10), new THREE.MeshBasicMaterial({ color: 0x3a1a1a })); n.position.set(s * 0.07, -0.12, 0.69); g.add(n); } eyes(g, 0.14, 0.4, 0.18); }
  if (kind === "horse") { const hd = mesh(new THREE.SphereGeometry(0.46, 24, 18), toon(0xf4f0e8), 0.02); hd.scale.set(0.85, 1.05, 1.0); g.add(hd); const mz = mesh(new THREE.SphereGeometry(0.28, 16, 12), toon(0xe8d8c8), 0.012); mz.scale.set(0.9, 0.8, 1.2); mz.position.set(0, -0.28, 0.32); g.add(mz);
    for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(0.1, 0.32, 8), toon(0xf4f0e8), 0.01); e.position.set(s * 0.22, 0.5, -0.02); g.add(e); } for (let i = 0; i < 4; i++) { const m = mesh(new THREE.SphereGeometry(0.11, 10, 8), toon(0xc8301a), 0.008); m.position.set(0, 0.46 - i * 0.2, -0.36); g.add(m); } eyes(g, 0.12, 0.36, 0.2); }
  return g; }
const PANCH = [["lion", -1.32, -0.08, -0.3], ["garuda", 1.32, -0.08, -0.3], ["boar", -0.78, 0.98, -0.42], ["horse", 0.78, 0.98, -0.42]].map(([k, x, y, z]) => { const h = animalHead(k); h.position.set(x, y, z); h.rotation.y = -x * 0.12; h.userData.base = [x, y, z]; h.visible = false; HANUMAN.userData.head.add(shadowy(h)); return h; });

// ------------------------------------------------------------------ props
const PROPS3 = {};
const prop3 = (name, o) => { o.visible = false; scene.add(o); PROPS3[name] = o; return o; };
// the old monkey's long tail across the path (rebuilt each frame from a few points)
const TAILM = toon(0x9a8a84);
const longTail = prop3("tail", new THREE.Group());
function setTail(pts) { longTail.visible = true; longTail.children.forEach(c => c.geometry.dispose()); longTail.clear(); const cv = new THREE.CatmullRomCurve3(pts);
  const m = new THREE.Mesh(new THREE.TubeGeometry(cv, 60, 0.13, 10), TAILM); m.castShadow = true; longTail.add(m); const o = new THREE.Mesh(new THREE.TubeGeometry(cv, 60, 0.16, 10), inkMat); longTail.add(o);
  const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), TAILM); tuft.position.copy(pts.at(-1)); longTail.add(tuft); }
// five clay lamps
const DIYAS = [0, 1, 2, 3, 4].map(i => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.32, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon(0xb8602a, { side: THREE.DoubleSide }), 0.015); b.scale.y = 0.6; g.add(b);
  const f = flame(0.55); f.position.y = 0.05; g.add(f); const gl = bill(glow(GLOW_O, 2.4, 0xffffff, 0.8)); gl.position.y = 0.35; g.add(gl); g.userData.f = f; g.userData.gl = gl; return prop3("diya" + i, g); });
function diyas(list, lit = () => 1, s = 1) { list.forEach(([x, y, z], i) => { const d = DIYAS[i]; d.visible = true; d.position.set(x, y, z); d.scale.setScalar(s); const l = typeof lit === "function" ? lit(i) : lit; d.userData.f.visible = l > 0.02; d.userData.f.scale.setScalar(0.5 * l + 0.0001); d.userData.gl.material.opacity = 0.8 * l; }); }
// rock slabs with Hanuman's writing
const writTex = canvasTex(512, 320, (c, w, h) => { c.fillStyle = "#9a9098"; c.fillRect(0, 0, w, h); c.strokeStyle = "#ffcf3a"; c.lineWidth = 7; c.lineCap = "round";
  for (let r = 0; r < 7; r++) { const y = 40 + r * 40; c.beginPath(); c.moveTo(40, y - 12); c.lineTo(w - 40, y - 12); c.stroke(); for (let x = 50; x < w - 50; x += 26 + (r * 7 + x) % 13) { c.beginPath(); c.moveTo(x, y - 12); c.lineTo(x + ((x + r) % 3 - 1) * 6, y + 8); c.stroke(); if ((x + r) % 4 === 0) { c.beginPath(); c.arc(x + 8, y + 2, 6, 0, 7); c.stroke(); } } } });
const plainRock = canvasTex(64, 64, (c) => { c.fillStyle = "#9a9098"; c.fillRect(0, 0, 64, 64); });
const SLABM = new THREE.MeshToonMaterial({ map: writTex, gradientMap: ramp, emissive: 0x3a2a00, emissiveIntensity: 0.4 }), ROCKM = toon(0x9a9098);
const SLABS = [0, 1, 2].map(i => { const g = new THREE.Group(); const b = mesh(new THREE.BoxGeometry(1.7, 1.1, 0.32), [ROCKM, ROCKM, ROCKM, ROCKM, SLABM, ROCKM], 0.03); g.add(b); g.userData.b = b; const gl = bill(glow(GLOW_O, 3, 0xffd070, 0)); gl.position.z = 0.4; g.add(gl); g.userData.gl = gl; return prop3("slab" + i, shadowy(g)); });
function slab(i, x, y, z, ry = 0, rx = 0, s = 1, glowA = 0, written = true) { const g = SLABS[i]; g.visible = true; g.position.set(x, y, z); g.rotation.set(rx, ry, 0); g.scale.setScalar(s); g.userData.b.material[4] = written ? SLABM : ROCKM; g.userData.gl.material.opacity = glowA; }
// the giant fish
const FISH = prop3("fish", new THREE.Group());
{ const b = mesh(new THREE.SphereGeometry(1, 32, 20), toon(0x2a9ac8), 0.05); b.scale.set(3.2, 1.4, 1.2); FISH.add(b); const bl = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), toon(0xffe8a0), 0); bl.scale.set(3.1, 1.35, 1.15); FISH.add(bl);
  const t = mesh(new THREE.ConeGeometry(1.2, 1.8, 4), toon(0xff8a3a), 0.04); t.rotation.z = Math.PI / 2; t.scale.z = 0.25; t.position.x = -3.6; FISH.add(t); FISH.userData.tail = t;
  const fin = mesh(new THREE.ConeGeometry(0.6, 1.2, 4), toon(0xff8a3a), 0.03); fin.position.set(-0.4, 1.45, 0); fin.rotation.z = 0.6; fin.scale.z = 0.25; FISH.add(fin);
  for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.34, 14, 10), toon(0xffffff), 0.02); e.position.set(2.2, 0.45, s * 0.85); FISH.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshBasicMaterial({ color: 0x0a0408 })); p.position.set(2.42, 0.48, s * 1.02); FISH.add(p); }
  const mo = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 10), new THREE.MeshBasicMaterial({ color: 0x5a0a1a })); mo.scale.set(0.4, 0.8, 1.1); mo.position.set(3.1, -0.25, 0); FISH.add(mo); FISH.userData.mouth = mo; shadowy(FISH); }
// a glowing drop of sweat
const DROP = prop3("drop", new THREE.Group()); { const d = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), new THREE.MeshBasicMaterial({ color: 0xdff6ff })); d.scale.y = 1.35; DROP.add(d); const gl = bill(glow(GLOW_W, 1.6, 0xfff0c0, 0.9)); DROP.add(gl); }
// the sindoor pot (held in Hanuman's left hand)
const POT = new THREE.Group(); { const p = mesh(new THREE.SphereGeometry(0.26, 18, 14), toon(0xb8602a), 0.015); POT.add(p); const s = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 10, 0, Math.PI * 2, 0, 1.2), toon(0xff3a14)); s.position.y = 0.1; POT.add(s);
  const r = mesh(new THREE.TorusGeometry(0.2, 0.05, 8, 18), toon(gold), 0.008); r.rotation.x = Math.PI / 2; r.position.y = 0.2; POT.add(r); POT.position.set(0, -0.95, 0.12); POT.visible = false; HANUMAN.userData.arms[1].add(POT); }
// Valmiki's book (a palm-leaf bundle) in his left hand
const BOOK = new THREE.Group(); { const b = mesh(new THREE.BoxGeometry(0.5, 0.14, 0.24), toon(0xe8c070), 0.012); BOOK.add(b); const s = mesh(new THREE.BoxGeometry(0.54, 0.04, 0.28), toon(0x8a3a1a), 0.008); s.position.y = 0.09; BOOK.add(s); BOOK.position.set(0, -0.92, 0.18); BOOK.visible = false; SAGE1.userData.arms[1].add(BOOK); }
// tail coils binding Makardhwaj
const COILS = prop3("coils", new THREE.Group()); for (let i = 0; i < 3; i++) { const c = mesh(new THREE.TorusGeometry(0.62 - i * 0.04, 0.09, 8, 28), toon(HSKIN), 0.012); c.rotation.x = Math.PI / 2; c.position.y = 0.9 + i * 0.32; COILS.add(c); }
// a soft golden glow (transformations, blessings)
const GLOWB = prop3("glow", bill(glow(GLOW_W, 10, 0xffd080, 0)));
function softGlow(x, y, z, size, a) { GLOWB.visible = true; GLOWB.position.set(x, y, z); GLOWB.scale.setScalar(size / 10); GLOWB.material.opacity = a; }
// bubbles under water
const BUB = prop3("bubbles", new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(60 * 3), 3)), new THREE.PointsMaterial({ size: 0.25, transparent: true, depthWrite: false, map: GLOW_W, color: 0xc8f0ff, opacity: 0.8 }))); BUB.frustumCulled = false;
// splash ring on the sea
const SPLASH = prop3("splash", new THREE.Group()); for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); d.userData.a = i / 14 * Math.PI * 2; SPLASH.add(d); }
function splash(x, y, z, u) { SPLASH.visible = u > 0 && u < 1; SPLASH.position.set(x, y, z); SPLASH.children.forEach((d, i) => { const r = 0.5 + u * 3, hh = Math.sin(u * Math.PI) * (2 + (i % 3)); d.position.set(Math.cos(d.userData.a) * r, hh, Math.sin(d.userData.a) * r); d.scale.setScalar(1 - u * 0.7); }); }

// ------------------------------------------------------------------ new places
Object.assign(MOODS, {
  forest: { top: 0x3a9ae8, mid: 0x9ad8f0, low: 0xe8fff0, sun: 0.8, fog: 0xc8e8d8, fn: 40, ff: 220, hs: 0xffffff, hg: 0x90c070, hi: 1.8, kc: 0xfff4d8, ki: 2.4 },
  deep: { top: 0x062a5a, mid: 0x0e4a8a, low: 0x1a6ab0, sun: 0, fog: 0x0e4a7a, fn: 10, ff: 70, hs: 0x9ad8ff, hg: 0x0a2a4a, hi: 1.6, kc: 0xb8e8ff, ki: 1.6 },
  patala: { top: 0x12061e, mid: 0x2a0c3a, low: 0x4a1a5a, sun: 0, fog: 0x24102e, fn: 20, ff: 110, hs: 0xd0a0ff, hg: 0x2a0a2a, hi: 1.5, kc: 0xffc0a0, ki: 1.8 },
  snow: { top: 0x4a8ae8, mid: 0xa8d0f8, low: 0xf0f8ff, sun: 1, fog: 0xd8e8f8, fn: 60, ff: 420, hs: 0xffffff, hg: 0xc8d0e0, hi: 1.9, kc: 0xfff8e8, ki: 2.4 },
  palace: { top: 0xffb86a, mid: 0xffd8a0, low: 0xfff0d0, sun: 0.4, fog: 0xffe0b8, fn: 30, ff: 160, hs: 0xfff4e0, hg: 0xd89a6a, hi: 1.9, kc: 0xfff0d0, ki: 2.2 },
});
// a forest with a dirt path
const FOREST = defSet("forest", "forest");
{ const g = new THREE.Mesh(new THREE.CircleGeometry(300, 64), toon(0x6cb84a)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; FOREST.add(g);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 300), toon(0xd8a868)); path.rotation.x = -Math.PI / 2; path.rotation.z = 1.2; path.position.y = 0.02; path.receiveShadow = true; FOREST.add(path);
  seed = 21; for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = 9 + rnd() * 60; const x = Math.cos(a) * r, z = Math.sin(a) * r - 8; if (Math.abs(z * Math.cos(1.2) + x * Math.sin(1.2)) < 4) continue; FOREST.add(tree(x, z, 1.6 + rnd() * 1.2)); }
  for (let i = 0; i < 14; i++) { const b = mesh(new THREE.SphereGeometry(0.7 + rnd() * 0.5, 12, 10), toon(rnd() > 0.5 ? 0x4ea83a : 0x5cb846), 0.03); b.scale.y = 0.6; b.position.set(-16 + rnd() * 32, 0.3, -4 - rnd() * 10); FOREST.add(shadowy(b)); }
  for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), toon([0xffd84a, 0xff6a9a, 0xffffff][i % 3])); f.position.set(-12 + rnd() * 24, 0.08, -6 + rnd() * 14); FOREST.add(f); }
  const log = mesh(new THREE.CylinderGeometry(0.5, 0.55, 3.4, 14), toon(0x8a5a2a), 0.03); log.rotation.z = Math.PI / 2; log.position.set(5.2, 0.5, -0.8); FOREST.add(shadowy(log)); FOREST.userData.log = log; }
// under the sea
const DEEP = defSet("deep", "deep");
{ const g = new THREE.Mesh(new THREE.CircleGeometry(200, 48), toon(0xe8c890)); g.rotation.x = -Math.PI / 2; g.position.y = -6; g.receiveShadow = true; DEEP.add(g);
  seed = 31; for (let i = 0; i < 40; i++) { const x = -20 + rnd() * 40, z = -14 + rnd() * 8; const h = 2 + rnd() * 4; const w = mesh(new THREE.CapsuleGeometry(0.16, h, 4, 8), toon(rnd() > 0.5 ? 0x2a9a5a : 0x3ab86a), 0.015); w.position.set(x, -6 + h / 2, z); w.rotation.z = (rnd() - 0.5) * 0.4; DEEP.add(w); DEEP.userData.weeds = (DEEP.userData.weeds || []).concat(w); }
  for (let i = 0; i < 10; i++) { const r = mesh(new THREE.DodecahedronGeometry(0.8 + rnd() * 1.2, 0), toon(0x6a7a9a), 0.03); r.position.set(-18 + rnd() * 36, -5.6, -10 + rnd() * 4); DEEP.add(r); }
  for (let i = 0; i < 6; i++) { const c = mesh(new THREE.SphereGeometry(0.5, 10, 8), toon([0xff6a8a, 0xffa83a, 0xc85aff][i % 3]), 0.02); c.scale.y = 1.4; c.position.set(-12 + i * 5, -5.4, -6 - rnd() * 3); DEEP.add(c); }
  const shaft = bill(glow(GLOW_W, 30, 0x9ad8ff, 0.25)); shaft.position.set(0, 10, -18); DEEP.add(shaft); }
// Patala: a purple underworld hall with torches, an altar and a gate
const PATALA = defSet("patala", "patala");
{ const g = new THREE.Mesh(new THREE.CircleGeometry(120, 48), toon(0x3a2440)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; PATALA.add(g);
  const tiles = new THREE.Mesh(new THREE.CircleGeometry(9, 40), toon(0x5a3a6a)); tiles.rotation.x = -Math.PI / 2; tiles.position.y = 0.02; tiles.receiveShadow = true; PATALA.add(tiles);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + 0.26; const x = Math.cos(a) * 14, z = Math.sin(a) * 14 - 2; const p = mesh(new THREE.CylinderGeometry(0.7, 0.85, 12, 14).translate(0, 6, 0), toon(0x5a3a7a), 0.04); p.position.set(x, 0, z); PATALA.add(shadowy(p));
    const t = flame(1.0, 0x9a3aff, 0xffb0ff); t.position.set(x * 0.92, 4.2, z * 0.92 - 0.1); t.scale.setScalar(0.8); PATALA.add(t); FLAMES.push(t); const tg = bill(glow(GLOW_P, 5, 0xffffff, 0.7)); tg.position.copy(t.position).add(v(0, 0.5, 0)); PATALA.add(tg); }
  const altar = new THREE.Group(); for (let i = 0; i < 3; i++) altar.add(mesh(new THREE.BoxGeometry(3.2 - i * 0.7, 0.4, 2.2 - i * 0.5).translate(0, 0.2 + i * 0.4, 0), toon(0x6a2a3a), 0.02)); altar.position.set(6.5, 0, -4); PATALA.add(shadowy(altar));
  const arch = new THREE.Group(); arch.add(mesh(new THREE.TorusGeometry(3.4, 0.45, 12, 30, Math.PI), toon(0x8a5a2a), 0.04)); arch.children[0].position.y = 6.2; for (const s of [-1, 1]) arch.add(mesh(new THREE.BoxGeometry(0.9, 6.2, 0.9).translate(s * 3.4, 3.1, 0), toon(0x7a4a2a), 0.04));
  const door = new THREE.Mesh(new THREE.PlaneGeometry(6, 9), new THREE.MeshBasicMaterial({ color: 0x14061e })); door.position.set(0, 4.5, -0.3); arch.add(door); const gg = bill(glow(GLOW_P, 8, 0xffffff, 0.35)); gg.position.set(0, 6.8, 0.6); arch.add(gg);
  arch.position.set(0, 0, -12); PATALA.add(shadowy(arch)); PATALA.userData.arch = arch;
  const fog = bill(glow(GLOW_P, 60, 0xa060ff, 0.25)); fog.position.set(0, 2, -30); PATALA.add(fog); }
// the Himalaya: snowy peaks, a rocky ledge over the sea
const HIMA = defSet("hima", "snow");
{ sea(HIMA, -26); const top = mesh(new THREE.CylinderGeometry(16, 22, 26, 24).translate(0, -13, 0), toon(0xb8b0c0), 0.06); top.position.set(0, 0, -6); HIMA.add(shadowy(top));
  const snow = new THREE.Mesh(new THREE.CircleGeometry(16, 40), toon(0xf4f8ff)); snow.rotation.x = -Math.PI / 2; snow.position.set(0, 0.02, -6); snow.receiveShadow = true; HIMA.add(snow);
  seed = 41; for (let i = 0; i < 16; i++) { const h = 30 + rnd() * 50, x = -160 + i * 22 + rnd() * 10, z = -120 - rnd() * 60; const m = mesh(new THREE.ConeGeometry(h * 0.55, h, 6), toon(0x8a8aa8), 0.1); m.position.set(x, h / 2 - 30, z); HIMA.add(m);
    const cap = mesh(new THREE.ConeGeometry(h * 0.22, h * 0.4, 6), toon(0xffffff), 0.05); cap.position.set(x, h - 30 - h * 0.2 + 0.5, z); HIMA.add(cap); }
  for (let i = 0; i < 8; i++) { const r = mesh(new THREE.DodecahedronGeometry(0.6 + rnd() * 0.8, 0), toon(0x9a9098), 0.03); r.position.set(-10 + rnd() * 20, 0.3, -14 + rnd() * 6); HIMA.add(shadowy(r)); }
  for (let i = 0; i < 10; i++) HIMA.add(cloud((rnd() - 0.5) * 200, -14 + rnd() * 10, -40 - rnd() * 100, 3 + rnd() * 3)); }
// Ayodhya palace (sindoor story): warm marble hall with pillars, a red carpet and a throne
const PALACE = defSet("palace", "palace");
{ const fl = canvasTex(512, 512, (c, w) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? "#f4e8d4" : "#e8d4b8"; c.fillRect(x * 64, y * 64, 64, 64); } }); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(12, 12);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshToonMaterial({ map: fl, gradientMap: ramp })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; PALACE.add(g);
  const carpet = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 40), toon(0xc8202e)); carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, 0.02, -6); carpet.receiveShadow = true; PALACE.add(carpet);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), toon(0xf8e0b8)); wall.position.set(0, 15, -22); PALACE.add(wall);
  for (const x of [-12, 12]) { const a = mesh(new THREE.TorusGeometry(4, 0.5, 10, 30, Math.PI), toon(0xffc83a), 0.03); a.position.set(x, 9, -21.6); PALACE.add(a); const d = new THREE.Mesh(new THREE.PlaneGeometry(8, 9), toon(0x2a8a8a)); d.position.set(x, 4.5, -21.8); PALACE.add(d); }
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const p = mesh(new THREE.CylinderGeometry(0.55, 0.65, 11, 16).translate(0, 5.5, 0), toon(0xfff4e4), 0.035); p.position.set(s * (5 + (i % 2) * 0.2), 0, 4 - i * 5); PALACE.add(shadowy(p));
    const cap = mesh(new THREE.BoxGeometry(1.6, 0.5, 1.6), toon(0xffc83a), 0.02); cap.position.set(s * 5, 11, 4 - i * 5); PALACE.add(cap); }
  const throne = new THREE.Group(); throne.add(mesh(new THREE.BoxGeometry(3, 1.2, 2).translate(0, 0.6, 0), toon(0xffc83a), 0.03)); throne.add(mesh(new THREE.BoxGeometry(3, 3.4, 0.5).translate(0, 2.2, -0.9), toon(0xd8262e), 0.03));
  throne.position.set(0, 0, -17); PALACE.add(shadowy(throne));
  for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), toon(i % 2 ? 0xffb020 : 0xff7a1a)); m.position.set(-11 + i * 1.47, 12.2 - Math.sin(i / 15 * Math.PI) * 1.4, -21.4); PALACE.add(m); }
  const seatSita = mesh(new THREE.BoxGeometry(2.2, 0.7, 1.6).translate(0, 0.35, 0), toon(0xd8262e), 0.02); seatSita.position.set(1.3, 0, -1); PALACE.add(shadowy(seatSita)); PALACE.userData.seat = seatSita;
  const mirror = new THREE.Group(); mirror.add(mesh(new THREE.TorusGeometry(0.6, 0.1, 10, 24), toon(gold), 0.012)); const glass = new THREE.Mesh(new THREE.CircleGeometry(0.6, 24), new THREE.MeshBasicMaterial({ color: 0xd8f0ff })); mirror.add(glass);
  mirror.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 8).translate(0, -1.3, 0), toon(gold), 0.01)); mirror.position.set(2.5, 2.0, -0.3); mirror.rotation.y = -1.0; PALACE.add(mirror); PALACE.userData.mirror = mirror; }

// ------------------------------------------------------------------ helpers
const R3 = (t, az, d, h = 0.3, lh = 0, fov = 46) => ({ t, az, d, h, lh, fov });
const RAWC = (c0, c1, l0, l1, fov = 46) => ({ raw: [c0, c1, l0, l1], fov });
const Lk = (a, k) => Array.isArray(a) ? lerp(a[0], a[1], k) : a;
const headW = code => PEO[code].userData.head.getWorldPosition(new THREE.Vector3());
function camRig(c, k) {
  if (c.raw) { const [c0, c1, l0, l1] = c.raw.map(p => Array.isArray(p) ? v(...p) : p); return [c0.clone().lerp(c1, k), l0.clone().lerp(l1, k), c.fov]; }
  const T = Array.isArray(c.t) ? v(...c.t) : headW(c.t), az = Lk(c.az, k) * Math.PI / 180, d = Lk(c.d, k), h = Lk(c.h, k), lh = Lk(c.lh ?? 0, k);
  return [T.clone().add(v(Math.sin(az) * d, h, Math.cos(az) * d)), T.clone().add(v(0, lh, 0)), c.fov];
}
function setPose(p, name, t) {
  const [r, l] = p.userData.arms; r.rotation.set(0, 0, -0.25); l.rotation.set(0, 0, 0.25);
  p.userData.body.position.set(0, 0, 0); p.userData.body.scale.set(1, 1, 1); p.userData.body.rotation.set(0, 0, 0); p.userData.head.rotation.set(0, 0, 0);
  const w = Math.sin(t * 4);
  if (p.userData.gada) p.userData.gada.rotation.set(0.1, 0, name === "gadaUp" || name === "fight" ? Math.PI + 0.25 : 0.42);
  switch (name) {
    case "namaste": r.rotation.set(-1.25, 0, 0.62); l.rotation.set(-1.25, 0, -0.62); break;
    case "bless": r.rotation.set(-1.3, 0, -0.5 + 0.05 * w); break;
    case "blessBoth": r.rotation.set(-0.5, 0, -2.2 + 0.05 * w); l.rotation.set(-0.5, 0, 2.2 - 0.05 * w); break;
    case "point": l.rotation.set(-1.45, 0, 0.15 + 0.06 * Math.sin(t * 5)); break;
    case "pointR": r.rotation.set(-1.45, 0, -0.15 - 0.06 * Math.sin(t * 5)); break;
    case "chin": l.rotation.set(0.2, 0, 0.75); p.userData.head.rotation.set(0.1, 0.15, 0.12); break;
    case "gadaUp": r.rotation.set(-0.3, 0, -2.75 + 0.06 * w); l.rotation.set(0, 0, 0.5); break;
    case "fight": r.rotation.set(-0.3, 0, -2.6 + 0.4 * Math.sin(t * 9)); l.rotation.set(-1.2, 0, -0.2); p.userData.body.rotation.x = 0.08; break;
    case "fly": r.rotation.set(-2.9, 0, -0.1); l.rotation.set(0.3, 0, 0.35); break;
    case "lift": r.rotation.set(0, 0, -2.85); l.rotation.set(0, 0, 2.85); break;
    case "strain": r.rotation.set(-1.0, 0, 0.12 + 0.03 * Math.sin(t * 30)); l.rotation.set(-1.0, 0, -0.12 - 0.03 * Math.sin(t * 30)); p.userData.body.rotation.x = -0.12; p.userData.head.rotation.x = -0.1; break;
    case "pull1": r.rotation.set(-1.1, 0, 0.1); l.rotation.set(0.1, 0, 0.6); p.userData.body.rotation.x = -0.05; break;
    case "laugh": r.rotation.set(-0.7, 0, 0.75); l.rotation.set(-0.7, 0, -0.75); p.userData.body.position.y = 0.04 * Math.abs(Math.sin(t * 12)); p.userData.head.rotation.x = -0.15; break;
    case "throw": r.rotation.set(-2.2, 0, -0.2); l.rotation.set(-2.2, 0, 0.2); p.userData.body.rotation.x = 0.15; break;
    case "write": l.rotation.set(-1.3, 0, -0.1 + 0.08 * Math.sin(t * 8)); p.userData.head.rotation.x = 0.2; break;
    case "book": l.rotation.set(-0.9, 0, -0.2); break;
    case "read": l.rotation.set(-1.1, 0, -0.3); p.userData.head.rotation.x = 0.15; break;
    case "open": r.rotation.set(-0.4, 0, -1.1); l.rotation.set(-0.4, 0, 1.1); break;
    case "hips": r.rotation.set(0.2, 0, -0.55); l.rotation.set(0.2, 0, 0.55); break;
    case "tied": r.rotation.set(0.05, 0, 0.12); l.rotation.set(0.05, 0, -0.12); break;
    case "sindoor": l.rotation.set(-0.6, 0, -2.4); p.userData.head.rotation.x = -0.05; break;
    case "pot": l.rotation.set(-1.2, 0, -0.1); r.rotation.set(-0.5, 0, -1.0); break;
    case "spear": break;
  }
}
const shake = (t, a) => v(Math.sin(t * 1.3) * 0.04 + Math.sin(t * 7.1) * a, Math.sin(t * 1.7) * 0.03 + Math.sin(t * 8.3) * a, 0);
const sit = (p, k = 0.62) => { p.userData.body.scale.y = k; };
const lie = (p, k = 1) => { p.rotation.x = -Math.PI / 2 * k; };
function put(code, spec) { const p = PEO[code]; p.visible = true; p.position.set(spec[0], spec[1], spec[2]); p.rotation.set(0, spec[3] || 0, 0); p.scale.setScalar(spec[4] ?? 1); return p; }
// lip-sync: quoted lines in the script, per speaker
let TL = null, ENV = [], SPEAK = [];
const env = t => { const i = t * 30, a = Math.floor(i); return lerp(ENV[a] || 0, ENV[a + 1] || 0, i - a); };
const talking = (code, t) => SPEAK.some(([w, a, b]) => w === code && t >= a && t <= b) && env(t) > 0.28;
function face(code, f, t) { const p = PEO[code]; p.userData.setFace(talking(code, t) ? (Math.sin(t * 19) > -0.3 ? "talk" : f) : f); }
// Rama and Lakshmana riding on Hanuman's shoulders
function riders(H) { scene.updateMatrixWorld(); const s = H.scale.x; for (const [code, side] of [["R", -1], ["L", 1]]) { const p = PEO[code]; p.visible = true; const w = H.localToWorld(v(side * 0.62, 2.0, -0.05)); p.position.copy(w); p.rotation.set(0, H.rotation.y, 0); p.scale.setScalar(0.5 * s); setPose(p, "blessBoth", 0); sit(p, 0.55); p.userData.setFace("smile"); } }

// ------------------------------------------------------------------ the five stories
// Each shot: [start time, { set, mood, run(lt, t, k) places characters/props, c: camera, hook }]. Start times come from the voice (B = between paragraphs, T = inside one).
const PA = i => TL.paras[i], B = i => i <= 0 ? 0 : (PA(i - 1).end + PA(i).start) / 2, T = (i, f) => PA(i).start + f * (PA(i).end - PA(i).start);
// Two characters in one vertical frame: aim between their heads, back off until both fit (the 9:16 view is narrow).
const posOf = a => Array.isArray(a) ? v(...a) : headW(a);
const TWO = (a, b, az = [-6, 4], hgt = 0.5, lift = -0.35, fov = 46, extra = 0) => () => { const pa = posOf(a), pb = posOf(b), m = pa.clone().lerp(pb, 0.5), sep = Math.hypot(pa.x - pb.x, pa.z - pb.z);
  return R3([m.x, m.y, m.z], az, Math.max(6.0, (sep + 2.4) / 0.477) + extra, hgt, lift, fov); };
const STORIES = {
// 1. Bhima and the old monkey's tail ------------------------------------------------------------------------
1: { hook: ["भीम भी ये पूँछ", "नहीं उठा पाए! 😳"], speak: { 3: "BH", 4: "OM", 7: "BH" },
 shots: () => {
  const OX = 2.0, OZ = -0.6;
  const oldm = (t, f = "smile", pose, ry = -1.15) => { put("OM", [OX, 0.5, OZ, ry]); sit(OLDM); setPose(OLDM, pose, t); face("OM", f, t); };
  const tailTo = (h) => setTail([v(OX + 0.1, 0.45, OZ - 0.4), v(OX - 0.4, 0.13, OZ + 0.5), v(lerp(OX, h.x, 0.5), 0.15, lerp(OZ, h.z, 0.5) + 0.5), v(h.x + 0.5, Math.max(0.13, h.y - 0.4), h.z), h]);
  const tailGround = (x, z) => tailTo(v(x, 0.13, z));
  const bh = (spec, pose, f, t, gada = false) => { put("BH", spec); setPose(BHIMA, pose, t); face("BH", f, t); BHIMA.userData.gada.visible = gada; };
  const hands = () => { scene.updateMatrixWorld(); const a = BHIMA.userData.arms[0].localToWorld(v(0, -0.78, 0)), b = BHIMA.userData.arms[1].localToWorld(v(0, -0.78, 0)); return a.lerp(b, 0.5); };
  const strainShot = (lt, t) => { bh([0, 0, 0, 0.3, 1.05], "strain", "strain", t); const m = hands();
    setTail([v(7, 0.4, 1.0), v(4.5, 0.13, 1.4), v(2.4, 0.2, 1.2), v(m.x + 0.9, m.y - 0.35, m.z + 0.15), v(m.x, m.y + Math.sin(t * 30) * 0.02, m.z)]); };
  const H = { set: "forest", run: strainShot, c: R3("BH", [-6, 2], [6.6, 6.2], 0.1, 0.55, 46), hook: 1 };
  return [
  [0, H],
  [2.6, { set: "forest", run: (lt, t) => { oldm(t, "closed"); bh([-1.0, 0, 1.2, 1.3, 1.0], "strain", "strain", t); tailTo(hands()); }, c: TWO("BH", "OM", [-14, -6], 1.0, -0.6) }],
  [B(1), { set: "forest", run: (lt, t) => { bh([lerp(-7, -3, lt / 2.4), Math.abs(Math.sin(lt * 6)) * 0.12, 1.6, 1.25, 1.0], "gadaUp", "smile", t, true); }, c: R3("BH", [20, 30], [7.0, 6.6], 0.6, -0.7, 46) }],
  [B(2), { set: "forest", run: (lt, t) => { oldm(t, "closed"); tailGround(-2.4, 2.2); }, c: R3([OX - 1.2, 0.8, OZ + 1], [-26, -16], [8, 7.4], 1.4, 0.1, 46) }],
  [T(2, 0.55), { set: "forest", run: (lt, t) => { oldm(t, "closed", null, -0.5); tailGround(-2.4, 2.2); }, c: R3("OM", [-20, -12], [3.6, 3.3], 0.1, -0.15, 44) }],
  [B(3), { set: "forest", run: (lt, t) => { bh([-1.0, 0, 1.2, 1.2, 1.0], "point", "angry", t, true); oldm(t, "closed"); tailGround(-1.0, 2.2); }, c: R3("BH", [62, 52], [4.4, 4.0], 0.2, -0.3, 44) }],
  [T(3, 0.62), { set: "forest", run: (lt, t) => { oldm(t, "smile"); bh([-1.0, 0, 1.2, 1.2, 1.0], "hips", "angry", t); tailGround(-1.0, 2.2); }, c: R3("OM", [-24, -16], [3.8, 3.5], 0.1, -0.15, 44) }],
  [B(4), { set: "forest", run: (lt, t) => { bh([-1.0, 0, 1.2, 1.2, 1.0], "hips", "angry", t); oldm(t, "smile", "point"); tailGround(-0.6, 2.4); }, c: TWO("BH", "OM", [-10, -2]) }],
  [T(4, 0.55), { set: "forest", run: (lt, t) => { oldm(t, "smile", "point"); bh([-1.0, 0, 1.2, 1.2, 1.0], "hips", "angry", t); tailGround(-0.6, 2.4); }, c: R3("OM", [-28, -20], [3.6, 3.3], 0.1, -0.15, 44) }],
  [B(5), { set: "forest", run: (lt, t) => { bh([-1.0, 0, 1.2, 1.1, 1.0], "laugh", "grin", t); oldm(t, "smile"); tailGround(-0.6, 2.4); }, c: R3("BH", [55, 45], [4.2, 3.9], 0.1, -0.3, 44) }],
  [T(5, 0.42), { set: "forest", run: (lt, t) => { oldm(t, "closed"); bh([-1.2, 0, 1.4, 1.3, 1.0], "pull1", "wow", t); scene.updateMatrixWorld(); tailTo(BHIMA.userData.arms[0].localToWorld(v(0, -0.78, 0))); }, c: TWO("BH", "OM", [-12, -6]) }],
  [B(6), { ...H, hook: 0 }],
  [T(6, 0.62), { set: "forest", run: (lt, t) => { bh([-1.0, 0, 1.4, 0.6, 1.0], "open", "shock", t); sit(BHIMA, 0.6); BHIMA.userData.head.rotation.z = 0.12 * Math.sin(t * 5); oldm(t, "smile"); tailGround(-0.4, 2.4); }, c: R3("BH", [-6, 4], [5.0, 4.6], 0.3, -0.4, 46) }],
  [B(7), { set: "forest", run: (lt, t) => { bh([-1.0, 0, 1.2, 1.2, 1.0], "namaste", "sad", t); oldm(t, "smile"); tailGround(-0.4, 2.4); }, c: TWO("BH", "OM", [-12, -4]) }],
  [T(7, 0.55), { set: "forest", run: (lt, t) => { const k = seg(lt, 0.15, 0.9); softGlow(OX, 2.2, OZ + 0.4, 10, Math.sin(k * Math.PI) * 0.9 + (k >= 1 ? 0.2 : 0));
      if (k < 0.5) { oldm(t, "smile"); OLDM.scale.setScalar(1 - k * 0.6); } else { put("H", [OX, 0, OZ, -1.2, lerp(0.6, 1.0, easeOut(seg(lt, 0.45, 1.3)))]); setPose(HANUMAN, "bless", t); face("H", "smile", t); }
      bh([-1.0, 0, 1.2, 1.2, 1.0], "namaste", "wow", t); }, c: TWO("BH", [OX, 2.2, OZ], [-12, -6], 0.5, -0.2) }],
  [B(8), { set: "forest", run: (lt, t) => { bh([-1.3, 0, 0.6, 1.25, 1.0], "gadaUp", "grin", t, true); put("H", [1.3, 0, 0.6, -1.25, 1.0]); setPose(HANUMAN, "gadaUp", t); face("H", "grin", t); }, c: TWO("BH", "H", [-4, 4], 0.4, -0.5) }],
  [T(8, 0.55), { set: "forest", run: (lt, t) => { put("H", [1.3, 0, 0.6, -1.0, 1.0]); setPose(HANUMAN, "bless", t); face("H", "smile", t); bh([-1.3, 0, 0.6, 1.25, 1.0], "namaste", "smile", t); }, c: R3("H", [-40, -30], [4.4, 4.0], 0.2, -0.3, 44) }],
  [B(9), { set: "forest", run: (lt, t) => { bh([-1.3, 0, 0.6, 1.25, 1.0], "namaste", "smile", t); put("H", [1.3, 0, 0.6, -1.25, 1.0]); setPose(HANUMAN, "bless", t); face("H", "smile", t); softGlow(1.3, 2.4, 0.4, 7, 0.25); }, c: TWO("BH", "H", [6, -4]) }],
  [TL.duration - 1.6, H]]; },
 hits: () => [0.02, B(3), B(6), T(6, 0.62), T(7, 0.55) + 0.35] },

// 2. Makardhwaj ---------------------------------------------------------------------------------------------
2: { hook: ["हनुमान जी का बेटा?", "और वो भी दुश्मन! 😱"], speak: { 6: "MK", 7: "H" },
 shots: () => {
  const mk = (t, f = "fierce", x = 0, z = -8, ry = 0, pose = "hips") => { put("MK", [x, 0, z, ry, 1.05]); setPose(MAKAR, pose, t); face("MK", f, t); };
  const hn = (t, f, pose, x, z, ry, s = 1) => { put("H", [x, 0, z, ry, s]); setPose(HANUMAN, pose, t); face("H", f, t); HANUMAN.userData.gada.visible = pose !== "hips"; };
  const H = { set: "patala", run: (lt, t) => mk(t, "fierce", 0, -8, 0.15), c: R3("MK", [-8, -2], [5.8, 5.4], 0.0, 0.9, 46), hook: 1 };
  const fight = (lt, t) => { const k = Math.sin(t * 7) * 0.2; hn(t, "fierce", "fight", -1.3 + k, -7, 1.3); mk(t + 0.6, "fierce", 1.3 - k, -7, -1.3, "fight"); };
  return [
  [0, H],
  [B(1), { set: "sea", mood: "dusk", run: (lt, t) => { hn(t, "smile", "open", 0, -1.0, 0.25); HANUMAN.position.y = -1.3; TAILFIRE.forEach(f => f.visible = lt < 1.6); HANUMAN.userData.tailLight.intensity = lt < 1.6 ? 12 : 0; }, c: R3("H", [-26, -16], [6.0, 5.6], 0.4, -0.6, 46) }],
  [T(1, 0.55), { set: "sea", mood: "dusk", run: (lt, t) => { hn(t, "closed", "open", 0, -1.0, 0.25); HANUMAN.position.y = -1.3; }, c: R3("H", [-10, -4], [4.0, 3.7], 0.1, -0.2, 44) }],
  [B(2), { set: "sea", mood: "dusk", run: (lt, t) => { hn(t, "smile", "chin", 0, -1.0, 0.25); HANUMAN.position.y = -1.3; scene.updateMatrixWorld(); const u = seg(lt, 0.4, 2.0); DROP.visible = u < 1; DROP.position.copy(headW("H")).add(v(0.45, -0.5 - u * 3.2, 0.5)); },
    c: R3("H", [-14, -8], [4.6, 4.2], 0.0, -0.6, 44) }],
  [T(2, 0.45), { set: "deep", run: (lt, t) => { const u = seg(lt, 0, 1.4); DROP.visible = u < 0.72; DROP.position.set(0, lerp(5, -1, u), 0); FISH.visible = true; FISH.position.set(lerp(-14, -3.2, easeOut(u)), lerp(-2.5, -1.2, u), -0.5); FISH.rotation.set(0, 0, 0.1); FISH.userData.tail.rotation.y = 0.4 * Math.sin(t * 9); FISH.userData.mouth.scale.y = 0.8 + (u > 0.6 && u < 0.8 ? 1 : 0); },
    c: RAWC([0, 1, 15], [0, 0.5, 13], [-1.6, 0, 0], [-1, -0.5, 0], 50) }],
  [B(3), { set: "deep", run: (lt, t) => { const k = seg(lt, 0.3, 1.0); softGlow(0, 0, 1, 12, Math.sin(k * Math.PI) * 1.0 + (k >= 1 ? 0.2 : 0));
      if (k < 0.5) { FISH.visible = true; FISH.position.set(0, -1, -1); FISH.scale.setScalar(0.7); FISH.userData.tail.rotation.y = 0.4 * Math.sin(t * 9); } else { put("MK", [0, -2.6, 0, 0, lerp(0.7, 1.0, easeOut(seg(lt, 0.5, 1.4)))]); setPose(MAKAR, "blessBoth", t); face("MK", "grin", t); MAKAR.userData.spear.visible = false; } },
    c: RAWC([0, 0.6, 10], [0, 0.4, 9], [0, 0.0, 0], [0, -0.1, 0], 48) }],
  [B(4), { set: "patala", run: (lt, t) => { put("AH", [lerp(1.6, 0.4, lt / 3), 0, 0, -0.3, 1.0]); setPose(AHI, "blessBoth", t); face("AH", "laugh", t);
      for (const [c, dx] of [["R", -0.9], ["L", 0.5]]) { const p = put(c, [AHI.position.x + dx, 3.6 + Math.sin(t * 2 + dx) * 0.1, 0.5, 0, 0.55]); lie(p); p.userData.setFace("closed"); setPose(p, null, t); } },
    c: R3([0.4, 2.4, 0], [-16, -8], [9, 8.4], 0.6, 0.3, 48) }],
  [T(4, 0.55), { set: "patala", run: (lt, t) => { put("AH", [0, 0, 0, -0.2, 1.0]); setPose(AHI, "blessBoth", t); face("AH", "laugh", t); }, c: R3("AH", [-20, -12], [4.6, 4.2], 0.1, -0.2, 44) }],
  [B(5), { set: "patala", run: (lt, t) => { const u = seg(lt, 0, 2.2); hn(t, "fierce", u < 0.9 ? "fly" : "gadaUp", lerp(-4, -1.3, u), -7, 1.2); HANUMAN.position.y = lerp(8, 0, easeOut(u)); if (u < 0.9) HANUMAN.userData.body.rotation.x = 0.7; },
    c: R3([-1.6, 2.6, -7], [24, 16], [10, 9.4], 1.0, 0.0, 48) }],
  [T(5, 0.45), { set: "patala", run: (lt, t) => { hn(t, "wow", null, -1.4, -7, 1.25); mk(t, "fierce", 1.4, -7.2, -1.25); }, c: TWO("H", "MK", [-6, 4]) }],
  [B(6), { set: "patala", run: (lt, t) => { hn(t, "wow", null, -1.4, -7, 1.25); mk(t, "fierce", 1.4, -7.2, -1.15, "pointR"); }, c: R3("MK", [-60, -50], [4.4, 4.0], 0.1, -0.3, 44) }],
  [B(7), { set: "patala", run: (lt, t) => { hn(t, "shock", "open", -1.4, -7, 1.15); mk(t, "fierce", 1.4, -7.2, -1.25); }, c: R3("H", [50, 40], [4.2, 3.9], 0.1, -0.3, 44) }],
  [T(7, 0.38), { set: "patala", run: fight, c: TWO("H", "MK", [-8, 6], 0.5, -0.5) }],
  [T(7, 0.7), { set: "patala", run: fight, c: TWO("H", "MK", [34, 26], 0.9, -0.5) }],
  [B(8), { set: "patala", run: (lt, t) => { hn(t, "smile", "hips", -1.3, -7, 1.2); mk(t, "shock", 1.3, -7.2, -1.2, "tied"); MAKAR.userData.spear.visible = false;
      COILS.visible = true; COILS.position.copy(MAKAR.position); COILS.scale.setScalar(easeOut(seg(lt, 0, 0.6)) || 0.001); }, c: TWO("H", "MK", [-10, -2]) }],
  [T(8, 0.5), { set: "patala", run: (lt, t) => { hn(t, "smile", "fly", 0, -4, 0, 1.0); HANUMAN.position.y = lerp(0, 2, seg(lt, 0, 2)); riders(HANUMAN); }, c: R3([0, 3.0, -4], [-10, 6], [9, 8.4], 0.4, 0.3, 48) }],
  [B(9), { set: "patala", run: (lt, t) => { put("R", [-1.3, 0, -7, 1.2, 1.0]); setPose(RAMA, "bless", t); face("R", "smile", t); mk(t, "smile", 1.3, -7.2, -1.2, "namaste"); MAKAR.userData.spear.visible = false; softGlow(1.3, 3.0, -6.8, 5, 0.4 * seg(lt, 0.4, 1.2)); }, c: TWO("R", "MK", [-8, 4]) }],
  [TL.duration - 1.5, H]]; },
 hits: () => [0.02, T(2, 0.45) + 0.85, B(7), T(7, 0.38), T(7, 0.7)] },

// 3. Panchmukhi Hanuman -------------------------------------------------------------------------------------
3: { hook: ["हनुमान जी के", "5 मुख क्यों? 🔥"], speak: { 8: "AH" },
 shots: () => {
  const LAMPS = [[-3, 0.6, -2], [3, 0.6, -2], [-2.1, 0.6, 1.7], [2.1, 0.6, 1.7], [0, 1.4, -4.4]];
  const panch = (t, n = 4, f = "fierce", blow = 0) => { put("H", [0, 0, 0, 0, 1.05]); setPose(HANUMAN, blow ? "open" : "blessBoth", t); face("H", blow ? "wow" : f, t); HANUMAN.userData.gada.visible = false;
    PANCH.forEach((h, i) => { const a = clamp(n - i); h.visible = a > 0.01; h.scale.setScalar(easeOut(a) * 0.95 + 0.0001); }); softGlow(0, 3.0, -1.2, 8, 0.3); };
  const H = { set: "patala", run: (lt, t) => panch(t), c: R3("H", [-6, 6], [7.4, 7.0], 0.0, 1.0, 46), hook: 1 };
  const carry = (lt, t) => { put("AH", [lerp(1.6, 0.4, lt / 3), 0, 0, -0.3, 1.0]); setPose(AHI, "blessBoth", t); face("AH", "laugh", t);
    for (const [c, dx] of [["R", -0.9], ["L", 0.5]]) { const p = put(c, [AHI.position.x + dx, 3.6 + Math.sin(t * 2 + dx) * 0.1, 0.5, 0, 0.55]); lie(p); p.userData.setFace("closed"); setPose(p, null, t); } };
  return [
  [0, H],
  [B(1), { set: "shore", mood: "night", run: (lt, t) => { for (const [c, x] of [["R", -1.0], ["L", 0.4]]) { const p = put(c, [x, 0.3, 1.2, 0, 0.9]); lie(p); p.userData.setFace("closed"); setPose(p, null, t); }
      put("AH", [lerp(3.4, 2.0, lt / 2.4), 0, 0.2, -1.0, 1.0]); setPose(AHI, "blessBoth", t); face("AH", "grin", t); }, c: R3([0.8, 1.2, 0.8], [-16, -8], [8.6, 8.0], 2.0, -0.3, 46) }],
  [T(1, 0.5), { set: "patala", run: carry, c: R3([0.4, 2.4, 0], [-16, -8], [9, 8.4], 0.6, 0.3, 48) }],
  [B(2), { set: "patala", run: (lt, t) => { for (const [c, x] of [["R", -1.8], ["L", -0.5]]) { const p = put(c, [x, 0, -5.0, 0.5, 0.95]); sit(p); setPose(p, "tied", t); p.userData.setFace("sad"); }
      put("AH", [1.5, 0, -4.6, -1.0, 1.0]); setPose(AHI, "gadaUp", t); face("AH", "laugh", t); }, c: TWO("R", "AH", [-8, 4], 0.4, -0.6) }],
  [T(2, 0.5), { set: "patala", run: (lt, t) => { put("AH", [0, 0, 0, -0.2, 1.0]); setPose(AHI, "blessBoth", t); face("AH", "laugh", t); }, c: R3("AH", [-20, -12], [4.6, 4.2], 0.1, -0.2, 44) }],
  [B(3), { set: "patala", run: (lt, t) => { diyas(LAMPS); }, c: R3([0, 0.6, -1], [-8, 8], [11, 10.4], 8, -1.2, 48) }],
  [T(3, 0.5), { set: "patala", run: (lt, t) => { diyas(LAMPS); }, c: RAWC([0.6, 1.6, 5.4], [0.3, 1.5, 4.8], [2.1, 0.9, 1.7], [2.1, 0.9, 1.7], 42) }],
  [B(4), { set: "patala", run: (lt, t) => { diyas(LAMPS); put("H", [0, 0, 0, Math.sin(t * 1.5) * 0.6, 1.0]); setPose(HANUMAN, "chin", t); face("H", "think", t); }, c: R3([0, 1.6, 0], [-10, -4], [11, 10.4], 4, -0.8, 48) }],
  [B(5), { set: "patala", run: (lt, t) => { put("H", [0, 0, 0, 0, 1.05]); setPose(HANUMAN, "blessBoth", t); face("H", "fierce", t); HANUMAN.userData.gada.visible = false; softGlow(0, 2.6, -1.2, 9, 0.8 * seg(lt, 0.2, 1.2)); }, c: R3("H", [-6, 6], [5.0, 4.6], 0.1, -0.2, 46) }],
  [T(5, 0.5), { set: "patala", run: (lt, t) => panch(t, seg(lt, 0.1, 1.8) * 4), c: R3("H", [-4, 4], [7.6, 7.2], 0.0, 0.5, 46) }],
  [B(6), { set: "patala", run: (lt, t) => panch(t), c: R3("H", [-22, 22], [7.4, 7.2], 0.3, 0.5, 46) }],
  [B(7), { set: "patala", run: (lt, t) => { panch(t, 4, "fierce", 1); diyas(LAMPS, i => 1 - seg(lt, 0.4 + i * 0.05, 0.7 + i * 0.05)); }, c: R3([0, 1.6, -0.6], [0, 0], [11.5, 11], 5.0, -0.4, 50) }],
  [T(7, 0.45), { set: "patala", run: (lt, t) => { diyas(LAMPS, 0); }, c: RAWC([0.6, 1.6, 5.4], [0.3, 1.5, 4.8], [2.1, 0.9, 1.7], [2.1, 0.9, 1.7], 42) }],
  [B(8), { set: "patala", run: (lt, t) => { put("AH", [0, 0, 0, -0.2, 1.0]); setPose(AHI, "open", t); face("AH", "shock", t); }, c: R3("AH", [-14, -8], [4.4, 4.0], 0.1, -0.2, 44) }],
  [T(8, 0.55), { set: "patala", run: (lt, t) => { const k = easeOut(seg(lt, 0.1, 1.0)); const p = put("AH", [1.4, 0, -1, -1.1, 1.0]); p.rotation.x = -1.3 * k; p.visible = lt < 1.6; setPose(AHI, "open", t); face("AH", "shock", t); softGlow(1.4, 1, -1, 7, lt > 1.2 ? 0.6 * Math.sin(seg(lt, 1.2, 1.8) * Math.PI) : 0);
      put("H", [-1.4, 0, -1, 1.1, 1.0]); setPose(HANUMAN, "gadaUp", t); face("H", "fierce", t); }, c: R3([0, 1.8, -1], [-10, -2], [9.6, 9.0], 0.6, -0.2, 46) }],
  [B(9), { set: "shore", mood: "dawn", run: (lt, t) => { put("H", [0, 0, 0, 0, 1.05]); setPose(HANUMAN, "namaste", t); face("H", "smile", t); riders(HANUMAN); }, c: R3([0, 2.8, 0], [-14, -4], [8.4, 8.0], 0.6, 0.1, 48) }],
  [T(9, 0.5), { set: "shore", mood: "dawn", run: (lt, t) => { put("R", [0, 0, 0, 0, 1.0]); setPose(RAMA, "bless", t); face("R", "smile", t); }, c: R3("R", [-14, -6], [4.4, 4.0], 0.1, -0.3, 44) }],
  [TL.duration - 1.6, H]]; },
 hits: () => [0.02, T(2, 0.5), B(5) + 0.3, B(7) + 0.4, B(8), T(8, 0.55) + 0.5] },

// 4. Hanuman's own Ramayana --------------------------------------------------------------------------------
4: { hook: ["अपनी रामायण", "समुद्र में फेंकी? 🌊"], speak: { 4: "H", 5: "VA", 8: "H" },
 shots: () => {
  const lifting = (t, x = 0, z = 2) => { put("H", [x, 0, z, 0, 1.0]); setPose(HANUMAN, "lift", t); face("H", "grin", t); HANUMAN.userData.gada.visible = false; scene.updateMatrixWorld(); const hd = headW("H"); slab(0, hd.x, hd.y + 1.45 + Math.sin(t * 3) * 0.03, hd.z, 0, 0, 1.3, 0.35); };
  const H = { set: "hima", run: (lt, t) => lifting(t), c: R3("H", [-8, -2], [7.4, 7.0], -0.4, 1.5, 48), hook: 1 };
  const writing = (t) => { put("H", [-1.0, 0, 0, 0.9, 1.0]); sit(HANUMAN); setPose(HANUMAN, "write", t); face("H", "smile", t); HANUMAN.userData.gada.visible = false; slab(0, 0.6, 0.9, 0.5, -0.7, -0.15, 1.4, 0.3, true); slab(1, 1.6, 0.6, -0.9, -0.3, 0, 1.0, 0.2, true); };
  const rocksBy = () => { slab(0, 1.4, 0.75, 0.2, -0.5, -0.15, 1.2, 0.25); slab(1, 2.2, 0.6, -1.2, -0.2, 0, 1.0, 0.2); };
  const val = (t, f, pose = "book", x = -1.3, z = 1.2, ry = 1.2) => { put("VA", [x, 0, z, ry, 1.0]); setPose(SAGE1, pose, t); face("VA", f, t); BOOK.visible = pose === "book" || pose === "read"; };
  const hn = (t, f, pose, x = 1.3, z = 1.2, ry = -1.2) => { put("H", [x, 0, z, ry, 1.0]); setPose(HANUMAN, pose, t); face("H", f, t); HANUMAN.userData.gada.visible = false; };
  return [
  [0, H],
  [B(1), { set: "hima", run: (lt, t) => writing(t), c: R3([0.0, 1.2, 0.3], [20, 30], [7, 6.6], 1.2, -0.2, 46) }],
  [T(1, 0.55), { set: "hima", run: (lt, t) => writing(t), c: RAWC([0.1, 1.5, 3.6], [0.3, 1.4, 3.1], [0.6, 0.9, 0.5], [0.7, 0.9, 0.5], 42) }],
  [B(2), { set: "hima", run: (lt, t) => { val(t, "smile", "book", lerp(-6, -2.5, lt / 3), 1.6, 1.3); SAGE1.position.y = Math.abs(Math.sin(lt * 5)) * 0.08; }, c: R3("VA", [30, 40], [6.6, 6.2], 0.4, -0.6, 46) }],
  [B(3), { set: "hima", run: (lt, t) => { val(t, "wow", "read", -0.6, 1.4, 1.1); rocksBy(); }, c: R3([0.4, 1.4, 0.8], [-10, -2], [8.6, 8.0], 0.8, -0.2, 46) }],
  [T(3, 0.5), { set: "hima", run: (lt, t) => { val(t, "dead", "read", -0.6, 1.4, 0.8); rocksBy(); }, c: R3("VA", [40, 48], [4.2, 3.9], 0.1, -0.3, 44) }],
  [B(4), { set: "hima", run: (lt, t) => { hn(t, "normal", "namaste"); val(t, "sad", "read"); }, c: R3("H", [-55, -45], [4.4, 4.0], 0.1, -0.3, 44) }],
  [B(5), { set: "hima", run: (lt, t) => { hn(t, "sad", null); val(t, "sad", "book"); }, c: TWO("VA", "H", [-8, 2]) }],
  [T(5, 0.45), { set: "hima", run: (lt, t) => { val(t, "dead", "book"); hn(t, "sad", null); }, c: R3("VA", [55, 45], [4.2, 3.9], 0.1, -0.3, 44) }],
  [B(6), { set: "hima", run: (lt, t) => { const k = easeOut(seg(lt, 0.4, 1.6)); put("H", [0.4, 0, 1.2, -0.2, 1.0]); setPose(HANUMAN, k > 0.1 ? "lift" : null, t); face("H", "smile", t); HANUMAN.userData.gada.visible = false;
      scene.updateMatrixWorld(); const hd = headW("H"); slab(0, lerp(1.6, hd.x, k), lerp(0.75, hd.y + 1.45, k), lerp(0.4, hd.z, k), 0, 0, 1.3, 0.3); }, c: R3("H", [-14, -6], [6.6, 6.2], -0.2, 0.9, 46) }],
  [T(6, 0.55), { set: "hima", run: (lt, t) => { const x = lerp(-4, 4.5, lt / 2.6); lifting(t, x, 4); HANUMAN.rotation.y = 1.3; HANUMAN.position.y = Math.abs(Math.sin(lt * 7)) * 0.1; scene.updateMatrixWorld(); const hd = headW("H"); SLABS[0].position.set(hd.x, hd.y + 1.45, hd.z); },
    c: R3("H", [60, 50], [9, 8.4], 0.6, 0.6, 48) }],
  [B(7), { set: "hima", run: (lt, t) => { const u = seg(lt, 0.25, 2.4); put("H", [8.5, 0, 4, 1.6, 1.0]); setPose(HANUMAN, u > 0 ? "throw" : "lift", t); face("H", "grin", t); HANUMAN.userData.gada.visible = false;
      const p = v(8.5, 4.2, 4).lerp(v(24, -26, 6), u); p.y += Math.sin(u * Math.PI) * 6; slab(0, p.x, p.y, p.z, u * 4, u * 3, 1.3, 0.3); splash(24, -26, 6, seg(lt, 2.4, 3.6)); },
    c: RAWC([-3, 6, 20], [-2, 5, 19], [12, -4, 4], [15, -10, 4], 50) }],
  [T(7, 0.55), { set: "deep", run: (lt, t) => { const u = seg(lt, 0, 2.6); slab(0, 0, lerp(6, -4.6, easeOut(u)), 0, u * 0.6, u * 0.4, 1.4, 0.4 * (1 - u)); slab(1, -1.6, lerp(8, -5, easeOut(seg(lt, 0.3, 2.6))), -2, -0.4, 0.3, 1.1, 0.3); },
    c: RAWC([0, 0.5, 11], [0, -1, 10], [0, 1, 0], [0, -2, 0], 50) }],
  [B(8), { set: "hima", run: (lt, t) => { put("H", [0, 0, 1, 0, 1.0]); setPose(HANUMAN, "namaste", t); face("H", "smile", t); HANUMAN.userData.gada.visible = false; softGlow(0, 2.8, 0.2, 6, 0.3); }, c: R3("H", [-10, 0], [4.4, 4.0], 0.1, -0.4, 44) }],
  [B(9), { set: "hima", run: (lt, t) => { hn(t, "smile", "bless"); val(t, "smile", "book"); }, c: TWO("VA", "H", [8, -4]) }],
  [TL.duration - 1.6, H]]; },
 hits: () => [0.02, B(7) + 0.3, T(7, 0.55), T(3, 0.5)] },

// 5. Why Hanuman wears sindoor -----------------------------------------------------------------------------
5: { hook: ["पूरे शरीर पर", "सिंदूर क्यों? 🧡"], speak: { 2: "H", 3: "SI", 7: "R", 8: "R" },
 shots: () => {
  const hs = (t, pose = "open", f = "grin", x = 0, z = 0, ry = 0) => { put("HS", [x, 0, z, ry, 1.0]); setPose(HANS, pose, t); face("HS", f, t); HANS.userData.gada.visible = pose === "gadaUp"; };
  const H = { set: "palace", run: (lt, t) => hs(t, "open", "grin"), c: R3("HS", [-6, 0], [6.2, 5.8], 0.0, 1.0, 46), hook: 1 };
  const sita = (t, f = "smile", pose = "sindoor") => { put("SI", [1.3, 0.7, -1, -1.0, 1.0]); sit(SITA, 0.78); setPose(SITA, pose, t); face("SI", f, t); };
  const hn = (t, f, pose, x = -1.3, z = -0.6, ry = 1.1) => { put("H", [x, 0, z, ry, 1.0]); setPose(HANUMAN, pose, t); face("H", f, t); HANUMAN.userData.gada.visible = false; };
  return [
  [0, H],
  [B(1), { set: "palace", run: (lt, t) => { sita(t); hn(t, "wow", "chin"); }, c: TWO("H", "SI", [-10, -2], 0.5, -0.5) }],
  [T(1, 0.5), { set: "palace", run: (lt, t) => sita(t), c: R3("SI", [-30, -20], [4.4, 4.1], 0.1, -0.3, 44) }],
  [B(2), { set: "palace", run: (lt, t) => { hn(t, "wow", "namaste"); sita(t, "smile", null); }, c: R3("H", [50, 40], [4.4, 4.0], 0.1, -0.3, 44) }],
  [B(3), { set: "palace", run: (lt, t) => { sita(t, "smile", null); hn(t, "smile", "namaste"); }, c: R3("SI", [-60, -50], [3.8, 3.5], 0.1, -0.2, 42) }],
  [T(3, 0.55), { set: "palace", run: (lt, t) => { sita(t, "smile", null); hn(t, "smile", "namaste"); }, c: TWO("H", "SI", [-8, 0]) }],
  [B(4), { set: "palace", run: (lt, t) => { hn(t, lt > 1.4 ? "grin" : "think", "chin", 0, 1, 0.2); }, c: R3("H", [-14, -8], [4.4, 4.0], 0.1, -0.3, 44) }],
  [T(4, 0.55), { set: "palace", run: (lt, t) => { hn(t, "grin", "pot", 0, 1, 0.1); POT.visible = true; }, c: R3("H", [-8, 0], [5.6, 5.2], 0.0, -0.6, 46) }],
  [B(5), { set: "palace", run: (lt, t) => { const k = seg(lt, 0.25, 0.7); softGlow(0, 2.2, 1.6, 11, Math.sin(k * Math.PI) * 0.9);
      if (k < 0.5) { hn(t, "grin", "pot", 0, 1, 0); POT.visible = true; } else hs(t, "open", "grin", 0, 1); }, c: R3([0, 2.0, 1], [-6, 6], [7.0, 6.6], 0.2, 0.0, 46) }],
  [T(5, 0.45), { set: "palace", run: (lt, t) => { hs(t, "gadaUp", "grin", 0, lerp(8, 2, lt / 2.4)); HANS.position.y = Math.abs(Math.sin(lt * 6)) * 0.1; }, c: R3("HS", [10, -10], [8, 7.6], 0.4, -0.6, 48) }],
  [B(6), { set: "palace", run: (lt, t) => { hs(t, "open", "grin", 0, 0); for (const [c, x, ry] of [["V1", -2.0, 0.6], ["V2", 2.0, -0.6]]) { put(c, [x, 0, 0.9, ry, 0.85]); setPose(PEO[c], "laugh", t + x); PEO[c].userData.setFace("grin"); } },
    c: TWO("V1", "V2", [-4, 4], 0.6, -0.5) }],
  [T(6, 0.5), { set: "palace", run: (lt, t) => { put("R", [0, 0, -2, 0, 1.0]); setPose(RAMA, null, t); face("R", "closed", t); }, c: R3("R", [-10, -4], [4.0, 3.7], 0.1, -0.2, 42) }],
  [B(7), { set: "palace", run: (lt, t) => { put("R", [1.3, 0, -1.6, -1.2, 1.0]); setPose(RAMA, "bless", t); face("R", "smile", t); hs(t, "namaste", "smile", -1.3, -1.4, 1.2); }, c: TWO("HS", "R", [-8, 2]) }],
  [B(8), { set: "palace", run: (lt, t) => { put("R", [1.3, 0, -1.6, -1.1, 1.0]); setPose(RAMA, "bless", t); face("R", "smile", t); hs(t, "namaste", "smile", -1.3, -1.4, 1.2); softGlow(-1.3, 2.4, -1.2, 7, 0.4 * seg(lt, 0.3, 1.2)); }, c: R3("R", [-55, -45], [4.4, 4.0], 0.1, -0.3, 44) }],
  [T(8, 0.55), { set: "palace", run: (lt, t) => { hs(t, "gadaUp", "smile", 0, -3); diyas([[-1.6, 0.25, -2.4], [1.6, 0.25, -2.4], [-1.0, 0.25, -1.4], [1.0, 0.25, -1.4]], 0.7, 0.9); }, c: R3([0, 1.8, -2.8], [-10, 4], [8.0, 7.6], 1.6, -0.2, 46) }],
  [B(9), { set: "palace", run: (lt, t) => { hs(t, "blessBoth", "smile", 0, -1); softGlow(0, 2.4, -1.8, 8, 0.3); }, c: R3("HS", [-8, 8], [5.0, 4.6], 0.1, -0.4, 44) }],
  [TL.duration - 1.5, H]]; },
 hits: () => [0.02, B(5) + 0.3, B(6), T(4, 0.55)] },
};
const CFG = STORIES[ST];
SEA.userData.eyes.visible = false; SEA.userData.ring.visible = false;

// ------------------------------------------------------------------ timeline
let SHOTS3 = [], CHUNKS = [], HITS = [];
const VO = "voiceover/hanuman-stories/s" + ST;
const READY_TL = Promise.all([fetch(VO + "-timeline.json").then(r => r.json()), fetch(VO + "-env.json").then(r => r.json())]).then(([d, e]) => {
  TL = d; ENV = e; window.DURATION = Math.round((d.duration + 0.8) * 10) / 10;
  for (const p of d.paras) for (const s of p.subs) { const w = s.text.split(" ").map(x => x.replace(/["]/g, "")), tm = s.words;
    for (let i = 0; i < w.length; i += 3) { let n = Math.min(3, w.length - i); if (w.length - i === 4) n = 2; CHUNKS.push({ words: w.slice(i, i + n), times: tm.slice(i, i + n), start: tm[i], end: i + n < tm.length ? tm[i + n] : s.end + 0.25 }); } }
  for (let i = 1; i < CHUNKS.length; i++) if (CHUNKS[i - 1].end > CHUNKS[i].start) CHUNKS[i - 1].end = CHUNKS[i].start;
  SHOTS3 = CFG.shots().map(([a, x]) => ({ t0: a, x })); SHOTS3.forEach((s, i) => s.t1 = i + 1 < SHOTS3.length ? SHOTS3[i + 1].t0 : window.DURATION);
  HITS = CFG.hits();
  for (const [pi, who] of Object.entries(CFG.speak)) { const p = PA(+pi); const W = []; for (const s of p.subs) s.text.split(" ").forEach((w, i) => W.push({ w, t: s.words[i], end: i + 1 < s.words.length ? s.words[i + 1] : s.end }));
    let a = null; for (const x of W) { const q = (x.w.match(/"/g) || []).length; if (!q) continue; if (a == null) { a = x.t; if (q >= 2) { SPEAK.push([who, a, x.end]); a = null; } } else { SPEAK.push([who, a, x.end]); a = null; } }
    if (a != null) SPEAK.push([who, a, p.end]); }
  document.querySelector("#hook .q1").textContent = CFG.hook[0]; document.querySelector("#hook .q2").textContent = CFG.hook[1];
  window.SHOTS = SHOTS3.map(s => [s.t0]); window.SFX = { cuts: SHOTS3.map(s => s.t0).filter(a => a > 0), hits: HITS };
});

// ------------------------------------------------------------------ overlays: captions keep off faces
const capEl = document.getElementById("cap"), hookEl = document.getElementById("hook"), hookBg = document.getElementById("hookbg"), flashEl = document.getElementById("flash");
let lastCap = null, FACEBOX = [];
function faceBoxes() { FACEBOX = []; for (const p of Object.values(PEO)) { if (!p.visible) continue; let vis = true; for (let o = p.parent; o; o = o.parent) if (o.visible === false) vis = false; if (!vis) continue;
  const c = p.userData.head.getWorldPosition(new THREE.Vector3()), s = p.scale.x * 0.68;
  const a = c.clone().project(camera); if (a.z > 1) continue; const up = c.clone().add(camera.up.clone().multiplyScalar(s)).project(camera);
  const x = (a.x + 1) / 2 * 540, y = (1 - a.y) / 2 * 960, r = Math.abs((1 - up.y) / 2 * 960 - y); FACEBOX.push([x - r, y - r, x + r, y + r * 1.15]); }
  for (const h of PANCH) { if (!h.visible) continue; const c = h.getWorldPosition(new THREE.Vector3()), a = c.clone().project(camera), up = c.clone().add(camera.up.clone().multiplyScalar(0.55 * HANUMAN.scale.x)).project(camera);
    const x = (a.x + 1) / 2 * 540, y = (1 - a.y) / 2 * 960, r = Math.abs((1 - up.y) / 2 * 960 - y); FACEBOX.push([x - r, y - r, x + r, y + r]); } }
const overlap = b => FACEBOX.reduce((a, f) => a + Math.max(0, Math.min(b[2], f[2]) - Math.max(b[0], f[0])) * Math.max(0, Math.min(b[3], f[3]) - Math.max(b[1], f[1])), 0);
const hitsFace = b => FACEBOX.some(f => b[0] < f[2] && b[2] > f[0] && b[1] < f[3] && b[3] > f[1]);
function caption(t) {
  const c = CHUNKS.find(x => t >= x.start - 0.05 && t < x.end);
  if (c !== lastCap) { capEl.innerHTML = c ? c.words.map(w => `<span>${w}</span>`).join(" ") : ""; capEl.style.display = c ? "block" : "none"; lastCap = c; capEl._y = null; }
  if (!c) return; capEl.querySelectorAll("span").forEach((e, i) => e.className = t >= c.times[i] - 0.02 && (i + 1 >= c.times.length || t < c.times[i + 1]) ? "on" : "");
  const w = capEl.offsetWidth, box = y => [270 - w / 2, y - 6, 270 + w / 2, y + 50];
  if (capEl._y == null || hitsFace(box(capEl._y))) { const cands = [612, 700, 520, 780, 430, 850]; capEl._y = cands.find(y => !hitsFace(box(y))) ?? cands.reduce((best, y) => overlap(box(y)) < overlap(box(best)) ? y : best, 612); capEl.style.top = capEl._y + "px"; }
}

// ------------------------------------------------------------------ render
let curSet3 = null;
async function render(t) {
  await READY_TL;
  const S = SHOTS3.find(s => t < s.t1) || SHOTS3[SHOTS3.length - 1], { t0, t1, x } = S, lt = t - t0, k = ease(seg(t, t0, t1));
  if (curSet3 !== x.set) { for (const [n, s] of Object.entries(SETS)) s.group.visible = n === x.set; curSet3 = x.set; }
  applyMood(x.mood || SETS[x.set].mood);
  for (const p of Object.values(PEO)) { p.visible = false; p.rotation.set(0, 0, 0); p.scale.setScalar(1); }
  for (const p of Object.values(PROPS3)) p.visible = false;
  PANCH.forEach(h => h.visible = false); POT.visible = BOOK.visible = false; MAKAR.userData.spear.visible = true; HANUMAN.userData.gada.visible = true;
  TAILFIRE.forEach(f => f.visible = false); HANUMAN.userData.tailLight.intensity = 0; aura.visible = sparkH.visible = false;
  for (const p of Object.values(PEO)) { setPose(p, null, t); p.userData.body.scale.x = 1 + 0.012 * Math.sin(t * 2.4 + p.id); }
  x.run(lt, t, k);
  for (const p of Object.values(PEO)) { if (!p.visible) continue; p.userData.body.scale.x = 1 + 0.012 * Math.sin(t * 2.4 + p.id); if (p.userData.tail) { p.userData.tail.rotation.z = 0.08 * Math.sin(t * 2.2); p.userData.tail.rotation.x = 0.05 * Math.sin(t * 1.7); } }
  SEAS.forEach(s => s.material.map.offset.set(t * 0.02, -t * 0.03));
  if (x.set === "deep") { DEEP.userData.weeds.forEach((w, i) => w.rotation.z = 0.15 * Math.sin(t * 1.5 + i)); BUB.visible = true; const a = BUB.geometry.attributes.position; for (let i = 0; i < 60; i++) { const q = (t * 0.15 + i / 60) % 1; a.setXYZ(i, -10 + (i * 7.3) % 20 + Math.sin(t + i) * 0.3, -6 + q * 16, -6 + (i * 3.1) % 10); } a.needsUpdate = true; }
  FLAMES.forEach((f, i) => f.scale.set(f.scale.x, f.scale.x * (1 + 0.14 * Math.sin(t * 13 + i * 2.3) + 0.08 * Math.sin(t * 23 + i)), f.scale.z));
  // camera: a short punch-in at every cut, a shake on hits
  scene.updateMatrixWorld();
  let [cp, lp, fov] = camRig(typeof x.c === "function" ? x.c() : x.c, k);
  if (!x.hook) { const punch = 1 - easeOut(seg(lt, 0, 0.45)); cp.lerp(lp, -0.08 * punch); }
  const hit = HITS.find(a => t >= a && t < a + 0.45), sh = hit != null ? 0.06 * (1 - (t - hit) / 0.45) : 0;
  cp.add(shake(t, sh + 0.003));
  camera.fov = fov; camera.updateProjectionMatrix(); camera.position.copy(cp); camera.lookAt(lp); camera.updateMatrixWorld();
  sky.position.copy(camera.position); BILL.forEach(b => b.quaternion.copy(camera.quaternion));
  key.target.position.copy(lp); key.position.copy(lp).add(v(14, 22, 16));
  halo.visible = haloGlow.visible = spark.visible = kLight.visible = false;
  // overlays
  faceBoxes(); caption(t);
  const hk = 1 - seg(t, 3.9, 4.25); hookEl.style.opacity = hk; hookBg.style.opacity = hk; hookEl.querySelector("i").style.left = (((t * 0.8) % 1.6) * 260 - 60).toFixed(0) + "px";
  hookEl.querySelector(".q2").style.filter = `brightness(${(1 + 0.12 * Math.sin(t * 4)).toFixed(3)})`;
  const endHook = t > TL.duration - 1.0; if (endHook) { const e = seg(t, TL.duration - 1.0, TL.duration - 0.6); hookEl.style.opacity = e; hookBg.style.opacity = e; }
  flashEl.style.opacity = Math.max(0, ...HITS.map(a => t >= a && a > 0.1 ? 0.3 * (1 - seg(t, a, a + 0.22)) : 0)).toFixed(3);
  renderer.render(scene, camera);
}
window.render = render;
if (new URLSearchParams(location.search).has("clean")) { const st = document.createElement("style"); st.textContent = ".ov{display:none!important}"; document.head.appendChild(st); }
window.READY = Promise.all([document.fonts.load("800 50px 'Baloo 2'"), READY_TL]).then(() => document.fonts.ready);
window.DBG = { PEO, camera, FACEBOX: () => FACEBOX, SHOTS3: () => SHOTS3 };

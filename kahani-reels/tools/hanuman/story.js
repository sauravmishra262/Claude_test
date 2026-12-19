// ================================================================== Hanuman: Journey to Lanka (3 parts). Spliced into hanuman-lanka.html by tools/hanuman/build.py
const PART = +(new URLSearchParams(location.search).get("part") || 1);
const plainFaces = { normal: { mouth: "flat" }, smile: { mouth: "smile" }, sad: { brow: "sad", mouth: "sad" }, angry: { brow: "angry", mouth: "open" }, wow: { mouth: "open" }, closed: { eyes: "closed", mouth: "smile" }, talk: { mouth: "open" },
  cry: { eyes: "closed", brow: "sad", mouth: "sad" }, shock: { brow: "sad", mouth: "open" }, grin: { mouth: "grin" }, fierce: { brow: "angry", mouth: "grin" }, roar: { brow: "angry", mouth: "open" }, think: { brow: "sad", mouth: "flat" }, laugh: { brow: "angry", mouth: "grin" } };
const plain = o => person({ kind: "plain", faceBase: {}, faces: plainFaces, skin: 0xd89a6a, skinCss: "#d89a6a", ...o });
const gold = 0xffc83a;
function crown(p, h = 0.66, col = gold, gem = 0xd8262e) {   // tall gold mukut with gems
  const tex = canvasTex(512, 128, (c, w, hh) => { c.fillStyle = "#ffc83a"; c.fillRect(0, 0, w, hh); c.fillStyle = "#c8901a"; for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 4, hh); c.fillStyle = "#" + gem.toString(16).padStart(6, "0"); for (let x = 16; x < w; x += 64) { c.beginPath(); c.arc(x, 64, 13, 0, 7); c.fill(); } c.fillStyle = "#2ab84a"; c.fillRect(0, 104, w, 10); c.fillRect(0, 14, w, 8); });
  const pts = [[0.6, 0], [0.64, 0.06], [0.58, 0.2], [0.46, 0.38], [0.3, 0.52], [0.14, 0.6], [0, 0.63]].map(([r, y]) => new THREE.Vector2(r, y * h / 0.63));
  const g = new THREE.Group(); g.add(mesh(new THREE.LatheGeometry(pts, 40), new THREE.MeshToonMaterial({ map: tex, gradientMap: ramp }), 0.03));
  const tip = mesh(new THREE.SphereGeometry(0.11, 12, 10), gemM(gem), 0.01); tip.position.y = h + 0.06; g.add(tip);
  g.position.y = 0.62 * 0.32; p.userData.head.add(g); return g;
}
function monkeyEars(p, skin, inner = 0xffd8a8, s = 1) {
  for (const k of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.2 * s, 16, 12), toon(skin), 0.015); e.scale.set(0.55, 1, 1); e.position.set(k * 0.64, 0.02, -0.02); p.userData.head.add(e);
    const i = new THREE.Mesh(new THREE.SphereGeometry(0.13 * s, 12, 10), toon(inner)); i.scale.set(0.3, 1, 1); i.position.set(k * 0.71, 0.02, 0.0); p.userData.head.add(i); }
}
function tail(p, skin, scale = 1) {   // an S-curve tail that curls up behind the back
  const pts = [[0, 0.55, -0.42], [0.3, 0.4, -0.9], [0.8, 0.7, -1.2], [1.1, 1.5, -1.1], [1.15, 2.3, -0.8], [0.95, 2.8, -0.45], [0.7, 2.75, -0.2]].map(([x, y, z]) => v(x * scale, y * scale, z * scale));
  const curve = new THREE.CatmullRomCurve3(pts); const g = new THREE.Group();
  g.add(mesh(new THREE.TubeGeometry(curve, 48, 0.085 * scale, 10), toon(skin), 0.015));
  const tuft = mesh(new THREE.SphereGeometry(0.16 * scale, 12, 10), toon(skin), 0.012); tuft.position.copy(pts.at(-1)); g.add(tuft);
  g.userData.curve = curve; p.userData.body.add(g); p.userData.tail = g; return g;
}
function gada() {   // golden mace: handle along +y from the grip, ribbed head on top
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.3, 10).translate(0, 0.45, 0), toon(0xc8901a), 0.012));
  g.add(mesh(new THREE.SphereGeometry(0.1, 10, 8).translate(0, -0.22, 0), toon(gold), 0.01));
  const hd = mesh(new THREE.SphereGeometry(0.42, 24, 18).translate(0, 1.35, 0), toon(gold, { emissive: 0x8a5a10, emissiveIntensity: 0.25 }), 0.025); hd.scale.y = 1.15; g.add(hd);
  for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.43 - Math.abs(i - 1) * 0.12, 0.035, 8, 28), toon(0xd8262e)); r.rotation.x = Math.PI / 2; r.position.y = 1.2 + i * 0.25; g.add(r); }
  g.add(mesh(new THREE.ConeGeometry(0.1, 0.35, 10).translate(0, 1.95, 0), toon(gold), 0.01));
  return shadowy(g);
}
const HSKIN = 0xe8682a, HSKIN_CSS = "#e8682a", MUZ = "#ffd2a0";
function makeHanuman(child = false) {
  const p = plain({ skin: HSKIN, skinCss: HSKIN_CSS, hair: 0xb8401a, dhoti: "#d8262e", trim: "#ffc83a", sash: "#ffd84a", faceBase: { muzzle: MUZ, iris: "#2a1408" } });
  monkeyEars(p, HSKIN); tail(p, HSKIN, child ? 1 : 1.3);
  if (!child) { crown(p); const gd = gada(); gd.position.set(-0.05, -0.92, 0.1); gd.rotation.set(0.1, 0, 0.42); p.userData.arms[0].add(gd); p.userData.gada = gd;
    const mala = new THREE.Group(); for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI; const b = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), toon(i % 2 ? 0xffd84a : 0xd8262e)); b.position.set(Math.cos(a) * 0.42, 1.68 - Math.sin(a) * 0.62, 0.53 - Math.sin(a) * 0.02); mala.add(b); } p.userData.body.add(mala); }
  else { const tuft = mesh(new THREE.SphereGeometry(0.16, 12, 10), toon(0xb8401a), 0.01); tuft.position.set(0, 0.66, 0.1); p.userData.head.add(tuft); }
  return p;
}
const HANUMAN = makeHanuman(), BABY = makeHanuman(true);
// power aura: a warm glow + rising sparks behind Hanuman
const aura = new THREE.Group(); { const a1 = glow(GLOW_O, 9, 0xffd080, 0.75); a1.position.y = 1.8; a1.renderOrder = -1; bill(a1); aura.add(a1); const a2 = glow(GLOW_W, 5, 0xfff0c0, 0.6); a2.position.y = 2.2; bill(a2); aura.add(a2); aura.visible = false; scene.add(aura); }
const sparkHN = 90, sparkH = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(sparkHN * 3), 3)),
  new THREE.PointsMaterial({ size: 0.2, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: GLOW_W, color: 0xffd060, fog: false })); sparkH.frustumCulled = false; scene.add(sparkH);
// tail fire
const TAILFIRE = []; { const c = HANUMAN.userData.tail.userData.curve; for (let i = 0; i < 9; i++) { const f = flame(0.5 + (i / 9) * 0.5); const u = 0.25 + i * 0.09; f.position.copy(c.getPoint(Math.min(1, u))); f.scale.setScalar(0.5); HANUMAN.userData.tail.add(f); TAILFIRE.push(f); f.visible = false; }
  const fg = bill(glow(GLOW_O, 2.2, 0xffffff, 0.55)); fg.position.copy(c.getPoint(0.8)); HANUMAN.userData.tail.add(fg); TAILFIRE.push(fg); fg.visible = false;
  const pl = new THREE.PointLight(0xff8a30, 0, 9, 1.4); pl.position.copy(c.getPoint(0.8)); HANUMAN.userData.tail.add(pl); HANUMAN.userData.tailLight = pl; }

const JAMBAVAN = plain({ skin: 0x5a4038, skinCss: "#5a4038", hair: 0x2a1e1e, beard: 0xf4f0ea, dhoti: "#c8702a", trim: "#ffd84a", sash: "#ffd84a", faceBase: { muzzle: "#c8a890", iris: "#2a1408" }, h: 1.85 });
for (const k of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.2, 14, 10), toon(0x3a2a2a), 0.012); e.position.set(k * 0.45, 0.52, -0.05); JAMBAVAN.userData.head.add(e); }
{ const st = mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.9, 8).translate(0, 1.45, 0), toon(0x8a5a2a), 0.01); st.position.set(0.85, 0, 0.35); JAMBAVAN.add(st); }
const vanara = (skin, css, dh) => { const p = plain({ skin, skinCss: css, hair: 0x6a3a1a, dhoti: dh, trim: "#ffd84a", faceBase: { muzzle: "#f0c898", iris: "#2a1408" } }); monkeyEars(p, skin); tail(p, skin, 0.85); return p; };
const VAN1 = vanara(0xa86a3a, "#a86a3a", "#2a8ad8"), VAN2 = vanara(0xb8783a, "#b8783a", "#3ab05a"), VAN3 = vanara(0x9a5a30, "#9a5a30", "#ffb02a");
const sage = (dh) => { const p = plain({ skin: 0xe0a878, skinCss: "#e0a878", hair: 0xf4f4f4, beard: 0xfafafa, dhoti: dh, shirt: dh, trim: "#d8262e", h: 1.8 }); const bun = mesh(new THREE.SphereGeometry(0.28, 14, 10), toon(0xf4f4f4), 0.012); bun.position.set(0, 0.7, -0.05); p.userData.head.add(bun); return p; };
const SAGE1 = sage("#ff9a3a"), SAGE2 = sage("#ffd84a");
const SITA = person({ kind: "plain", faceBase: { lashes: true }, faces: plainFaces, skin: 0xf0b088, skinCss: "#f0b088", shirt: "#ff7a2a", dhoti: "#ffd84a", trim: "#d8262e", sash: "#d8262e", hair: 0x1c1018 });
{ const h = SITA.userData.head; const pl = mesh(new THREE.CapsuleGeometry(0.17, 1.4, 6, 10), toon(0x1c1018), 0.015); pl.position.set(0, -1.0, -0.5); pl.rotation.x = 0.12; h.add(pl);
  const bindi = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), new THREE.MeshBasicMaterial({ color: 0xd8162e })); bindi.position.set(0, 0.2, 0.615); h.add(bindi);
  const top = mesh(new THREE.SphereGeometry(0.66, 32, 16, 0, Math.PI * 2, 0, 0.95), toon(0x1c1018), 0.015); top.rotation.x = -0.25; h.add(top);
  const sindoor = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.3), new THREE.MeshBasicMaterial({ color: 0xe8162e })); sindoor.position.set(0, 0.64, 0.16); sindoor.rotation.x = -0.5; h.add(sindoor);
  [0, 1, 2].forEach(i => { const f = mesh(new THREE.SphereGeometry(0.1, 10, 8), toon(i === 1 ? 0xffffff : 0xff6a9a), 0.006); f.position.set(0.38 + i * 0.06, 0.32 - i * 0.12, -0.42); h.add(f); }); }
const stears = [0, 1].map(() => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0x9ad8ff })); d.scale.y = 1.4; SITA.userData.head.add(d); d.visible = false; return d; });
const RAMA = plain({ skin: 0x3a78d8, skinCss: "#3a78d8", dhoti: "#ffc21a", trim: "#d8262e", sash: "#ffd84a", faceBase: { iris: "#2a1a10", lashes: true } }); crown(RAMA, 0.72);
{ const b = new THREE.Group(); const curve = new THREE.QuadraticBezierCurve3(v(0, 1.1, 0), v(0, 0, 0.55), v(0, -1.1, 0)); b.add(mesh(new THREE.TubeGeometry(curve, 24, 0.045, 8), toon(0x8a4a1a), 0.015)); b.add(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.2, 4), new THREE.MeshBasicMaterial({ color: 0xfff0d0 }))); b.position.set(-0.75, 1.25, 0.2); RAMA.add(b); }
const RAVANA = plain({ skin: 0x5a6aa8, skinCss: "#5a6aa8", hair: 0x101018, shirt: "#2a1238", dhoti: "#8a0a2a", trim: "#ffc83a", sash: "#ffc83a", faceBase: { mustache: true, iris: "#ffd84a" }, h: 1.9 });
crown(RAVANA, 0.8, gold, 0x2ab84a);
const RAV_HEADS = []; { const H0 = RAVANA.userData.head; const faceMesh = H0.children.find(m => m.isMesh && m.material && m.material.map && m.material.transparent);
  for (let i = 0; i < 9; i++) { const side = i < 4 ? -1 : 1, n = i < 4 ? i + 1 : i - 3; const c = H0.clone(); c.position.set(side * (0.95 * n + 0.15), H0.position.y - 0.12 * n, -0.25 - 0.18 * n); c.scale.setScalar(0.92 - n * 0.06); c.rotation.y = side * 0.12 * n;
    RAVANA.userData.body.add(c); c.traverse(m => { if (m.isMesh && m.material === faceMesh.material) RAV_HEADS.push(m); }); }
  const set0 = RAVANA.userData.setFace; RAVANA.userData.setFace = k => { set0(k); RAV_HEADS.forEach(m => m.material = faceMesh.material); }; }
const guard = (skin, sh) => { const p = plain({ skin, skinCss: "#" + skin.toString(16), horns: true, shirt: sh, dhoti: "#2a1a2a", trim: "#ff3a1a", hair: 0x1a0a0a });
  const sp = new THREE.Group(); sp.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.2, 6).translate(0, 1.6, 0), toon(0x5a3a2a), 0.008)); sp.add(mesh(new THREE.ConeGeometry(0.12, 0.45, 8).translate(0, 3.3, 0), toon(0xd8d8e8), 0.008)); sp.position.set(-0.75, 0, 0.35); p.add(sp); return p; };
const GUARD1 = guard(0x3a8a5a, "#2a1a3a"), GUARD2 = guard(0xc83a3a, "#3a1a1a"), GUARD3 = guard(0x7a3ab8, "#2a1a2a");
pose(HANUMAN, "gadaUp", 0);
const GHOST = HANUMAN.clone(true); HANUMAN.userData.arms.forEach(a => a.rotation.set(0, 0, 0));
{ const gm = new THREE.MeshBasicMaterial({ color: 0xffb040, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  GHOST.traverse(m => { if (!m.isMesh && !m.isPoints) return; if (m.material === inkMat || m.isPoints || m.isLight) { m.visible = false; return; } m.material = gm; });
  GHOST.traverse(m => { if (m.isPointLight) m.intensity = 0; }); GHOST.visible = false; scene.add(GHOST); GHOST.userData.mat = gm; }
const PEOPLE = { H: HANUMAN, HB: BABY, J: JAMBAVAN, V1: VAN1, V2: VAN2, V3: VAN3, S1: SAGE1, S2: SAGE2, SI: SITA, R: RAMA, RV: RAVANA, G1: GUARD1, G2: GUARD2, G3: GUARD3 };
Object.values(PEOPLE).forEach(p => { if (p.parent) p.parent.remove(p); p.visible = false; scene.add(shadowy(p)); });
[KRISHNA, ARJUN].forEach(p => p.visible = false); chariot.visible = false;

// ---------------------------------------------------------------- Surasa: a giant crowned sea serpent with a jaw that opens
const SURASA = new THREE.Group();
{ const sk = 0x2aa86a, belly = 0xffe08a;
  const neck = new THREE.CatmullRomCurve3([v(0, -6, -5), v(0, 0, -3.4), v(0, 5, -1.6), v(0, 9, -0.2), v(0, 11.6, 0.6)]);
  const nt = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#2aa86a'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { c.fillStyle = '#1a7a4a'; c.fillRect(x, 0, 22, h); } c.fillStyle = '#ffe08a'; c.fillRect(0, h * 0.62, w, h * 0.22); }); nt.wrapS = THREE.RepeatWrapping; nt.repeat.set(3, 1);
  SURASA.add(mesh(new THREE.TubeGeometry(neck, 40, 1.45, 18), new THREE.MeshToonMaterial({ map: nt, gradientMap: ramp }), 0.06));
  for (let i = 0; i < 8; i++) { const f = mesh(new THREE.ConeGeometry(0.4, 1.0, 8), toon(0xff5a8a), 0.02); const p = neck.getPoint(0.3 + i * 0.09); f.position.copy(p).add(v(0, 0, -1.4)); f.rotation.x = -0.9; SURASA.add(f); }
  const head = new THREE.Group(); head.position.set(0, 12.6, 0.8); SURASA.add(head); SURASA.userData.head = head;
  const top = mesh(new THREE.SphereGeometry(2.4, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2), toon(sk), 0.06); top.scale.set(1, 0.8, 1.35); head.add(top);
  const upperIn = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32).rotateX(Math.PI / 2), toon(0x8a0a2a, { side: THREE.DoubleSide })); upperIn.scale.set(1, 1, 1.35); upperIn.position.y = -0.01; head.add(upperIn);
  const jaw = new THREE.Group(); head.add(jaw); SURASA.userData.jaw = jaw;
  const bot = mesh(new THREE.SphereGeometry(2.3, 32, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon(belly), 0.06); bot.scale.set(0.96, 0.55, 1.3); jaw.add(bot);
  const lowerIn = new THREE.Mesh(new THREE.CircleGeometry(2.3, 32).rotateX(-Math.PI / 2), toon(0xb01a3a, { side: THREE.DoubleSide })); lowerIn.scale.set(0.96, 1, 1.3); lowerIn.position.y = 0.01; jaw.add(lowerIn);
  const tongue = mesh(new THREE.CapsuleGeometry(0.35, 1.6, 6, 10).rotateX(Math.PI / 2), toon(0xff4a7a), 0.01); tongue.scale.y = 0.4; tongue.position.set(0, 0.15, 0.8); jaw.add(tongue);
  for (const s of [-1, 1]) { const f = mesh(new THREE.ConeGeometry(0.22, 0.9, 8), toon(0xfffaf0), 0.012); f.rotation.x = Math.PI; f.position.set(s * 1.0, -0.4, 2.6); head.add(f);
    const f2 = mesh(new THREE.ConeGeometry(0.18, 0.6, 8), toon(0xfffaf0), 0.01); f2.position.set(s * 0.9, 0.3, 2.5); jaw.add(f2);
    const eye = new THREE.Group(); eye.position.set(s * 1.25, 1.35, 2.05); head.add(eye);
    eye.add(mesh(new THREE.SphereGeometry(0.62, 18, 14), toon(0xfff8d8, { emissive: 0xfff0a0, emissiveIntensity: 0.3 }), 0.03));
    const pu = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 10), new THREE.MeshBasicMaterial({ color: 0x1a0a10 })); pu.scale.set(0.45, 1.1, 0.5); pu.position.set(0, 0, 0.42); eye.add(pu);
    const brow = mesh(new THREE.BoxGeometry(1.3, 0.24, 0.3), toon(0x1a5a3a), 0.015); brow.position.set(s * 0.1, 0.72, 0.15); brow.rotation.z = s * 0.35; eye.add(brow); SURASA.userData["brow" + s] = brow; }
  const cr = new THREE.Group(); for (let i = 0; i < 5; i++) { const sp = mesh(new THREE.ConeGeometry(0.3, 1.3 - Math.abs(i - 2) * 0.25, 8), toon(gold), 0.015); sp.position.set((i - 2) * 0.7, 2.2 - Math.abs(i - 2) * 0.2, -0.2); sp.rotation.z = -(i - 2) * 0.25; cr.add(sp); }
  cr.add(mesh(new THREE.TorusGeometry(1.7, 0.18, 8, 30, Math.PI).translate(0, 1.5, -0.2), toon(gold), 0.015)); head.add(cr);
  const mg = bill(glow(GLOW_R, 6, 0xffffff, 0)); mg.position.set(0, 0, 1.2); head.add(mg); SURASA.userData.mouthGlow = mg;
  shadowy(SURASA); SURASA.visible = false; scene.add(SURASA); }

// ================================================================== moods and sets
const MOODS = {
  day:    { top: 0x3a8ae8, mid: 0x8ad0f8, low: 0xe8f8ff, sun: 1, fog: 0xc8e8f8, fn: 80, ff: 600, hs: 0xffffff, hg: 0xe0c890, hi: 1.8, kc: 0xfff4e0, ki: 2.4 },
  dusk:   { top: 0x2a2a6a, mid: 0xc85a7a, low: 0xffa84a, sun: 0.9, fog: 0xc87a7a, fn: 80, ff: 500, hs: 0xd0c0ff, hg: 0xff9060, hi: 1.5, kc: 0xffc890, ki: 2.0 },
  gold:   { top: 0xff8a3a, mid: 0xffc06a, low: 0xfff0c8, sun: 1.6, fog: 0xffd8a0, fn: 80, ff: 600, hs: 0xfff0d0, hg: 0xffb070, hi: 1.8, kc: 0xfff0c0, ki: 2.4 },
  storm:  { top: 0x10142a, mid: 0x2a3a5a, low: 0x4a5a7a, sun: 0, fog: 0x2a3448, fn: 40, ff: 260, hs: 0x9ab0ff, hg: 0x203040, hi: 1.3, kc: 0xc0d0ff, ki: 1.5 },
  night:  { top: 0x060a24, mid: 0x1a2258, low: 0x3a3a7a, sun: 0, fog: 0x1a1e48, fn: 60, ff: 400, hs: 0xa0b0ff, hg: 0x302040, hi: 1.25, kc: 0xc8d0ff, ki: 1.3 },
  fire:   { top: 0x14040c, mid: 0x5a1218, low: 0xd8501a, sun: 0, fog: 0x3a0e10, fn: 50, ff: 300, hs: 0xff9a70, hg: 0x3a0a10, hi: 0.95, kc: 0xffa060, ki: 1.1 },
  court:  { top: 0x1a0a18, mid: 0x3a1020, low: 0x6a2020, sun: 0, fog: 0x2a0c14, fn: 30, ff: 120, hs: 0xffc8a0, hg: 0x401010, hi: 1.4, kc: 0xffd0a0, ki: 1.9 },
  dawn:   { top: 0x5a8ae8, mid: 0xffb0a0, low: 0xffe0a0, sun: 1.4, fog: 0xffd0b0, fn: 80, ff: 600, hs: 0xffffff, hg: 0xffc890, hi: 1.8, kc: 0xfff0d0, ki: 2.4 },
};
let curMood = null;
function applyMood(name) {
  if (curMood === name) return; curMood = name; const m = MOODS[name];
  sky.material.uniforms.top.value.setHex(m.top); sky.material.uniforms.mid.value.setHex(m.mid); sky.material.uniforms.low.value.setHex(m.low); sky.material.uniforms.sunAmt.value = m.sun;
  scene.fog.color.setHex(m.fog); scene.fog.near = m.fn; scene.fog.far = m.ff;
  hemi.color.setHex(m.hs); hemi.groundColor.setHex(m.hg); hemi.intensity = m.hi; key.color.setHex(m.kc); key.intensity = m.ki;
}
const SETS = {};
function defSet(name, mood) { const g = new THREE.Group(); g.visible = false; scene.add(g); SETS[name] = { group: g, mood }; return g; }
function stars(g, n = 1800) { const pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = 400 + rnd() * 300, s = Math.sqrt(1 - u * u); pos.set([Math.cos(a) * s * r, Math.abs(u) * r * 0.8 + 10, Math.sin(a) * s * r], i * 3); }
  g.add(new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pos, 3)), new THREE.PointsMaterial({ color: 0xfff4e0, size: 2.0, fog: false, transparent: true, depthWrite: false }))); }
function moon(g, x, y, z, r = 14) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); g.add(m); const mg = glow(GLOW_W, r * 6, 0xc8d8ff, 0.5); mg.position.set(x, y, z - 1); mg.lookAt(0, 0, 0); g.add(mg); }
BF.visible = false;
// the sea: a big plane with a scrolling wave texture
const waveTex = canvasTex(512, 512, (c, w, h) => { c.fillStyle = "#2a8ad8"; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.strokeStyle = `rgba(255,255,255,${0.12 + rnd() * 0.25})`; c.lineWidth = 2 + rnd() * 3; const x = rnd() * w, y = rnd() * h, l = 14 + rnd() * 40; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 5, x + l, y); c.stroke(); }
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(20,70,160,${0.15 + rnd() * 0.2})`; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 50, 6 + rnd() * 10, 0, 0, 7); c.fill(); } });
waveTex.wrapS = waveTex.wrapT = THREE.RepeatWrapping; waveTex.repeat.set(60, 60);
const SEAS = [];
function sea(g, y = 0, col = 0xffffff) { const s = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshToonMaterial({ map: waveTex, color: col, gradientMap: ramp })); s.rotation.x = -Math.PI / 2; s.position.y = y; s.receiveShadow = true; g.add(s); SEAS.push(s); return s; }
function palm(x, z, s = 1, lean = 0.2) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.z = lean;
  const curve = new THREE.QuadraticBezierCurve3(v(0, 0, 0), v(0.6, 3, 0), v(1.4, 5.6, 0)); g.add(mesh(new THREE.TubeGeometry(curve, 16, 0.22, 8), toon(0x9a6a3a), 0.03));
  for (let i = 0; i < 7; i++) { const l = mesh(new THREE.SphereGeometry(1, 12, 8), toon(i % 2 ? 0x3aa84a : 0x4ab85a), 0.03); l.scale.set(2.0, 0.16, 0.55); const a = i / 7 * Math.PI * 2; l.position.set(1.4 + Math.cos(a) * 1.6, 5.4 - 0.3, Math.sin(a) * 1.6); l.rotation.y = -a; l.rotation.z = -0.35; g.add(l); }
  return shadowy(g); }
// ---------------------------------------------------------------- the shore (vanara camp by the ocean)
const SHORE = defSet("shore", "dusk");
{ sea(SHORE, -0.3); const sand = new THREE.Mesh(new THREE.CircleGeometry(60, 64), toon(0xf4d49a)); sand.rotation.x = -Math.PI / 2; sand.position.set(0, 0, 34); sand.receiveShadow = true; SHORE.add(sand);
  const foam = new THREE.Mesh(new THREE.RingGeometry(59.2, 61, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); foam.rotation.x = -Math.PI / 2; foam.position.set(0, -0.15, 34); SHORE.add(foam);
  const rock = mesh(new THREE.DodecahedronGeometry(1.1, 1), toon(0x8a7a8a), 0.04); rock.scale.set(1.4, 0.6, 1.1); rock.position.set(0, 0.35, -1.2); SHORE.add(shadowy(rock)); SHORE.userData.silObjs = [rock];
  for (let i = 0; i < 8; i++) { const r = mesh(new THREE.DodecahedronGeometry(0.8 + rnd() * 1.4, 0), toon(0x9a8a9a), 0.04); r.position.set(-24 + rnd() * 48, 0.2, -10 - rnd() * 6); r.scale.y = 0.6; SHORE.add(r); }
  [[-9, 8, 1.3, -0.15], [-12, 14, 1.5, -0.25], [10, 6, 1.2, 0.25], [13, 13, 1.6, 0.15], [-16, 22, 1.7, -0.1], [17, 20, 1.6, 0.1]].forEach(([x, z, s, l]) => SHORE.add(palm(x, z, s, l)));
  for (let i = 0; i < 14; i++) SHORE.add(tree(-30 + i * 4.6 + rnd() * 2, 34 + rnd() * 6, 1.8 + rnd() * 0.6)); }
// ---------------------------------------------------------------- open sky over the ocean (flight)
const FLIGHT = defSet("flight", "day");
{ sea(FLIGHT, -46); for (let i = 0; i < 40; i++) FLIGHT.add(cloud((rnd() - 0.5) * 160, -18 + rnd() * 30, -20 - rnd() * 160, 2.5 + rnd() * 3, rnd() > 0.5 ? 0xffffff : 0xfff0f4));
  FLIGHT.userData.clouds = []; for (let i = 0; i < 10; i++) { const c = cloud(0, 0, 0, 1.2 + rnd() * 1.4); c.userData.ph = rnd(); c.userData.y = -6 + rnd() * 10; c.userData.x = (rnd() > 0.5 ? 1 : -1) * (5 + rnd() * 9); FLIGHT.add(c); FLIGHT.userData.clouds.push(c); } }
// ---------------------------------------------------------------- the sun (childhood flashback)
const SUNSET = defSet("sun", "gold");
{ for (let i = 0; i < 26; i++) SUNSET.add(cloud((rnd() - 0.5) * 120, -6 - rnd() * 3, -10 - rnd() * 90, 2 + rnd() * 3, rnd() > 0.5 ? 0xfff4ec : 0xffe0d0));
  SUNSET.add(cloud(0, -3.2, 0, 1.8)); SUNSET.add(cloud(-3.5, -3.4, 1.5, 1.4));
  const sun = new THREE.Group(); sun.position.set(0, 26, -60); SUNSET.add(sun); SUNSET.userData.sun = sun;
  sun.add(new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshBasicMaterial({ color: 0xffd23a, fog: false })));
  const face = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshBasicMaterial({ fog: false, transparent: true, map: canvasTex(256, 256, (c) => { c.fillStyle = "#ff9a1a"; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.fillStyle = "#ffe14a"; c.beginPath(); c.arc(128, 128, 108, 0, 7); c.fill(); c.fillStyle = "#3a1a0a"; c.beginPath(); c.ellipse(92, 110, 9, 14, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(164, 110, 9, 14, 0, 0, 7); c.fill(); c.strokeStyle = "#3a1a0a"; c.lineWidth = 8; c.lineCap = "round"; c.beginPath(); c.arc(128, 140, 34, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); c.fillStyle = "rgba(255,90,60,0.5)"; c.beginPath(); c.ellipse(70, 150, 18, 10, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(186, 150, 18, 10, 0, 0, 7); c.fill(); }) }));
  face.position.z = 0.1; sun.add(face);
  const rays = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), additive(canvasTex(512, 512, (c, w) => { c.translate(w / 2, w / 2); for (let i = 0; i < 24; i++) { c.rotate(Math.PI / 12); c.fillStyle = i % 2 ? "rgba(255,220,120,0.55)" : "rgba(255,180,60,0.35)"; c.beginPath(); c.moveTo(-14, 0); c.lineTo(0, 250); c.lineTo(14, 0); c.fill(); } }), 0xffffff, 0.9)); rays.position.z = -0.2; sun.add(rays); SUNSET.userData.rays = rays;
  const sg = glow(GLOW_W, 90, 0xffe0a0, 0.8); sg.position.z = -0.5; sun.add(sg); }
// ---------------------------------------------------------------- the sages' ashram
const ASHRAM = defSet("ashram", "day");
{ const g = new THREE.Mesh(new THREE.CircleGeometry(300, 64), toon(0x7cc04a)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; ASHRAM.add(g);
  const yard = new THREE.Mesh(new THREE.CircleGeometry(9, 40), toon(0xe8b878)); yard.rotation.x = -Math.PI / 2; yard.position.y = 0.02; yard.receiveShadow = true; ASHRAM.add(yard);
  const hut = new THREE.Group(); hut.position.set(-6, 0, -8); hut.add(mesh(new THREE.CylinderGeometry(3, 3, 3.2, 20).translate(0, 1.6, 0), toon(0xe8c890), 0.04)); hut.add(mesh(new THREE.ConeGeometry(4, 3.4, 20).translate(0, 4.9, 0), toon(0xc8902a), 0.05)); hut.add(mesh(new THREE.BoxGeometry(1.2, 2, 0.2).translate(0, 1, 3), toon(0x6a3a1a), 0.02)); ASHRAM.add(shadowy(hut));
  const hut2 = hut.clone(); hut2.position.set(7, 0, -11); hut2.scale.setScalar(0.8); ASHRAM.add(hut2);
  for (let i = 0; i < 46; i++) { const a = rnd() * 6.28, r = 16 + rnd() * 50; ASHRAM.add(tree(Math.cos(a) * r, Math.sin(a) * r - 10, 2 + rnd() * 1.2)); }
  const sm = new THREE.Group(); for (let i = 0; i < 3; i++) sm.add(mesh(new THREE.BoxGeometry(1.6 - i * 0.4, 0.3, 1.6 - i * 0.4).translate(0, 0.15 + i * 0.3, 0), toon(0xb8482a), 0.02));
  const ff = flame(0.6); ff.position.y = 0.8; sm.add(ff); FLAMES.push(ff); sm.position.set(0, 0, -1.5); ASHRAM.add(shadowy(sm)); }
// ---------------------------------------------------------------- the open sea (Surasa, the shadow under the waves)
const SEA = defSet("sea", "storm");
{ sea(SEA, 0); for (let i = 0; i < 18; i++) SEA.add(cloud((rnd() - 0.5) * 200, 30 + rnd() * 30, -60 - rnd() * 120, 4 + rnd() * 4, 0x4a5a7a));
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0x0a1a3a, transparent: true, opacity: 0 })); shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, 0.06, 0); shadow.scale.set(7, 16, 1); SEA.add(shadow); SEA.userData.shadow = shadow;
  const eyes = new THREE.Group(); for (const s of [-1, 1]) { const e = bill(glow(GLOW_R, 5, 0xffe060, 1)); e.position.set(s * 1.9, 0.25, 2); eyes.add(e); const c = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff080 })); c.scale.y = 1.4; c.position.set(s * 1.6, 0.22, 2); eyes.add(c); } eyes.visible = false; SEA.add(eyes); SEA.userData.eyes = eyes;
  const ring = new THREE.Mesh(new THREE.RingGeometry(1, 1.25, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08; SEA.add(ring); SEA.userData.ring = ring; }
// ---------------------------------------------------------------- golden Lanka at night (and on fire)
const LANKA = defSet("lanka", "night");
const LFIRES = [];
{ stars(LANKA); moon(LANKA, 60, 90, -260, 16);
  const g = new THREE.Mesh(new THREE.CircleGeometry(400, 64), toon(0x2a2a4a)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; LANKA.add(g);
  const goldM2 = toon(0xffc83a, { emissive: 0x8a5a10, emissiveIntensity: 0.12 }), wall = toon(0xd8b080), winM = new THREE.MeshBasicMaterial({ color: 0xffd060 });
  const house = (x, z, w, h, d, flat = false) => { const b = new THREE.Group(); b.position.set(x, 0, z);
    b.add(mesh(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), wall, 0.04));
    b.add(mesh(new THREE.BoxGeometry(w + 0.5, 0.4, d + 0.5).translate(0, h + 0.2, 0), goldM2, 0.03));
    if (!flat) { const dome = mesh(new THREE.SphereGeometry(Math.min(w, d) * 0.45, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, h + 0.4, 0), goldM2, 0.03); dome.scale.y = 1.4; b.add(dome);
    b.add(mesh(new THREE.ConeGeometry(0.18, 1.4, 8).translate(0, h + 0.4 + Math.min(w, d) * 0.63 + 0.7, 0), goldM2, 0.01)); }
    for (let i = 0; i < Math.floor(h / 1.6); i++) for (let j = -1; j <= 1; j++) { const wdw = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.6), winM); wdw.position.set(j * w * 0.28, 1 + i * 1.6, d / 2 + 0.02); b.add(wdw); }
    b.userData.top = h + 0.4; return shadowy(b); };
  LANKA.userData.houses = [];
  for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI - Math.PI, r = 14 + rnd() * 60, x = Math.cos(a) * r * 1.2, z = -12 + Math.sin(a) * r * 0.9 - 6; const h = 3 + rnd() * 5;
    const b = house(x, z, 3 + rnd() * 3, h, 3 + rnd() * 2.5); LANKA.add(b); LANKA.userData.houses.push(b); }
  // the palace: a tall golden tower in the middle
  const pal = house(0, -75, 10, 16, 10); pal.scale.setScalar(1.2); LANKA.add(pal); LANKA.userData.houses.push(pal);
  for (const s of [-1, 1]) { const t = house(s * 14, -72, 4, 20, 4); LANKA.add(t); LANKA.userData.houses.push(t); }
  // roof fires (part 3)
  LANKA.userData.houses.forEach((b, i) => { if (i % 2) return; const f = new THREE.Group(); for (let k = 0; k < 3; k++) { const fl = flame(1.2 + rnd() * 1.2); fl.position.set((k - 1) * 0.9, 0, (rnd() - 0.5)); fl.scale.setScalar(1.4); f.add(fl); FLAMES.push(fl); }
    const fg = bill(glow(GLOW_O, 9, 0xffffff, 0.8)); fg.position.y = 2; f.add(fg); f.position.y = b.userData.top + 0.6; f.visible = false; b.add(f); LFIRES.push(f); });
  const firelight = new THREE.PointLight(0xff7a2a, 0, 120, 1.0); firelight.position.set(0, 20, -20); LANKA.add(firelight); LANKA.userData.light = firelight;
  // a rooftop for Hanuman to stand on in the foreground
  const roof = house(0, 0, 6, 6, 6, true); LANKA.add(roof); LANKA.userData.roof = roof; }
// ---------------------------------------------------------------- Ashoka vatika: Sita under the tree, night
const VATIKA = defSet("vatika", "night");
{ stars(VATIKA); moon(VATIKA, -40, 70, -200, 12);
  const g = new THREE.Mesh(new THREE.CircleGeometry(300, 64), toon(0x2a5a3a)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; VATIKA.add(g);
  const tr = new THREE.Group(); tr.position.set(0.6, 0, -2.2);
  tr.add(mesh(new THREE.CylinderGeometry(0.5, 0.8, 5, 10).translate(0, 2.5, 0), toon(0x6a3a1a), 0.05));
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const c = mesh(new THREE.SphereGeometry(2.2, 16, 12), toon(i % 2 ? 0x2a7a3a : 0x3a8a4a), 0.05); c.position.set(Math.cos(a) * 2.6, 5.8 + Math.sin(a * 2) * 0.6, Math.sin(a) * 2.0 - 0.4); tr.add(c); }
  tr.add(mesh(new THREE.SphereGeometry(2.6, 16, 12).translate(0, 7.2, -0.3), toon(0x2a7a3a), 0.05));
  for (let i = 0; i < 60; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), toon(i % 3 ? 0xff5a2a : 0xffc83a, { emissive: 0xff4a1a, emissiveIntensity: 0.3 })); const a = rnd() * 6.28, r = 2.4 + rnd() * 2.2; f.position.set(Math.cos(a) * r, 5.0 + rnd() * 3.4, Math.sin(a) * r * 0.8 + 0.6); tr.add(f); }
  VATIKA.add(shadowy(tr));
  const stone = mesh(new THREE.CylinderGeometry(1.0, 1.15, 0.7, 16).translate(0, 0.35, 0), toon(0x9a8aa8), 0.03); stone.position.set(0, 0, 0); VATIKA.add(shadowy(stone));
  for (let i = 0; i < 30; i++) { const a = rnd() * 6.28, r = 14 + rnd() * 40; VATIKA.add(tree(Math.cos(a) * r, Math.sin(a) * r - 12, 1.8 + rnd() * 1.0)); }
  for (const [x, z] of [[-5, 1], [5.5, 0.5], [-7, -6], [7, -6]]) { const lp = new THREE.Group(); lp.position.set(x, 0, z); lp.add(mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 8).translate(0, 1.1, 0), toon(0x5a3a2a), 0.01)); const fl = flame(0.35); fl.position.y = 2.2; lp.add(fl); FLAMES.push(fl); const gl = bill(glow(GLOW_O, 3, 0xffffff, 0.7)); gl.position.y = 2.6; lp.add(gl); VATIKA.add(lp); }
  const moonlight = new THREE.PointLight(0xffd0a0, 14, 14, 1.4); moonlight.position.set(0, 4, 3); VATIKA.add(moonlight);
  const ring = new THREE.Group(); ring.add(mesh(new THREE.TorusGeometry(0.16, 0.05, 10, 24), toon(gold, { emissive: 0xffa020, emissiveIntensity: 0.6 }), 0.008)); const gem = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), toon(0xff2a4a, { emissive: 0xff2a4a, emissiveIntensity: 0.6 })); gem.position.y = 0.19; ring.add(gem);
  const rg = bill(glow(GLOW_W, 1.6, 0xfff0a0, 0.9)); ring.add(rg); ring.visible = false; scene.add(ring); VATIKA.userData.ring = ring; }
// ---------------------------------------------------------------- Ravana's court
const COURT = defSet("court", "court");
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), toon(0x3a1a2a)); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; COURT.add(fl);
  const carpet = new THREE.Mesh(new THREE.PlaneGeometry(4, 30), toon(0xb01a2a)); carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, 0.02, 4); carpet.receiveShadow = true; COURT.add(carpet);
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const p = mesh(new THREE.CylinderGeometry(0.6, 0.7, 12, 16).translate(0, 6, 0), toon(0xffc83a, { emissive: 0x6a3a08, emissiveIntensity: 0.3 }), 0.03); p.position.set(s * 6.5, 0, 8 - i * 5); COURT.add(p);
    const tch = new THREE.Group(); const f = flame(0.5); f.position.y = 0; tch.add(f); FLAMES.push(f); const gl = bill(glow(GLOW_O, 4, 0xffffff, 0.8)); gl.position.y = 0.6; tch.add(gl); tch.position.set(s * 5.7, 4.2, 8 - i * 5); COURT.add(tch); }
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), toon(0x5a1a2a)); wall.position.set(0, 15, -16); COURT.add(wall);
  const steps = new THREE.Group(); for (let i = 0; i < 4; i++) steps.add(mesh(new THREE.BoxGeometry(9 - i * 1.2, 0.5, 5 - i * 0.8).translate(0, 0.25 + i * 0.5, 0), toon(i % 2 ? 0xffc83a : 0xe8a82a), 0.03));
  steps.position.set(0, 0, -8); COURT.add(shadowy(steps));
  const throne = new THREE.Group(); throne.add(mesh(new THREE.BoxGeometry(3.6, 1.0, 2.4).translate(0, 0.5, 0), toon(0xb01a2a), 0.03)); throne.add(mesh(new THREE.BoxGeometry(3.6, 4.5, 0.5).translate(0, 2.2, -1.2), toon(gold), 0.03));
  throne.add(mesh(new THREE.SphereGeometry(1.8, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 4.4, -1.2), toon(gold), 0.03)); throne.position.set(0, 2.0, -8.4); COURT.add(shadowy(throne)); COURT.userData.throneTop = 2.0 + 1.0;
  const cl = new THREE.PointLight(0xffa860, 30, 26, 1.2); cl.position.set(0, 7, 2); COURT.add(cl);
  // the tail seat: coils that rise into a tower
  const seat = new THREE.Group(); COURT.add(seat); COURT.userData.seat = seat; seat.position.set(0, 0, 3);
  for (let i = 0; i < 16; i++) { const c = mesh(new THREE.TorusGeometry(0.75 - (i % 2) * 0.05, 0.28, 10, 28), toon(HSKIN), 0.02); c.rotation.x = Math.PI / 2; c.position.y = 0.28 + i * 0.5; c.rotation.z = i; seat.add(c); }
  shadowy(seat); }
// ---------------------------------------------------------------- shore at dawn (back to Rama) reuses SHORE

// ================================================================== the plan (three parts)
const R = (t, az, d, h = 0.3, lh = 0, fov = 50) => ({ t, az, d, h, lh, fov });
const RAW = (c0, c1, l0, l1, fov = 50) => ({ raw: [c0, c1, l0, l1], fov });
const C = (text, x, y, at = 0.2, bg = "#ffd84a") => [text, x, y, at, bg];
const CAMP = { H: [0, 0.55, -1.2, 0.15], J: [-2.8, 0, 1.0, 0.7], V1: [2.6, 0, 1.4, -0.6], V2: [3.9, 0, -0.6, -0.9], V3: [-4.2, 0, -1.0, 0.9] };
const PLANS = {
  1: [
    [0, [{ set: "shore", mood: "dusk", who: { H: [0, 0.55, -1.2, 0.0] }, c: R("H", [-8, -4], [5.6, 5.0], -0.2, -0.1, 50), hook: 1, h: "think", hpose: "chin", aura: 0.6 }]],
    [1, [{ set: "shore", mood: "dusk", who: CAMP, c: R([0, 1.6, -1], [-16, 8], [15, 12.5], 3.0, 0.4, 52), v: "wow", j: "think", h: "think", hpose: "chin" }]],
    [2, [{ set: "shore", mood: "dusk", who: CAMP, c: R("H", [-25, -12], [5.2, 4.4], 0.5, -0.35, 46), h: "sad", hpose: "chin", plate: ["हनुमान", "पवन पुत्र"] }]],
    [3, [{ set: "sun", who: { HB: [0, 0, 0, 0] }, c: R("HB", [-20, 10], [6, 5], -0.6, 0.8, 54), hb: "grin", leap: 1, chips: [C("☀️ = 🍎?", 270, 215, 0.35)] }]],
    [4, [{ set: "ashram", who: { HB: [0, 0, 1.2, 0], S1: [-2.2, 0, -0.8, 0.6], S2: [2.2, 0, -0.8, -0.6] }, c: R([0, 1.6, 0], [-10, 8], [9, 7.8], 1.2, 0.2, 52), hb: "grin", hop: 1, sg: "angry", spose: "point" },
        { s: 1, set: "ashram", who: { HB: [0, 0, 1.2, 0], S1: [-2.2, 0, -0.8, 0.6], S2: [2.2, 0, -0.8, -0.6] }, c: R("HB", [8, -4], [4.6, 4.0], 0.4, -0.2, 46), hb: "shock", curse: 1, sg: "angry", spose: "bless", chips: [C("भूल जाओगे! 😶", 270, 215, 0.3, "#ffffff")] }]],
    [5, [{ set: "shore", mood: "dusk", who: CAMP, c: R("J", [40, 25], [4.8, 4.2], 0.3, -0.3, 46), j: "talk", jt: 1, jpose: "point", plate: ["जामवंत", "रीछों के राजा"] }]],
    [6, [{ set: "shore", mood: "gold", who: { ...CAMP, H: [0, 0, -1.2, 0] }, grow: [1, 3.6], c: R([0, 3, -1.2], [-8, 6], [12, 16], [1.0, -2.2], [0.5, 3.2], 56), h: "fierce", hpose: "gadaUp", aura: 1, v: "wow", j: "smile" }]],
    [7, [{ set: "shore", mood: "gold", who: { H: [0, 0, -1.2, 0, 3.6], V1: [2.6, 0, 1.4, -0.6], J: [-2.8, 0, 1.0, 0.7] }, c: R([0, 9.6, -1.2], [-4, 4], [9.5, 8.5], -2.6, -0.4, 56), h: "grin", hpose: "gadaUp", aura: 1, shake: 0.05, flash: 1 }]],
    [8, [{ set: "flight", who: { H: [0, 0, 0, Math.PI / 2] }, fly: 1, c: R("H", [130, 100], [6.5, 5.6], 0.4, -0.6, 50), h: "fierce", hpose: "fly", aura: 0.5, speed: 1 }]],
    [9, [{ set: "sea", mood: "storm", who: { H: [0, 7, 4, Math.PI / 2, 0.9] }, fly: 1, c: RAW(v(7, 4.5, 17), v(6, 5, 14), v(0, 6.4, 2), v(0, 6.8, 2), 56), h: "fierce", hpose: "fly", shadowRise: 1, vig: 1 }]],
    [10, [{ set: "sea", mood: "storm", who: {}, c: RAW(v(0, 7, 15), v(0, 6, 13), v(0, 0.5, 0), v(0, 0.5, 0), 50), eyes: 1, shadowRise: 1, vig: 1, end: 1 }]],
  ],
  2: [
    [0, [{ set: "sea", mood: "dusk", who: { H: [1.6, 10.4, 8.5, 3.5, 0.8] }, sur: { open: 1 }, c: R([0, 12.6, 0], 0, [15, 14.2], -0.4, 2.2, 56), h: "wow", hpose: "fly", fly: 1, hook: 1 }]],
    [1, [{ set: "flight", who: { H: [0, 0, 0, Math.PI / 2] }, fly: 1, c: R("H", [70, 110], [6.5, 6], 0.6, -0.6, 50), h: "fierce", hpose: "fly", speed: 1 }]],
    [2, [{ set: "sea", mood: "dusk", who: { H: [3.5, 9, 12, -2.6, 0.6] }, sur: { rise: 1, talk: 1 }, c: RAW(v(10, 6, 26), v(8, 7, 23), v(0, 9, 0), v(0, 10, 0), 54), h: "wow", hpose: "hover", shake: 0.03 }]],
    [3, [{ set: "sea", mood: "dusk", who: { H: [0, 0, 7, Math.PI] }, grow: [0.8, 2.6], sur: { open: [0.4, 1.2] }, c: RAW(v(14, 8, 24), v(16, 9, 26), v(0, 8, 2), v(0, 9, 2), 56), h: "grin", hpose: "gadaUp", aura: 0.6 }]],
    [4, [{ set: "sea", mood: "dusk", who: { H: [0, 11, 7, Math.PI, 0.18] }, sur: { open: 1.2 }, zip: 1, c: RAW(v(0, 12.5, 15), v(0, 12.5, 14), v(0, 12, 0), v(0, 12, 0), 54), h: "grin", hpose: "fly", fly: 1, chips: [C("फुर्र! 💨", 380, 230, 0.6)] }]],
    [5, [{ set: "sea", mood: "gold", who: { H: [2.2, 11.8, 6.2, -2.8, 0.7] }, sur: { open: 0.1, smile: 1 }, c: RAW(v(8, 12, 20), v(7, 12.5, 19), v(0, 12.5, 0), v(0, 12.5, 0), 54), h: "smile", hpose: "namaste" }]],
    [6, [{ set: "lanka", mood: "night", who: { H: [0, 6.4, 0, 0.2, 0.9] }, c: R([0, 8.6, 0], [-12, 8], [6.5, 5.4], 0.6, 0.4, 54), h: "wow", hpose: "chin", plate: ["लंका", "सोने की नगरी"] }]],
    [7, [{ set: "vatika", who: { SI: [0, 0.7, 0, 0.0] }, c: R("SI", [-20, -8], [6, 5], 0.5, -0.6, 48), si: "sad", tears: 1, sipose: "sitHands", plate: ["सीता माता", "अशोक वाटिका"] }]],
    [8, [{ set: "vatika", who: { SI: [0, 0.7, 0, 0.35], H: [1.6, 0, 1.6, -2.4, 0.7] }, c: R([0.8, 2.0, 0.8], [-40, -28], [7.4, 6.6], 0.6, -0.2, 50), si: "wow", h: "smile", hpose: "offer", ring: 1 }]],
    [9, [{ set: "vatika", who: { G1: [-4, 0, 6, Math.PI - 0.4], G2: [-2.2, 0, 7.2, Math.PI], SI: [0, 0.7, 0, 0.35], H: [1.6, 0, 1.6, -2.4, 0.7] }, c: R("G1", [-160, -150], [4.4, 3.8], 0.3, -0.3, 48), g: "angry", vig: 1 }]],
    [10, [{ set: "vatika", who: { G1: [-4, 0, 6, Math.PI - 0.4], G2: [-2.2, 0, 7.2, Math.PI], H: [1.6, 0, 1.6, -2.4, 0.7] }, c: R("H", [-20, -30], [4, 3.4], 0.3, -0.2, 46), h: "shock", vig: 1, end: 1 }]],
  ],
  3: [
    [0, [{ set: "lanka", mood: "fire", who: { H: [0, 6.4, 0, 0.15] }, fire: 1, tailFire: 1, c: R("H", [-20, -14], [5.6, 5.0], 0.6, 0.0, 56), h: "grin", hpose: "gadaUp", hook: 1 }]],
    [1, [{ set: "court", who: { H: [0, 0, 6, 0.2], G1: [-1.8, 0, 5.4, 0.3], G2: [1.8, 0, 5.4, -0.3] }, c: R("H", [-14, 6], [7, 6], 0.6, -0.5, 50), h: "normal", g: "angry", hpose: "tied" }]],
    [2, [{ set: "court", who: { RV: [0, 3.0, -8.4, 0], H: [0, 0, 5, Math.PI] }, c: R("RV", [-8, 8], [9, 7], -0.6, -0.4, 56), rv: "laugh", rvt: 1, plate: ["रावण", "लंका का राजा"] }]],
    [3, [{ set: "court", who: { RV: [0, 3.0, -8.4, 0] }, seat: [0, 1], c: RAW(v(3.2, 3.5, 15), v(3.6, 7, 15.5), v(0, 4.5, 0), v(0, 7.2, 0), 56), rv: "shock", h: "grin", hpose: "fold" }]],
    [4, [{ set: "court", who: { RV: [0, 3.0, -8.4, 0] }, seat: [1, 1], c: R("RV", [-14, -6], [6.2, 5.2], 0.3, -0.4, 50), rv: "roar", rvt: 1, shake: 0.05, vig: 1 }]],
    [5, [{ set: "court", who: { H: [0, 0, 5, -0.5], G1: [-2.2, 0, 3.4, 0.4], G2: [2.4, 0, 3.4, -0.6] }, tailFire: 1, c: R("H", [-30, -15], [6.8, 6.0], 0.5, -0.3, 52), h: "smile", g: "grin" }]],
    [6, [{ set: "lanka", mood: "fire", who: { H: [0, 6.4, 0, Math.PI / 2] }, fire: 1, tailFire: 1, jumpRoofs: 1, c: R("H", [-30, 10], [13, 11], 3, -1, 56), h: "grin", hpose: "fly" }]],
    [7, [{ set: "shore", mood: "dusk", who: { H: [0, 0, -2, 0.3] }, tailFire: 1, steam: 1, c: R("H", [-25, -10], [7, 6], 0.6, -0.6, 50), h: "smile", hpose: "chin" }]],
    [8, [{ set: "shore", mood: "dawn", who: { R: [-1.2, 0, 1.2, 0.5], H: [1.4, 0, 1.6, -0.8] }, c: R([0, 2.2, 1.4], [-12, 6], [7.5, 6.5], 0.4, 0, 48), r: "smile", h: "smile", hpose: "namaste", plate: ["प्रभु श्री राम", ""] }]],
    [9, [{ set: "shore", mood: "gold", who: { H: [0, 0, 1.2, 0] }, c: R("H", [-10, 10], [6.5, 5.2], 0.2, -0.5, 48), h: "smile", hpose: "gadaUp", aura: 1, title: 1 }]],
  ],
};
const PLAN = PLANS[PART];
const HOOKS = { 1: ["हनुमान", "अपनी शक्ति कैसे भूले? 🤔"], 2: ["हनुमान", "राक्षसी के मुँह से कैसे बचे? 😳"], 3: ["हनुमान", "पूँछ में आग लगा दी! 🔥"] };
const ENDS = { 1: "पार्ट 2 देखें ➜", 2: "पार्ट 3 देखें ➜", 3: "" };

// ================================================================== timeline -> shots
let SHOTS_T = [], CHUNKS = [], TL = null;
const READY_TL = fetch(`voiceover/hanuman-lanka/hanuman-p${PART}-timeline.json`).then(r => r.json()).then(d => {
  TL = d; window.DURATION = Math.ceil((d.duration + 1.0) * 10) / 10;
  for (const p of d.paras) for (const s of p.subs) {
    const words = s.text.split(" ").map(w => w.replace(/["]/g, "").replace(/[.।]$/, "")), times = s.words;
    for (let i = 0; i < words.length; i += 3) { let n = Math.min(3, words.length - i); if (words.length - i === 4) n = 2;
      CHUNKS.push({ words: words.slice(i, i + n), times: times.slice(i, i + n), start: times[i], end: i + n < times.length ? times[i + n] : s.end + 0.25 }); }
  }
  for (let i = 1; i < CHUNKS.length; i++) if (CHUNKS[i - 1].end > CHUNKS[i].start) CHUNKS[i - 1].end = CHUNKS[i].start;
  for (const [pi, shots] of PLAN) {
    const p = d.paras[pi];
    const at = s => { const k = Math.floor(s), f = s - k, sub = p.subs[Math.min(k, p.subs.length - 1)]; if (!f) return sub.start; const wi = Math.min(sub.words.length - 1, Math.round(f * sub.words.length)); return sub.words[wi]; };
    shots.forEach((sh, j) => SHOTS_T.push({ t0: j === 0 ? Math.max(0, p.start - 0.25) : at(sh.s) - 0.08, x: { ...sh, para: pi, paraStart: p.start, paraEnd: p.end } }));
  }
  SHOTS_T[0].t0 = 0;
  for (let i = 0; i < SHOTS_T.length; i++) SHOTS_T[i].t1 = i + 1 < SHOTS_T.length ? SHOTS_T[i + 1].t0 : window.DURATION;
});

// ================================================================== overlays
const $ = id => document.getElementById(id);
const capEl = $("cap"), plateEl = $("plate"), flashEl = $("flash"), chipsEl = $("chips"), hookEl = $("hook"), titleEl = $("title"), vigEl = $("vig"), endEl = $("endtag");
hookEl.querySelector(".l0").textContent = HOOKS[PART][0]; hookEl.querySelector(".l2").textContent = HOOKS[PART][1]; endEl.textContent = ENDS[PART];
let lastCap = null;
function drawCaption(t) {
  const c = CHUNKS.find(x => t >= x.start - 0.05 && t < x.end);
  if (c !== lastCap) { capEl.innerHTML = c ? c.words.map((w, i) => `<span data-i="${i}">${w}</span>`).join(" ") : ""; lastCap = c; }
  if (c) { capEl.querySelectorAll("span").forEach((e, i) => e.className = t >= c.times[i] - 0.02 && (i + 1 >= c.times.length || t < c.times[i + 1]) ? "on" : "");
    const k = seg(t, c.start - 0.05, c.start + 0.12); capEl.style.transform = `scale(${(0.85 + 0.15 * backOut(k)).toFixed(3)})`; }
}
let chipKey = null, chipNodes = [];
function drawChips(list, t, t0, t1) {
  const key = list.map(c => c[0]).join("|") + t0;
  if (key !== chipKey) { chipsEl.innerHTML = ""; chipNodes = list.map(c => { const e = document.createElement("div"); e.className = "chip"; e.textContent = c[0]; e.style.left = c[1] + "px"; e.style.top = c[2] + "px"; e.style.background = c[4]; chipsEl.appendChild(e); return e; }); chipKey = key; }
  list.forEach((c, i) => { const a = t0 + c[3] * (t1 - t0), k = seg(t, a, a + 0.28), e = chipNodes[i];
    e.style.opacity = k > 0 ? 1 : 0; e.style.transform = `translate(-50%,-50%) scale(${(0.3 + 0.7 * backOut(k)).toFixed(3)}) translateY(${(Math.sin(t * 2 + i) * 3).toFixed(1)}px) rotate(${((i % 2 ? 1 : -1) * 2).toFixed(1)}deg)`; });
}

// ================================================================== posing
function place(code, spec, setName) {
  const p = PEOPLE[code];
  if (!spec) { p.visible = false; return; }
  p.visible = true; const g = SETS[setName].group; if (p.parent !== g) g.add(p);
  p.position.set(spec[0], spec[1], spec[2]); p.rotation.set(0, spec[3] || 0, 0); p.scale.setScalar(spec[4] ?? 1);
}
function pose(p, name, t) {
  const [r, l] = p.userData.arms;
  r.rotation.set(0, 0, -0.25); l.rotation.set(0, 0, 0.25);
  p.userData.body.position.set(0, 0, 0); p.userData.body.scale.y = 1; p.userData.body.rotation.set(0, 0, 0); p.userData.head.rotation.set(0, 0, 0);
  if (name === "namaste") { r.rotation.set(-1.25, 0, 0.62); l.rotation.set(-1.25, 0, -0.62); }
  else if (name === "bless") { r.rotation.set(-0.5, 0, -2.2 + 0.05 * Math.sin(t * 2)); l.rotation.set(-0.5, 0, 2.2 - 0.05 * Math.sin(t * 2)); }
  else if (name === "point") { l.rotation.set(-1.45, 0, 0.15 + 0.08 * Math.sin(t * 5)); }
  else if (name === "chin") { l.rotation.set(0.2, 0, 0.75); p.userData.head.rotation.set(0.1, 0.15, 0.12); }
  else if (name === "gadaUp") { r.rotation.set(-0.3, 0, -2.75 + 0.06 * Math.sin(t * 4)); l.rotation.set(0, 0, 0.5); }
  else if (name === "fly") { r.rotation.set(-2.9, 0, -0.1); l.rotation.set(0.3, 0, 0.35); }
  else if (name === "hover") { r.rotation.set(-0.4, 0, -0.9); l.rotation.set(-0.4, 0, 0.9); }
  else if (name === "offer") { l.rotation.set(-1.4, 0, -0.1); }
  else if (name === "sitHands") { r.rotation.set(-0.9, 0, 0.5); l.rotation.set(-0.9, 0, -0.5); p.userData.head.rotation.x = 0.18; }
  else if (name === "tied") { r.rotation.set(0.35, 0, 0.32); l.rotation.set(0.35, 0, -0.32); }
  else if (name === "fold") { r.rotation.set(-1.0, 0, 0.95); l.rotation.set(-1.0, 0, -0.95); }
}
const talkFace = (t, a, b) => (Math.sin(t * 19) > 0 ? a : b);

// ================================================================== camera rig
function headOf(code) { return PEOPLE[code].userData.head.getWorldPosition(new THREE.Vector3()); }
function target(t) { if (t instanceof THREE.Vector3) return t.clone(); if (Array.isArray(t)) return v(t[0], t[1], t[2]); return headOf(t); }
const L = (a, k) => Array.isArray(a) ? lerp(a[0], a[1], k) : a;
function rig(c, k) {
  if (c.raw) { const [c0, c1, l0, l1] = c.raw; return [c0.clone().lerp(c1, k), l0.clone().lerp(l1, k), c.fov]; }
  const T = target(c.t), az = L(c.az, k) * Math.PI / 180, d = L(c.d, k), h = L(c.h, k), lh = L(c.lh ?? 0, k);
  return [T.clone().add(v(Math.sin(az) * d, h, Math.cos(az) * d)), T.clone().add(v(0, lh, 0)), c.fov];
}
const shake = (t, a) => v(Math.sin(t * 1.3) * 0.04 + Math.sin(t * 7.1) * a, Math.sin(t * 1.7) * 0.03 + Math.sin(t * 8.3) * a, 0);

// ================================================================== render
let curSet = null;
const TQ = new URLSearchParams(location.search), TSHOT = TQ.has("tshot") ? JSON.parse(TQ.get("tshot")) : null;   // one custom shot (thumbnails)
async function render(t) {
  await READY_TL;
  const S = TSHOT ? { t0: 0, t1: 4, x: TSHOT } : (SHOTS_T.find(s => t < s.t1) || SHOTS_T[SHOTS_T.length - 1]);
  const { t0, t1, x } = S, lt = t - t0, k = ease(seg(t, t0, t1)), setName = x.set, SET = SETS[setName];
  if (curSet !== setName) { for (const [n, s] of Object.entries(SETS)) s.group.visible = n === setName; curSet = setName; }
  applyMood(x.mood || SET.mood);
  for (const code of Object.keys(PEOPLE)) place(code, x.who && x.who[code], setName);
  const face = (p, f, talk, ph = 0) => p.userData.setFace(talk ? talkFace(t + ph, "talk", f || "normal") : (f || "normal"));
  // ---- Hanuman
  const H = HANUMAN; pose(H, x.hpose, t); face(H, x.h || "smile", x.ht);
  if (x.grow) { const u = ease(seg(lt, 0.3, Math.min(2.6, (t1 - t0) * 0.8))); H.scale.setScalar(lerp(x.grow[0], x.grow[1], u)); }
  H.userData.tail.rotation.z = 0.08 * Math.sin(t * 2.2); H.userData.tail.rotation.x = 0.05 * Math.sin(t * 1.7);
  if (x.fly) { H.userData.body.rotation.x = 0.95; H.userData.body.position.set(0, 1.3, 0); H.userData.head.rotation.x = -0.8; H.position.y += 0.25 * Math.sin(t * 2.4); }
  if (x.zip) { const u = seg(lt, 0.3, 2.4); const zx = Math.sin(u * Math.PI * 2) * 1.6; H.position.x = zx; H.position.z = lerp(7, 0.5, Math.sin(u * Math.PI)); H.rotation.y = Math.PI + (u < 0.5 ? 0 : Math.PI); }
  if (x.jumpRoofs) { const hs = LANKA.userData.houses, u = (lt * 0.55) % 1, n = Math.floor(lt * 0.55) % 6; const a = hs[n * 7 % hs.length], b = hs[(n * 7 + 7) % hs.length];
    const pa = a.position.clone().setY(a.userData.top * a.scale.y), pb = b.position.clone().setY(b.userData.top * b.scale.y); const p = pa.lerp(pb, u); H.position.set(p.x, p.y + Math.sin(u * Math.PI) * 6, p.z); H.rotation.y = Math.atan2(pb.x - pa.x, pb.z - pa.z); }
  if (H.userData.gada) { H.userData.gada.visible = !x.noGada; if (x.hpose === "gadaUp") H.userData.gada.rotation.set(0.1, 0, Math.PI + 0.25); else H.userData.gada.rotation.set(0.1, 0, 0.42); }
  aura.visible = !!x.aura; sparkH.visible = !!x.aura;
  GHOST.visible = !!x.ghostSelf; if (GHOST.visible) { const g = x.ghostSelf; if (GHOST.parent !== SET.group) SET.group.add(GHOST); GHOST.position.set(g[0], g[1], g[2]); GHOST.rotation.set(0, g[3] || 0, 0); GHOST.scale.setScalar(g[4] * (1 + 0.015 * Math.sin(t * 2)));
    GHOST.userData.mat.opacity = (g[5] ?? 0.3) * (0.85 + 0.15 * Math.sin(t * 3)); }
  // ---- the others
  pose(BABY, x.hbpose, t); face(BABY, x.hb || "grin");
  if (x.leap) { const u = seg(lt, 0.2, 3.6); BABY.position.set(lerp(-2, 1, u), lerp(-2.8, 3.8, easeOut(u)), lerp(2, -6, u)); pose(BABY, "fly", t); BABY.userData.body.rotation.x = 0.9; BABY.rotation.y = 0.1; BABY.scale.setScalar(0.55); }
  else if (BABY.visible) { BABY.scale.setScalar(0.55); if (x.hop) BABY.position.y = Math.abs(Math.sin(t * 7)) * 0.6; }
  pose(JAMBAVAN, x.jpose, t); face(JAMBAVAN, x.j || "smile", x.jt);
  [VAN1, VAN2, VAN3].forEach((p, i) => { pose(p, x.v === "wow" && i === 0 ? "point" : null, t); face(p, x.v || "normal"); p.userData.body.position.y = 0.04 * Math.abs(Math.sin(t * 5 + i)); });
  [SAGE1, SAGE2].forEach((p, i) => { pose(p, x.spose, t + i); face(p, x.sg || "normal", x.sg === "angry", i); });
  pose(SITA, x.sipose || "sitHands", t); face(SITA, x.si || "sad"); if (SITA.visible) { SITA.userData.body.scale.y = 0.78; }
  stears.forEach((d, i) => { d.visible = !!x.tears && SITA.visible; const u = (t * 0.7 + i * 0.5) % 1; d.position.set(i ? 0.24 : -0.24, -0.05 - u * 0.4, 0.56 - u * 0.04); d.scale.setScalar(1 - u * 0.4); });
  pose(RAMA, x.rpose, t); face(RAMA, x.r || "smile");
  pose(RAVANA, x.rv === "roar" ? "point" : null, t); face(RAVANA, x.rv || "angry", x.rvt);
  [GUARD1, GUARD2, GUARD3].forEach((p, i) => { pose(p, null, t); face(p, x.g || "angry"); });
  [HANUMAN, SITA, RAMA, RAVANA, JAMBAVAN].forEach((p, i) => { p.userData.body.scale.x = 1 + 0.012 * Math.sin(t * 2.4 + i); });
  // ---- Surasa
  SURASA.visible = !!x.sur && setName === "sea";
  if (SURASA.visible) { const s = x.sur; SURASA.position.set(0, s.rise ? lerp(-14, 0, easeOut(seg(lt, 0, 1.6))) : 0, 0); SURASA.parent !== SEA && SEA.add(SURASA);
    let o = Array.isArray(s.open) ? lerp(s.open[0], s.open[1], ease(seg(lt, 0.3, 2.6))) : (s.open ?? 0.15); if (s.talk) o = 0.15 + 0.25 * Math.max(0, Math.sin(t * 9));
    SURASA.userData.jaw.rotation.x = 0.6 * o; SURASA.userData.head.rotation.x = 0.12 - 0.22 * o; SURASA.scale.setScalar(1 + 0.25 * Math.max(0, o - 0.5));
    SURASA.userData.mouthGlow.material.opacity = 0.6 * o; SURASA.rotation.y = 0.05 * Math.sin(t * 0.9); SURASA.rotation.z = 0.03 * Math.sin(t * 1.3);
    SURASA.userData["brow-1"].rotation.z = s.smile ? 0.1 : -0.35; SURASA.userData["brow1"].rotation.z = s.smile ? -0.1 : 0.35; }
  // ---- effects
  scene.updateMatrixWorld();
  if (aura.visible) { const hp = H.localToWorld(v(0, 1.4, -0.3)); aura.position.copy(hp); aura.scale.setScalar(H.scale.x * (1 + 0.05 * Math.sin(t * 5)) * (x.aura || 1)); aura.children.forEach(c => c.material.opacity = 0.65 * (0.8 + 0.2 * Math.sin(t * 6)));
    const a = sparkH.geometry.attributes.position, sc = H.scale.x; for (let i = 0; i < sparkHN; i++) { const q = (t * 0.5 + i / sparkHN) % 1, ang = i * 2.4 + t; a.setXYZ(i, H.position.x + Math.cos(ang) * 1.6 * sc, H.position.y + q * 3.6 * sc, H.position.z + Math.sin(ang) * 1.2 * sc); } a.needsUpdate = true; sparkH.material.size = 0.2 * Math.sqrt(sc); }
  TAILFIRE.forEach(f => f.visible = !!x.tailFire); H.userData.tailLight.intensity = x.tailFire ? 14 : 0;
  LFIRES.forEach(f => f.visible = !!x.fire); LANKA.userData.light.intensity = x.fire ? 120 : 0;
  LANKA.userData.roof.visible = !x.jumpRoofs;
  SEAS.forEach(s => s.material.map.offset.set(t * 0.02, (x.speed ? -t * 1.2 : -t * 0.03)));
  if (setName === "flight") FLIGHT.userData.clouds.forEach(c => { const u = (t * 0.6 + c.userData.ph) % 1; c.position.set(c.userData.x, c.userData.y, lerp(-60, 30, u)); });
  if (setName === "sun") { SUNSET.userData.rays.rotation.z = t * 0.2; SUNSET.userData.sun.scale.setScalar(1 + 0.03 * Math.sin(t * 3)); }
  if (setName === "sea") { const sh = SEA.userData.shadow, u = x.shadowRise ? seg(lt, 0, 2.5) : 0; sh.material.opacity = x.shadowRise ? 0.55 * u : 0; sh.scale.set(5 + 3 * u, 12 + 5 * u, 1);
    SEA.userData.eyes.visible = !!x.eyes; if (x.eyes) { const o = seg(lt, 0.8, 1.2); SEA.userData.eyes.scale.set(1, Math.max(0.05, o), 1); }
    const r = SEA.userData.ring, ru = (t * 0.4) % 1; r.visible = false; r.scale.setScalar(3 + ru * 14); r.material.opacity = 0.6 * (1 - ru); }
  const ring = VATIKA.userData.ring; ring.visible = !!x.ring;
  if (ring.visible) { const a = H.localToWorld(v(0.5, 1.55, 1.1)), b = SITA.localToWorld(v(0, 1.3, 0.7)), u = ease(seg(lt, 0.6, 2.0)); ring.position.copy(a.lerp(b, u)); ring.rotation.y = t * 3; ring.scale.setScalar(1.3); }
  const seat = COURT.userData.seat; seat.visible = !!x.seat && setName === "court";
  if (seat.visible) { const u = ease(seg(lt, 0.2, 2.2)) * (x.seat[1] - x.seat[0]) + x.seat[0]; seat.children.forEach((c, i) => c.visible = i < Math.round(u * 16)); const top = 0.28 + Math.round(u * 16) * 0.5;
    HANUMAN.visible = true; if (HANUMAN.parent !== COURT) COURT.add(HANUMAN); HANUMAN.position.set(0, top, 3); HANUMAN.rotation.set(0, -0.3, 0); HANUMAN.scale.setScalar(1); pose(HANUMAN, "fold", t); face(HANUMAN, x.h || "grin"); }
  if (x.steam) { TAILFIRE.forEach(f => f.visible = lt < 1.2); }
  FLAMES.forEach((f, i) => f.scale.set(f.scale.x, f.scale.x * (1 + 0.14 * Math.sin(t * 13 + i * 2.3) + 0.08 * Math.sin(t * 23 + i)), f.scale.z));
  // ---- camera
  scene.updateMatrixWorld();
  let [cp, lp, fov] = rig(x.c, k);
  if (!x.hook) { const punch = 1 - easeOut(seg(lt, 0, 0.5)); cp.lerp(lp, -0.08 * punch); }
  cp.add(shake(t, (x.shake || 0) + 0.004));
  camera.fov = fov; camera.updateProjectionMatrix(); camera.position.copy(cp); camera.lookAt(lp);
  sky.position.copy(camera.position);
  BILL.forEach(b => b.quaternion.copy(camera.quaternion));
  key.target.position.copy(lp); key.position.copy(lp).add(v(14, 22, 16));
  halo.visible = haloGlow.visible = spark.visible = kLight.visible = false;
  // ---- overlays
  drawCaption(t); capEl.style.visibility = x.hook ? "hidden" : "visible";   // the hook speaks its own text: no caption on top of it
  const hk = x.hook ? 1 - seg(t, 3.4, 3.8) : 0; hookEl.style.opacity = hk.toFixed(3); hookEl.style.transform = "translateX(-50%)";
  hookEl.querySelector(".l0").style.transform = `scale(${(0.6 + 0.4 * backOut(seg(t, 0, 0.25))).toFixed(3)})`;
  hookEl.querySelector(".l2").style.transform = `scale(${(1 + 0.04 * Math.sin(t * 6)).toFixed(3)}) rotate(-2deg)`;
  if (x.plate && lt > 0.2) { plateEl.querySelector(".n").textContent = x.plate[0]; plateEl.querySelector(".d").textContent = x.plate[1]; plateEl.querySelector(".d").style.display = x.plate[1] ? "" : "none"; const kk = seg(lt, 0.2, 0.5); plateEl.style.opacity = kk; plateEl.style.transform = `translateX(-50%) scale(${(0.7 + 0.3 * backOut(kk)).toFixed(3)})`; } else plateEl.style.opacity = 0;
  drawChips(x.chips || [], t, t0, t1);
  if (x.title) { const k1 = seg(lt, 0.4, 0.8), k2 = seg(lt, 1.6, 2.0);
    titleEl.querySelector(".t1").style.opacity = k1; titleEl.querySelector(".t1").style.transform = `scale(${(0.6 + 0.4 * backOut(k1)).toFixed(3)})`;
    titleEl.querySelector(".t2").style.opacity = k2; titleEl.querySelector(".t2").style.transform = `scale(${(0.5 + 0.5 * backOut(k2)).toFixed(3)})`; titleEl.style.opacity = 1; } else titleEl.style.opacity = 0;
  const ek = x.end && ENDS[PART] ? seg(lt, 1.2, 1.5) : 0; endEl.style.opacity = ek; endEl.style.transform = `translateX(-50%) scale(${(0.6 + 0.4 * backOut(ek) + 0.04 * Math.sin(t * 6)).toFixed(3)})`;
  vigEl.style.opacity = x.vig ? (0.5 + 0.12 * Math.sin(t * 6)).toFixed(3) : 0;
  flashEl.style.opacity = x.hook ? 0 : ((x.flash ? 0.95 : 0.3) * (1 - seg(lt, 0, x.flash ? 0.5 : 0.14))).toFixed(3);
  silhouette(!!x.sil);
  bigSun.visible = !!x.bigSun; if (bigSun.visible) { const [bx, by, bz, br] = x.bigSun; bigSun.position.set(bx, by, bz); bigSun.scale.setScalar(br); bigSun.quaternion.copy(camera.quaternion); bigSun.children[2].rotation.z = t * 0.05; }
  renderer.render(scene, camera);
}
// silhouette mode: every character (and props flagged sil) turns into a flat dark shape against the sky
const SILM = new THREE.MeshBasicMaterial({ color: 0x14060f }), SILHIDE = [];
let silOn = false;
function silhouette(on) {
  if (on === silOn) return; silOn = on;
  const all = [...Object.values(PEOPLE), SURASA, ...(SHORE.userData.silObjs || [])];
  for (const root of all) root.traverse(m => { if (!m.isMesh) return; if (on) { m.userData.mat0 = m.material; if (m.material === inkMat) { m.userData.vis0 = m.visible; m.visible = false; } else m.material = SILM; } else if (m.userData.mat0) { m.material = m.userData.mat0; if (m.userData.vis0 !== undefined) m.visible = m.userData.vis0; } });
}
const bigSun = new THREE.Group(); { bigSun.add(new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshBasicMaterial({ color: 0xffd25a, fog: false })));
  const g = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), additive(GLOW_W, 0xffb050, 0.9)); g.position.z = -0.01; bigSun.add(g);
  const rays = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), additive(canvasTex(512, 512, (c, w) => { c.translate(w / 2, w / 2); for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); c.fillStyle = "rgba(255,210,120,0.22)"; c.beginPath(); c.moveTo(-10, 0); c.lineTo(0, 250); c.lineTo(10, 0); c.fill(); } }), 0xffffff, 0.8)); rays.position.z = -0.02; bigSun.add(rays);
  bigSun.visible = false; scene.add(bigSun); }
window.render = render;
if (new URLSearchParams(location.search).has("clean")) { const st = document.createElement("style"); st.textContent = ".ov{display:none!important}"; document.head.appendChild(st); }
window.READY = Promise.all([document.fonts.load("800 50px 'Baloo 2'"), READY_TL]).then(() => document.fonts.ready);
if (!RENDER) { const s0 = performance.now(); const loop = async () => { await render(((performance.now() - s0) / 1000) % window.DURATION); requestAnimationFrame(loop); }; window.READY.then(loop); }

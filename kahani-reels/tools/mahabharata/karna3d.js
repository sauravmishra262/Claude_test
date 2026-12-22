// ================================================================== Karna and Bhishma: the bed of arrows (mahabharata-karna-3d.html), 3D toon, 9:16
// Spliced in by tools/mahabharata/build_karna3d.py after the shared engine and the story.js characters/places.
// Multi-voice: narrator + Bhishma + Karna (voiceover/karna-bhishma/). Captions show the whole line in serif with a speaker tag.
for (const o of [typeof ash !== "undefined" ? ash : null, typeof rev !== "undefined" ? rev : null, typeof burst !== "undefined" ? burst : null, typeof ghost !== "undefined" ? ghost : null]) if (o) o.visible = false;
if (typeof glyphs !== "undefined") glyphs.forEach(g => g.visible = false);
GHOST.visible = false;
const Q = new URLSearchParams(location.search);
const TO = +(Q.get("to") || 0);   // ?to=39.5 cuts the page short (samples)

// ------------------------------------------------------------------ people
MOODS.kuru = { top: 0x34406e, mid: 0xc8906a, low: 0xffd2a0, sun: 1.0, fog: 0xc8a080, fn: 40, ff: 260, hs: 0xffe8d0, hg: 0x8a6040, hi: 1.6, kc: 0xffd8a8, ki: 2.2 };
MOODS.kurunight = { top: 0x0a0e2a, mid: 0x2a2450, low: 0x6a3a40, sun: 0, fog: 0x2a2040, fn: 40, ff: 220, hs: 0xb0b8ff, hg: 0x3a2030, hi: 1.2, kc: 0xffc090, ki: 1.2 };
const BHISHMA = plain({ skin: 0xd09068, skinCss: "#d09068", hair: 0xf4f4f8, beard: 0xfafafa, shirt: "#e4e8f0", dhoti: "#ffffff", trim: "#b8bccb", sash: "#ffd84a", h: 1.85,
  faceBase: { iris: "#2a1408", tilak: "arjun" }, faces: { ...plainFaces, rest: { eyes: "closed", mouth: "flat", brow: "sad" }, kind: { mouth: "smile", brow: "sad" }, talk: { mouth: "open", brow: "sad" } } });
{ const bun = mesh(new THREE.SphereGeometry(0.3, 16, 12), toon(0xf4f4f8), 0.02); bun.position.set(0, 0.62, -0.12); BHISHMA.userData.head.add(bun); }
const KARNA = plain({ skin: 0xc88450, skinCss: "#c88450", hair: 0x1a1018, shirt: "#ffc83a", dhoti: "#f2c22a", trim: "#d8262e", sash: "#d8262e", h: 1.9,
  faceBase: { iris: "#2a1408", mustache: true, tilak: "arjun" }, faces: { ...plainFaces, talk: { mouth: "open", brow: "sad" }, hurt: { brow: "sad", mouth: "flat" } } });
crown(KARNA, 0.95, gold, 0xd8262e);
{ const sun = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 24), toon(0xffe070, { emissive: 0xc86a0a, emissiveIntensity: 0.5 }), 0.012); sun.rotation.x = Math.PI / 2; sun.position.set(0, 1.42, 0.62); KARNA.userData.body.add(sun);
  const gem = mesh(new THREE.SphereGeometry(0.07, 12, 10), toon(0xd8262e), 0.008); gem.position.set(0, 1.42, 0.66); KARNA.userData.body.add(gem); }
const KING1 = plain({ skin: 0xd8a070, skinCss: "#d8a070", hair: 0x1a1018, shirt: "#8a2a6a", dhoti: "#ffd84a", trim: "#ffffff", sash: "#ff8a1a", faceBase: { mustache: true, iris: "#2a1408" }, h: 1.8 });
crown(KING1, 0.5, gold, 0x2ab84a);
const KING2 = plain({ skin: 0xc8905a, skinCss: "#c8905a", hair: 0x2a1a18, shirt: "#2a5ac8", dhoti: "#ffffff", trim: "#ffc83a", sash: "#ffd84a", faceBase: { mustache: true, iris: "#2a1408" }, h: 1.85 });
crown(KING2, 0.5, gold, 0x1a6ad8);
const PEO = { BI: BHISHMA, KA: KARNA, K1: KING1, K2: KING2 };
for (const p of Object.values(PEO)) { p.visible = false; scene.add(shadowy(p)); }

// ------------------------------------------------------------------ the battlefield of Kurukshetra at dusk
const KURU = defSet("kuru", "kuru");
const ARROWMAT = toon(0xc8a46a), FLETCH = new THREE.MeshToonMaterial({ color: 0xfaf6ee, gradientMap: ramp, side: THREE.DoubleSide });
function arrow(len = 1.6) {   // tip at the origin, shaft along +y
  const a = new THREE.Group(); a.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 6).translate(0, len / 2, 0), ARROWMAT, 0.008));
  const tip = mesh(new THREE.ConeGeometry(0.05, 0.16, 6).translate(0, -0.06, 0), toon(0x8a8a98), 0.006); tip.rotation.x = Math.PI; a.add(tip);
  for (const r of [0, Math.PI / 2]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.3), FLETCH); f.position.y = len - 0.18; f.rotation.y = r; a.add(f); }
  const th = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 8), toon(0x9a1a2a), 0.005); th.position.y = len - 0.4; a.add(th); return a;
}
{ const tex = canvasTex(1024, 1024, (c, w) => { c.fillStyle = "#9a7652"; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 9000; i++) { const g = 120 + Math.floor(rnd() * 50); c.fillStyle = `rgba(${g + 20},${g - 5},${g - 40},${0.25 + rnd() * 0.3})`; c.fillRect(rnd() * w, rnd() * w, 2 + rnd() * 6, 2 + rnd() * 3); }
    c.strokeStyle = "rgba(90,60,40,.35)"; c.lineWidth = 6; for (let i = 0; i < 26; i++) { c.beginPath(); const y = rnd() * w; c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + 40 - rnd() * 80, w * 0.6, y + 40 - rnd() * 80, w, y + 30 - rnd() * 60); c.stroke(); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(14, 14);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshToonMaterial({ map: tex, gradientMap: ramp })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; KURU.add(gr);
  // far hills
  for (let i = 0; i < 18; i++) { const h = mesh(new THREE.SphereGeometry(1, 16, 10), toon(i % 2 ? 0x6a6a78 : 0x7a7480), 0); h.scale.set(18 + rnd() * 22, 5 + rnd() * 7, 10); const a = -2.6 + i * 0.31; h.position.set(Math.sin(a) * 150, -1, -Math.cos(a) * 150); KURU.add(h); }
  // the bed of arrows: Bhishma lies on it, feet at z = 0, head at z = -2.9, about 0.95 above the ground
  const bed = new THREE.Group(); KURU.add(bed); KURU.userData.bed = bed;
  for (let i = 0; i < 46; i++) { const a = arrow(1.12 + rnd() * 0.25); const z = -0.1 - rnd() * 2.7, x = (rnd() - 0.5) * 1.0; a.position.set(x, 0, z); a.rotation.set((rnd() - 0.5) * 0.35, rnd() * 3, (rnd() - 0.5) * 0.35 + x * 0.25); bed.add(a); }
  for (let i = 0; i < 7; i++) { const a = arrow(0.7 + rnd() * 0.3); a.position.set((rnd() - 0.5) * 0.7, 1.05, -0.3 - rnd() * 1.9); a.rotation.set((rnd() - 0.5) * 0.7, rnd() * 3, (rnd() - 0.5) * 0.7); a.scale.setScalar(0.8); bed.add(a); }   // arrows standing in him
  // fallen arrows, shields, a broken wheel
  for (let i = 0; i < 160; i++) { const a = arrow(1.2); const r = 3 + rnd() * 40, q = rnd() * 7; a.position.set(Math.sin(q) * r, 0.03 + rnd() * 0.1, Math.cos(q) * r - 2); a.rotation.set(Math.PI / 2 - 0.1 - rnd() * 0.5, 0, q * 3); KURU.add(a); }
  for (let i = 0; i < 14; i++) { const s = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 20), toon(i % 2 ? 0xb8b0a0 : 0x9a6a3a), 0.02); const r = 5 + rnd() * 25, q = rnd() * 7; s.position.set(Math.sin(q) * r, 0.05, Math.cos(q) * r - 2); s.rotation.set(rnd() * 0.3, 0, rnd() * 0.3); KURU.add(s); }
  const wheel = new THREE.Group(); wheel.add(mesh(new THREE.TorusGeometry(1.3, 0.1, 10, 40), toon(0xd8a030), 0.02)); wheel.add(mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 16).rotateX(Math.PI / 2), toon(0x9a1a2a), 0.015));
  for (let i = 0; i < 10; i++) { const sp = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.25, 6).translate(0, 0.62, 0), toon(0xd8a030), 0.008); sp.rotation.z = i / 10 * Math.PI * 2; wheel.add(sp); }
  wheel.position.set(-4.6, 1.0, -6.5); wheel.rotation.set(-0.15, 0.6, 0.35); KURU.add(wheel);
  // two brass lamps by his head
  for (const [x, z] of [[-1.3, -3.4], [1.5, -3.6]]) { const st = new THREE.Group(); st.add(mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.1, 10).translate(0, 1.05, 0), toon(0xd8a030), 0.01));
    st.add(mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.07, 16), toon(0xd8a030), 0.01)); const cup = mesh(new THREE.CylinderGeometry(0.22, 0.12, 0.12, 14).translate(0, 2.15, 0), toon(0xd8a030), 0.01); st.add(cup);
    const f = flame(0.38); f.position.set(0, 2.24, 0); st.add(f); FLAMES.push(f); const gl = bill(glow(GLOW_O, 3.2, 0xffffff, 0.75)); gl.position.y = 2.5; st.add(gl);
    const pl = new THREE.PointLight(0xffa850, 6, 8, 1.4); pl.position.y = 2.6; st.add(pl); st.position.set(x, 0, z); KURU.add(st); }
  // far camp fires (seen at night)
  const fires = new THREE.Group(); KURU.add(fires); KURU.userData.fires = fires;
  for (let i = 0; i < 26; i++) { const f = bill(glow(GLOW_O, 3 + rnd() * 3, 0xffffff, 0.9)); f.position.set(-60 + rnd() * 120, 0.8, -70 - rnd() * 40); fires.add(f); }
  // a tent for Karna (night, the days he stayed away)
  const tent = new THREE.Group(); const cone = mesh(new THREE.ConeGeometry(3.2, 3.6, 6, 1, true).translate(0, 1.8, 0), toon(0xe8d8b8, { side: THREE.DoubleSide }), 0.03); tent.add(cone);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), toon(0xd8262e, { side: THREE.DoubleSide })); flag.position.set(0.45, 4.1, 0); tent.add(flag); tent.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 6).translate(0, 3.9, 0), toon(0x6a4a2a), 0.006));
  tent.position.set(14, 0, 14); KURU.add(tent); KURU.userData.tent = tent;
}


// the royal court (flashback)
const SABHA = defSet("sabha", "court");
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), toon(0x4a2a24)); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; SABHA.add(fl);
  const cp = new THREE.Mesh(new THREE.PlaneGeometry(5, 40), toon(0xa81a26)); cp.rotation.x = -Math.PI / 2; cp.position.set(0, 0.02, 0); SABHA.add(cp);
  for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) { const pl = mesh(new THREE.CylinderGeometry(0.55, 0.65, 11, 16).translate(0, 5.5, 0), toon(0xe8b84a, { emissive: 0x5a3008, emissiveIntensity: 0.25 }), 0.03); pl.position.set(sx * 7.5, 0, 2 - i * 6); SABHA.add(pl);
    const f = flame(0.45); f.position.set(sx * 6.7, 4.2, 2 - i * 6); SABHA.add(f); FLAMES.push(f); const gl = bill(glow(GLOW_O, 3.5, 0xffffff, 0.7)); gl.position.set(sx * 6.7, 4.6, 2 - i * 6); SABHA.add(gl); }
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), toon(0x6a2a2a)); wall.position.set(0, 15, -20); SABHA.add(wall);
  for (let i = 0; i < 9; i++) { const d = mesh(new THREE.TorusGeometry(1.6, 0.18, 8, 28, Math.PI), toon(0xffc83a), 0.02); d.position.set(-16 + i * 4, 6, -19.8); SABHA.add(d); }
  const throne = new THREE.Group(); throne.add(mesh(new THREE.BoxGeometry(3, 1.2, 2).translate(0, 0.6, 0), toon(0xffc83a), 0.03)); throne.add(mesh(new THREE.BoxGeometry(3, 3, 0.4).translate(0, 2.2, -0.8), toon(0xd8a030), 0.03));
  throne.position.set(0, 0, -12); SABHA.add(throne); }

// ------------------------------------------------------------------ helpers (as in tools/hanuman/stories3d.js)
const R3 = (t, az, d, h = 0.3, lh = 0, fov = 46) => ({ t, az, d, h, lh, fov });
const RAWC = (c0, c1, l0, l1, fov = 46) => ({ raw: [c0, c1, l0, l1], fov });
const Lk = (a, k) => Array.isArray(a) ? lerp(a[0], a[1], k) : a;
const headW = code => PEO[code].userData.head.getWorldPosition(new THREE.Vector3());
function camRig(c, k) {
  if (c.raw) { const [c0, c1, l0, l1] = c.raw.map(p => Array.isArray(p) ? v(...p) : typeof p === "string" ? headW(p) : p); return [c0.clone().lerp(c1, k), l0.clone().lerp(l1, k), c.fov]; }
  const T = Array.isArray(c.t) ? v(...c.t) : headW(c.t), az = Lk(c.az, k) * Math.PI / 180, d = Lk(c.d, k), h = Lk(c.h, k), lh = Lk(c.lh ?? 0, k);
  return [T.clone().add(v(Math.sin(az) * d, h, Math.cos(az) * d)), T.clone().add(v(0, lh, 0)), c.fov];
}
function setPose(p, name, t) {
  const [r, l] = p.userData.arms; r.rotation.set(0, 0, -0.25); l.rotation.set(0, 0, 0.25);
  p.userData.body.position.set(0, 0, 0); p.userData.body.scale.set(1, 1, 1); p.userData.body.rotation.set(0, 0, 0); p.userData.head.rotation.set(0, 0, 0);
  switch (name) {
    case "point": l.rotation.set(-1.45, 0, 0.15 + 0.04 * Math.sin(t * 5)); break;
    case "hips": r.rotation.set(0.2, 0, -0.55); l.rotation.set(0.2, 0, 0.55); break;
    case "laugh": r.rotation.set(-0.7, 0, 0.75); l.rotation.set(-0.7, 0, -0.75); p.userData.body.position.y = 0.03 * Math.abs(Math.sin(t * 12)); p.userData.head.rotation.x = -0.15; break;
    case "head down": p.userData.head.rotation.x = 0.35; r.rotation.set(0.1, 0, -0.12); l.rotation.set(0.1, 0, 0.12); break;
    case "weep": p.userData.body.rotation.x = 0.55 + 0.03 * Math.sin(t * 7); r.rotation.set(-1.2, 0, 0.25); l.rotation.set(-1.2, 0, -0.25); p.userData.head.rotation.x = 0.25; break;
    case "kneel": p.userData.body.rotation.x = 0.18; r.rotation.set(-0.5, 0, 0.1); l.rotation.set(-0.5, 0, -0.1); p.userData.head.rotation.x = 0.1; break;
    case "plead": p.userData.body.rotation.x = 0.12; r.rotation.set(-1.0, 0, 0.45); l.rotation.set(-1.0, 0, -0.45); break;
    case "walk": r.rotation.set(0.5 * Math.sin(t * 5), 0, -0.2); l.rotation.set(-0.5 * Math.sin(t * 5), 0, 0.2); p.userData.body.position.y = 0.03 * Math.abs(Math.sin(t * 5)); break;
  }
}
const sit = (p, k = 0.62) => { p.userData.body.scale.y = k; };
function put(code, spec) { const p = PEO[code]; p.visible = true; p.position.set(spec[0], spec[1], spec[2]); p.rotation.set(0, spec[3] || 0, 0); p.scale.setScalar(spec[4] ?? 1); return p; }
function lieBhishma(t, look = 0.75, f = "rest") { const p = put("BI", [0, 0.95, 0, 0, 1]); p.rotation.x = -Math.PI / 2; setPose(p, null, t);
  p.userData.arms[0].rotation.set(0, 0, -0.12); p.userData.arms[1].rotation.set(0, 0, 0.12); p.userData.head.rotation.set(-0.15, look, 0); face("BI", f, t); }
// lip-sync: the speaking character's mouth follows the voice loudness while their own line plays
let TL = null, ENV = [], SPEAK = [];
const env = t => { const i = t * 30, a = Math.floor(i); return lerp(ENV[a] || 0, ENV[a + 1] || 0, i - a); };
const talking = (code, t) => SPEAK.some(([w, a, b]) => w === code && t >= a && t <= b) && env(t) > 0.2;
function face(code, f, t) { const p = PEO[code]; p.userData.setFace(talking(code, t) ? (Math.sin(t * 19) > -0.3 ? "talk" : f) : f); }
const shake = (t, a) => v(Math.sin(t * 1.3) * 0.03 + Math.sin(t * 7.1) * a, Math.sin(t * 1.7) * 0.02 + Math.sin(t * 8.3) * a, 0);

// ------------------------------------------------------------------ shots (times from the stitched voice; P(n) = line n of the script)
const P = n => TL.paras[n - 1], S = n => P(n).start, E = n => P(n).end, T = (n, f) => S(n) + f * (E(n) - S(n));
const KNEEL_HEAD = [1.05, 0, -2.45, -Math.PI / 2, 1];   // Karna by Bhishma's head, facing him
const KNEEL_FEET = [0, 0, 1.1, Math.PI, 1];             // Karna at his feet
function shots() { return [
  // 1 cold open: Bhishma to Karna, over Karna's shoulder
  [0, { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, -0.45, "kind"); const k = put("KA", KNEEL_HEAD); setPose(KARNA, "kneel", t); sit(KARNA); face("KA", "hurt", t); },
    c: () => { const a = headW("BI"), b = headW("KA"), m = a.lerp(b, 0.5); return R3([m.x, m.y, m.z], [-50, -60], [5.0, 4.6], 2.6, -0.2, 40); }, card: 1 }],
  // "moments earlier": the field, Bhishma alone on the arrows
  [E(1) + 0.25, { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, 0.2, "rest"); }, c: R3([0, 0.9, -1.4], [-38, -20], [11, 8.5], 5.5, -0.6, 42), card: 2 }],
  [T(2, 0.62), { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, -0.5, "rest"); }, c: R3([0, 1.0, -1.3], [-104, -94], [6.2, 5.6], 3.0, -0.4, 40) }],
  // 3 the insult in the court (flashback, sepia)
  [S(3) - 0.2, { set: "sabha", mood: "court", sepia: 1, run: (lt, t) => { put("BI", [-1.6, 0, 0.6, 0.9, 1]); setPose(BHISHMA, "point", t); face("BI", "angry", t);
      put("KA", [1.6, 0, 0.6, -0.9, 1]); setPose(KARNA, "hips", t); face("KA", "shock", t); put("K1", [-3.3, 0, -1.6, 0.6, 0.95]); setPose(KING1, "laugh", t); face("K1", "grin", t); put("K2", [3.4, 0, -1.8, -0.6, 0.95]); setPose(KING2, "laugh", t + 1); face("K2", "grin", t); },
    c: R3([0, 1.9, 0.4], [-4, 4], [9.4, 8.8], 0.4, -0.3, 46) }],
  [T(3, 0.58), { set: "sabha", mood: "court", sepia: 1, run: (lt, t) => { put("BI", [-1.6, 0, 0.6, 0.9, 1]); setPose(BHISHMA, "point", t); face("BI", "angry", t); put("KA", [1.6, 0, 0.6, -0.9, 1]); setPose(KARNA, "head down", t); face("KA", "hurt", t); },
    c: R3("KA", [-48, -40], [3.4, 3.1], 0.0, -0.25, 42) }],
  // 4 ten days away: Karna alone by his tent at night, the battle glowing far off
  [S(4) - 0.2, { set: "kuru", mood: "kurunight", sepia: 0.6, run: (lt, t) => { put("KA", [12, 0, 10.5, Math.PI * 0.78, 1]); setPose(KARNA, "hips", t); face("KA", "hurt", t); },
    c: R3("KA", [-30, -42], [8.5, 7.8], 0.4, -0.9, 44) }],
  // 5 Bhishma falls; Karna comes alone and weeps at his feet
  [S(5) - 0.2, { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, 0, "rest"); const z = lerp(9, 1.6, seg(lt, 0, 3.2)); put("KA", [0.2, 0, z, Math.PI, 1]); setPose(KARNA, "walk", t); face("KA", "hurt", t); },
    c: R3([0, 1.2, 1.5], [-150, -140], [9, 8], 2.2, -0.4, 44) }],
  [T(5, 0.6), { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, 0, "rest"); put("KA", KNEEL_FEET); setPose(KARNA, "weep", t); sit(KARNA); face("KA", "cry", t); },
    c: R3([0, 1.1, 0.0], [66, 56], [6.6, 6.0], 1.2, -0.2, 42) }],
  // 6 "Grandsire... I am Radha's son."
  [S(6) - 0.15, { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, 0, "rest"); put("KA", KNEEL_FEET); setPose(KARNA, "plead", t); sit(KARNA); face("KA", "hurt", t); },
    c: R3("KA", [128, 120], [4.2, 3.8], 0.7, -0.45, 40) }],
  // 7 "the one you always looked on with hate": Bhishma's closed eyes, then Karna again
  [S(7) - 0.15, { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, 0.7, "rest"); put("KA", KNEEL_FEET); setPose(KARNA, "plead", t); sit(KARNA); face("KA", "hurt", t); },
    c: R3([0, 1.2, -0.2], [128, 120], [7.4, 6.9], 2.4, -0.4, 42) }],
  [T(7, 0.45), { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, 0, "rest"); put("KA", KNEEL_FEET); setPose(KARNA, "plead", t); sit(KARNA); face("KA", "cry", t); },
    c: R3("KA", [-128, -136], [4.0, 3.7], 0.7, -0.45, 40) }],
  // (sample ends here; lines 8-26 follow)
  [E(7) + 0.5, { set: "kuru", mood: "kuru", run: (lt, t) => { lieBhishma(t, 0.6, "kind"); put("KA", KNEEL_FEET); setPose(KARNA, "weep", t); sit(KARNA); face("KA", "cry", t); },
    c: R3([0, 1.1, -1.2], [70, 80], [6.5, 6.0], 1.4, -0.3, 42) }],
]; }

// ------------------------------------------------------------------ timeline
let SHOTS3 = [];
const VO = "voiceover/karna-bhishma/karna-bhishma";
const NAMES = { BHISHMA: "भीष्म", KARNA: "कर्ण" }, CODE = { BHISHMA: "BI", KARNA: "KA" };
const READY_TL = Promise.all([fetch(VO + "-timeline.json").then(r => r.json()), fetch(VO + "-env.json").then(r => r.json())]).then(([d, e]) => {
  TL = d; ENV = e; window.DURATION = TO || Math.round((d.duration + 0.5) * 10) / 10;
  for (const p of d.paras) if (CODE[p.speaker]) SPEAK.push([CODE[p.speaker], p.start, p.end]);
  SHOTS3 = shots().map(([a, x]) => ({ t0: a, x })); SHOTS3.forEach((s, i) => s.t1 = i + 1 < SHOTS3.length ? SHOTS3[i + 1].t0 : window.DURATION);
  window.SHOTS = SHOTS3.map(s => [s.t0]);
});

// ------------------------------------------------------------------ overlays
const capEl = document.getElementById("cap"), capTx = capEl.querySelector(".tx"), capWho = capEl.querySelector(".who"), cardEl = document.getElementById("card"), topEl = document.getElementById("topq"), srcEl = document.getElementById("src"), fadeEl = document.getElementById("fade");
let FACEBOX = [];
function faceBoxes() { FACEBOX = []; for (const p of Object.values(PEO)) { if (!p.visible) continue; let vis = true; for (let o = p.parent; o; o = o.parent) if (o.visible === false) vis = false; if (!vis) continue;
  const c = p.userData.head.getWorldPosition(new THREE.Vector3()), s = p.scale.x * 0.68; const a = c.clone().project(camera); if (a.z > 1 || Math.abs(a.x) > 1.2 || Math.abs(a.y) > 1.2) continue;
  const up = c.clone().add(camera.up.clone().multiplyScalar(s)).project(camera); const x = (a.x + 1) / 2 * 540, y = (1 - a.y) / 2 * 960, r = Math.abs((1 - up.y) / 2 * 960 - y); FACEBOX.push([x - r, y - r, x + r, y + r * 1.15]); } }
const hitsFace = b => FACEBOX.some(f => b[0] < f[2] && b[2] > f[0] && b[1] < f[3] && b[3] > f[1]);
let lastLine = null;
function caption(t) {
  const p = TL.paras.find(x => t >= x.start - 0.15 && t < x.end + 0.45);
  const top = p && p.n === 1;   // the cold-open quote sits at the top
  topEl.style.opacity = top ? Math.min(1, (t - p.start + 0.15) / 0.3) : 0; if (top) { capEl.style.opacity = 0; return; }
  if (!p) { capEl.style.opacity = 0; lastLine = null; return; }
  if (p !== lastLine) { const q = CODE[p.speaker]; capTx.textContent = q ? `“${p.text}”` : p.text; capWho.textContent = q ? NAMES[p.speaker] : ""; capWho.style.display = q ? "inline-block" : "none"; lastLine = p; capEl._y = null; }
  capEl.style.opacity = Math.min(1, (t - p.start + 0.15) / 0.25, (p.end + 0.45 - t) / 0.2).toFixed(3);
  const w = capEl.offsetWidth, h = capEl.offsetHeight, box = y => [270 - w / 2, y, 270 + w / 2, y + h];
  if (capEl._y == null || hitsFace(box(capEl._y))) { const c = [640, 720, 560, 800]; capEl._y = c.find(y => !hitsFace(box(y))) ?? 640; capEl.style.top = capEl._y + "px"; }
}

// ------------------------------------------------------------------ render
let curSet3 = null;
async function render(t) {
  await READY_TL;
  const Sh = SHOTS3.find(s => t < s.t1) || SHOTS3[SHOTS3.length - 1], { t0, t1, x } = Sh, lt = t - t0, k = ease(seg(t, t0, t1));
  if (curSet3 !== x.set) { for (const [n, s] of Object.entries(SETS)) s.group.visible = n === x.set; curSet3 = x.set; }
  applyMood(x.mood || SETS[x.set].mood);
  for (const p of Object.values(PEOPLE)) p.visible = false;
  if (typeof COURT !== "undefined" && COURT.userData) for (const o of COURT.children) if (o.userData && o.userData.ravanaOnly) o.visible = false;
  for (const p of Object.values(PEO)) { p.visible = false; p.rotation.set(0, 0, 0); p.scale.setScalar(1); setPose(p, null, t); }
  KURU.userData.bed.visible = true; KURU.userData.fires.visible = x.mood === "kurunight";
  x.run(lt, t, k);
  for (const p of Object.values(PEO)) if (p.visible) p.userData.body.scale.x = 1 + 0.012 * Math.sin(t * 2.4 + p.id);
  FLAMES.forEach((f, i) => f.scale.set(f.scale.x, f.scale.x * (1 + 0.14 * Math.sin(t * 13 + i * 2.3) + 0.08 * Math.sin(t * 23 + i)), f.scale.z));
  scene.updateMatrixWorld();
  let [cp, lp, fov] = camRig(typeof x.c === "function" ? x.c() : x.c, k);
  cp.add(shake(t, 0.002));
  camera.fov = fov; camera.updateProjectionMatrix(); camera.position.copy(cp); camera.lookAt(lp); camera.updateMatrixWorld();
  sky.position.copy(camera.position); BILL.forEach(b => b.quaternion.copy(camera.quaternion));
  key.target.position.copy(lp); key.position.copy(lp).add(v(14, 22, 16));
  halo.visible = haloGlow.visible = spark.visible = kLight.visible = false;
  renderer.domElement.style.filter = x.sepia ? `sepia(${0.55 * x.sepia}) saturate(${1 - 0.25 * x.sepia}) brightness(0.96)` : "none";
  // overlays: line captions, the "moments earlier" card, source tag, a soft dip to black between shots
  faceBoxes(); caption(t);
  const card = x.card === 2 ? Math.min(1, seg(t, t0, t0 + 0.3)) * (1 - seg(t, t0 + 2.2, t0 + 2.6)) : 0; cardEl.style.opacity = card.toFixed(3);
  srcEl.style.opacity = (seg(t, S(2), S(2) + 0.4) * (1 - seg(t, E(5), E(5) + 0.4))).toFixed(3);
  const dip = SHOTS3.reduce((m, s) => Math.max(m, s.t0 > 0 ? 1 - Math.min(1, Math.abs(t - s.t0) / 0.18) : 0), 0);
  fadeEl.style.opacity = (Math.max(0.55 * dip, seg(t, window.DURATION - 0.6, window.DURATION))).toFixed(3);
  renderer.render(scene, camera);
}
window.render = render; window.__dbg = () => JSON.stringify(Object.fromEntries(Object.entries(PEO).filter(([k,p])=>p.visible).map(([k,p])=>{const h=headW(k);return [k,[h.x,h.y,h.z].map(a=>+a.toFixed(2))];})).concat ? 0 : Object.fromEntries(Object.entries(PEO).filter(([k,p])=>p.visible).map(([k,p])=>{const h=headW(k);return [k,[h.x,h.y,h.z].map(a=>+a.toFixed(2))];})));
if (Q.has("clean")) { const st = document.createElement("style"); st.textContent = ".ov{display:none!important}"; document.head.appendChild(st); }
window.READY = Promise.all([document.fonts.load("30px 'Tiro Devanagari Hindi'"), READY_TL]).then(() => document.fonts.ready);

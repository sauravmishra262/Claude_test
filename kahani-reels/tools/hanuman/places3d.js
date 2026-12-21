// ================================================================== Hanuman: 5 places where his marks remain (map reel), hanuman-places-3d.html
// Story formula from the owner's reference reels: same words on screen and in the voice at second 0, a promise + counter by 5 s,
// a new place every ~4-6 s (map glide -> dive into a light beam -> the place), the opening question answered at the end, a loop.
SEA.userData.eyes.visible = false; SEA.userData.ring.visible = false;
PEO.HB = BABY;

Object.assign(MOODS, {
  space: { top: 0x020308, mid: 0x050916, low: 0x0a1226, sun: 0, fog: 0x04060e, fn: 300, ff: 1200, hs: 0xfff4e0, hg: 0x2a3448, hi: 1.6, kc: 0xfff0d8, ki: 2.3 },
  rocky: { top: 0x3a8ae8, mid: 0x9ad0f8, low: 0xfff0d8, sun: 1, fog: 0xf0e0c8, fn: 60, ff: 400, hs: 0xffffff, hg: 0xd8b080, hi: 1.8, kc: 0xfff0d8, ki: 2.5 },
  pine: { top: 0x4a7ad8, mid: 0xb0c8f0, low: 0xffe8d0, sun: 1.2, fog: 0xd8e0f0, fn: 60, ff: 420, hs: 0xffffff, hg: 0x90a880, hi: 1.8, kc: 0xfff0d8, ki: 2.4 },
  katha: { top: 0x0a0c2a, mid: 0x2a1a4a, low: 0x8a4a3a, sun: 0, fog: 0x2a1a30, fn: 30, ff: 200, hs: 0xffc8a0, hg: 0x2a1020, hi: 1.25, kc: 0xffb070, ki: 1.6 },
});

// ------------------------------------------------------------------ the map of India (official outline, Natural Earth India view)
const MAPG = defSet("map", "space"); stars(MAPG, 2600);
const MK = 1.0, LON0 = 80, LAT0 = 22;
const geo = (lon, lat, y = 0) => v((lon - LON0) * MK, y, -(lat - LAT0) * MK);
function mapShape(ring) { const s = new THREE.Shape(); ring.forEach(([lo, la], i) => { const x = (lo - LON0) * MK, y = (la - LAT0) * MK; i ? s.lineTo(x, y) : s.moveTo(x, y); }); return s; }
const pathOf = (c, ring, X, Y) => { c.beginPath(); ring.forEach(([lo, la], i) => { const x = X(lo), y = Y(la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); };
// land texture: lon 68..98, lat 6..38
const LX = lo => (lo - 68) / 30 * 1024, LY = la => (38 - la) / 32 * 1024;
const landTex = canvasTex(1024, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#efe6dc"); g.addColorStop(0.12, "#9a8a6a"); g.addColorStop(0.2, "#6e8a48"); g.addColorStop(0.45, "#86a24c"); g.addColorStop(0.7, "#5e9a3e"); g.addColorStop(1, "#3e8a3a"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const blob = (lo, la, r, col) => { const q = c.createRadialGradient(LX(lo), LY(la), 0, LX(lo), LY(la), r); q.addColorStop(0, col); q.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = q; c.fillRect(0, 0, w, h); };
  blob(71.5, 27, 170, "rgba(214,180,110,0.9)"); blob(77, 21, 150, "rgba(170,150,80,0.45)"); blob(76, 11, 120, "rgba(40,120,50,0.6)"); blob(92, 25, 140, "rgba(40,110,50,0.6)"); blob(80, 32.5, 160, "rgba(240,236,232,0.55)");
  seed = 77; for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd() > 0.5 ? "255,255,230" : "20,40,10"},${0.04 + rnd() * 0.08})`; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 5); }
  c.strokeStyle = "rgba(60,80,120,0.55)"; c.lineWidth = 2.5; c.globalAlpha = 0.6;   // a few rivers
  for (const r of [[[78, 30.5], [79, 28], [81.8, 25.4], [84, 25.5], [88, 24.5], [88.6, 22]], [[73.8, 20], [77, 18.5], [80.5, 16.5], [81.5, 16.2]], [[74, 22.5], [77, 22.7], [80, 22.9], [81.6, 22.7]], [[75.7, 14.5], [78, 12.6], [79.8, 11]]]) { c.beginPath(); r.forEach(([lo, la], i) => i ? c.lineTo(LX(lo), LY(la)) : c.moveTo(LX(lo), LY(la))); c.stroke(); }
  c.globalAlpha = 1; c.strokeStyle = "#fff6d8"; c.lineWidth = 4; for (const ring of INDIA_MAP.IN) { pathOf(c, ring, LX, LY); c.stroke(); } });
landTex.repeat.set(1 / (30 * MK), 1 / (32 * MK)); landTex.offset.set(12 / 30, 16 / 32);
const LANDM = new THREE.MeshToonMaterial({ map: landTex, gradientMap: ramp }), SIDEM = toon(0x4a3a2a), NEIGHM = toon(0x34343e), NSIDE = toon(0x22222a);
for (const [code, rings] of Object.entries(INDIA_MAP)) for (const ring of rings) {
  const india = code === "IN"; const g = new THREE.ExtrudeGeometry(mapShape(ring), { depth: india ? 0.45 : 0.22, bevelEnabled: false });
  const m = new THREE.Mesh(g, india ? [LANDM, SIDEM] : [NEIGHM, NSIDE]); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; MAPG.add(m); }
// sea: dark blue with a soft teal glow along the coasts, fading to black at the edges (lon 50..110, lat -12..52)
const OX = lo => (lo - 50) / 60 * 1024, OY = la => (52 - la) / 64 * 1024;
const seaTex = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = "#0a2450"; c.fillRect(0, 0, w, h);
  c.save(); c.shadowColor = "rgba(90,200,230,0.9)"; c.shadowBlur = 40; c.strokeStyle = "rgba(90,190,220,0.8)"; c.lineWidth = 10; for (const rings of Object.values(INDIA_MAP)) for (const r of rings) { pathOf(c, r, OX, OY); c.stroke(); } c.restore();
  const q = c.createRadialGradient(w / 2, h * 0.5, w * 0.2, w / 2, h * 0.5, w * 0.62); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(1, "rgba(2,3,8,1)"); c.fillStyle = q; c.fillRect(0, 0, w, h); });
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(60 * MK, 64 * MK), new THREE.MeshBasicMaterial({ map: seaTex })); s.rotation.x = -Math.PI / 2; s.position.copy(geo(80, 20, -0.02)); MAPG.add(s); }

// light beams, labels and the gold route
const PLACES = [
  { n: "अंजनाद्रि", st: "कर्नाटक", lo: 76.47, la: 15.34 },
  { n: "चित्रकूट", st: "मध्य प्रदेश", lo: 80.87, la: 25.15 },
  { n: "जाखू, शिमला", st: "हिमाचल प्रदेश", lo: 77.18, la: 31.10 },
  { n: "रामेश्वरम", st: "तमिलनाडु", lo: 79.31, la: 9.29 },
  { n: "बद्रीनाथ", st: "उत्तराखंड", lo: 79.49, la: 30.74 },
];
const beamTex = canvasTex(64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,220,150,0)"); g.addColorStop(0.55, "rgba(255,214,130,0.45)"); g.addColorStop(1, "rgba(255,248,220,1)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const BEAMS = PLACES.map((p, i) => { const g = new THREE.Group(); g.position.copy(geo(p.lo, p.la, 0.45));
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.22, 7, 20, 1, true).translate(0, 3.5, 0), additive(beamTex, 0xffd890, 0.7));
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 7, 10, 1, true).translate(0, 3.5, 0), additive(beamTex, 0xffffff, 1));
  const base = bill(glow(GLOW_W, 2.4, 0xffd890, 1)); base.position.y = 0.15; const ring = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.42, 32), additive(GLOW_W, 0xffe0a0, 1)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03;
  g.add(outer, core, base, ring); g.userData = { outer, core, base, ring }; MAPG.add(g); return g; });
const ROUTEM = new THREE.MeshBasicMaterial({ color: 0xffcf5a, fog: false }), ROUTEG = additive(GLOW_W, 0xffb840, 0.0);
const ROUTES = PLACES.slice(1).map((p, i) => { const a = geo(PLACES[i].lo, PLACES[i].la, 0.5), b = geo(p.lo, p.la, 0.5), d = a.distanceTo(b);
  const mid = a.clone().lerp(b, 0.5); mid.y += 0.6 + d * 0.22; const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 90, 0.075, 6), ROUTEM); MAPG.add(m); m.userData.curve = curve; return m; });
const SPARK = bill(glow(GLOW_W, 1.4, 0xffe8a0, 1)); MAPG.add(SPARK);
function mapState(lit, routes = [], active = -1, t = 0) {   // lit: 0..1 per place; routes: 0..1 per leg
  BEAMS.forEach((b, i) => { const a = lit[i] || 0, on = i === active ? 1 + 0.18 * Math.sin(t * 6) : 1; b.visible = a > 0.01; b.scale.set(1, Math.max(0.01, easeOut(Math.min(1, a * 1.4))) * (i === active ? 1.25 : 1), 1);
    b.userData.outer.material.opacity = 0.55 * a * on; b.userData.core.material.opacity = a; b.userData.base.material.opacity = a * on; b.userData.ring.material.opacity = a * 0.8; b.userData.ring.scale.setScalar(1 + (i === active ? 0.4 * ((t * 1.2) % 1) : 0)); });
  SPARK.visible = false;
  ROUTES.forEach((r, i) => { const k = Math.max(0, Math.min(1, routes[i] || 0)); r.visible = k > 0.001; r.geometry.setDrawRange(0, Math.floor(k * 90) * 6 * 6);
    if (k > 0.001 && k < 0.999) { SPARK.visible = true; SPARK.position.copy(r.userData.curve.getPoint(k)); } }); }

// ------------------------------------------------------------------ places
// Anjanadri: a hill of round orange granite boulders with white steps and a small temple on top
const ANJ = defSet("anjana", "rocky");
{ const g = new THREE.Mesh(new THREE.CircleGeometry(300, 64), toon(0x8ab84a)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; ANJ.add(g);
  seed = 51; const BOULD = [0xd8945a, 0xc8844a, 0xe0a46a, 0xb8744a];
  for (let i = 0; i < 60; i++) { const lv = Math.floor(i / 12), r = 6.5 - lv * 1.25, a = rnd() * 6.28; const b = mesh(new THREE.SphereGeometry(1.3 + rnd() * 1.1, 14, 10), toon(BOULD[i % 4]), 0.04); b.scale.set(1.2, 0.85, 1.1); b.position.set(Math.cos(a) * r * (0.5 + rnd() * 0.5), 0.6 + lv * 1.3, Math.sin(a) * r * (0.5 + rnd() * 0.5) - 6); ANJ.add(shadowy(b)); }
  for (let i = 0; i < 22; i++) { const s = mesh(new THREE.BoxGeometry(1.4, 0.22, 0.5), toon(0xfff4e8), 0.01); const k = i / 22; s.position.set(Math.sin(k * 7) * 2.2 * (1 - k), 0.25 + k * 6.3, -6 + 5.2 * (1 - k)); s.rotation.y = Math.sin(k * 7) * 0.5; ANJ.add(shadowy(s)); }
  const tmp = new THREE.Group(); tmp.add(mesh(new THREE.BoxGeometry(2.2, 1.6, 2.2).translate(0, 0.8, 0), toon(0xfff8f0), 0.03)); tmp.add(mesh(new THREE.ConeGeometry(1.2, 1.8, 4).rotateY(Math.PI / 4).translate(0, 2.5, 0), toon(0xfff0e0), 0.03));
  const pole = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6).translate(0, 4.0, 0), toon(0x6a4a2a)); tmp.add(pole); const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.55), new THREE.MeshBasicMaterial({ color: 0xff7a1a, side: THREE.DoubleSide })); flag.position.set(0.45, 4.5, 0); tmp.add(flag); ANJ.userData.flag = flag;
  tmp.position.set(1.6, 7.2, -7.5); ANJ.add(shadowy(tmp));
  for (let i = 0; i < 30; i++) { const a = rnd() * 6.28, r = 14 + rnd() * 50; ANJ.add(tree(Math.cos(a) * r, Math.sin(a) * r - 12, 1.6 + rnd())); }
  for (let i = 0; i < 12; i++) { const h = 6 + rnd() * 8, b = mesh(new THREE.SphereGeometry(h, 12, 8), toon(BOULD[i % 4]), 0.08); b.scale.y = 0.6; b.position.set(-70 + i * 13, 0, -60 - rnd() * 20); ANJ.add(b); }
  for (let i = 0; i < 8; i++) ANJ.add(cloud((rnd() - 0.5) * 160, 22 + rnd() * 12, -70 - rnd() * 60, 3 + rnd() * 2)); }
// Chitrakoot (Hanuman Dhara): a forest cliff where the stream falls
const CHI = defSet("chitra", "forest");
{ const g = new THREE.Mesh(new THREE.CircleGeometry(300, 64), toon(0x6cb84a)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; CHI.add(g);
  seed = 61; for (let i = 0; i < 14; i++) { const r = mesh(new THREE.DodecahedronGeometry(2.6 + rnd() * 1.6, 1), toon(i % 2 ? 0x8a7a6a : 0x9a8a78), 0.05); r.scale.set(1.3, 1.6, 1); r.position.set(-9 + i * 1.5, 1.5 + (i % 3) * 1.6, -6.5 - (i % 2) * 1.2); CHI.add(shadowy(r)); }
  const pool = new THREE.Mesh(new THREE.CircleGeometry(3.2, 40), new THREE.MeshToonMaterial({ color: 0x5ab8e8, gradientMap: ramp })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.03, -2.4); CHI.add(pool);
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = 12 + rnd() * 50; CHI.add(tree(Math.cos(a) * r, Math.sin(a) * r - 8, 1.6 + rnd() * 1.2)); }
  for (let i = 0; i < 10; i++) { const b = mesh(new THREE.SphereGeometry(0.8 + rnd() * 0.5, 12, 10), toon(0x4ea83a), 0.03); b.scale.y = 0.6; b.position.set(-10 + rnd() * 20, 0.3, -3 + rnd() * 6); if (Math.abs(b.position.x) < 3.5) b.position.x += 7; CHI.add(shadowy(b)); } }
const WFTex = canvasTex(64, 256, (c, w, h) => { c.fillStyle = "rgba(170,225,255,0.8)"; c.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,255,255,${0.6 + rnd() * 0.4})`; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 18 + rnd() * 40); } });
WFTex.wrapS = WFTex.wrapT = THREE.RepeatWrapping;
const FALL = prop3("fall", new THREE.Group());
{ const f = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.7, 1, 16, 1, true).translate(0, -0.5, 0), new THREE.MeshBasicMaterial({ map: WFTex, transparent: true, depthWrite: false, side: THREE.DoubleSide })); FALL.add(f); FALL.userData.f = f;
  const mist = bill(glow(GLOW_W, 3.2, 0xe8fbff, 0.8)); FALL.add(mist); FALL.userData.mist = mist; }
function waterfall(top, bottom, k) { FALL.visible = k > 0.01; FALL.position.copy(top); const len = top.y - bottom.y; FALL.userData.f.scale.set(1, len * k, 1); FALL.userData.mist.position.set(0, -len * k, 0.3); FALL.userData.mist.material.opacity = 0.8 * k; }
const ARROW = prop3("arrow", new THREE.Group()); { ARROW.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4).rotateZ(Math.PI / 2), toon(0x8a5a2a))); const tip = mesh(new THREE.ConeGeometry(0.08, 0.25, 8).rotateZ(-Math.PI / 2).translate(0.8, 0, 0), toon(0xd8d8e0)); ARROW.add(tip); const tr = bill(glow(GLOW_W, 1.4, 0xfff0c0, 0.9)); ARROW.add(tr); }
// the Sanjeevani mountain Hanuman carries
const MOUNT = prop3("mount", new THREE.Group());
{ const m = mesh(new THREE.ConeGeometry(1.5, 1.6, 9), toon(0x5a9a4a), 0.04); m.position.y = 0.8; MOUNT.add(m); const r = mesh(new THREE.CylinderGeometry(1.5, 1.2, 0.5, 9), toon(0x8a7a6a), 0.04); r.position.y = -0.2; MOUNT.add(r);
  seed = 71; for (let i = 0; i < 6; i++) { const t = mesh(new THREE.ConeGeometry(0.22, 0.6, 7), toon(0x2a7a3a), 0.01); const a = i * 1.05; t.position.set(Math.cos(a) * 0.9, 0.55 + rnd() * 0.3, Math.sin(a) * 0.9); MOUNT.add(t); }
  const herb = bill(glow(GLOW_W, 1.6, 0x9affa0, 0.95)); herb.position.y = 1.7; MOUNT.add(herb); }
// Jakhu: a pine hilltop above Shimla
const JAK = defSet("jakhu", "pine");
{ const hill = mesh(new THREE.CylinderGeometry(9, 26, 9, 28).translate(0, -4.5, 0), toon(0x5a8a4a), 0.06); hill.position.set(0, 0, -4); JAK.add(shadowy(hill));
  const top = new THREE.Mesh(new THREE.CircleGeometry(9, 40), toon(0x7aa85a)); top.rotation.x = -Math.PI / 2; top.position.set(0, 0.02, -4); top.receiveShadow = true; JAK.add(top);
  const ped = mesh(new THREE.CylinderGeometry(2.6, 3.0, 1.2, 8).translate(0, 0.6, 0), toon(0xe8d8c8), 0.03); ped.position.set(0, 0, -4); JAK.add(shadowy(ped));
  const pine = (x, y, z, s) => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.2).translate(0, 0.6, 0), toon(0x6a4a2a))); for (let i = 0; i < 3; i++) g.add(mesh(new THREE.ConeGeometry(0.9 - i * 0.22, 1.3, 8).translate(0, 1.3 + i * 0.7, 0), toon(0x2a6a3a), 0.02)); g.position.set(x, y, z); g.scale.setScalar(s); return shadowy(g); };
  seed = 81; for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = 5.5 + rnd() * 16; const x = Math.cos(a) * r, z = Math.sin(a) * r - 4; const y = r < 9 ? 0 : -(r - 9) * 0.55; if (Math.hypot(x, z + 4) < 4.5) continue; JAK.add(pine(x, y, z, 0.9 + rnd() * 0.8)); }
  for (let i = 0; i < 14; i++) { const h = 30 + rnd() * 40, x = -160 + i * 24, z = -120 - rnd() * 60; const m = mesh(new THREE.ConeGeometry(h * 0.6, h, 7), toon(0x7a8aa8), 0.1); m.position.set(x, h / 2 - 34, z); JAK.add(m); const cap = mesh(new THREE.ConeGeometry(h * 0.24, h * 0.4, 7), toon(0xffffff), 0.05); cap.position.set(x, h - 34 - h * 0.2 + 0.5, z); JAK.add(cap); }
  for (let i = 0; i < 10; i++) JAK.add(cloud((rnd() - 0.5) * 200, -4 + rnd() * 8, -30 - rnd() * 80, 3 + rnd() * 3)); }
// shivlings: the one Hanuman brought from Kailash, and Sita's sand one
const lingam = (col, glowA = 0) => { const g = new THREE.Group(); const base = mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.3, 24).translate(0, 0.15, 0), toon(0xc8a050), 0.015); const spout = mesh(new THREE.BoxGeometry(0.5, 0.14, 0.5).translate(0.68, 0.22, 0), toon(0xc8a050), 0.01);
  const l = mesh(new THREE.CapsuleGeometry(0.34, 0.5, 6, 16).translate(0, 0.72, 0), toon(col), 0.015); g.add(base, spout, l); for (const y of [0.62, 0.72, 0.82]) { const s = new THREE.Mesh(new THREE.TorusGeometry(0.345, 0.02, 6, 24), toon(0xfff4e0)); s.rotation.x = Math.PI / 2; s.position.y = y; s.scale.setScalar(0.98); g.add(s); }
  const gl = bill(glow(GLOW_W, 3, 0xffe8a0, glowA)); gl.position.y = 0.7; g.add(gl); g.userData.gl = gl; return g; };
const LING_H = prop3("lingH", lingam(0x1a1a24, 0)), LING_S = prop3("lingS", lingam(0xd8b888, 0));
// the Ram katha: diyas around the sage and listeners (uses the ashram at dusk)
const KDIYA = [[-1.8, 0.1, 0.8], [1.8, 0.1, 0.8], [-1.1, 0.1, 1.6], [1.1, 0.1, 1.6]];

// ------------------------------------------------------------------ timeline and shots
let SHOTS3 = [], SUBS = [], NOWLT = 0, NOWT = 0;
const VO = "voiceover/hanuman-5places/p5";
const KEYS = ["एक", "दो", "तीन", "चार", "पाँच", "अंजनाद्रि", "चित्रकूट", "जाखू", "रामेश्वरम", "बद्रीनाथ", "अमर", "जलधारा", "शिवलिंग", "भीम", "राम-कथा", "कमेंट", "निशान", "संजीवनी", "हैरान"];
const isKey = w => KEYS.some(k => w.replace(/[।,:!?…"]/g, "").startsWith(k));
const camAt = (cp, lp, fov = 46) => ({ raw: [cp, cp, lp, lp], fov });
// map cameras: an overview, a glide to a place, a dive into its beam
const OVER = () => camAt(v(0, 40, 27), v(0, 0, -1.5), 46);
const PL = i => geo(PLACES[i].lo, PLACES[i].la, 0.45);
const nearCam = (P, d = 15, h = 12) => [P.clone().add(v(0, h, d)), P.clone().add(v(0, 0.8, -1.5))];
function glideDive(from, i, lt, dur, diveAt) {   // from: [cp, lp] or "over"
  const [c1, l1] = nearCam(PL(i)); const [c0, l0] = from === "over" ? [v(0, 40, 27), v(0, 0, -1.5)] : nearCam(PL(from));
  const g = easeInOut(seg(lt, 0, diveAt)); let cp = c0.clone().lerp(c1, g), lp = l0.clone().lerp(l1, g);
  const d = easeIn(seg(lt, diveAt, dur)); if (d > 0) { const tgt = PL(i).clone().add(v(0, 1.2, 0)); cp.lerp(tgt.clone().add(v(0, 1.5, 1.2)), d * 0.96); lp.lerp(tgt.clone().add(v(0, -2, -0.3)), d); }
  return camAt(cp, lp, 46); }
const easeInOut = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, easeIn = k => k * k * k;
let FLASH = 0, TAG = null, STAMP = null, PROOF = null, LABELS = [];
const ALL = [1, 1, 1, 1, 1];
function hookShot(lt, t) {   // Hanuman, big and curious, with the glowing map tilted behind him like a globe
  put("H", [0, -1.9, 21.5, 0, 1.35]); setPose(HANUMAN, "chin", t); face("H", "wow", t); HANUMAN.userData.gada.visible = false;
  MAPG.rotation.x = 0.95; mapState([0, 0, 0, 0, 0.6 + 0.4 * Math.sin(t * 3)], [], 4, t); }
const HOOK = { set: "map", run: hookShot, c: () => camAt(v(0, 1.6, 30.5 - NOWLT * 0.15), v(0, 1.3, 20), 46), hook: 1 };
const SHOTDEFS = () => [
  [0, HOOK],
  // the promise: five beams switch on across India
  [B(1), { set: "map", run: (lt, t) => { const tt = [0.05, 0.2, 0.35, 0.5, 0.65].map(f => seg(t, T(1, f), T(1, f) + 0.35)); mapState(tt, [], -1, t); STAMP = t > T(1, 0.45) ? ["5 जगहें", seg(t, T(1, 0.45), T(1, 0.45) + 0.3)] : null; LABELS = []; },
    c: () => camAt(v(0, 42 - NOWLT * 1.2, 30 - NOWLT * 0.6), v(0, 0, -1.5), 46) }],
  // 1: Anjanadri
  [B(2), { set: "map", run: (lt, t) => { mapState(ALL.map((a, i) => i === 0 ? 1 : 0.55), [], 0, t); TAG = 0; LABELS = [1, 0, 0, 0, 0]; FLASH = seg(lt, 0.75, 0.95); }, c: () => glideDive("over", 0, NOWLT, 0.95, 0.55) }],
  [B(2) + 0.95, { set: "anjana", run: (lt, t) => { TAG = 0; put("HB", [0.8, 7.0, -4.6, 0.2, 1.25]); setPose(BABY, "open", t); face("HB", "smile", t); BABY.position.y = 7.0 + Math.abs(Math.sin(t * 5)) * 0.25; ANJ.userData.flag.rotation.y = 0.3 * Math.sin(t * 4); FLASH = 0.7 * (1 - seg(lt, 0, 0.35)); },
    c: { t: [0.6, 6.2, -5.0], az: [-8, 4], d: [17, 15], h: -1.0, lh: 0.4, fov: 46 } }],
  // 2: Chitrakoot
  [B(3), { set: "map", run: (lt, t) => { mapState([1, 1, 0.55, 0.55, 0.55], [seg(lt, 0, 0.7)], 1, t); TAG = 1; LABELS = [0.7, 1, 0, 0, 0]; FLASH = seg(lt, 0.95, 1.15); }, c: () => glideDive(0, 1, NOWLT, 1.15, 0.75) }],
  [B(3) + 1.15, { set: "chitra", run: (lt, t) => { TAG = 1; put("H", [0, 0, -1.2, 0.15, 1.1]); setPose(HANUMAN, "open", t); face("H", "shock", t); HANUMAN.userData.gada.visible = false; TAILFIRE.forEach(f => f.visible = true); HANUMAN.userData.tailLight.intensity = 12; FLASH = 0.7 * (1 - seg(lt, 0, 0.35)); },
    c: { t: "H", az: [-14, -6], d: [5.4, 4.8], h: 0.2, lh: -0.5, fov: 46 } }],
  [T(3, 0.52), { set: "chitra", run: (lt, t) => { TAG = 1; put("R", [0.9, 0, 1.4, -0.45, 1.05]); setPose(RAMA, "pointR", t); face("R", "normal", t); const u = seg(lt, 0.25, 0.75); ARROW.visible = u > 0 && u < 1; ARROW.position.copy(v(0.7, 1.8, 0.6).lerp(v(-0.6, 5.4, -5.2), u)); ARROW.rotation.set(0, 1.15, 0.5); },
    c: { t: [0.2, 2.3, -0.6], az: [-8, -2], d: [10.5, 9.6], h: 0.0, lh: 0.5, fov: 46 } }],
  [T(3, 0.68), { set: "chitra", run: (lt, t) => { TAG = 1; put("H", [0, 0, -1.2, 0.15, 1.1]); setPose(HANUMAN, "namaste", t); face("H", "closed", t); HANUMAN.userData.gada.visible = false; TAILFIRE.forEach(f => f.visible = lt < 0.5); HANUMAN.userData.tailLight.intensity = lt < 0.5 ? 12 : 0;
      scene.updateMatrixWorld(); const hd = headW("H"); waterfall(v(hd.x - 0.1, 7.5, hd.z - 0.6), v(hd.x, hd.y + 0.5, hd.z), seg(lt, 0, 0.5)); WFTex.offset.y = t * 1.6; },
    c: { t: "H", az: [-10, 4], d: [6.4, 5.6], h: 0.6, lh: 0.2, fov: 46 } }],
  // 3: Jakhu
  [B(4), { set: "map", run: (lt, t) => { mapState([1, 1, 1, 0.55, 0.55], [1, seg(lt, 0, 0.7)], 2, t); TAG = 2; LABELS = [0.7, 0.7, 1, 0, 0]; FLASH = seg(lt, 0.95, 1.15); }, c: () => glideDive(1, 2, NOWLT, 1.15, 0.75) }],
  [B(4) + 1.15, { set: "flight", mood: "dawn", run: (lt, t) => { TAG = 2; put("H", [0, 0, 0, -0.5, 1.0]); setPose(HANUMAN, "lift", t); face("H", "smile", t); HANUMAN.userData.gada.visible = false; HANUMAN.position.y = 0.3 * Math.sin(t * 2); HANUMAN.rotation.z = -0.12;
      scene.updateMatrixWorld(); MOUNT.visible = true; MOUNT.position.copy(headW("H")).add(v(0, 1.45, 0)); MOUNT.scale.setScalar(0.72); FLASH = 0.7 * (1 - seg(lt, 0, 0.35));
      FLIGHT.userData.clouds.forEach(c => { const q = (c.userData.ph + t * 0.35) % 1; c.position.set(c.userData.x * 1.6, c.userData.y - 4, lerp(-60, -6, q)); }); },
    c: { t: [0, 2.2, 0], az: [-28, -18], d: [9.2, 8.4], h: -0.6, lh: 0.4, fov: 46 } }],
  [T(4, 0.62), { set: "jakhu", run: (lt, t) => { TAG = 2; PROOF = ["आज", "यहाँ 108 फीट ऊँची मूर्ति है"]; put("H", [0, 1.2, -4, 0, 7.0]); setPose(HANUMAN, "bless", t); HANUMAN.userData.body.scale.x = 1; face("H", "smile", t); HANUMAN.userData.gada.visible = true; },
    c: { t: [0, 8, -4], az: [-12, 8], d: [52, 46], h: -4, lh: 1, fov: 46 } }],
  // 4: Rameswaram
  [B(5), { set: "map", run: (lt, t) => { mapState([1, 1, 1, 1, 0.55], [1, 1, seg(lt, 0, 0.75)], 3, t); TAG = 3; LABELS = [0.7, 0.7, 0.7, 1, 0]; FLASH = seg(lt, 0.95, 1.15); }, c: () => glideDive(2, 3, NOWLT, 1.15, 0.8) }],
  [B(5) + 1.15, { set: "flight", mood: "dusk", run: (lt, t) => { TAG = 3; put("H", [0, 0, 0, 0.5, 1.0]); setPose(HANUMAN, "pot", t); face("H", "smile", t); HANUMAN.userData.gada.visible = false; HANUMAN.position.y = 0.3 * Math.sin(t * 2);
      scene.updateMatrixWorld(); LING_H.visible = true; LING_H.position.copy(HANUMAN.userData.arms[1].localToWorld(v(0, -0.9, 0.2))).add(v(0, -0.25, 0)); LING_H.scale.setScalar(0.8); LING_H.userData.gl.material.opacity = 0.7; FLASH = 0.7 * (1 - seg(lt, 0, 0.35));
      FLIGHT.userData.clouds.forEach(c => { const q = (c.userData.ph + t * 0.35) % 1; c.position.set(c.userData.x * 1.6, c.userData.y - 4, lerp(-60, -6, q)); }); },
    c: { t: "H", az: [24, 14], d: [6.6, 6.0], h: 0.3, lh: -0.4, fov: 46 } }],
  [T(5, 0.55), { set: "shore", mood: "dusk", run: (lt, t) => { TAG = 3; PROOF = ["आज भी", "पहली पूजा इसी शिवलिंग की"]; put("R", [-1.5, 0, 1.6, 1.0, 1.0]); setPose(RAMA, "pointR", t); face("R", "smile", t); put("H", [1.7, 0, 1.4, -1.0, 1.0]); setPose(HANUMAN, "namaste", t); face("H", "smile", t); HANUMAN.userData.gada.visible = false;
      LING_H.visible = LING_S.visible = true; LING_H.position.set(0.15, 0, 2.5); LING_H.scale.setScalar(0.9); LING_H.userData.gl.material.opacity = 0.35 + 0.35 * seg(lt, 0.3, 1.0); LING_S.position.set(1.0, 0, 0.6); LING_S.scale.setScalar(0.75); LING_S.userData.gl.material.opacity = 0; },
    c: () => TWO("R", "H", [-4, 4], 0.9, -1.0, 46, -1.2)() }],
  // and five... the most surprising: the map waits on the last beam
  [B(6), { set: "map", run: (lt, t) => { mapState([1, 1, 1, 1, 0.5 + 0.5 * Math.abs(Math.sin(t * 3))], [1, 1, 1], 4, t); TAG = 4; LABELS = [0.7, 0.7, 0.7, 0.7, 0]; },
    c: () => { const k = easeInOut(seg(NOWLT, 0, 3.4)); const P = PL(4); return camAt(v(0, 40, 27).lerp(P.clone().add(v(0, 15, 14)), k), v(0, 0, -1.5).lerp(P.clone().add(v(0, 0.8, -1.5)), k), 46); } }],
  // 5: Badrinath, Bhima meets Hanuman
  [B(7), { set: "map", run: (lt, t) => { mapState([1, 1, 1, 1, 1], [1, 1, 1, seg(lt, 0, 0.3)], 4, t); TAG = 4; LABELS = [0, 0, 0, 0, 1]; FLASH = seg(lt, 0.3, 0.5); }, c: () => glideDive(4, 4, NOWLT, 0.5, 0.0) }],
  [B(7) + 0.5, { set: "hima", run: (lt, t) => { TAG = 4; put("BH", [-1.3, 0, 1.6, 1.15, 1.0]); setPose(BHIMA, "namaste", t); face("BH", "wow", t); BHIMA.userData.gada.visible = false;
      put("OM", [1.3, 0, 1.4, -1.15, 1.0]); setPose(OLDM, "bless", t); face("OM", "smile", t); FLASH = 0.7 * (1 - seg(lt, 0, 0.35)); softGlow(1.3, 2.2, 1.2, 6, 0.5 * seg(lt, 0.6, 1.4)); },
    c: () => TWO("BH", "OM", [-6, 4], 0.6, -0.6)() }],
  [T(7, 0.62), { set: "hima", run: (lt, t) => { TAG = 4; put("H", [0, 0, 0.6, 0, 1.05]); sit(HANUMAN); setPose(HANUMAN, "namaste", t); face("H", "closed", t); HANUMAN.userData.gada.visible = false; softGlow(0, 1.8, 0.2, 7, 0.55); },
    c: { t: "H", az: [-8, 6], d: [5.2, 4.6], h: 0.4, lh: -0.2, fov: 46 } }],
  // the answer: wherever the Ram katha is told
  [B(8), { set: "ashram", mood: "katha", run: (lt, t) => { TAG = null; put("VA", [0, 0, -0.6, 0, 1.0]); sit(SAGE1); setPose(SAGE1, "read", t); face("VA", "smile", t); BOOK.visible = true;
      put("V1", [-1.3, 0, 1.9, 2.6, 0.95]); sit(VAN1); setPose(VAN1, "namaste", t); face("V1", "smile", t); put("V2", [1.3, 0, 1.9, -2.6, 0.95]); sit(VAN2); setPose(VAN2, "namaste", t); face("V2", "closed", t); diyas(KDIYA); },
    c: { t: [0, 1.2, 0.6], az: [8, -2], d: [10.5, 9.4], h: 2.6, lh: -0.2, fov: 46 } }],
  [T(8, 0.5), { set: "ashram", mood: "katha", run: (lt, t) => { TAG = null; put("VA", [0, 0, -0.6, 0, 1.0]); sit(SAGE1); setPose(SAGE1, "read", t); face("VA", "smile", t); BOOK.visible = true; diyas(KDIYA);
      put("H", [-2.0, 0, -1.8, 0.6, 1.0]); sit(HANUMAN); setPose(HANUMAN, "namaste", t); face("H", "closed", t); HANUMAN.userData.gada.visible = false; softGlow(-2.0, 1.6, -2.0, 6, 0.6 * seg(lt, 0, 0.8)); },
    c: { t: [-1.0, 1.3, -1.2], az: [24, 14], d: [7.2, 6.4], h: 0.6, lh: 0.1, fov: 46 } }],
  // the question: how many have you visited? (all five places on the map)
  [B(9), { set: "map", run: (lt, t) => { mapState(ALL, [1, 1, 1, 1], -1, t); LABELS = []; STAMP = ["? / 5", seg(lt, 0.2, 0.5)]; }, c: () => camAt(v(0, 44, 30), v(0, 0, -1.5), 46) }],
  [TL.duration - 0.55, HOOK],
];
const READY_TL = Promise.all([fetch(VO + "-timeline.json").then(r => r.json()), fetch(VO + "-env.json").then(r => r.json())]).then(([d, e]) => {
  TL = d; ENV = e; window.DURATION = Math.round((d.duration + 0.8) * 10) / 10;
  for (const p of d.paras) for (const s of p.subs) SUBS.push({ words: s.text.split(" "), times: s.words, start: s.start, end: s.end });
  for (let i = 0; i < SUBS.length; i++) { SUBS[i].end = i + 1 < SUBS.length ? Math.min(SUBS[i + 1].start, SUBS[i].end + 0.6) : SUBS[i].end + 0.6; }
  SHOTS3 = SHOTDEFS().map(([a, x]) => ({ t0: a, x })); SHOTS3.forEach((s, i) => s.t1 = i + 1 < SHOTS3.length ? SHOTS3[i + 1].t0 : window.DURATION);
  window.SHOTS = SHOTS3.map(s => [s.t0]); window.SFX = { cuts: SHOTS3.map(s => s.t0).filter(a => a > 0), hits: [] };
});

// ------------------------------------------------------------------ overlays
const $ = id => document.getElementById(id);
const capEl = $("cap"), hookEl = $("hook"), hookBg = $("hookbg"), flashEl = $("flash"), tagEl = $("tag"), stampEl = $("stamp"), proofEl = $("proof");
const labelEls = PLACES.map(p => { const e = document.createElement("div"); e.className = "ov pl"; e.innerHTML = `<b>${p.n}</b><small>${p.st}</small>`; $("stage").appendChild(e); return e; });
let lastSub = null, FACEBOX = [];
function faceBoxes() { FACEBOX = []; for (const p of Object.values(PEO)) { if (!p.visible) continue; const c = p.userData.head.getWorldPosition(new THREE.Vector3()), s = p.scale.x * 0.68;
  const a = c.clone().project(camera); if (a.z > 1) continue; const up = c.clone().add(camera.up.clone().multiplyScalar(s)).project(camera);
  const x = (a.x + 1) / 2 * 540, y = (1 - a.y) / 2 * 960, r = Math.abs((1 - up.y) / 2 * 960 - y); FACEBOX.push([x - r, y - r, x + r, y + r * 1.15]); } }
const hitsFace = b => FACEBOX.some(f => b[0] < f[2] && b[2] > f[0] && b[1] < f[3] && b[3] > f[1]);
function caption(t) {
  const s = t < 4.2 || t > TL.duration - 0.55 ? null : SUBS.find(x => t >= x.start - 0.05 && t < x.end);
  if (s !== lastSub) { capEl.innerHTML = s ? `<div class="in">${s.words.map(w => `<span class="${isKey(w) ? "k" : ""}">${w}</span>`).join(" ")}</div>` : ""; capEl.style.display = s ? "block" : "none"; lastSub = s; capEl._y = null; }
  if (!s) return; capEl.querySelectorAll("span").forEach((e, i) => e.classList.toggle("on", t >= s.times[i] - 0.03));
  const h = capEl.offsetHeight, box = y => [40, y, 500, y + h];
  if (capEl._y == null || hitsFace(box(capEl._y))) { const cands = [650, 730, 570, 800]; capEl._y = cands.find(y => !hitsFace(box(y))) ?? 650; capEl.style.top = capEl._y + "px"; }
}
function overlays(t) {
  // counter tag "2 / 5 · चित्रकूट"
  if (TAG == null) tagEl.style.opacity = 0; else { const p = PLACES[TAG]; const shown = TAG === 4 && t < B(7) ? "?" : p.n; tagEl.innerHTML = `<b>${TAG + 1} / 5</b> · ${shown}<small>${shown === "?" ? "सबसे हैरान करने वाली" : p.st}</small>`; tagEl.style.opacity = 1; }
  if (STAMP) { const [txt, k] = STAMP; stampEl.textContent = txt; stampEl.style.opacity = k; stampEl.style.transform = `translateX(-50%) rotate(-4deg) scale(${(1.35 - 0.35 * easeOut(k)).toFixed(3)})`; } else stampEl.style.opacity = 0;
  if (PROOF) { proofEl.innerHTML = `<i>${PROOF[0]}</i>${PROOF[1]}`; proofEl.style.opacity = 1; const r = [22, 190, 330, 250]; proofEl.style.top = (hitsFace(r) ? 800 : 190) + "px"; } else proofEl.style.opacity = 0;
  labelEls.forEach((e, i) => { const a = curSet3 === "map" ? (LABELS[i] || 0) : 0; if (a <= 0.01) { e.style.opacity = 0; return; }
    const pp = geo(PLACES[i].lo, PLACES[i].la, 0.5).applyMatrix4(MAPG.matrixWorld).project(camera); e.style.opacity = a; const left = i === 2; e.style.left = ((pp.x + 1) / 2 * 540 + (left ? -14 : 14)).toFixed(0) + "px"; e.style.transform = left ? "translateX(-100%)" : ""; e.style.textAlign = left ? "right" : "left"; e.style.top = ((1 - pp.y) / 2 * 960 - 22).toFixed(0) + "px"; e.classList.toggle("big", a > 0.95); const ly = (1 - pp.y) / 2 * 960 - 22, lx = (pp.x + 1) / 2 * 540; if (ly < 175 && lx < 300 || ly > 620 && ly < 760) e.style.opacity = 0; });
  flashEl.style.opacity = Math.min(0.85, FLASH).toFixed(3);
}

// ------------------------------------------------------------------ render
let curSet3 = null;
async function render(t) {
  await READY_TL;
  const S = SHOTS3.find(s => t < s.t1) || SHOTS3[SHOTS3.length - 1], { t0, t1, x } = S, lt = t - t0, k = ease(seg(t, t0, t1)); NOWLT = lt; NOWT = t;
  if (curSet3 !== x.set) { for (const [n, s] of Object.entries(SETS)) s.group.visible = n === x.set; curSet3 = x.set; }
  applyMood(x.mood || SETS[x.set].mood);
  for (const p of Object.values(PEO)) { p.visible = false; p.rotation.set(0, 0, 0); p.scale.setScalar(1); }
  for (const p of Object.values(PROPS3)) p.visible = false;
  PANCH.forEach(h => h.visible = false); POT.visible = BOOK.visible = false; HANUMAN.userData.gada.visible = true; DIYAS.forEach(d => d.visible = false);
  TAILFIRE.forEach(f => f.visible = false); HANUMAN.userData.tailLight.intensity = 0; aura.visible = sparkH.visible = false;
  MAPG.rotation.x = 0; TAG = null; STAMP = null; PROOF = null; LABELS = []; FLASH = 0;
  for (const p of Object.values(PEO)) setPose(p, null, t);
  x.run(lt, t, k);
  for (const p of Object.values(PEO)) { if (!p.visible) continue; p.userData.body.scale.x = 1 + 0.012 * Math.sin(t * 2.4 + p.id); if (p.userData.tail) { p.userData.tail.rotation.z = 0.08 * Math.sin(t * 2.2); p.userData.tail.rotation.x = 0.05 * Math.sin(t * 1.7); } }
  SEAS.forEach(s => s.material.map.offset.set(t * 0.02, -t * 0.03));
  FLAMES.forEach((f, i) => f.scale.set(f.scale.x, f.scale.x * (1 + 0.14 * Math.sin(t * 13 + i * 2.3) + 0.08 * Math.sin(t * 23 + i)), f.scale.z));
  scene.updateMatrixWorld();
  let [cp, lp, fov] = camRig(typeof x.c === "function" ? x.c() : x.c, k);
  cp.add(v(Math.sin(t * 1.3) * 0.03, Math.sin(t * 1.7) * 0.025, 0));
  camera.fov = fov; camera.updateProjectionMatrix(); camera.position.copy(cp); camera.lookAt(lp); camera.updateMatrixWorld();
  sky.position.copy(camera.position); BILL.forEach(b => b.quaternion.copy(camera.quaternion));
  key.target.position.copy(lp); key.position.copy(lp).add(v(14, 22, 16));
  halo.visible = haloGlow.visible = spark.visible = kLight.visible = false;
  faceBoxes(); caption(t); overlays(t);
  const hk = 1 - seg(t, 3.9, 4.25); hookEl.style.opacity = hk; hookBg.style.opacity = hk; hookEl.querySelector("i").style.left = (((t * 0.8) % 1.6) * 260 - 60).toFixed(0) + "px";
  hookEl.querySelector(".q2").style.filter = `brightness(${(1 + 0.12 * Math.sin(t * 4)).toFixed(3)})`;
  if (t > TL.duration - 0.55) { const e = seg(t, TL.duration - 0.55, TL.duration - 0.2); hookEl.style.opacity = e; hookBg.style.opacity = e; }
  renderer.render(scene, camera);
}
window.render = render;
if (new URLSearchParams(location.search).has("clean")) { const st = document.createElement("style"); st.textContent = ".ov{display:none!important}"; document.head.appendChild(st); }
window.READY = Promise.all([document.fonts.load("800 50px 'Baloo 2'"), READY_TL]).then(() => document.fonts.ready);
window.DBG = { PEO, camera, MAPG, FACEBOX: () => FACEBOX, SHOTS3: () => SHOTS3 };

// cinema.js — a camera, light and atmosphere layer for any reel (load after reel-kit.js).
//
// Wrap everything that should move with the camera in <g id="cam">. Inside it, put <g id="atmo"></g>
// after the scenes; outside it (before kitSetup adds the text), put <g id="frontFx"></g>.
// Each shot gets a LOOK: { cam, light, motes, clouds, haze }:
//   cam:    { f: [x, y] point the camera looks at, a: [x, y] where that point sits on screen,
//             z: [start, end] zoom over the shot, fTo: [x, y] optional pan target, shake: [t0, t1, amp] }
//   light:  { x, y, color, rays (0..1), burst (rays all around), bloom (0..1) }
//   motes:  { type: dust|petals|embers|stars|leaves, color, n, speed }
//   clouds: colour string (soft drifting clouds in the sky) or false
//   haze:   [y, colour] a glowing band at the horizon
// renderCinema(t, lt, len, look): t = global time, lt = time in the shot, len = shot length.

// CIN.W/CIN.H: the screen size; CIN.bounds: the world the camera may show ([x0, x1, y0, y1]).
const CIN = { grads: new Set(), W: 540, H: 960, bounds: null };
function cinGrad(kind, color) {
  const id = `cin${kind}_${color.replace(/[^a-z0-9]/gi, "")}`;
  if (CIN.grads.has(id)) return `url(#${id})`;
  CIN.grads.add(id);
  const d = CIN.defs;
  if (kind === "ray") frag(d, `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity="0.75"/><stop offset="0.45" stop-color="${color}" stop-opacity="0.22"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient>`);
  if (kind === "bloom") frag(d, `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="0.8"/><stop offset="0.35" stop-color="${color}" stop-opacity="0.3"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`);
  if (kind === "mote") frag(d, `<radialGradient id="${id}"><stop offset="0" stop-color="#ffffff"/><stop offset="0.3" stop-color="${color}" stop-opacity="0.9"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`);
  if (kind === "cloud") frag(d, `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="0.85"/><stop offset="0.6" stop-color="${color}" stop-opacity="0.45"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`);
  if (kind === "haze") frag(d, `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity="0"/><stop offset="0.5" stop-color="${color}" stop-opacity="0.55"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient>`);
  return `url(#${id})`;
}
const cfade = (e, v) => e.setAttribute("opacity", clamp(v).toFixed(3));
const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

function cinemaSetup() {
  CIN.defs = el("defs", {}, null); $("svg").insertBefore(CIN.defs, $("svg").firstChild);
  const atmo = $("atmo"), front = $("frontFx");
  CIN.haze = el("rect", { x: -100, width: 740, height: 160, opacity: 0 }, atmo);
  CIN.clouds = [];
  for (let i = 0; i < 5; i++) {
    const g = el("g", { opacity: 0 }, atmo), parts = [];
    [[0, 0, 70, 26], [-50, 8, 50, 20], [52, 6, 56, 22], [10, -14, 44, 22]].forEach(([x, y, rx, ry]) => parts.push(el("ellipse", { cx: x, cy: y, rx, ry }, g)));
    CIN.clouds.push({ g, parts });
  }
  CIN.bloom = el("circle", { r: 200, opacity: 0 }, atmo);
  CIN.rays = []; for (let i = 0; i < 9; i++) CIN.rays.push(el("path", { opacity: 0 }, atmo));
  CIN.motes = []; for (let i = 0; i < 44; i++) CIN.motes.push(el("ellipse", { opacity: 0 }, atmo));
  CIN.bokeh = []; for (let i = 0; i < 5; i++) CIN.bokeh.push(el("circle", { opacity: 0 }, front));
}

// the camera: x' = a + z (x - f), clamped so the frame is always covered.
// Either { f, a, z: [z0, z1], fTo } for one smooth push, or keys: [[lt, px, py, z, qx?, qy?], ...]:
// at time lt the world point (px,py) sits at screen point (qx,qy) (default 270,620) with zoom z;
// the camera eases from key to key (dolly in, pan to a face, pull back).
function camTransform(c, lt, len) {
  let z, fx, fy, ax, ay;
  if (c.keys) {
    const K = c.keys.map(k => [k[0], k[1], k[2], k[3], k[4] ?? 270, k[5] ?? 620]);
    let i = 0; while (i < K.length - 1 && lt > K[i + 1][0]) i++;
    const A = K[i], B = K[Math.min(i + 1, K.length - 1)], e = B === A ? 0 : easeInOut(clamp((lt - A[0]) / (B[0] - A[0])));
    [fx, fy, z, ax, ay] = [1, 2, 3, 4, 5].map(j => lerp(A[j], B[j], e));
  } else {
    const k = easeInOut(clamp(lt / len));
    z = lerp(c.z[0], c.z[1], k);
    fx = c.f[0]; fy = c.f[1];
    if (c.fTo) { fx = lerp(c.f[0], c.fTo[0], k); fy = lerp(c.f[1], c.fTo[1], k); }
    ax = c.a ? c.a[0] : fx; ay = c.a ? c.a[1] : fy;
  }
  z *= 1 + 0.08 * (1 - easeOut(seg(lt, 0, 0.5)));                                   // a small push on every cut
  if (c.shake) { const s = pulse(lt, c.shake[0], c.shake[1]) * c.shake[2]; ax += Math.sin(lt * 53) * s; ay += Math.cos(lt * 47) * s; }
  ax += Math.sin(lt * 0.9) * 3; ay += Math.cos(lt * 0.7) * 2;                        // a hand-held drift
  const [bx0, bx1, by0, by1] = CIN.bounds || [0, CIN.W, 0, CIN.H];
  const lo = bx0 + ax / z, hi = bx1 - (CIN.W - ax) / z, loY = by0 + ay / z, hiY = by1 - (CIN.H - ay) / z;
  fx = lo <= hi ? clamp(fx, lo, hi) : (lo + hi) / 2; fy = loY <= hiY ? clamp(fy, loY, hiY) : (loY + hiY) / 2;
  return { z, fx, fy, ax, ay, str: `translate(${ax.toFixed(2)},${ay.toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-fx).toFixed(2)},${(-fy).toFixed(2)})` };
}

function renderCinema(t, lt, len, look) {
  const cam = camTransform(look.cam, lt, len);
  $("cam").setAttribute("transform", cam.str);
  const L = look.light || {}, col = L.color || "#fff3c0";
  // bloom + rays
  cfade(CIN.bloom, L.bloom ?? 0); if (L.bloom) { CIN.bloom.setAttribute("fill", cinGrad("bloom", col)); CIN.bloom.setAttribute("cx", L.x); CIN.bloom.setAttribute("cy", L.y); CIN.bloom.setAttribute("r", 170 + 14 * Math.sin(t * 1.3)); }
  const base = Math.atan2(600 - L.y, 270 - L.x) * 180 / Math.PI - 90;
  CIN.rays.forEach((r, i) => {
    if (!L.rays) return cfade(r, 0);
    const n = CIN.rays.length, a = L.burst ? i / n * 360 + t * 6 : base + (i / (n - 1) - 0.5) * 70 + Math.sin(t * 0.35 + i * 1.9) * 4;
    const w = 26 + 40 * hash(i), len2 = 760 + 200 * hash(i + 9);
    r.setAttribute("d", `M-3 0 L3 0 L${w} ${len2} L${-w} ${len2} Z`);
    r.setAttribute("fill", cinGrad("ray", col));
    r.setAttribute("transform", `translate(${L.x},${L.y}) rotate(${a.toFixed(2)})`);
    cfade(r, L.rays * (0.35 + 0.3 * Math.sin(t * 0.8 + i * 1.7)));
  });
  // floating motes
  const M = look.motes || {}, n = M.n ?? 30, mc = M.color || "#ffe9a0", sp = M.speed || 1;
  CIN.motes.forEach((m, i) => {
    if (!M.type || i >= n) return cfade(m, 0);
    const h1 = hash(i), h2 = hash(i + 50), h3 = hash(i + 99);
    let x, y, rx, ry, rot = 0, op;
    if (M.type === "petals" || M.type === "leaves") {
      x = ((h1 * 620 + t * 18 * sp + Math.sin(t * 1.3 + i) * 22) % 620) - 40; y = ((h2 * 820 + t * 40 * sp) % 820) + 100;
      rx = 5 + 4 * h3; ry = rx * 0.55; rot = t * 90 * (h3 - 0.5) * 2 + i * 40; op = 0.85;
      m.setAttribute("fill", mc);
    } else if (M.type === "stars") {
      x = h1 * 540; y = 130 + h2 * 620; rx = ry = 1.5 + 3 * h3; op = 0.3 + 0.7 * Math.abs(Math.sin(t * (1 + h3 * 2) + i));
      m.setAttribute("fill", cinGrad("mote", mc));
    } else {                           // dust and embers rise
      const v = M.type === "embers" ? 60 : 14;
      x = h1 * 560 - 10 + Math.sin(t * (0.6 + h3) + i) * 18; y = 900 - ((h2 * 800 + t * v * sp * (0.6 + h3)) % 800);
      rx = ry = (M.type === "embers" ? 2.5 : 2) + 4 * h3 * h3; op = (0.4 + 0.6 * Math.abs(Math.sin(t * 1.7 + i))) * (M.type === "embers" ? 1 : 0.8);
      m.setAttribute("fill", cinGrad("mote", mc));
    }
    m.setAttribute("rx", rx.toFixed(1)); m.setAttribute("ry", ry.toFixed(1));
    m.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(0)})`);
    cfade(m, op * seg(lt, 0, 0.3));
  });
  // soft clouds drift across the sky
  CIN.clouds.forEach((c, i) => {
    if (!look.clouds) return cfade(c.g, 0);
    c.parts.forEach(p => p.setAttribute("fill", cinGrad("cloud", look.clouds)));
    const x = ((hash(i + 7) * 760 + t * (6 + 5 * hash(i))) % 760) - 110, y = 150 + i * 42 + hash(i + 3) * 30;
    c.g.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(0.8 + 0.7 * hash(i + 1)).toFixed(2)})`);
    cfade(c.g, 0.75);
  });
  // horizon haze
  if (look.haze) { CIN.haze.setAttribute("y", look.haze[0] - 80); CIN.haze.setAttribute("fill", cinGrad("haze", look.haze[1])); cfade(CIN.haze, 1); } else cfade(CIN.haze, 0);
  // big soft out-of-focus lights in front of the camera (they move against it: depth)
  CIN.bokeh.forEach((b, i) => {
    if (!L.rays && !L.bloom) return cfade(b, 0);
    const x = ((hash(i + 20) * (CIN.W + 160) + t * 9 - (cam.fx - 270) * 0.8) % (CIN.W + 160)) - 80, y = CIN.H * (0.17 + hash(i + 30) * 0.66) - (cam.fy - 600) * 0.4;
    b.setAttribute("cx", x.toFixed(1)); b.setAttribute("cy", y.toFixed(1)); b.setAttribute("r", (24 + 36 * hash(i + 40)).toFixed(1));
    b.setAttribute("fill", cinGrad("bloom", col)); cfade(b, 0.22 + 0.12 * Math.sin(t * 0.9 + i));
  });
  return cam;
}

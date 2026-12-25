// Globe + India map opening for the Mahabharata long video (copied from the Gita 15-min kit in lib/gita15.js).
// MOPEN.GLOBEMAP({ globeOnly: T, from, lat, ui }) and MOPEN.MAPV({ cam, anchor, pins, line, lines, dist }) return shot functions.
window.MOPEN = (() => {
const easeOut = x => 1 - Math.pow(1 - x, 3);
// ---------------------------------------------------------------- India map (relief texture assets/hanuman/map/color.jpg: lon 64..100, lat 2..40)
const MP = { lo0: 64, lo1: 100, la0: 2, la1: 40, img: null, cv: null };
const PLACE = { K: { n: "कुरुक्षेत्र", lo: 76.85, la: 29.97 }, H: { n: "हस्तिनापुर", lo: 78.02, la: 29.17 }, J: { n: "ज्योतिसर", lo: 76.78, la: 29.96 }, I: { n: "इंद्रप्रस्थ", lo: 77.24, la: 28.61 }, G: { n: "गंगा", lo: 78.9, la: 30.99 }, B: { n: "बंगाल की खाड़ी", lo: 88.6, la: 20.6 } };
const GANGA = [[78.9, 30.99], [78.3, 30.1], [78.16, 29.95], [78.13, 29.37], [78.1, 29.1], [78.14, 28.78], [78.9, 27.9], [79.92, 27.05], [80.33, 26.45], [81.88, 25.43], [83.0, 25.32], [85.14, 25.6], [86.98, 25.25], [87.92, 24.8], [88.36, 22.57], [88.1, 21.6]];
const loadMap = (async () => { const ld = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const [col, mask, ind] = await Promise.all([ld("assets/hanuman/map/color.jpg"), ld("assets/hanuman/map/india-mask.png"), fetch("assets/hanuman/india-map.json").then(r => r.json()).catch(() => null)]);
  if (!col) return; const N = 2048, m = document.createElement("canvas"); m.width = m.height = N; const g = m.getContext("2d");
  g.filter = "sepia(.35) saturate(1.5) brightness(1.1) contrast(1.12) hue-rotate(-8deg)"; g.drawImage(col, 0, 0, N, N); g.filter = "none";
  if (mask) { const d = document.createElement("canvas"); d.width = d.height = N; const dg = d.getContext("2d"); dg.fillStyle = "#2e2636"; dg.fillRect(0, 0, N, N); dg.globalCompositeOperation = "lighter"; dg.filter = "blur(5px)"; dg.drawImage(mask, 0, 0, N, N);
    g.globalCompositeOperation = "multiply"; g.drawImage(d, 0, 0); g.globalCompositeOperation = "source-over"; }
  g.globalCompositeOperation = "soft-light"; g.fillStyle = "rgba(255,150,40,.55)"; g.fillRect(0, 0, N, N); g.globalCompositeOperation = "source-over";
  const pxr = (lo, la) => [(lo - MP.lo0) / (MP.lo1 - MP.lo0) * N, (MP.la1 - la) / (MP.la1 - MP.la0) * N];
  // Ganga and Yamuna (Hastinapur stands on the Ganga, Kurukshetra west of the Yamuna)
  const RIV = [[[78.9, 30.99], [78.3, 30.1], [78.16, 29.95], [78.13, 29.37], [78.1, 29.1], [78.14, 28.78], [78.9, 27.9], [79.92, 27.05], [80.33, 26.45], [81.88, 25.43], [83.0, 25.32], [85.14, 25.6], [86.98, 25.25], [87.92, 24.8], [88.36, 22.57], [88.1, 21.6]],
    [[78.46, 31.01], [77.75, 30.45], [77.4, 30.1], [77.2, 29.5], [77.25, 28.62], [77.68, 27.49], [78.02, 27.18], [79.0, 26.78], [80.2, 26.1], [81.88, 25.43]]];
  for (const [lw, bl, st] of [[9, 18, "rgba(90,200,255,.45)"], [3.2, 4, "rgba(200,240,255,.95)"]]) { g.lineWidth = lw; g.shadowBlur = bl; g.shadowColor = "rgba(80,190,255,1)"; g.strokeStyle = st; g.lineJoin = g.lineCap = "round";
    for (const r of RIV) { g.beginPath(); r.forEach(([lo, la], i) => { const [x, y] = pxr(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); } } g.shadowBlur = 0;
  if (ind) { const px = (lo, la) => [(lo - MP.lo0) / (MP.lo1 - MP.lo0) * N, (MP.la1 - la) / (MP.la1 - MP.la0) * N];
    for (const [lw, bl, st] of [[10, 34, "rgba(255,190,90,.55)"], [3.5, 10, "rgba(255,232,170,.95)"]]) { g.lineWidth = lw; g.shadowBlur = bl; g.shadowColor = "rgba(255,180,60,1)"; g.strokeStyle = st; g.lineJoin = "round";
      for (const ring of ind.IN) { g.beginPath(); ring.forEach(([lo, la], i) => { const [x, y] = px(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.stroke(); } } g.shadowBlur = 0; }
  MP.cv = m; MP.ind = ind; })();
// camera [lon, lat, span (degrees across the frame width)] -> screen
const mproj = (cm, lo, la, w = W, h = H, x0 = 0, y0 = 0) => [x0 + w / 2 + (lo - cm[0]) / cm[2] * w, y0 + h / 2 + (cm[1] - la) / cm[2] * w];
function mapDraw(cm, w = W, h = H, x0 = 0, y0 = 0) { if (!MP.cv) return; const N = MP.cv.width, sx = N / (MP.lo1 - MP.lo0), sy = N / (MP.la1 - MP.la0);
  const lo = cm[0] - cm[2] / 2, la = cm[1] + cm[2] / 2 * h / w; c.drawImage(MP.cv, (lo - MP.lo0) * sx, (MP.la1 - la) * sy, cm[2] * sx, cm[2] * h / w * sy, x0, y0, w, h); }
function pinIcon(x, y, kind, s, lt) { glow(x, y, 46 * s, "rgba(255,220,130,A)", 0.55); const rp = (lt * 0.8) % 1; c.strokeStyle = `rgba(255,230,160,${1 - rp})`; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, 14 * s + rp * 34 * s, (14 * s + rp * 34 * s) * 0.45, 0, 0, 7); c.stroke();
  c.save(); c.translate(x, y); c.scale(s, s); c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 6; c.fillStyle = "#ffd257"; c.strokeStyle = "#5a2a06"; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(-11, -18); c.arc(0, -26, 13, Math.PI * 0.8, Math.PI * 0.2); c.closePath(); c.fill(); c.stroke(); c.shadowBlur = 0;
  c.fillStyle = "#7a1e08"; if (kind === "J") { c.fillStyle = "#2f6b1e"; c.fillRect(-1.5, -27, 3, 9); c.beginPath(); c.arc(0, -30, 7, 0, 7); c.arc(-5, -27, 5, 0, 7); c.arc(5, -27, 5, 0, 7); c.fill(); }
  else if (kind === "G" || kind === "B") { c.strokeStyle = "#1f6fe0"; c.lineWidth = 2.2; for (const dy of [-30, -24]) { c.beginPath(); for (let i = -7; i <= 7; i++) c.lineTo(i, dy + Math.sin(i * 0.9 + lt * 3) * 2); c.stroke(); } }
  else if (kind === "H" || kind === "I") { c.fillRect(-6, -27, 12, 6); c.beginPath(); c.arc(0, -27, 6, Math.PI, 0); c.fill(); c.fillRect(-0.8, -38, 1.6, 6); }
  else { c.strokeStyle = "#7a1e08"; c.lineWidth = 2; c.beginPath(); c.arc(0, -26, 6.5, 0, 7); c.stroke(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + lt; c.beginPath(); c.moveTo(0, -26); c.lineTo(Math.cos(a) * 6.5, -26 + Math.sin(a) * 6.5); c.stroke(); } }
  c.restore(); }
function pinLabel(x, y, txt, k, size = 26) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.font = `800 ${size}px ${OVF}`; const w = c.measureText(txt).width + 28, yy = y - 62 - (1 - k) * 10;
  c.fillStyle = "rgba(34,12,4,.82)"; rr(x - w / 2, yy - size * 0.95, w, size * 1.35, size * 0.5); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 1.5; c.stroke(); ovText(txt, x, yy, size, "#ffe7a6", 800, "center"); c.restore(); }
function goldLine(a, b, k, lt) { if (k <= 0) return; const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.28;
  const P = i => { const u = i; return [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1]]; };
  c.save(); c.lineCap = "round"; for (const [lw, st] of [[9, "rgba(255,180,60,.35)"], [3.5, "#ffe08a"]]) { c.strokeStyle = st; c.lineWidth = lw; c.setLineDash(lw > 5 ? [] : [10, 7]); c.lineDashOffset = -lt * 30; c.beginPath(); for (let i = 0; i <= 40 * k; i++) { const [x, y] = P(i / 40); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  c.setLineDash([]); const [hx, hy] = P(k); glow(hx, hy, 22, "rgba(255,240,190,A)", 0.9); c.restore(); }
// a full-screen map shot. o.cam: [[lon, lat, span], ...] eased over the shot; o.pins: [{ id, at, lab (label time) }]; o.line: [from, to, at, dur]
function MAPV(o = {}) { return (lt, u) => { const [a, b] = o.cam, k = ease(clamp(o.camT ? lt / o.camT : u)), cm = a.map((x, i) => i === 2 ? a[2] * Math.pow(b[2] / a[2], k) : lerp(x, b[i], k));
  if (o.anchor) { const P = PLACE[o.anchor], f = cm[2] / a[2], fe = b[2] / a[2]; [P.lo, P.la].forEach((pv, i) => { cm[i] = pv + (a[i] - pv) * f + (b[i] - (pv + (a[i] - pv) * fe)) * k; }); }
  const g0 = c.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, W * 0.7); g0.addColorStop(0, "#2a1a3c"); g0.addColorStop(1, "#08040e"); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  const r = RNG(5); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H, tw = 0.4 + 0.6 * Math.abs(Math.sin(lt * 1.5 + i)); c.fillStyle = `rgba(255,240,220,${0.5 * tw})`; c.fillRect(x, y, 1.5, 1.5); }
  mapDraw(cm); const sc = clamp(0.75 + 3 / cm[2], 0.75, 1.15);
  const pos = id => mproj(cm, PLACE[id].lo, PLACE[id].la);
  if (o.river) { const [at, d] = o.river, kr = ease(clamp((lt - at) / d)), n = GANGA.length - 1, m = kr * n; c.save(); c.lineCap = c.lineJoin = "round";
    for (const [lw, st] of [[16, "rgba(120,220,255,.35)"], [5, "#e8fbff"]]) { c.strokeStyle = st; c.lineWidth = lw; c.beginPath(); for (let i = 0; i <= Math.floor(m); i++) { const [x, y] = mproj(cm, ...GANGA[i]); i ? c.lineTo(x, y) : c.moveTo(x, y); }
      const i0 = Math.floor(m), f2 = m - i0; if (i0 < n) { const A3 = mproj(cm, ...GANGA[i0]), B3 = mproj(cm, ...GANGA[i0 + 1]); c.lineTo(lerp(A3[0], B3[0], f2), lerp(A3[1], B3[1], f2)); } c.stroke(); }
    c.restore(); }
  (o.lines || []).forEach(([f, t2, at, d]) => goldLine(pos(f), pos(t2), ease(clamp((lt - at) / d)), lt));
  if (o.line) { const [f, t2, at, d] = o.line; goldLine(pos(f), pos(t2), ease(clamp((lt - at) / d)), lt); }
  if (o.dist && lt > o.dist.at) { const [f, t2] = o.line, A2 = pos(f), B2 = pos(t2), k3 = easeOut(clamp((lt - o.dist.at) / 0.35)); c.save(); c.globalAlpha = k3; const mx = (A2[0] + B2[0]) / 2, my = Math.max(A2[1], B2[1]) + 70;
    c.font = `800 30px ${OVF}`; const w = c.measureText(o.dist.txt).width + 30; c.fillStyle = "rgba(34,12,4,.85)"; rr(mx - w / 2, my - 30, w, 42, 21); c.fill(); c.strokeStyle = "#e8b84a"; c.lineWidth = 1.8; c.stroke(); ovText(o.dist.txt, mx, my + 2, 30, "#ffe08a", 800, "center"); c.restore(); }
  (o.pins || []).forEach(p => { if (lt < (p.at || 0)) return; const [x, y] = pos(p.id), kk = clamp((lt - (p.at || 0)) / 0.25); const drop = (1 - easeOut(kk)) * 40;
    pinIcon(x, y - drop, p.id, sc * (0.6 + 0.4 * kk), lt); pinLabel(x, y - drop, p.sw && lt > p.sw[0] ? p.sw[1] : p.n || PLACE[p.id].n, clamp((lt - (p.lab ?? p.at ?? 0)) / 0.25), 24); });
  GR.grade({ bloom: 0.25 }); const vg = c.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(6,2,10,.6)"); c.fillStyle = vg; c.fillRect(0, 0, W, H);
   return Object.assign({}, o.ui || {}); }; }
// the first map moment: the Earth turns to India and dives in, then becomes the flat relief map (o.flat = MAPV options, its times count from o.x)
function GLOBEMAP(o = {}) { const flat = MAPV(o.flat); return (lt, u) => { const x = o.x || 2, xf = 0.5;
  if (o.globeOnly && window.GGLOBE) { const T = o.globeOnly, ks = ease(clamp(lt / (T * 0.55))), lon = lerp(o.from[0], 79, ks), lat = lerp(o.from[1], o.lat ?? 24, ks), zk = ease(clamp((lt - T * 0.3) / (T * 0.7))), R = 430 * Math.pow(1500 / 430, zk);
    const g = GGLOBE.draw(lon, lat, R, lt); if (g) c.drawImage(g, 0, 0, g.width, g.height, 0, 0, W, H);
    const ka = clamp((lt - T * 0.45) / 0.8); if (ka > 0 && MP.ind) { c.save(); c.lineJoin = "round"; for (const [lw, st] of [[7, `rgba(255,190,80,${0.35 * ka})`], [2.2, `rgba(255,232,160,${0.95 * ka})`]]) { c.strokeStyle = st; c.lineWidth = lw; c.shadowColor = "rgba(255,180,60,.9)"; c.shadowBlur = 10;
      for (const ring of MP.ind.IN) { if (ring.length < 40) continue; c.beginPath(); ring.forEach(([lo2, la2], i) => { const [px, py] = GGLOBE.proj(lo2, la2, lon, lat, R); i ? c.lineTo(px / 2, py / 2) : c.moveTo(px / 2, py / 2); }); c.closePath(); c.stroke(); } } c.restore(); }
    return lt < T * 0.5 ? Object.assign({}, o.ui || {}) : { nocap: 1 }; }
  if (lt >= x) flat(lt - x, 0); if (lt < x + xf && window.GGLOBE) { const k = o.spin ? clamp(lt / (x * 0.4)) * (2 - clamp(lt / (x * 0.4))) : ease(clamp(lt / x)), lon = lerp(o.from?.[0] ?? 30, 78, k), lat = lerp(o.from?.[1] ?? 8, o.lat ?? 24, k), zs = o.spin ? clamp((lt - x * 0.3) / (x * 0.7 + xf)) : clamp(lt / (x + xf)), R = 430 * Math.pow(2116 / 430, Math.pow(zs, 1.6));
    const g = GGLOBE.draw(lon, lat, R, lt); if (g) { c.save(); c.globalAlpha = lt < x ? 1 : 1 - (lt - x) / xf; c.drawImage(g, 0, 0, g.width, g.height, 0, 0, W, H);
      (o.pins || []).forEach(p => { if (lt < p.at) return; const [px, py, vis] = GGLOBE.proj(PLACE[p.id].lo, PLACE[p.id].la, lon, lat, R); if (!vis) return; pinIcon(px / 2, py / 2, p.id, 0.8, lt); pinLabel(px / 2, py / 2, PLACE[p.id].n, clamp((lt - p.at) / 0.25), 24); });
      c.restore(); } }
  return lt < x + 0.1 ? Object.assign({}, o.ui || {}) : { nocap: 1 }; }; }
const OVF = "'Baloo 2'";
function rr(x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function ovText(t, x, y, size, col, wgt = 800, al = "left") { c.font = `${wgt} ${size}px ${OVF}`; c.textAlign = al; c.textBaseline = "alphabetic"; c.lineJoin = "round"; c.strokeStyle = "rgba(30,10,2,.85)"; c.lineWidth = size * 0.16; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y); }
return { GLOBEMAP, MAPV, ready: loadMap };
})();

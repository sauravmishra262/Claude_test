// War-Room Style for the Mahabharata 18-days long video (16:9). Replaces the 3D map shots (M, DAY, HOST, DUSK, GRID) with the
// look of the day-1 war-room reel (mahabharata-day1-warroom.html): a warm near-black table seen from above, Kauravas as copper
// glowing cells with a hex-dot shine, Pandavas as gold sparks, heroes as small glowing tokens, gold arrows, light rays and embers.
// Same shot options as the map versions, so the director in lib/maha18.js is unchanged. Used with ?style=wr.
// The world (metres, Kauravas at z < 0, Pandavas at z > 0) is drawn top-down with a slight tilt: proj() is switched to 2D here,
// so tag(), garrow() and the other helpers keep working.
window.WRK = function (X) {
  const { FP, DAYS, CMD, chakraList, army, COL, flame, smokeOut, garrow } = X;
  // ------------------------------------------------------------ the 2D camera
  const PROJ3 = proj; let V = null;                                     // V = [cx, cz, s]
  proj = (x, y, z) => V ? { x: W / 2 + (x - V[0]) * V[2], y: H * 0.47 + (z - V[1]) * V[2] * 0.8 - y * V[2] * 0.22, k: V[2] * 0.42, z: -z } : PROJ3(x, y, z);
  const PRE = { wide: [[0, -6, 8.2], [0, -6, 8.9]], k: [[0, -22, 12], [0, -23, 13]], p: [[0, 10, 12], [0, 11, 13]], low: [[0, -19, 13], [0, -20, 14]],
    top: [[0, -14, 7.4], [0, -15, 8]], side: [[0, -6, 8.2], [0, -6, 8.9]], kc: [[0, -25, 12.5], [0, -26, 13.5]], pk: [[0, -3, 10], [0, -4, 11]] };
  function camOf(cm, u) { if (!Array.isArray(cm)) { const [a, b] = PRE[cm] || PRE.wide; return a.map((v, i) => lerp(v, b[i], ease(u))); }
    const f = e => { const d = Math.hypot(e[0] - e[3], e[1] - e[4], e[2] - e[5]); return [e[3], e[5] + (e[2] - e[5]) * 0.12, clamp(430 / d, 5, 24)]; };
    const a = f(cm[0]), b = f(cm[1]); return a.map((v, i) => lerp(v, b[i], ease(u))); }
  // ------------------------------------------------------------ background: warm near-black with soft blotches and dust
  const BG = document.createElement("canvas"); BG.width = 1920; BG.height = 1080; { const g = BG.getContext("2d"), q = RNG(7);
    const gr = g.createRadialGradient(960, 520, 80, 960, 540, 1150); gr.addColorStop(0, "#2c2119"); gr.addColorStop(1, "#0b0705"); g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080);
    for (let i = 0; i < 240; i++) { const x = q() * 1920, y = q() * 1080, r = 40 + q() * 170, rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${q() < 0.5 ? "95,72,50" : "18,12,8"},${0.05 + q() * 0.06})`); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(200,170,130,${q() * 0.05})`; g.fillRect(q() * 1920, q() * 1080, 1.4, 1.4); } }
  function back(mood) { c.drawImage(BG, 0, 0, W, H);
    if (mood === "dusk") { c.fillStyle = "rgba(170,70,20,.3)"; c.fillRect(0, 0, W, H); }
    if (mood === "night") { c.fillStyle = "rgba(10,16,40,.5)"; c.fillRect(0, 0, W, H); } }
  function motes(t, a = 1) { const q = RNG(3); for (let i = 0; i < 110; i++) { const x = (q() * W + t * (4 + q() * 6)) % W, y = (q() * H - t * (2 + q() * 3) + H) % H; c.fillStyle = `rgba(255,220,170,${(0.07 + 0.12 * q()) * a})`; c.beginPath(); c.arc(x, y, 0.6 + q() * 0.9, 0, 7); c.fill(); } }
  function embers(t, a = 1) { const q = RNG(21); c.save(); c.globalCompositeOperation = "lighter"; for (let i = 0; i < 120; i++) { const sp = 8 + q() * 18, y = H + 40 - ((t * sp + q() * (H + 80)) % (H + 80)), x = q() * W + Math.sin(t * 0.8 + i) * 10, r = 0.6 + q() * 1.5;
    c.fillStyle = `rgba(255,${170 + q() * 70 | 0},90,${a * (0.22 + 0.45 * q()) * (0.6 + 0.4 * Math.sin(t * 3 + i))})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.restore(); }
  function rays(x, y, len, a, t) { if (a <= 0) return; c.save(); c.globalCompositeOperation = "lighter"; c.translate(x, y); c.rotate(t * 0.03);
    for (let i = 0; i < 22; i++) { c.rotate(Math.PI * 2 / 22); const g = c.createLinearGradient(0, 0, 0, -len); g.addColorStop(0, `rgba(255,205,110,${0.1 * a})`); g.addColorStop(1, "rgba(255,205,110,0)"); c.fillStyle = g;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-16 - (i % 3) * 10, -len); c.lineTo(16 + (i % 3) * 10, -len); c.closePath(); c.fill(); } c.restore(); }
  function vignette(a = 0.6) { const g = c.createRadialGradient(W / 2, H * 0.47, H * 0.32, W / 2, H * 0.5, W * 0.62); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(0,0,0,${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // ------------------------------------------------------------ armies
  const KC = "232,132,92";
  function kCells(list, o = {}) { const s = V[2], w = s * 0.86, h = s * 0.8 * 0.9, dz = o.dz || 0, a = o.a ?? 1; c.save(); c.globalAlpha = a;
    for (const [x, z, k] of list) { const p = proj(x, 0, z + dz); if (p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) continue;
      c.fillStyle = k === "ele" ? "rgba(205,104,62,.95)" : "rgba(150,68,42,.9)"; c.fillRect(p.x - w / 2, p.y - h / 2, w, h); }
    c.globalCompositeOperation = "lighter"; c.fillStyle = "rgba(255,190,150,.5)";
    for (const [x, z] of list) { const p = proj(x, 0, z + dz); if (p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) continue; c.fillRect(p.x - 0.9, p.y - 0.9, 1.8, 1.8); }
    c.restore(); }
  const HEX = document.createElement("canvas"); HEX.width = 12; HEX.height = 20.8; { const g = HEX.getContext("2d"); g.fillStyle = "rgba(255,190,150,.55)";
    for (const [x, y] of [[3, 2.6], [9, 2.6], [0, 7.8], [6, 7.8], [12, 7.8], [3, 13], [9, 13], [0, 18.2], [6, 18.2], [12, 18.2]]) { g.beginPath(); g.arc(x, y, 1.15, 0, 7); g.fill(); } }
  let hexPat = null;
  function path(P, dz = 0) { c.beginPath(); P.forEach(([x, z], i) => { const p = proj(x, 0, z + dz); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); }); c.closePath(); }
  function kShape(draw, a = 1, heat = 0, grid = 0) { c.save(); c.globalAlpha = a; c.shadowColor = `rgba(${KC},${0.6 + heat * 0.3})`; c.shadowBlur = 18; draw(); c.fillStyle = `rgba(165,76,46,${0.68 + heat * 0.2})`; c.fill(); c.shadowBlur = 0;
    c.save(); draw(); c.clip(); hexPat = hexPat || c.createPattern(HEX, "repeat"); c.fillStyle = hexPat; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(255,210,180,.14)"); g.addColorStop(1, "rgba(60,20,10,.2)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (grid) { const gs = clamp(V[2] * 3.6, 22, 60), ox = (W / 2 - V[0] * V[2]) % gs, oy = (H * 0.47 - V[1] * V[2] * 0.8) % (gs * 0.8); c.strokeStyle = "rgba(18,9,5,.8)"; c.lineWidth = 3; c.beginPath();
      for (let x = ox; x < W; x += gs) { c.moveTo(x, 0); c.lineTo(x, H); } for (let y = oy; y < H; y += gs * 0.8) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
      c.strokeStyle = "rgba(255,190,150,.25)"; c.lineWidth = 0.8; c.stroke(); } c.restore();
    draw(); c.strokeStyle = `rgba(255,190,150,${0.8 + heat * 0.2})`; c.lineWidth = 1.4; c.stroke(); c.restore(); }
  function rrect(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function outline(P, col, o = {}) { const dz = o.dz || 0; c.save(); c.beginPath(); P.forEach(([x, z], i) => { const p = proj(x, 0, z + dz); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); }); c.closePath();
    c.shadowColor = `rgba(${col},.8)`; c.shadowBlur = 18; c.fillStyle = `rgba(${col},${o.fill ?? 0.14})`; c.fill(); c.shadowBlur = 0; c.strokeStyle = `rgba(${col},${o.a ?? 0.85})`; c.lineWidth = 1.4; c.stroke(); c.restore(); }
  const SPK = {}; function sparks(id, P) { if (SPK[id]) return SPK[id]; const xs = P.map(p => p[0]), zs = P.map(p => p[1]), q = RNG(id.length * 13 + 5), L = [];
    for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.42) for (let x = Math.min(...xs); x <= Math.max(...xs); x += 0.46) { const xx = x + (q() - 0.5) * 0.3, zz = z + (q() - 0.5) * 0.3; if (inPoly(xx, zz, P)) L.push([xx, zz, q(), q()]); } return (SPK[id] = L); }
  function pSparks(L, t, o = {}) { const dz = o.dz || 0, a = o.a ?? 1, form = o.form ?? 1; c.save(); c.globalCompositeOperation = "lighter"; const sz = clamp(V[2] * 0.22, 1.6, 3.2);
    for (const [x, z, r1, r2] of L) { let p = proj(x, 0, z + dz); if (form < 1) { const k = ease(clamp((form - r1 * 0.35) / 0.65)), sx = W * (0.2 + r2 * 0.6), sy = H * (0.55 + r1 * 0.35); p = { x: lerp(sx, p.x, k), y: lerp(sy, p.y, k) }; }
      if (p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) continue; const tw = 0.6 + 0.4 * Math.sin(t * 3 + r2 * 60);
      c.fillStyle = `rgba(255,${200 + r1 * 40 | 0},${110 + r2 * 60 | 0},${a * (0.5 + 0.5 * tw)})`; c.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz); } c.restore(); }
  function centroid(P, dz = 0) { let x = 0, z = 0; P.forEach(p => { x += p[0]; z += p[1]; }); return proj(x / P.length, 0, z / P.length + dz); }
  // plain block armies split into regiments (rounded blocks with gaps), like the day-1 reel
  function regs(P, cols = 5, rows = 2, gap = 1.4) { const xs = P.map(p => p[0]), zs = P.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), w = (x1 - x0 - gap * (cols - 1)) / cols, h = (z1 - z0 - gap * (rows - 1)) / rows, L = [];
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const x = x0 + k * (w + gap), z = z0 + r * (h + gap); L.push([[x, z], [x + w, z], [x + w, z + h], [x, z + h]]); } return L; }
  function rpath(R, dz = 0) { const a = proj(R[0][0], 0, R[0][1] + dz), b = proj(R[2][0], 0, R[2][1] + dz); rrect(a.x, a.y, b.x - a.x, b.y - a.y, 7); }
  function dayArmies(d, t, o = {}) { const f = DAYS[d], kdz = o.kdz || 0;
    const pc = centroid(FP[f.P], o.pdz || 0); rays(pc.x, pc.y, H * 0.75, 0.9 * (o.form ?? 1), t);
    if (f.K === "CHAKRA") kCells(chakraList(t, 1, o.close || 0));
    else if (f.K === "TRIPLE") ["SHAKATA", "PADMA", "SUCHI"].forEach(id => kShape(() => path(FP[id])));
    else if (f.K === "BLOCK") regs(FP.BLOCK, 5, 2).forEach(R => kShape(() => rpath(R, kdz)));
    else kShape(() => path(FP[f.K], kdz));
    if (f.P === "BLOCK_P") { const R = regs(FP.BLOCK_P, 5, 2); R.forEach((r, i) => { c.save(); c.shadowColor = "rgba(255,200,90,.7)"; c.shadowBlur = 14; rpath(r, o.pdz || 0); c.fillStyle = `rgba(210,150,60,${0.2 * (o.form ?? 1)})`; c.fill(); c.shadowBlur = 0; c.strokeStyle = `rgba(255,215,130,${0.45 * (o.form ?? 1)})`; c.lineWidth = 1; c.stroke(); c.restore(); });
      pSparks(R.map((r, i) => sparks("BP" + i, r)).flat(), t, { dz: o.pdz || 0, form: o.form }); return; }
    outline(FP[f.P], "255,205,110", { dz: o.pdz || 0, fill: 0.08 * (o.form ?? 1), a: 0.55 * (o.form ?? 1) }); pSparks(sparks(f.P, FP[f.P]), t, { dz: o.pdz || 0, form: o.form }); }
  // tokens instead of tall beacons: a glow, a small white chariot and a short light stem
  function token(x, z, col, a = 1) { if (a <= 0) return; const p = proj(x, 0, z), s = clamp(V[2] * 0.11, 0.9, 2.2);
    c.save(); c.globalCompositeOperation = "lighter"; const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 34 * s); g.addColorStop(0, `rgba(${col},${0.75 * a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(p.x - 34 * s, p.y - 34 * s, 68 * s, 68 * s); c.restore();
    c.save(); c.globalAlpha = a; c.translate(p.x, p.y); c.scale(s * 1.3, s * 1.3); c.fillStyle = "#fff8ec"; c.fillRect(-5, -6, 10, 8); c.fillRect(-7, 2, 14, 2); c.beginPath(); c.arc(-5, 5, 2.4, 0, 7); c.arc(5, 5, 2.4, 0, 7); c.fill();
    c.strokeStyle = "#fff8ec"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(4, -6); c.lineTo(4, -15); c.stroke(); c.beginPath(); c.moveTo(4, -15); c.lineTo(10, -13); c.lineTo(4, -11); c.fill(); c.restore(); }
  function fx(o, u, lt, tags) {
    (o.haze || []).forEach(h => { const k = seg(u, h.at[0], h.at[1]), p = proj(h.x, 0, h.z); if (k > 0) glow(p.x, p.y, p.k * h.r * 1.6 * (0.4 + 0.6 * ease(k)), `rgba(${COL[h.c]},A)`, (h.a || 0.55) * Math.min(1, k * 3) * (h.out ? 1 - seg(u, h.out, 1) : 1)); });
    (o.arrows || []).forEach(a => garrow(a.from, a.to, COL[a.c], ease(seg(u, a.at[0], a.at[1])), (a.w || 1) * 0.8));
    (o.lamps || []).forEach(L => { L.pos.forEach(([x, z], i) => { const p = proj(x, 0, z), off = L.off ? L.off[i] : 2, k = seg(u, off, off + 0.06); flame(p.x, p.y, 7, lt, 1 - k); smokeOut(p.x, p.y, 7, k);
      if (L.labels && L.labels[i]) tags.push(tag(x, z, 6, L.labels[i], "sm" + (k > 0.5 ? " dim" : ""))); }); if (L.count) { const n = L.off.filter(v => u >= v + 0.03).length; if (n) tags.push(tag(L.count[0], L.count[1], 8, `<b class="num">${n + (L.base || 0)}</b>`, "big")); } });
    (o.beacons || []).forEach(b => { const a0 = b.at == null ? null : Array.isArray(b.at) ? b.at[0] : b.at, k = a0 != null ? seg(u, a0, a0 + 0.08) : 1, out = b.off ? 1 - seg(u, b.off, b.off + 0.08) : 1; if (k <= 0) return; const m = b.to ? ease(seg(u, b.mv ? b.mv[0] : 0.1, b.mv ? b.mv[1] : 0.9)) : 0;
      const x = b.to ? lerp(b.x, b.to[0], m) : b.x, z = b.to ? lerp(b.z, b.to[1], m) : b.z, fl = b.flick ? 0.55 + 0.45 * Math.abs(Math.sin(lt * 9)) : 1; token(x, z, COL[b.c || "g"], k * out * fl);
      if (b.label && out > 0.3) tags.push(tag(x, z, 13, b.label, b.cls || "")); });
    if (o.rain) { const a = seg(u, o.rain[0], o.rain[0] + 0.1) * (1 - seg(u, o.rain[1], o.rain[1] + 0.1)), q = RNG(77); c.save(); c.globalCompositeOperation = "lighter"; c.lineCap = "round";
      for (let i = 0; i < 60; i++) { const sp = 380 + q() * 200, x = ((q() * (W + 400) + lt * sp) % (W + 400)) - 200, y = ((q() * H + lt * sp * 0.55) % H) - 20; c.strokeStyle = `rgba(255,210,140,${0.55 * a})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 22, y - 12); c.stroke(); } c.restore(); } }
  // ------------------------------------------------------------ shot kinds
  function M(day, o = {}) { return (lt, u) => { V = camOf(o.cam || "wide", u); back(o.mood); motes(lt);
    const kdz = o.kdz ? lerp(o.kdz[0], o.kdz[1], ease(seg(u, o.kdz[2] || 0, o.kdz[3] || 1))) : 0;
    dayArmies(day, lt, { kdz, close: o.close ? ease(seg(u, ...o.close)) : 0 }); const tags = []; fx(o, u, lt, tags); embers(lt, o.mood === "night" ? 0.4 : 0.8); vignette();
    (o.tags || []).forEach(([x, z, y, h, cls, u0]) => { if (u >= (u0 || 0)) tags.push(tag(x, z, 6, h, cls || "big")); });
    if (o.fl) { DAYS[day].kn && tags.push(tag(o.fl.k[0], o.fl.k[1], 6, DAYS[day].kn, "big")); DAYS[day].pn && tags.push(tag(o.fl.p[0], o.fl.p[1], 6, DAYS[day].pn, "big")); }
    return { day, sub: DAYS[day].sub, count: 1, card: o.card || `<i>सेनापति</i><br><span class="k">${CMD(day)}</span> · <span class="p">धृष्टद्युम्न</span>`, tags: tags.join(""), stamp: o.stamp && u > o.stamp[1] ? o.stamp[0] : "" }; }; }
  function DAY(day) { return (lt, u) => { V = camOf("top", u); back(); motes(lt); dayArmies(day, lt, { form: ease(clamp(lt / 1.6)) }); embers(lt, 0.7);
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = "blur(4px) brightness(.55)"; c.drawImage(cv, 0, 0); c.restore(); vignette(0.7);
    const f = DAYS[day], k = f.kn ? `<div class="k">${CMD(day)}<small>${f.kn}</small></div>` : `<div class="k">${CMD(day)}<small>कौरव सेनापति</small></div>`, p = `<div class="p">धृष्टद्युम्न<small>${f.pn || "पांडव सेनापति"}</small></div>`;
    return { day, sub: f.sub, mini: 1, nocap: 1, daycard: `<div class="d">कुरुक्षेत्र</div><div class="n">दिन ${day}</div><div class="vs">${k}<em>⚔</em>${p}</div><div class="hl">${f.sub}</div>`, dk: Math.min(1, lt * 4) }; }; }
  // the two hosts: 11 copper blocks (akshauhini) against 7 gold spark blocks, plus dim flanks past the frame edges
  const KBL = [], PBL = []; { for (let i = 0; i < 6; i++) KBL.push([-60 + i * 20.5, -80, 17, 16]); for (let i = 0; i < 5; i++) KBL.push([-50 + i * 20.5, -60, 17, 16]);
    for (let i = 0; i < 4; i++) PBL.push([-41 + i * 21, -26, 18, 8]); for (let i = 0; i < 3; i++) PBL.push([-30.5 + i * 21, -15, 18, 8]); }
  const KFL = [[-102, -80, 17, 16], [-82, -80, 17, 16], [65, -80, 17, 16], [85, -80, 17, 16], [-92, -60, 17, 16], [-71, -60, 17, 16], [55, -60, 17, 16], [76, -60, 17, 16], [-90, -100, 180, 14]];
  const PSP = PBL.map(([x, z, w, h], i) => { const q = RNG(60 + i), L = []; for (let k = 0; k < w * h * 2.2; k++) L.push([x + q() * w, z + q() * h, q(), q()]); return L; }).flat();
  function hostArmies(lt, o = {}) { const mz = o.march ? lerp(0, 4, ease(o.u)) : 0, toR = ([x, z, w, h], dz) => { const a = proj(x, 0, z + dz), b = proj(x + w, 0, z + h + dz); return () => rrect(a.x, a.y, b.x - a.x, b.y - a.y, 7); };
    rays(W / 2, proj(0, 0, -16).y, H, 0.9, lt); KFL.forEach(b => kShape(toR(b, mz), 0.55)); KBL.forEach(b => kShape(toR(b, mz), 1, o.heat || 0));
    PBL.forEach(([x, z, w, h]) => { const a = proj(x, 0, z - mz * 0.5), b = proj(x + w, 0, z + h - mz * 0.5); c.save(); c.shadowColor = "rgba(255,200,90,.7)"; c.shadowBlur = 16; rrect(a.x, a.y, b.x - a.x, b.y - a.y, 6); c.fillStyle = "rgba(210,150,60,.22)"; c.fill(); c.shadowBlur = 0; c.strokeStyle = "rgba(255,215,130,.5)"; c.lineWidth = 1; c.stroke(); c.restore(); });
    pSparks(PSP, lt, { dz: -mz * 0.5 }); }
  function HOST(o = {}) { return (lt, u) => { V = camOf(o.cam || [[0, 15, 30, 0, 3, -40], [0, 17, 30, 0, 3, -40]], u); back(o.mood); motes(lt);
    hostArmies(lt, { march: o.march, u, heat: o.mood === "dusk" ? 0.4 : 0 }); embers(lt, o.mood === "dusk" ? 1 : 0.8); vignette(0.65);
    if (o.shake) { const s = Math.max(0, 1 - lt / 0.8) * 5; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(cv, Math.sin(lt * 70) * s, Math.cos(lt * 53) * s); c.restore(); }
    const tags = []; (o.beacons || []).forEach(b => { if (u < (b.at || 0)) return; token(b.x, b.z, COL[b.c || "g"], Math.min(1, (u - (b.at || 0)) * 8)); if (b.label) tags.push(tag(b.x, b.z, 13, b.label, b.cls || "big")); });
    (o.tags || []).forEach(([x, z, y, h, cls, u0]) => { if (u >= (u0 || 0)) tags.push(tag(x, z, 6, h, cls || "big")); });
    return Object.assign({ tags: tags.join("") }, o.ui || {}); }; }
  // dusk: the emptied field, named lamps going out
  const WRECK = (() => { const L = [], q = RNG(41); for (let i = 0; i < 900; i++) L.push([(q() - 0.5) * 130, -70 + q() * 100, q()]); return L; })();
  function DUSK(o = {}) { return (lt, u) => { const L = o.lamps || [], mx = L.length ? L.reduce((s, l) => s + l[0] * 0.8, 0) / L.length : 0, mz = L.length ? L.reduce((s, l) => s + l[1] + 3, 0) / L.length : -30;
    const sp = L.length > 1 ? Math.max(...L.map(l => Math.hypot(l[0] * 0.8 - mx, (l[1] + 3 - mz) * 0.8))) * 2 : 4, s0 = clamp(W * 0.42 / sp, 12, 70); V = [mx, mz + lerp(0, -0.4, u), lerp(s0, s0 * 1.08, ease(u))]; back(o.night ? "night" : "dusk"); motes(lt);
    { const q = RNG(41); c.save(); for (let i = 0; i < 28; i++) { const x = q() * W, y = H * 0.3 + q() * H * 0.6, w = 6 + q() * 12, h = 4 + q() * 6, r = q(); c.save(); c.translate(x, y); c.rotate((q() - 0.5) * 0.9);
      c.fillStyle = r < 0.55 ? `rgba(150,70,44,${0.18 + q() * 0.18})` : `rgba(210,150,60,${0.1 + q() * 0.14})`; c.fillRect(-w / 2, -h / 2, w, h); c.restore(); }
    c.globalCompositeOperation = "lighter"; for (let i = 0; i < 500; i++) { const x = q() * W, y = H * 0.2 + q() * H * 0.8, r = q(); c.fillStyle = r < 0.5 ? `rgba(220,110,60,${0.15 + r * 0.25})` : `rgba(255,200,110,${0.06 + r * 0.12})`; c.fillRect(x, y, 1.8, 1.8); } c.restore(); }
    const tags = []; L.forEach((l, i) => { const x = l[0] * 0.8, z = l[1] + 3, p = proj(x, 0, z), k = seg(u, l[2], l[2] + 0.05); flame(p.x, p.y, 22, lt + i, 1 - k); smokeOut(p.x, p.y, 22, k);
      if (l[3]) tags.push(`<div class="tg${k > 0.5 ? " dim" : ""}" style="left:${p.x}px;top:${p.y - 54}px">${l[3]}</div>`); });
    embers(lt, 0.9); vignette(0.7);
    if (o.count) { const n = L.filter(l => u >= l[2] + 0.04).length; if (n) tags.push(`<div class="tg big num2" style="left:${W / 2}px;top:120px">${o.count.replace("N", n)}</div>`); }
    return Object.assign({ tags: tags.join("") }, o.ui || {}); }; }
  function GRID(o = {}) { return (lt, u) => { V = camOf([[0, 15, 30, 0, 3, -40], [0, 15, 30, 0, 3, -40]], 0); back(); hostArmies(lt, { u }); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = "blur(4px) brightness(.45)"; c.drawImage(cv, 0, 0); c.restore();
    const n = o.all ? 18 : Math.min(18, Math.floor(u * 1.25 * 18) + 1);
    for (let i = 0; i < 18; i++) { const x = W / 2 + (i % 9 - 4) * 86, y = 200 + Math.floor(i / 9) * 104, on = i < n, k = on ? Math.min(1, (u * 1.25 * 18 - i) * 1.5) : 0, pop = o.all ? 1 : 1 + 0.25 * Math.max(0, 1 - Math.abs(u * 1.25 * 18 - i - 0.5) * 2);
      if (on) glow(x, y, 46 * pop, "rgba(255,200,100,A)", 0.5 * (o.all ? 1 : k)); c.beginPath(); c.arc(x, y, 32 * pop, 0, 7); c.fillStyle = on ? "rgba(150,68,42,.95)" : "rgba(40,26,18,.8)"; c.fill(); c.lineWidth = 2; c.strokeStyle = on ? "#ffd27a" : "rgba(255,210,122,.35)"; c.stroke();
      c.font = "800 13px 'Baloo 2'"; c.textAlign = "center"; c.fillStyle = on ? "#ffe2a0" : "rgba(255,226,160,.45)"; c.fillText("दिन", x, y - 9); c.font = "800 26px 'Baloo 2'"; c.fillStyle = on ? "#fff4dc" : "rgba(255,244,220,.45)"; c.fillText(i + 1, x, y + 19); }
    embers(lt, 0.6); vignette(0.6); return Object.assign({}, o.ui || {}); }; }
  return { M, DAY, HOST, DUSK, GRID };
};

// "Grand" painted layers for the 18-day long video (big-TV look). Needs lib/parchment.js (+ lib/wartable.js) first.
// sky(t, hy, o): dramatic painted sky with lit cloud banks, sun + god rays; hills(hy, t); farHost(hy, side, o): armies to the horizon
// (cached bands of tiny soldiers, banners and parasols fading into haze); vultures(t, n); dustCols(t, hy); grade(o): warm/cool film grade + bloom.
const GR = (() => {
  const cache = {};
  const off = (w, h) => { const o = document.createElement("canvas"); o.width = w; o.height = h; return [o, o.getContext("2d")]; };
  // ---- sky
  function sky(t, hy, o = {}) {
    const sx = o.sx ?? W * 0.5, sy = o.sy ?? hy - 10, top = o.top || "#3a2448", mid = o.mid || "#c0603a", low = o.low || "#f6d08a";
    const g = c.createLinearGradient(0, 0, 0, hy + 20); g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, low); c.fillStyle = g; c.fillRect(0, 0, W, hy + 20);
    // god rays
    c.save(); c.globalCompositeOperation = "lighter"; const r = RNG(77);
    for (let i = 0; i < (o.daylight ? 0 : 22); i++) { const a = -Math.PI + (i + r() * 0.6) * Math.PI / 22 + Math.sin(t * 0.15 + i) * 0.01, wd = 0.015 + r() * 0.035, L = W * 1.2;
      const rg = c.createRadialGradient(sx, sy, 0, sx, sy, L); rg.addColorStop(0, `rgba(255,226,160,${0.16 + r() * 0.12})`); rg.addColorStop(1, "rgba(255,226,160,0)");
      c.fillStyle = rg; c.beginPath(); c.moveTo(sx, sy); c.arc(sx, sy, L, a - wd, a + wd); c.fill(); }
    c.restore();
    // sun
    if (o.daylight) { glow(sx, sy, W * 0.16, "rgba(255,250,225,A)", 0.55); glow(sx, sy, 40, "rgba(255,255,240,A)", 0.9); } else { glow(sx, sy, W * 0.42, "rgba(255,196,120,A)", 0.75); glow(sx, sy, 70, "rgba(255,246,214,A)", 1); }
    c.fillStyle = "#fff6dc"; c.beginPath(); c.arc(sx, sy, o.sunR || 30, 0, 7); c.fill();
    // cloud banks: layered soft blobs with lit lower rims
    clouds(t, hy, o);
  }
  function cloudLayer(key, w, h, seed, col, rim, n) {
    if (cache[key]) return cache[key]; const [cv2, g] = off(w * 2, h); const r = RNG(seed);
    for (let i = 0; i < n; i++) { const x = r() * w * 2, y = h * (0.35 + r() * 0.5), rx = 40 + r() * 120, ry = rx * (0.25 + r() * 0.2);
      for (let j = 0; j < 6; j++) { const bx = x + (r() - 0.5) * rx * 1.4, by = y + (r() - 0.5) * ry * 0.8, br = rx * (0.35 + r() * 0.4);
        g.fillStyle = col; g.beginPath(); g.ellipse(bx, by, br, br * 0.55, 0, 0, 7); g.fill();
        g.fillStyle = rim; g.beginPath(); g.ellipse(bx, by + br * 0.32, br * 0.92, br * 0.2, 0, 0, Math.PI); g.fill(); } }
    return (cache[key] = cv2); }
  function clouds(t, hy, o) {
    const L = o.daylight ? [["d2", 0.62, 12, "rgba(240,246,255,.85)", "rgba(255,255,255,.9)", 7, 6], ["d3", 0.8, 13, "rgba(250,250,255,.8)", "rgba(255,255,250,.9)", 8, 10]]
      : [["c1", 0.42, 11, "rgba(110,60,80,.55)", "rgba(255,190,120,.55)", 22, 3], ["c2", 0.62, 12, "rgba(150,80,70,.5)", "rgba(255,214,150,.65)", 26, 6], ["c3", 0.8, 13, "rgba(190,110,80,.45)", "rgba(255,230,170,.7)", 30, 10]];
    for (const [k, f, s, col, rim, n, sp] of L) { const h = Math.round(hy * f), img = cloudLayer(k + h, W, h, s, col, rim, n), x = -((t * sp + (o.pan || 0) * f * 60) % W);
      c.drawImage(img, x, hy * (f - 0.42) * 0.9 - h * 0.15, W * 2, h); c.drawImage(img, x + W * 2, hy * (f - 0.42) * 0.9 - h * 0.15, W * 2, h); } }
  // ---- distant hills
  function hills(hy, t, o = {}) { const r = RNG(31);
    for (const [k, amp, col] of o.daylight ? [[0, 26, "rgba(90,120,150,.55)"], [1, 14, "rgba(130,150,140,.6)"]] : [[0, 26, "rgba(130,80,90,.55)"], [1, 14, "rgba(170,110,90,.55)"]]) { c.fillStyle = col; c.beginPath(); c.moveTo(0, hy + 4);
      for (let x = 0; x <= W; x += 12) c.lineTo(x, hy + 2 - amp * (0.4 + 0.6 * Math.abs(Math.sin(x * 0.006 + k * 2 + (o.pan || 0) * 0.002))) * (0.7 + r() * 0.3)); c.lineTo(W, hy + 4); c.fill(); } }
  // ---- armies to the horizon: one cached strip per (side, row) of tiny figures, drawn between y0 (far) and y1 (near)
  function strip(side, s, seed) { const key = "h" + (side === K ? "K" : "P") + s; if (cache[key]) return cache[key];
    const w = 1400, h = Math.round(s * 4.5) + 4, [cv2, g] = off(w, h), r = RNG(seed), cl = side === K ? ["#c8201a", "#f04a26", "#f6b62a", "#8a1010"] : ["#1f6fe0", "#f8f2dc", "#2a7ef0", "#d8e4f4"];
    for (let x = 0; x < w; x += s * (0.42 + r() * 0.2)) { const y = h - 2 - r() * s * 0.4, bh = s * (1 + r() * 0.25);
      g.fillStyle = cl[(r() * 4) | 0]; g.fillRect(x, y - bh, s * 0.42, bh); g.fillStyle = "#3a2010"; g.fillRect(x + s * 0.05, y - bh - s * 0.28, s * 0.3, s * 0.3);
      if (r() < 0.35) { g.fillStyle = "#4a2a14"; g.fillRect(x + s * 0.38, y - bh * 2.1, Math.max(1, s * 0.06), bh * 1.6); } }
    return (cache[key] = cv2); }
  function farHost(y0, y1, side, o = {}) { const rows = o.rows || 14, x0 = o.x0 ?? -40, x1 = o.x1 ?? W + 40, hz = o.hz ?? "rgba(240,200,150,";
    for (let i = 0; i < rows; i++) { const k = i / (rows - 1), y = lerp(y0, y1, k * k), s = lerp(o.s0 || 1.6, o.s1 || 7, k * k), img = strip(side, Math.max(1, Math.round(s * 2) / 2), 40 + i * 7 + (side === K ? 0 : 99));
      const shift = ((i * 137) % 300) + (o.pan || 0) * k * 30; c.drawImage(img, x0 - shift, y - img.height, (x1 - x0) + 300, img.height);
      c.fillStyle = hz + (0.55 * (1 - k)).toFixed(3) + ")"; c.fillRect(x0, y - img.height, x1 - x0, img.height); }
    // banners and royal parasols rising above the host
    const r = RNG(side === K ? 5 : 6), n = o.banners ?? 30;
    for (let i = 0; i < n; i++) { const k = r(), y = lerp(y0, y1, k * k * 0.9), s = lerp(o.s0 || 1.6, o.s1 || 7, k * k), x = x0 + r() * (x1 - x0), hp = s * 7;
      c.globalAlpha = 0.5 + k * 0.5; c.strokeStyle = "#3a2010"; c.lineWidth = Math.max(1, s * 0.2); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - hp); c.stroke();
      if (r() < 0.25) { c.fillStyle = side === K ? "#e8b440" : "#f0e8d0"; c.beginPath(); c.ellipse(x, y - hp, s * 1.6, s * 0.7, 0, Math.PI, 0); c.fill(); }
      else { const fl = Math.sin((o.t || 0) * 4 + i) * s * 0.3; c.fillStyle = side === K ? (r() < 0.5 ? "#a01818" : "#d6a020") : (r() < 0.5 ? "#f0e8d0" : "#2a8a8a");
        c.beginPath(); c.moveTo(x, y - hp); c.quadraticCurveTo(x + s * 1.2, y - hp - fl, x + s * 2.6, y - hp + s * 0.3); c.lineTo(x, y - hp + s * 1.2); c.closePath(); c.fill(); } }
    c.globalAlpha = 1; }
  // ---- vultures circling high
  function vultures(t, n = 5, cx = W * 0.3, cy = 80, rad = 60) { c.fillStyle = "rgba(40,20,20,.75)";
    for (let i = 0; i < n; i++) { const a = t * 0.5 + i * 2.1, x = cx + Math.cos(a) * rad * (1 + i * 0.25), y = cy + Math.sin(a) * rad * 0.3 + i * 8, s = 5 + i % 3, f = Math.sin(t * 3 + i) * 0.25;
      c.beginPath(); c.moveTo(x - s * 2, y - s * (0.4 + f)); c.quadraticCurveTo(x - s, y - s * 0.2, x, y); c.quadraticCurveTo(x + s, y - s * 0.2, x + s * 2, y - s * (0.4 + f)); c.quadraticCurveTo(x + s, y + s * 0.15, x, y + s * 0.3); c.quadraticCurveTo(x - s, y + s * 0.15, x - s * 2, y - s * (0.4 + f)); c.fill(); } }
  // ---- rising dust columns over the battle line
  function dustCols(t, hy, n = 6, col = "230,190,140") { const r = RNG(19);
    for (let i = 0; i < n; i++) { const x = r() * W, h = 80 + r() * 120, w = 50 + r() * 60, dr = Math.sin(t * 0.3 + i) * 10;
      for (let j = 0; j < 5; j++) glow(x + dr * j * 0.3 + (r() - 0.5) * w * 0.4, hy + 10 - h * j / 5, w * (0.7 + j * 0.12), `rgba(${col},A)`, 0.16); } }
  // ---- film grade: lift the highlights, warm the mids, deepen the corners, a soft bloom of the brightest parts
  const [bc, bg] = off(W / 4, H / 4);
  function grade(o = {}) { bg.clearRect(0, 0, W / 4, H / 4); bg.filter = "brightness(1.5) contrast(1.6)"; bg.drawImage(cv, 0, 0, W / 4, H / 4); bg.filter = "none";
    c.save(); c.globalCompositeOperation = "screen"; c.globalAlpha = o.bloom ?? 0.28; c.filter = "blur(10px)"; c.drawImage(bc, 0, 0, W, H); c.restore();
    c.save(); c.globalCompositeOperation = "soft-light"; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(255,180,110,${o.warm ?? 0.35})`); g.addColorStop(1, "rgba(60,30,80,.35)"); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
  return { sky, hills, farHost, vultures, dustCols, grade, clouds };
})();

function rnd(s){ return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function embers(n, x0, y0, w, h, color, seed, maxR){ const r = rnd(seed); for (let i = 0; i < n; i++){ const d = document.createElement('div'); const s = 2 + r() * maxR;
  d.style.cssText = `position:absolute;left:${x0 + r()*w}px;top:${y0 + r()*h}px;width:${s}px;height:${s}px;border-radius:50%;background:${color};box-shadow:0 0 ${s*3}px ${s}px ${color};opacity:${0.4 + r()*0.6};mix-blend-mode:screen;`; document.getElementById("scene").appendChild(d); } }

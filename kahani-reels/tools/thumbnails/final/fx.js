// deterministic sprinkles: embers / stars / birds
function rnd(s){ return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function embers(n, x0, y0, w, h, color, seed, maxR){ const r = rnd(seed); for (let i = 0; i < n; i++){ const d = document.createElement('div'); const s = 2 + r() * maxR;
  d.style.cssText = `position:absolute;left:${x0 + r()*w}px;top:${y0 + r()*h}px;width:${s}px;height:${s}px;border-radius:50%;background:${color};box-shadow:0 0 ${s*3}px ${s}px ${color};opacity:${0.4 + r()*0.6};mix-blend-mode:screen;`; (document.getElementById("scene") || document.body).appendChild(d); } }
function birds(list){ for (const [x, y, s] of list){ const d = document.createElementNS('http://www.w3.org/2000/svg','svg'); d.setAttribute('viewBox','0 0 40 16'); d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${40*s}px;height:${16*s}px;`;
  d.innerHTML = '<path d="M0 6 Q10 0 20 10 Q30 0 40 6 Q30 4 20 14 Q10 4 0 6Z" fill="#2a0a1a"/>'; (document.getElementById("scene") || document.body).appendChild(d); } }

// Shared 16:9 overlays for the 12 Jyotirlinga long video (960x540 page -> 1920x1080 video).
// Layout follows the owner's long-video rules: counter + place name top-right, info card top-left,
// captions centred low (2-3 words, the spoken word in gold, 39px), nothing over faces.
// Adds a small India mini-map bottom-right with the route so far and the current temple glowing.
// JUI.init(stage) once, then JUI.set({ n, name, place, card: [label, text], cap: [words], on, mini: idx, hide: {...} }).
(function () {
  const CSS = `
  .jui { position: absolute; pointer-events: none; font-family: "Baloo 2", sans-serif; }
  #jcount { right: 18px; top: 14px; display: flex; align-items: center; gap: 10px; }
  #jcount .num { width: 74px; height: 74px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #e8343a, #8a0a1a); border: 4px solid #ffd84a;
    box-shadow: 0 4px 0 #2a1238, 0 0 18px rgba(255,200,80,.5); text-align: center; color: #fff; }
  #jcount .num b { display: block; font-size: 36px; line-height: 1; padding-top: 12px; text-shadow: 0 2px 0 #2a1238; }
  #jcount .num small { display: block; font-size: 15px; font-weight: 800; color: #ffe8a0; line-height: 1; }
  #jcount .nm { text-align: right; order: -1; }
  #jcount .nm span { display: inline-block; white-space: nowrap; padding: 3px 14px 0; background: linear-gradient(#b81c2a, #8a0a1a); border: 2px solid #ffd84a; border-radius: 14px;
    color: #fff; font-weight: 800; font-size: 25px; line-height: 1.15; box-shadow: 0 3px 0 #2a1238; }
  #jcount .nm i { display: block; font-style: normal; font-weight: 700; font-size: 15px; color: #ffe8b0; margin-top: 3px; text-shadow: 0 2px 2px rgba(0,0,0,.8); }
  #jcard { left: 18px; top: 16px; max-width: 300px; padding: 7px 16px 5px; background: #f8ecd2; border-left: 7px solid #9a1820; border-radius: 4px;
    color: #2a1a10; font-weight: 800; font-size: 21px; line-height: 1.2; box-shadow: 0 4px 12px rgba(0,0,0,.4); }
  #jcard i { display: inline-block; font-style: normal; font-size: 13px; font-weight: 800; color: #fff; background: #b0201e; padding: 1px 9px 0; border-radius: 3px; margin-bottom: 3px; }
  #jcap { left: 0; right: 0; top: 432px; text-align: center; font-weight: 800; font-size: 39px; line-height: 1.1; color: #fff; white-space: nowrap;
    text-shadow: 0 3px 0 #2a1238, 0 -2px 0 #2a1238, 3px 0 0 #2a1238, -3px 0 0 #2a1238, 2px 2px 0 #2a1238, -2px 2px 0 #2a1238, 2px -2px 0 #2a1238, -2px -2px 0 #2a1238, 0 6px 14px rgba(0,0,0,.45); }
  #jcap .on { color: #ffd84a; }
  #jmini { right: 14px; bottom: 12px; width: 128px; height: 140px; }
  .clean .jui { visibility: hidden; }`;
  const PLACES = [   // Dwadash Jyotirlinga Stotram order; lon, lat
    ["सोमनाथ", "गुजरात", 70.40, 20.89], ["मल्लिकार्जुन", "आंध्र प्रदेश", 78.87, 16.07], ["महाकालेश्वर", "उज्जैन, मध्य प्रदेश", 75.77, 23.18],
    ["ओंकारेश्वर", "मध्य प्रदेश", 76.15, 22.25], ["वैद्यनाथ", "देवघर, झारखंड", 86.70, 24.49], ["भीमाशंकर", "महाराष्ट्र", 73.54, 19.07],
    ["रामेश्वरम", "तमिलनाडु", 79.32, 9.29], ["नागेश्वर", "द्वारका, गुजरात", 69.08, 22.33], ["काशी विश्वनाथ", "वाराणसी, उत्तर प्रदेश", 83.01, 25.31],
    ["त्र्यंबकेश्वर", "नासिक, महाराष्ट्र", 73.53, 19.93], ["केदारनाथ", "उत्तराखंड", 79.07, 30.73], ["घृष्णेश्वर", "एलोरा, महाराष्ट्र", 75.17, 20.02]];
  let IND = null, mini = null, stage = null;
  const READY = fetch("assets/hanuman/india-map.json").then(r => r.json()).then(d => { IND = d; });
  function el(id, html = "") { const e = document.createElement("div"); e.className = "jui"; e.id = id; e.innerHTML = html; stage.appendChild(e); return e; }
  function init(st) {
    stage = st; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s);
    el("jcard"); el("jcount", `<div class="num"><b></b><small>/ 12</small></div><div class="nm"><span></span><i></i></div>`); el("jcap");
    mini = document.createElement("canvas"); mini.width = 256; mini.height = 280; mini.className = "jui"; mini.id = "jmini"; stage.appendChild(mini);
    if (new URLSearchParams(location.search).get("clean")) stage.classList.add("clean");
  }
  function drawMini(idx, t) {
    const g = mini.getContext("2d"), W = 256, H = 280; g.clearRect(0, 0, W, H);
    const LO0 = 67, LO1 = 98, LA0 = 6, LA1 = 37.5, px = (lo, la) => [12 + (lo - LO0) / (LO1 - LO0) * (W - 24), 10 + (LA1 - la) / (LA1 - LA0) * (H - 20)];
    const bg = g.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 150); bg.addColorStop(0, "rgba(10,12,30,.85)"); bg.addColorStop(1, "rgba(10,12,30,.55)");
    g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, W, H, 22); g.fill(); g.strokeStyle = "rgba(255,216,74,.85)"; g.lineWidth = 3; g.stroke();
    if (IND) { g.save(); g.beginPath(); g.roundRect(0, 0, W, H, 22); g.clip();
      for (const ring of IND.IN) { if (ring.length < 60 || ring[0][0] > 91.5 || ring[0][0] < 72.5 && ring[0][1] < 13) continue; g.beginPath(); ring.forEach(([lo, la], i) => { const [x, y] = px(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fillStyle = "#3a5a4a"; g.fill(); g.strokeStyle = "#ffcf7a"; g.lineWidth = 2; g.stroke(); }
      g.restore(); }
    g.strokeStyle = "#ffd23a"; g.lineWidth = 2.5; g.setLineDash([]); g.beginPath();
    for (let i = 0; i <= idx; i++) { const [x, y] = px(PLACES[i][2], PLACES[i][3]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    PLACES.forEach((p, i) => { const [x, y] = px(p[2], p[3]); g.beginPath(); g.arc(x, y, i === idx ? 0 : 4, 0, 7); g.fillStyle = i < idx ? "#ffd23a" : "rgba(255,255,255,.45)"; g.fill(); });
    const [x, y] = px(PLACES[idx][2], PLACES[idx][3]), pr = 1 + 0.25 * Math.sin(t * 5);
    const gl = g.createRadialGradient(x, y, 0, x, y, 26 * pr); gl.addColorStop(0, "rgba(255,240,170,1)"); gl.addColorStop(1, "rgba(255,200,80,0)"); g.fillStyle = gl; g.fillRect(x - 30, y - 30, 60, 60);
    g.beginPath(); g.arc(x, y, 7, 0, 7); g.fillStyle = "#fff6c8"; g.fill(); g.strokeStyle = "#b0201e"; g.lineWidth = 2.5; g.stroke();
  }
  function set(o, t = 0) {
    const q = id => document.getElementById(id), hide = o.hide || {};
    q("jcount").style.opacity = hide.count ? 0 : 1; q("jcount").querySelector("b").textContent = o.n; q("jcount").querySelector("span").textContent = o.name; q("jcount").querySelector("i").textContent = o.place;
    q("jcard").style.opacity = o.card && !hide.card ? 1 : 0; if (o.card) q("jcard").innerHTML = `<i>${o.card[0]}</i><br>${o.card[1]}`;
    q("jcap").style.opacity = o.cap && !hide.cap ? 1 : 0; if (o.cap) q("jcap").innerHTML = o.cap.map((w, i) => `<span class="${i === o.on ? "on" : ""}">${w}</span>`).join(" ");
    mini.style.opacity = o.mini == null || hide.mini ? 0 : 1; if (o.mini != null) drawMini(o.mini, t);
  }
  window.JUI = { init, set, PLACES, READY };
})();

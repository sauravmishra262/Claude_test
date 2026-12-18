// ================================================================ the picture layer: paintings and footage, filmed by a camera
// ART: key -> { src, bg, w, h, clip?: { dir, n, fps } }  (assets/gita-art/assets.json)
// PLAN[i] (one per voice paragraph): { look, shots: [ shot, ... ], trans: "cut" | "fade" }
// shot: { k: asset key, a: [x, y, z] start, b: [x, y, z] end, fit?: "contain", off?: clip start (s), punch?: bool }
//   x, y: the point of the picture (0..1) at the screen centre; z: zoom over "fill the screen"
const LOOKS = {
  war:    { css: "saturate(1.25) contrast(1.14) brightness(0.96) sepia(0.12)", tint: "#ff6a1a", tintO: 0.22, motes: "embers", rays: 0.0, shake: 1.2 },
  dusk:   { css: "saturate(1.2) contrast(1.08) sepia(0.12)", tint: "#ff9a40", tintO: 0.2, motes: "dust", rays: 0.35 },
  gold:   { css: "saturate(1.22) contrast(1.06) brightness(1.03) sepia(0.06)", tint: "#ffcf6a", tintO: 0.2, motes: "dust", rays: 0.55 },
  calm:   { css: "saturate(1.15) contrast(1.05)", tint: "#ffd9a0", tintO: 0.12, motes: "dust", rays: 0.3 },
  cosmic: { css: "saturate(1.35) contrast(1.15) brightness(0.95)", tint: "#7a4aff", tintO: 0.22, motes: "stars", rays: 0.25 },
  dread:  { css: "saturate(1.1) contrast(1.25) brightness(0.82) sepia(0.2)", tint: "#c01818", tintO: 0.3, motes: "embers", rays: 0, shake: 1.6 },
  night:  { css: "saturate(1.05) contrast(1.12) brightness(0.8)", tint: "#3a4aa0", tintO: 0.22, motes: "dust", rays: 0.15 },
  nature: { css: "saturate(1.12) contrast(1.05)", tint: "#ffe0b0", tintO: 0.08, motes: "dust", rays: 0.25 },
};
let ART = {};
const at = (e, x, y, s = 1, r = 0) => e.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)}) rotate(${r.toFixed(1)})`);
const fade = (e, v) => e.setAttribute("opacity", clamp(v).toFixed(3));
const plates = $("plates");
const slots = [0, 1].map(() => {
  const d = document.createElement("div"); d.className = "slot";
  const bg = new Image(), fg = new Image(); bg.className = "bg"; fg.className = "fg";
  d.append(bg, fg); plates.append(d); return { d, bg, fg };
});
function setSrc(img, src) {
  if (img.dataset.src !== src) { img.dataset.src = src; img.src = src; img._p = img.decode().catch(() => {}); }
  return img._p;
}
const clampR = (v, a, b) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
const noise = (t, s) => Math.sin(t * 1.7 + s) * 0.6 + Math.sin(t * 2.9 + s * 2.3) * 0.4;
// put one shot on a slot; u = 0..1 through the shot (may run past 1 while fading out)
function placeShot(slot, sh, u, lt, opacity, look, t) {
  const a = ART[sh.k]; if (!a) { slot.d.style.opacity = 0; return null; }
  const e = easeInOut(clampR(u, 0, 1)) + (u > 1 ? (u - 1) * 0.5 : 0);
  let x = lerp(sh.a[0], sh.b[0], e), y = lerp(sh.a[1], sh.b[1], e), z = lerp(sh.a[2], sh.b[2], e);
  if (sh.punch) z *= 1 + 0.12 * (1 - easeOut(clampR(lt / 0.45, 0, 1)));
  const contain = sh.fit === "contain";
  const s = (contain ? Math.min(960 / a.w, 540 / a.h) : Math.max(960 / a.w, 540 / a.h)) * z;
  let tx = 480 - x * a.w * s, ty = 270 - y * a.h * s;
  if (!contain) { tx = clampR(tx, 960 - a.w * s, 0); ty = clampR(ty, 540 - a.h * s, 0); }
  const amp = (sh.shake ?? look.shake ?? 0) * 3;
  if (amp) { tx += noise(t * 9, 1) * amp; ty += noise(t * 8, 4) * amp; }
  let src = a.src;
  if (a.clip) { const f = Math.min(a.clip.n - 1, Math.floor(((sh.off || 0) + Math.max(0, lt)) * a.clip.fps * (sh.speed || 1))); src = `${a.clip.dir}/${String(f + 1).padStart(4, "0")}.jpg`; }
  const p = [setSrc(slot.fg, src)];
  Object.assign(slot.fg.style, { width: a.w + "px", height: a.h + "px", transform: `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${s.toFixed(5)})` });
  if (contain) {
    p.push(setSrc(slot.bg, a.bg)); const sb = Math.max(960 / a.bw, 540 / a.bh) * 1.1;
    Object.assign(slot.bg.style, { display: "block", width: a.bw + "px", height: a.bh + "px", transform: `translate(${(480 - a.bw * sb / 2).toFixed(1)}px,${(270 - a.bh * sb / 2).toFixed(1)}px) scale(${sb.toFixed(4)})` });
  } else slot.bg.style.display = "none";
  slot.d.style.opacity = opacity.toFixed(3);
  return Promise.all(p);
}
// --------------------------------------------------------------- light and particles over the pictures
const fx = $("fx");
const tintR = el("rect", { width: 960, height: 540, fill: "#ff9a40", opacity: 0.15, style: "mix-blend-mode:soft-light" }, fx);
const raysG = el("g", { style: "mix-blend-mode:screen", filter: "url(#rayBlur)" }, fx);
const rays = []; for (let i = 0; i < 7; i++) rays.push(el("path", { fill: "url(#rayG)", opacity: 0 }, raysG));
const motesG = el("g", { style: "mix-blend-mode:screen" }, fx);
const motes = []; for (let i = 0; i < 70; i++) motes.push(el("circle", { r: 2, fill: "url(#moteG)", opacity: 0 }, motesG));
el("rect", { width: 960, height: 540, fill: "url(#vign16)" }, fx);
el("rect", { y: 360, width: 960, height: 180, fill: "url(#subFade)" }, fx);
el("rect", { width: 960, height: 90, fill: "url(#topFade)" }, fx);
const hsh = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function drawFx(look, t, lt) {
  tintR.setAttribute("fill", look.tint); tintR.setAttribute("opacity", look.tintO);
  const ro = look.rays || 0, ox = look.rayX ?? 760, oy = -60;
  rays.forEach((r, i) => {
    const a = (100 + i * 9 + Math.sin(t * 0.25 + i) * 3) * Math.PI / 180, w = (0.035 + 0.02 * hsh(i)) * (1 + 0.3 * Math.sin(t * 0.5 + i * 2));
    const L = 1300, x1 = ox + Math.cos(a - w) * L, y1 = oy + Math.sin(a - w) * L, x2 = ox + Math.cos(a + w) * L, y2 = oy + Math.sin(a + w) * L;
    r.setAttribute("d", `M${ox} ${oy} L${x1.toFixed(0)} ${y1.toFixed(0)} L${x2.toFixed(0)} ${y2.toFixed(0)} Z`);
    r.setAttribute("opacity", (ro * (0.35 + 0.3 * Math.sin(t * 0.7 + i * 1.3))).toFixed(3));
  });
  const kind = look.motes;
  motes.forEach((m, i) => {
    if (!kind || i >= (kind === "stars" ? 70 : 55)) { m.setAttribute("opacity", 0); return; }
    const h1 = hsh(i), h2 = hsh(i + 50), h3 = hsh(i + 99);
    let x, y, r, o;
    if (kind === "embers") { const sp = 40 + 60 * h2, yy = (h1 * 640 - t * sp) % 640; y = yy < 0 ? yy + 640 : yy; y -= 50; x = h3 * 980 + Math.sin(t * 1.3 + i) * 18; r = 1.2 + 2.4 * h2; o = 0.5 + 0.5 * Math.sin(t * 5 + i); m.setAttribute("fill", "url(#emberG)"); }
    else if (kind === "stars") { x = h1 * 960; y = h3 * 540; r = 0.8 + 2 * h2; o = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * (1 + 2 * h2) + i), 3); m.setAttribute("fill", "url(#moteG)"); }
    else { const sp = 6 + 12 * h2; x = (h1 * 1000 + t * sp) % 1000 - 20; y = h3 * 540 + Math.sin(t * 0.6 + i) * 14; r = 1 + 3 * h2; o = 0.25 + 0.35 * Math.sin(t * 0.9 + i * 2); m.setAttribute("fill", "url(#moteG)"); }
    m.setAttribute("cx", x.toFixed(1)); m.setAttribute("cy", y.toFixed(1)); m.setAttribute("r", (r * 1.6).toFixed(2)); m.setAttribute("opacity", Math.max(0, o).toFixed(3));
  });
}
// --------------------------------------------------------------- which shot is on screen at time t
function shotsAt(b, lt) {
  const P = b.plan, n = P.shots.length, L = b.dur / n;
  const j = Math.min(n - 1, Math.floor(lt / L)), sl = lt - j * L;
  return { P, j, L, sl };
}
let SHOTNO = [];   // global running shot number per paragraph start (alternates the two slots)
async function drawPlates(i, b, lt, t) {
  const { P, j, L, sl } = shotsAt(b, lt);
  const look = LOOKS[P.look] || LOOKS.dusk;
  plates.style.filter = look.css;
  const g = SHOTNO[i] + j, cur = slots[g % 2], other = slots[(g + 1) % 2];
  const jobs = [placeShot(cur, P.shots[j], sl / L, sl, 1, look, t)];
  // the shot before: still visible while this one fades in
  const fadeLen = P.trans === "fade" ? 0.6 : 0;
  let prevB = b, prevJ = j - 1, prevL = L, prevLt;
  if (j === 0) { prevB = BEATS[i - 1]; if (prevB) { prevJ = prevB.plan.shots.length - 1; prevL = prevB.dur / prevB.plan.shots.length; } }
  const fadeIn = j === 0 ? ((b.plan.trans === "fade" || (prevB && prevB.plan.look !== b.plan.look && b.plan.trans !== "cut")) ? 0.6 : 0) : fadeLen;
  if (prevB && prevJ >= 0 && fadeIn > 0 && sl < fadeIn) {
    prevLt = prevL + sl;
    const plook = LOOKS[prevB.plan.look] || look;
    jobs.push(placeShot(other, prevB.plan.shots[prevJ], prevLt / prevL, prevLt, 1, plook, t));
    cur.d.style.opacity = easeInOut(sl / fadeIn).toFixed(3); cur.d.style.zIndex = 2; other.d.style.zIndex = 1;
  } else { other.d.style.opacity = 0; cur.d.style.zIndex = 2; other.d.style.zIndex = 1; }
  drawFx(look, t, lt);
  return { jobs, look, cutFlash: fadeIn === 0 && sl < 0.14 && (j > 0 || i > 0) ? (1 - sl / 0.14) : 0 };
}

/* reel-kit.js — shared building blocks for kahani reels (used by the Hanuman series).
   Load with a plain <script src="lib/reel-kit.js"> before the reel's own script.
   Provides: helpers, a multi-plane camera, the centred word-pop text system (captions, hook,
   end card), and characters (Hanuman, Jambavan, vanaras, a sage, Sita, Surasa, Ravana, guards). */
const NS = "http://www.w3.org/2000/svg";
const $ = id => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const easeInOut = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const easeOut = k => 1 - Math.pow(1 - k, 3);
const easeIn = k => k * k * k;
const backOut = k => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const pulse = (t, a, b) => Math.sin(seg(t, a, b) * Math.PI);   // 0 -> 1 -> 0 over [a,b]
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; }
function frag(parent, markup) { const g = el("g", {}, parent); g.innerHTML = markup; return g; }
const xf = (x, y, s, flip, rot) => `translate(${x},${y}) scale(${s * flip},${s}) rotate(${rot || 0})`;
const show = (e, on) => e.setAttribute("opacity", on ? 1 : 0);

// ---------------------------------------------------------------- shared defs
const KIT_DEFS = `
  <linearGradient id="goldG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe07a"/><stop offset="0.5" stop-color="#ffb630"/><stop offset="1" stop-color="#d98a20"/></linearGradient>
  <radialGradient id="gadaG" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff2b0"/><stop offset="0.45" stop-color="#ffc23d"/><stop offset="1" stop-color="#b87400"/></radialGradient>
  <radialGradient id="hFur" cx="0.38" cy="0.28" r="0.85"><stop offset="0" stop-color="#ffbb6a"/><stop offset="0.55" stop-color="#ee8a34"/><stop offset="1" stop-color="#b8561a"/></radialGradient>
  <radialGradient id="hFace" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stop-color="#fff2dc"/><stop offset="1" stop-color="#f5bf8c"/></radialGradient>
  <radialGradient id="hAura"><stop offset="0" stop-color="#fff6c0" stop-opacity="0.95"/><stop offset="0.45" stop-color="#ffcf4a" stop-opacity="0.55"/><stop offset="1" stop-color="#ff9a1a" stop-opacity="0"/></radialGradient>
  <radialGradient id="bearG" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stop-color="#7a5a44"/><stop offset="0.6" stop-color="#4c3426"/><stop offset="1" stop-color="#2a1a12"/></radialGradient>
  <radialGradient id="vanaraG" cx="0.35" cy="0.25" r="0.9"><stop offset="0" stop-color="#e2a060"/><stop offset="0.6" stop-color="#b8702f"/><stop offset="1" stop-color="#80461a"/></radialGradient>
  <radialGradient id="creamG" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff6e4"/><stop offset="1" stop-color="#efcfa0"/></radialGradient>
  <linearGradient id="shawlG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffa64d"/><stop offset="1" stop-color="#e2541b"/></linearGradient>
  <linearGradient id="robeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb35a"/><stop offset="1" stop-color="#e2681b"/></linearGradient>
  <radialGradient id="skinG" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stop-color="#ffdcb8"/><stop offset="1" stop-color="#e8a878"/></radialGradient>
  <linearGradient id="sareeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset="1" stop-color="#f2c45a"/></linearGradient>
  <linearGradient id="hairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2140"/><stop offset="1" stop-color="#0f0a1c"/></linearGradient>
  <radialGradient id="serpG" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stop-color="#5fd0a0"/><stop offset="0.6" stop-color="#21876a"/><stop offset="1" stop-color="#0c4a40"/></radialGradient>
  <linearGradient id="bellyG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6e7a6"/><stop offset="1" stop-color="#d6bd6a"/></linearGradient>
  <radialGradient id="demonG" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stop-color="#9a7ad6"/><stop offset="0.6" stop-color="#5e3f9a"/><stop offset="1" stop-color="#34205e"/></radialGradient>
  <radialGradient id="ravanaSkin" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stop-color="#d9a07a"/><stop offset="1" stop-color="#9a5a3a"/></radialGradient>
  <linearGradient id="royalG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a1e4a"/><stop offset="1" stop-color="#4a0a2a"/></linearGradient>
  <radialGradient id="ramaSkin" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stop-color="#9cc4ff"/><stop offset="0.6" stop-color="#5f8fd8"/><stop offset="1" stop-color="#3c62aa"/></radialGradient>
  <linearGradient id="dhotiG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe066"/><stop offset="0.6" stop-color="#ffc23d"/><stop offset="1" stop-color="#e09000"/></linearGradient>
  <linearGradient id="bowG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2a"/><stop offset="0.5" stop-color="#c08040"/><stop offset="1" stop-color="#6a3a18"/></linearGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="#fff3a8" stop-opacity="0.95"/><stop offset="0.6" stop-color="#ffd54a" stop-opacity="0.4"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
  <linearGradient id="throneG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe08a"/><stop offset="0.5" stop-color="#e0a83a"/><stop offset="1" stop-color="#9a6a1a"/></linearGradient>
  <radialGradient id="fireG" cx="0.5" cy="0.7" r="0.7"><stop offset="0" stop-color="#fff6b0"/><stop offset="0.4" stop-color="#ffb01a"/><stop offset="1" stop-color="#e8360a"/></radialGradient>
  <radialGradient id="kitVignette" cx="0.5" cy="0.48" r="0.75"><stop offset="0.55" stop-color="#14061e" stop-opacity="0"/><stop offset="1" stop-color="#14061e" stop-opacity="0.5"/></radialGradient>
  <linearGradient id="endShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12061e" stop-opacity="0.55"/><stop offset="0.5" stop-color="#12061e" stop-opacity="0.85"/><stop offset="1" stop-color="#12061e" stop-opacity="0.55"/></linearGradient>
  <filter id="dof" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="dofAmt" stdDeviation="0"/></filter>
  <filter id="blurFg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.5"/></filter>
  <filter id="bigGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="scrim" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="22"/></filter>
  <filter id="textShadow" x="-20%" y="-30%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#1b0828" flood-opacity="0.55"/></filter>`;

// ---------------------------------------------------------------- camera
let CAM = { x: 270, y: 480, z: 1 };
function camT(p) {
  const s = 1 + (CAM.z - 1) * p;
  return `translate(270,480) scale(${s}) translate(${-(270 + (CAM.x - 270) * p)},${-(480 + (CAM.y - 480) * p)})`;
}
function toScreen(x, y, p = 1) {
  const s = 1 + (CAM.z - 1) * p;
  return { x: 270 + (x - (270 + (CAM.x - 270) * p)) * s, y: 480 + (y - (480 + (CAM.y - 480) * p)) * s, s };
}
// INSTAGRAM / SHORTS SAFE ZONE (540x960 units = half of 1080x1920):
// the app covers the top ~125 (header), the bottom ~240 (username, description, audio) and a column of
// buttons on the right (x > ~470, lower half). Everything that matters lives inside y 125–720, x 30–470.
const SAFE = { top: 125, bottom: 720, left: 30, right: 470 };
// The caption sits in the middle of the safe zone (ink ~380–460). Subjects are framed either with their
// top just under it (frameTop / frameBox: the subject fills 482–715) or their feet just above it (frameAbove).
const CAP_CY = 420;
const TOP_Y = 482, BOT_Y = 360, FIT_BOT = 715, FIT_TOP = 140;
const frameTop = (x, topY, z, sx = 270) => ({ x: x - (sx - 270) / z, y: topY - (TOP_Y - 480) / z, z });
const frameBottom = (x, botY, z, sx = 270) => ({ x: x - (sx - 270) / z, y: botY - (BOT_Y - 480) / z, z });
// fit a subject spanning world y topY..botY exactly into the space under the caption (sx: its screen x)
const frameBox = (x, topY, botY, sx = 255) => frameTop(x, topY, (FIT_BOT - TOP_Y) / (botY - topY), sx);
const frameAbove = (x, topY, botY, sx = 255) => frameBottom(x, botY, (BOT_Y - FIT_TOP) / (botY - topY), sx);
function camAt(shots, t) {
  for (let i = 0; i < shots.length - 1; i++) {
    const [ta, a] = shots[i], [tb, b] = shots[i + 1];
    if (t >= ta && t <= tb) {
      const k = ease(seg(t, ta, tb));
      return { x: lerp(a.x, b.x, k) + Math.sin(t * 0.6) * 1.2, y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k) };
    }
  }
  return t < shots[0][0] ? shots[0][1] : shots[shots.length - 1][1];
}
function applyCam(scene) {
  if (!scene._layers) scene._layers = [...scene.querySelectorAll("[data-p]")];
  scene._layers.forEach(l => l.setAttribute("transform", camT(+l.dataset.p)));
  $("dofAmt").setAttribute("stdDeviation", Math.max(0, (CAM.z - 1.15) * 2.2).toFixed(2));
}

// ---------------------------------------------------------------- overlays + text system
let KIT = {};
function kitSetup(opts = {}) {
  KIT = opts;
  const svg = $("svg");
  const defs = el("defs", {}, null); defs.innerHTML = KIT_DEFS; svg.insertBefore(defs, svg.firstChild);
  frag(svg, `
    <rect width="540" height="960" fill="${opts.grade || "#ff9a50"}" opacity="${opts.gradeOpacity ?? 0.16}" style="mix-blend-mode:soft-light"/>
    <rect width="540" height="960" fill="url(#kitVignette)"/>
    <rect id="flash" width="540" height="960" fill="#fff6e0" opacity="0"/>
    <g id="hook" opacity="0">
      <ellipse id="hookScrim" cx="270" cy="410" rx="270" ry="120" fill="#1a0828" opacity="0.4" filter="url(#scrim)"/>
      <g id="hookBadge"></g><g id="hookWords" filter="url(#textShadow)"></g>
    </g>
    <g id="caption">
      <ellipse id="capScrim" cx="270" cy="420" rx="250" ry="62" fill="#1a0828" opacity="0" filter="url(#scrim)"/>
      <g id="capTags"></g><g id="capWords" filter="url(#textShadow)"></g>
    </g>
    <g id="endCard" opacity="0">
      <rect width="540" height="960" fill="url(#endShade)"/>
      <g id="endBadge"></g><g id="endWords" filter="url(#textShadow)"></g>
      <g id="endButton"></g>
    </g>`);
  if (location.search.includes("safe=1")) frag(svg, `<g opacity="0.55" fill="#ff2a5a">
      <rect width="540" height="${SAFE.top}"/><rect y="${SAFE.bottom}" width="540" height="${960 - SAFE.bottom}"/>
      <rect x="${SAFE.right}" y="480" width="${540 - SAFE.right}" height="${SAFE.bottom - 480}"/></g>
    <g fill="#fff" font-size="16" font-weight="800"><text x="12" y="40">Reels header</text><text x="12" y="${SAFE.bottom + 40}">@channel · description · audio</text>
      <text x="${SAFE.right + 6}" y="520">♥</text><text x="${SAFE.right + 6}" y="580">💬</text><text x="${SAFE.right + 6}" y="640">➤</text></g>`);
  // fonts may not be ready yet: (re)build text after they are
  window.READY = document.fonts.load("800 33px 'Baloo 2'").then(() => document.fonts.ready).then(() => { textCache.clear(); ["capWords", "capTags", "hookWords", "hookBadge", "endWords", "endBadge", "endButton"].forEach(id => $(id).innerHTML = ""); });
}

const EMOJI = /\p{Extended_Pictographic}/u;
function parseLine(line) {
  let inKey = false;
  return line.split(" ").filter(Boolean).map(w => {
    const stars = (w.match(/\*/g) || []).length, key = inKey || stars > 0;
    if (stars % 2) inKey = !inKey;
    return { key, text: w.replace(/\*/g, "") };
  });
}
// Lays out centred lines, one <text> per word (so words can pop in); key words (*like this*) are gold.
// White fill with a dark outline painted behind it (paint-order) — no box, no strokes inside letters.
function layoutWords(parent, lines, o) {
  const size = o.size || 33, lineH = o.lineH || size * 1.3, maxW = o.maxW || 450;
  const g = el("g", { opacity: 0 }, parent), words = [];
  lines.forEach((line, li) => {
    const yc = o.cy + (li - (lines.length - 1) / 2) * lineH, y = yc + size * 0.33;
    const m = parseLine(line).map(p => {
      const emoji = EMOJI.test(p.text) && !/[A-Za-z]/.test(p.text);
      const e = el("text", { x: 0, y, "font-size": size, "font-weight": 800, fill: p.key ? (o.gold || "#ffd84a") : (o.color || "#fff"),
        stroke: o.outline || "#24103a", "stroke-width": emoji ? 0 : (o.stroke || size * 0.24), "stroke-linejoin": "round", "paint-order": "stroke" }, g);
      e.textContent = p.text;
      return { e, w: e.getComputedTextLength() };
    });
    let space = size * 0.27, total = m.reduce((a, x) => a + x.w, 0) + space * (m.length - 1);
    if (total > maxW) { const f = maxW / total; m.forEach(x => { x.e.setAttribute("font-size", (size * f).toFixed(2)); x.w *= f; }); space *= f; total = maxW; }
    let x = 270 - total / 2;
    m.forEach(w => { w.e.setAttribute("x", x.toFixed(1)); w.cx = x + w.w / 2; w.cy = yc; x += w.w + space; words.push(w); });
  });
  return { g, words, top: o.cy - (lines.length - 1) / 2 * lineH - size * 0.6 };
}
function popWords(words, t, t0, gap = 0.11, dur = 0.22) {
  words.forEach((w, i) => {
    const k = seg(t, t0 + i * gap, t0 + i * gap + dur), sc = 0.55 + 0.45 * backOut(k);
    w.e.setAttribute("opacity", k.toFixed(3));
    w.e.setAttribute("transform", `translate(${w.cx.toFixed(1)},${(w.cy + (1 - k) * 10).toFixed(1)}) scale(${sc.toFixed(3)}) translate(${(-w.cx).toFixed(1)},${(-w.cy).toFixed(1)})`);
  });
}
// small pill label, e.g. "PART 1 OF 3", "LONG AGO", "PREVIOUSLY"
function makePill(parent, text, cy, o = {}) {
  const g = el("g", { opacity: 0 }, parent);
  const tx = el("text", { x: 270, y: cy + (o.size || 17) * 0.36, "text-anchor": "middle", "font-size": o.size || 17, "font-weight": 800, "letter-spacing": 2, fill: o.color || "#2a1238" }, null);
  tx.textContent = text;
  g.appendChild(tx);
  const w = tx.getComputedTextLength() + 2 * (o.size || 17) + 4, h = (o.size || 17) * 1.75;
  g.insertBefore(el("rect", { x: 270 - w / 2, y: cy - h / 2, width: w, height: h, rx: h / 2, fill: o.bg || "#ffd84a" }, null), tx);
  return g;
}
const popPill = (g, t, t0, cx = 270, cy = 480) => {
  const k = seg(t, t0, t0 + 0.3);
  g.setAttribute("opacity", k.toFixed(3));
  g.setAttribute("transform", `translate(${cx},${cy}) scale(${(0.6 + 0.4 * backOut(k)).toFixed(3)}) translate(${-cx},${-cy})`);
};

// ---- captions: CAPTIONS = [cap(t0, t1, "line one", "line two", {tag, size}), ...]
const textCache = new Map();
let CAPTIONS = [];
const cap = (t0, t1, ...rest) => { const o = typeof rest[rest.length - 1] === "object" ? rest.pop() : {}; return { t0, t1, lines: rest, ...o }; };
function renderCaption(t) {
  const c = CAPTIONS.find(x => t >= x.t0 && t < x.t1);
  textCache.forEach((v, k) => { if (k.t0 !== undefined) { v.g.setAttribute("opacity", 0); v.pill && v.pill.setAttribute("opacity", 0); } });
  if (!c) { $("capScrim").setAttribute("opacity", 0); return; }
  if (!textCache.has(c)) {
    const L = layoutWords($("capWords"), c.lines, { cy: CAP_CY, size: c.size || 33 });
    if (c.tag) L.pill = makePill($("capTags"), c.tag, L.top - 22, { size: 15, bg: c.tagBg || "#ffffff", color: "#2a1238" });
    textCache.set(c, L);
  }
  const L = textCache.get(c), out = 1 - seg(t, c.t1 - 0.2, c.t1);
  L.g.setAttribute("opacity", out.toFixed(3));
  popWords(L.words, t, c.t0);
  if (L.pill) { popPill(L.pill, t, c.t0, 270, L.top - 22); L.pill.setAttribute("opacity", (+L.pill.getAttribute("opacity") * out).toFixed(3)); }
  const lines = c.lines.length;
  $("capScrim").setAttribute("ry", lines > 1 ? 62 : 44);
  $("capScrim").setAttribute("opacity", (0.42 * seg(t, c.t0, c.t0 + 0.3) * out).toFixed(3));
}

// ---- hook: badge + a short question, centred; words pop in
let HOOK = null;
function renderHook(t) {
  const H = KIT.hook;
  if (!textCache.has("hook")) {
    const L = layoutWords($("hookWords"), H.lines, { cy: H.cy || 410, size: H.size || 44, lineH: (H.size || 44) * 1.18 });
    L.g.setAttribute("opacity", 1);
    $("hookBadge").innerHTML = "";
    L.pill = makePill($("hookBadge"), H.badge, L.top - 30, { size: 18 });
    textCache.set("hook", L);
  }
  const L = textCache.get("hook");
  const vis = seg(t, 0, 0.15) * (1 - seg(t, H.end - 0.3, H.end - 0.05));
  $("hook").setAttribute("opacity", vis.toFixed(3));
  popPill(L.pill, t, 0.05, 270, L.top - 30);
  popWords(L.words, t, 0.15, H.gap || 0.1, 0.24);
}

// ---- end card: badge, big lines, a button
function renderEnd(t) {
  const E = KIT.end;
  if (!textCache.has("end")) {
    const L = layoutWords($("endWords"), E.lines, { cy: E.cy || 400, size: E.size || 48, lineH: (E.size || 48) * 1.2 });
    L.g.setAttribute("opacity", 1);
    $("endBadge").innerHTML = ""; $("endButton").innerHTML = "";
    L.pill = makePill($("endBadge"), E.badge, L.top - 34, { size: 17 });
    L.sub = E.sub ? layoutWords($("endWords"), E.sub, { cy: (E.cy || 400) + (E.lines.length * (E.size || 48) * 0.6) + 34, size: 24, color: "#f0e2ff", gold: "#ffd84a", stroke: 6 }) : null;
    if (L.sub) L.sub.g.setAttribute("opacity", 1);
    L.btnY = (E.cy || 400) + E.lines.length * (E.size || 48) * 0.6 + (E.sub ? 30 + E.sub.length * 32 : 0) + 64;
    L.btn = makePill($("endButton"), E.button, L.btnY, { size: 25, bg: "#ff4f7b", color: "#fff" });
    textCache.set("end", L);
  }
  const L = textCache.get("end");
  $("endCard").setAttribute("opacity", seg(t, E.t0, E.t0 + 0.4).toFixed(3));
  popPill(L.pill, t, E.t0 + 0.2, 270, L.top - 34);
  popWords(L.words, t, E.t0 + 0.35, 0.12, 0.26);
  if (L.sub) popWords(L.sub.words, t, E.t0 + 1.2, 0.05, 0.22);
  const bk = seg(t, E.t0 + (E.sub ? 1.9 : 1.2), E.t0 + (E.sub ? 2.2 : 1.5));
  L.btn.setAttribute("opacity", bk.toFixed(3));
  L.btn.setAttribute("transform", `translate(270,${L.btnY}) scale(${((0.6 + 0.4 * backOut(bk)) * (1 + Math.sin(t * 6) * 0.03)).toFixed(3)}) translate(-270,${-L.btnY})`);
}
function flashAt(t, times, width = 0.22, amount = 0.85) {
  const f = times.reduce((a, x) => Math.max(a, 1 - Math.abs(t - x) / width), 0);
  $("flash").setAttribute("opacity", (Math.max(0, f) * amount).toFixed(3));
}

// ---------------------------------------------------------------- characters
// Each character is drawn facing right with its feet at (0,0); flip = -1 faces left.

const RING = `<g transform="translate(4,-6)"><circle r="7" fill="none" stroke="#9a6200" stroke-width="4"/><circle r="7" fill="none" stroke="url(#goldG)" stroke-width="2.6"/>
  <path d="M-3 -8 l3 -5 l3 5 Z" fill="#7fd8ff" stroke="#fff" stroke-width="0.8"/></g>`;

// FIRE — a flickering three-layer flame; place the returned group, then call animFlame each frame.
function makeFlame(parent, size = 1) {
  const g = el("g", {}, parent);
  g.innerHTML = `<ellipse cx="0" cy="-16" rx="26" ry="30" fill="#ff7a1a" opacity="0.4" filter="url(#bigGlow)"/>
    <path d="M0 4 C-16 0 -18 -18 -8 -30 C-6 -20 0 -22 -2 -40 C10 -30 18 -14 14 -2 C12 2 6 5 0 4 Z" fill="#e8360a"/>
    <path d="M0 3 C-10 0 -11 -12 -5 -20 C-3 -13 2 -15 1 -27 C8 -19 11 -9 9 -2 C7 1 4 3 0 3 Z" fill="#ffa01a"/>
    <path d="M0 2 C-5 0 -6 -6 -2 -11 C-1 -7 2 -8 2 -14 C5 -9 6 -4 5 -1 C4 1 2 2 0 2 Z" fill="#fff3a0"/>`;
  g._k = rnd() * 10; g._s = size;
  return g;
}
function animFlame(g, t, grow = 1) {
  const k = g._k, s = g._s * grow;
  g.setAttribute("transform", `scale(${(s * (1 + Math.sin(t * 13 + k) * 0.08)).toFixed(3)},${(s * (1 + Math.sin(t * 17 + k * 2) * 0.15)).toFixed(3)}) skewX(${(Math.sin(t * 5 + k) * 9).toFixed(2)})`);
}

// HANUMAN — saffron fur, gold mukut crown, red dhoti, gada (mace) resting on his shoulder.
function makeHanuman(parent) {
  const root = el("g", {}, parent), h = { root };
  h.aura = frag(root, `<ellipse cx="0" cy="-95" rx="100" ry="130" fill="url(#hAura)"/>`);
  h.back = el("g", {}, root);
  h.tail = frag(h.back, `
    <path d="M-14 -60 C-46 -62 -74 -60 -80 -92 C-84 -114 -60 -122 -56 -106 C-54 -98 -64 -94 -68 -100" stroke="#7a3510" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M-14 -60 C-46 -62 -74 -60 -80 -92 C-84 -114 -60 -122 -56 -106 C-54 -98 -64 -94 -68 -100" stroke="#e07a2e" stroke-width="6.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="-68" cy="-100" rx="6" ry="5" fill="#c4661f" stroke="#7a3510" stroke-width="1.5"/>`);
  h.tailFire = el("g", { transform: "translate(-68,-100)", opacity: 0 }, h.tail);
  h.flame = makeFlame(h.tailFire, 1.5);
  h.armB = el("g", {}, h.back);
  h.gada = frag(h.armB, `
    <path d="M-12 -52 L-27 -136" stroke="#5a3214" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M-12 -52 L-27 -136" stroke="#9a6a30" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-29" cy="-150" r="17" fill="url(#gadaG)" stroke="#9a6200" stroke-width="2.2"/>
    <path d="M-45 -150 Q-29 -143 -13 -150 M-29 -167 Q-22 -150 -29 -133" stroke="#9a6200" stroke-width="1.8" fill="none"/>
    <circle cx="-35" cy="-157" r="4" fill="#fff7d0" opacity="0.7"/>
    <circle cx="-30" cy="-170" r="4" fill="url(#goldG)" stroke="#9a6200" stroke-width="1"/>
    <circle cx="-11" cy="-49" r="3.5" fill="url(#goldG)"/>`);
  frag(h.armB, `
    <path d="M-13 -96 Q-20 -76 -14 -58" stroke="#7a3510" stroke-width="14.5" fill="none" stroke-linecap="round"/>
    <path d="M-13 -96 Q-20 -76 -14 -58" stroke="#c4661f" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M-23 -84 L-11 -86" stroke="url(#goldG)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-14" cy="-56" r="6.5" fill="#d99a6a" stroke="#7a3510" stroke-width="1.8"/>`);
  const DHOTI = `<path d="M-21 -64 L24 -64 L26 -38 Q16 -33 8 -38 L4 -46 L0 -38 Q-10 -33 -21 -38 Z" fill="#d8342c" stroke="#8a1a14" stroke-width="2"/>
    <path d="M-21 -39 Q-10 -34 0 -39 M8 -39 Q16 -34 26 -39" stroke="url(#goldG)" stroke-width="3" fill="none"/>
    <path d="M3 -60 L-1 -34 L8 -34 Z" fill="#ffc23d" stroke="#b87400" stroke-width="1.2"/>`;
  const leg = (d, c) => `<path d="${d}" stroke="#7a3510" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" stroke="${c}" stroke-width="11.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const FEET = `<ellipse cx="-3" cy="-3.5" rx="11" ry="5" fill="#d98a4a" stroke="#7a3510" stroke-width="1.8"/>
    <ellipse cx="17" cy="-3.5" rx="11.5" ry="5" fill="#e6995a" stroke="#7a3510" stroke-width="1.8"/>`;
  h.legs = {
    stand: frag(root, leg("M-6 -54 Q-2 -28 -8 -6", "#c4661f") + leg("M9 -54 Q16 -28 11 -6", "#ea8632") + FEET +
      `<path d="M-14 -11 h11 M5 -11 h12" stroke="url(#goldG)" stroke-width="3.5"/>` + DHOTI),
    crouch: frag(root, leg("M-6 -42 L10 -24 L-6 -6", "#c4661f") + leg("M9 -42 L28 -24 L14 -6", "#ea8632") + FEET +
      `<g transform="translate(0,14)">${DHOTI}</g>`),
    sit: frag(root, `<path d="M-36 -6 Q-22 -26 4 -18 Q30 -28 42 -8 Q36 2 4 -2 Q-30 2 -36 -6 Z" fill="#ea8632" stroke="#7a3510" stroke-width="2"/>
      <ellipse cx="34" cy="-6" rx="9" ry="5" fill="#e6995a" stroke="#7a3510" stroke-width="1.5"/><ellipse cx="-26" cy="-7" rx="9" ry="5" fill="#d98a4a" stroke="#7a3510" stroke-width="1.5"/>
      <path d="M-22 -38 L25 -38 L31 -16 Q4 -8 -26 -16 Z" fill="#d8342c" stroke="#8a1a14" stroke-width="2"/>
      <path d="M-26 -17 Q4 -9 31 -17" stroke="url(#goldG)" stroke-width="3" fill="none"/>`),
  };
  h.up = el("g", {}, root);
  frag(h.up, `
    <path d="M-18 -54 Q-25 -80 -19 -100 Q0 -112 23 -100 Q29 -80 19 -54 Z" fill="url(#hFur)" stroke="#7a3510" stroke-width="2.5"/>
    <path d="M-7 -99 Q5 -106 19 -97 Q24 -84 16 -70 Q5 -64 -5 -70 Q-12 -84 -7 -99 Z" fill="url(#hFace)"/>
    <path d="M6 -97 Q8 -88 4 -81" stroke="#d6905c" stroke-width="1.6" fill="none"/>
    <path d="M0 -71 Q5 -67 11 -71 M1 -64 Q5 -61 10 -64" stroke="#d6905c" stroke-width="1.5" fill="none"/>
    <path d="M-15 -100 Q2 -80 19 -58" stroke="#fff6dd" stroke-width="2" fill="none"/>
    <path d="M22 -98 Q28 -80 19 -60" stroke="#ffe2a8" stroke-width="2.5" fill="none" opacity="0.7"/>
    <path d="M-19 -57 L20 -57" stroke="#d8342c" stroke-width="7"/><path d="M-19 -57 L20 -57" stroke="url(#goldG)" stroke-width="2.5"/>
    <path d="M-10 -102 Q6 -86 21 -100" stroke="url(#goldG)" stroke-width="4.5" fill="none"/>
    <path d="M7 -92 l5 7 l-5 7 l-5 -7 Z" fill="#d42a3c" stroke="#ffd56a" stroke-width="1.5"/>`);
  h.rope = frag(h.up, `<path d="M-21 -90 Q1 -80 23 -92 M-21 -76 Q1 -66 22 -78 M-20 -63 Q1 -55 21 -65" stroke="#6a4a22" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <path d="M-21 -90 Q1 -80 23 -92 M-21 -76 Q1 -66 22 -78 M-20 -63 Q1 -55 21 -65" stroke="#d6b47a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-dasharray="4 2"/>`);
  h.head = el("g", {}, h.up);
  h.headInner = frag(h.head, `
    <ellipse cx="-14" cy="-128" rx="8" ry="9.5" fill="url(#hFur)" stroke="#7a3510" stroke-width="2"/><ellipse cx="-14" cy="-128" rx="4" ry="5.5" fill="#f2b98a"/>
    <circle cx="-14" cy="-116" r="4.2" fill="none" stroke="url(#goldG)" stroke-width="2.6"/>
    <circle cx="5" cy="-130" r="22" fill="url(#hFur)" stroke="#7a3510" stroke-width="2.5"/>
    <path d="M-2 -136 Q3 -149 13 -143 Q21 -151 29 -141 Q35 -131 31 -121 Q36 -110 24 -104 Q9 -100 1 -109 Q-5 -119 -2 -136 Z" fill="url(#hFace)" stroke="#c98252" stroke-width="1.5"/>
    <path d="M8 -112 Q8 -101 20 -100 Q32 -101 33 -110 Q26 -108 20 -110 Q14 -112 8 -112 Z" fill="#f8cfa2" stroke="#c98252" stroke-width="1.5"/>
    <ellipse cx="28" cy="-122" rx="3.4" ry="2.3" fill="#6a2a10"/>
    <ellipse cx="9" cy="-120" rx="4.5" ry="2.6" fill="#ff9a8a" opacity="0.4"/>
    <path d="M17.5 -150 L17.5 -144" stroke="#d42a3c" stroke-width="2.6" stroke-linecap="round"/>`);
  h.eyes = frag(h.headInner, `
    <ellipse cx="12" cy="-132" rx="4.6" ry="5.8" fill="#fff" stroke="#7a3510" stroke-width="1"/>
    <ellipse cx="23.5" cy="-132" rx="4" ry="5.2" fill="#fff" stroke="#7a3510" stroke-width="1"/>`);
  h.pupils = frag(h.eyes, `<circle cx="13.6" cy="-131.5" r="3.1" fill="#2a1408"/><circle cx="24.6" cy="-131.5" r="2.8" fill="#2a1408"/>
    <circle cx="14.6" cy="-133" r="1.1" fill="#fff"/><circle cx="25.5" cy="-133" r="1" fill="#fff"/>`);
  const brow = d => el("path", { d, stroke: "#5a2410", "stroke-width": 2.4, fill: "none", "stroke-linecap": "round" }, h.headInner);
  h.brows = { normal: brow("M7 -140 Q12 -143.5 17 -140.5 M20 -140.5 Q24 -143.5 28 -140"), sad: brow("M7 -140 Q12 -141 16.5 -144 M20.5 -144 Q24 -141 28 -140"),
    fierce: brow("M7 -143 Q12 -142 17 -138.5 M20 -138.5 Q24 -142 28.5 -143") };
  h.mouths = {
    smile: frag(h.headInner, `<path d="M14 -110 Q21 -104.5 28 -110" stroke="#6a2a10" stroke-width="2.2" fill="none" stroke-linecap="round"/>`),
    sad: frag(h.headInner, `<path d="M15 -106.5 Q21 -110 27 -106.5" stroke="#6a2a10" stroke-width="2.2" fill="none" stroke-linecap="round"/>`),
    open: frag(h.headInner, `<path d="M14 -112 Q21 -96 29 -112 Z" fill="#5a1a10" stroke="#6a2a10" stroke-width="1.5"/><ellipse cx="21.5" cy="-103" rx="4" ry="2.2" fill="#ff7a8a"/>`),
    grin: frag(h.headInner, `<path d="M13 -112 Q21 -100 29 -112 Z" fill="#5a1a10"/><path d="M14 -111.5 L28 -111.5" stroke="#fff" stroke-width="2.2"/>`),
  };
  h.crown = frag(h.head, `
    <path d="M-15 -149 Q7 -157 29 -149 L29 -157 Q7 -165 -15 -157 Z" fill="url(#goldG)" stroke="#9a6200" stroke-width="1.5"/>
    <path d="M-12 -158 L-10 -175 L-2 -169 L7 -196 L16 -169 L24 -175 L26 -158 Q7 -165 -12 -158 Z" fill="url(#goldG)" stroke="#9a6200" stroke-width="2"/>
    <path d="M5 -188 L3 -166" stroke="#fff7d0" stroke-width="2.2" opacity="0.7"/>
    <circle cx="7" cy="-170" r="4.6" fill="#d42a3c" stroke="#fff3b0" stroke-width="1.3"/>
    <circle cx="7" cy="-199" r="3" fill="url(#goldG)"/>
    <path d="M-13 -153 Q7 -160 28 -153" stroke="#fff" stroke-width="1.6" stroke-dasharray="1.5 3" fill="none"/>`);
  h.tuft = frag(h.head, `<path d="M0 -150 q2 -12 9 -6 q1 -9 9 -4 q-3 -8 6 -6" fill="#ee8a34" stroke="#7a3510" stroke-width="1.6" stroke-linejoin="round"/>`);
  h.armF = el("g", {}, h.up);
  frag(h.armF, `
    <path d="M17 -96 Q25 -78 23 -58" stroke="#7a3510" stroke-width="14.5" fill="none" stroke-linecap="round"/>
    <path d="M17 -96 Q25 -78 23 -58" stroke="#ea8632" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M16 -85 L28 -87" stroke="url(#goldG)" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M18 -66 L29 -66" stroke="url(#goldG)" stroke-width="3.5" stroke-linecap="round"/>`);
  h.handItem = el("g", { transform: "translate(23,-55)" }, h.armF);
  h.ring = frag(h.handItem, RING);
  frag(h.armF, `<circle cx="23" cy="-55" r="6.5" fill="#f2b98a" stroke="#7a3510" stroke-width="1.8"/>`);
  return h;
}
const H_DROP = { stand: 0, crouch: 14, sit: 30 };
function poseHanuman(h, s, t) {
  const legs = s.legs || "stand", drop = H_DROP[legs];
  h.root.setAttribute("transform", `translate(${s.x},${s.y}) scale(${s.s * (s.flip || 1) * (s.sx || 1)},${s.s * (s.sy || 1)}) rotate(${s.rot || 0},0,-80)`);
  h.root.setAttribute("opacity", s.visible === false ? 0 : (s.opacity ?? 1));
  for (const k in h.legs) show(h.legs[k], k === legs);
  const up = `translate(0,${drop}) rotate(${s.lean || 0},0,-54)`;
  h.up.setAttribute("transform", up); h.back.setAttribute("transform", up);
  h.armF.setAttribute("transform", `rotate(${s.armF || 0},17,-96)`);
  h.armB.setAttribute("transform", `rotate(${s.armB || 0},-13,-96)`);
  h.head.setAttribute("transform", `rotate(${s.head || 0},4,-106)` + (s.child ? " translate(4,-106) scale(1.25) translate(-4,106)" : ""));
  h.tail.setAttribute("transform", `rotate(${(s.tail || 0) + Math.sin(t * 2.2) * 5},-14,-60)`);
  h.aura.setAttribute("opacity", (s.aura || 0).toFixed(3));
  h.aura.setAttribute("transform", `translate(0,-95) scale(${1 + Math.sin(t * 7) * 0.04}) translate(0,95)`);
  show(h.gada, s.gada !== false && !s.child);
  show(h.ring, !!s.ring);
  show(h.rope, !!s.rope);
  h.tail.setAttribute("opacity", s.noTail ? 0 : 1);
  h.tailFire.setAttribute("opacity", s.fire ? 1 : 0);
  if (s.fire) animFlame(h.flame, t);
  show(h.crown, !s.child); show(h.tuft, !!s.child);
  for (const k in h.brows) show(h.brows[k], k === (s.brow || "normal"));
  for (const k in h.mouths) show(h.mouths[k], k === (s.mouth || "smile"));
  h.pupils.setAttribute("transform", `translate(${s.lookX || 0},${s.lookY || 0})`);
  h.eyes.setAttribute("transform", s.blink ? "translate(0,-132) scale(1,0.12) translate(0,132)" : "");
}

// JAMBAVAN — the wise old bear: white brows and beard, saffron shawl, prayer beads, a staff.
function makeJambavan(parent) {
  const root = el("g", {}, parent), j = { root };
  let beads = "";
  for (let i = 0; i <= 12; i++) { const k = i / 12, x = (1 - k) * (1 - k) * -14 + 2 * (1 - k) * k * 6 + k * k * 22, y = (1 - k) * (1 - k) * -100 + 2 * (1 - k) * k * -72 + k * k * -96; beads += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#7a3a1a" stroke="#3a1a0a" stroke-width="0.8"/>`; }
  frag(root, `
    <path d="M-30 -6 Q-44 -56 -30 -98 Q-8 -122 20 -106 Q36 -72 30 -6 Q0 2 -30 -6 Z" fill="url(#bearG)" stroke="#1e130c" stroke-width="2.5"/>
    <ellipse cx="10" cy="-50" rx="15" ry="26" fill="#7a5c44" opacity="0.9"/>
    <path d="M-30 -40 L30 -40 L31 -14 Q0 -6 -31 -14 Z" fill="#efe4c8" stroke="#a89878" stroke-width="1.5"/>
    <path d="M-31 -15 Q0 -7 31 -15" stroke="#e2541b" stroke-width="3" fill="none"/>
    <ellipse cx="-14" cy="-3" rx="15" ry="6.5" fill="#2e2016"/><ellipse cx="18" cy="-3" rx="14" ry="6.5" fill="#2e2016"/>
    <path d="M-24 -100 Q2 -74 28 -46 L26 -36 Q-2 -62 -30 -88 Z" fill="url(#shawlG)"/>
    ${beads}
    <path d="M47 -150 L42 0" stroke="#5a3214" stroke-width="6.5" stroke-linecap="round"/><path d="M47 -150 L42 0" stroke="#a6743a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="47" cy="-153" r="5.5" fill="#8a5a2a" stroke="#5a3214" stroke-width="1.5"/>`);
  j.arm = frag(root, `<path d="M14 -94 Q30 -86 43 -80" stroke="#1e130c" stroke-width="15" stroke-linecap="round" fill="none"/>
    <path d="M14 -94 Q30 -86 43 -80" stroke="#5a4030" stroke-width="11.5" stroke-linecap="round" fill="none"/>
    <circle cx="44" cy="-80" r="7" fill="#3a281c" stroke="#1e130c" stroke-width="1.5"/>`);
  j.head = frag(root, `
    <circle cx="-12" cy="-142" r="8" fill="#3a281c" stroke="#1e130c" stroke-width="2"/><circle cx="17" cy="-148" r="7" fill="#3a281c" stroke="#1e130c" stroke-width="2"/>
    <circle cx="5" cy="-124" r="23" fill="url(#bearG)" stroke="#1e130c" stroke-width="2.5"/>
    <path d="M-8 -146 q5 -8 11 -2 q4 -8 10 0" stroke="#f4f0e8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="24" cy="-117" rx="12.5" ry="9.5" fill="#b0927a" stroke="#1e130c" stroke-width="1.5"/>
    <ellipse cx="34" cy="-121" rx="4.2" ry="3.2" fill="#140c06"/>
    <ellipse cx="16" cy="-128" rx="2.6" ry="3" fill="#140c06"/><circle cx="16.8" cy="-129" r="0.9" fill="#fff"/>
    <path d="M6 -131 Q15 -142 27 -132 Q20 -135 9 -128 Z" fill="#f4f0e8" stroke="#cbbfae" stroke-width="1"/>`);
  j.mouth = el("ellipse", { cx: 27, cy: -109, rx: 4, ry: 1, fill: "#3a0a0a" }, j.head);
  j.beard = frag(j.head, `<path d="M6 -110 Q8 -86 20 -72 Q24 -84 28 -82 Q31 -96 37 -108 Q30 -104 24 -106 Q14 -110 6 -110 Z" fill="#f4f0e8" stroke="#cbbfae" stroke-width="1.2"/>
    <path d="M16 -100 Q18 -90 21 -82 M26 -100 Q27 -94 27 -88" stroke="#d8d0c2" stroke-width="1.2" fill="none"/>`);
  return j;
}
function poseJambavan(j, s, t) {
  j.root.setAttribute("transform", xf(s.x, s.y, s.s, s.flip || 1, 0));
  j.root.setAttribute("opacity", s.visible === false ? 0 : 1);
  const talk = s.talk ? Math.abs(Math.sin(t * 11)) : 0;
  j.mouth.setAttribute("ry", (1 + talk * 3.5).toFixed(2));
  j.beard.setAttribute("transform", `translate(0,${(talk * 2.5).toFixed(2)})`);
  j.head.setAttribute("transform", `rotate(${(s.head || 0) + (s.talk ? Math.sin(t * 3) * 3 : 0)},5,-104)`);
  j.arm.setAttribute("transform", `rotate(${s.arm || 0},14,-94)`);
}

// VANARA — a monkey soldier with a coloured headband.
function makeVanara(parent, band) {
  const root = el("g", {}, parent), r = { root };
  r.tail = frag(root, `<path d="M-14 -12 C-54 -8 -62 -56 -36 -60 C-20 -62 -20 -46 -30 -46" stroke="#7a4018" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="-31" cy="-46" r="5" fill="#9a5a26"/>`);
  r.armL = frag(root, `<path d="M-12 -40 L-30 -26" stroke="#9a5a26" stroke-width="9" stroke-linecap="round"/>
    <path d="M-18 -36 l-4 5" stroke="url(#goldG)" stroke-width="4"/><circle cx="-31" cy="-25" r="5.5" fill="#f0c9a0"/>`);
  frag(root, `
    <ellipse cx="-10" cy="-6" rx="11" ry="7" fill="url(#vanaraG)"/><ellipse cx="12" cy="-6" rx="11" ry="7" fill="url(#vanaraG)"/>
    <ellipse cx="-12" cy="-1" rx="8" ry="3.5" fill="#f0c9a0"/><ellipse cx="14" cy="-1" rx="8" ry="3.5" fill="#f0c9a0"/>
    <path d="M-20 -26 Q-22 -50 0 -52 Q22 -50 20 -26 Q18 -4 0 -4 Q-18 -4 -20 -26 Z" fill="url(#vanaraG)" stroke="#6a3814" stroke-width="2"/>
    <ellipse cx="3" cy="-24" rx="11" ry="15" fill="url(#creamG)"/>
    <path d="M-18 -10 Q0 -4 18 -10" stroke="${band}" stroke-width="5" fill="none"/>`);
  r.head = frag(root, `
    <circle cx="-18" cy="-66" r="10" fill="url(#vanaraG)" stroke="#6a3814" stroke-width="1.5"/><circle cx="-18" cy="-66" r="5" fill="#f0c9a0"/>
    <circle cx="24" cy="-66" r="10" fill="url(#vanaraG)" stroke="#6a3814" stroke-width="1.5"/><circle cx="24" cy="-66" r="5" fill="#f0c9a0"/>
    <circle cx="3" cy="-66" r="22" fill="url(#vanaraG)" stroke="#6a3814" stroke-width="2"/>
    <path d="M-12 -70 Q-6 -78 3 -70 Q12 -78 18 -70 Q24 -54 3 -46 Q-18 -54 -12 -70 Z" fill="url(#creamG)"/>
    <path d="M-17 -80 Q3 -90 23 -80" stroke="${band}" stroke-width="6" fill="none"/>
    <circle cx="3" cy="-86" r="4" fill="url(#goldG)" stroke="#a06a00" stroke-width="1"/>
    <ellipse cx="-1" cy="-67" rx="4.2" ry="5" fill="#fff"/><ellipse cx="12" cy="-67" rx="4.2" ry="5" fill="#fff"/>
    <circle cx="0" cy="-66.5" r="2.8" fill="#2a1408"/><circle cx="13" cy="-66.5" r="2.8" fill="#2a1408"/>
    <circle cx="0.9" cy="-67.6" r="1" fill="#fff"/><circle cx="13.9" cy="-67.6" r="1" fill="#fff"/>
    <circle cx="4" cy="-58" r="1.3" fill="#5a2e10"/><circle cx="8" cy="-58" r="1.3" fill="#5a2e10"/>`);
  r.smile = el("path", { d: "M0 -53 Q6 -48 12 -53", stroke: "#5a2e10", "stroke-width": 2.2, fill: "none", "stroke-linecap": "round" }, r.head);
  r.cheer = frag(r.head, `<path d="M-1 -54 Q6 -40 13 -54 Z" fill="#5a1e10"/><ellipse cx="6" cy="-46" rx="3.5" ry="2" fill="#ff7a8a"/>`);
  r.armR = frag(root, `<path d="M14 -40 L32 -28" stroke="#9a5a26" stroke-width="9" stroke-linecap="round"/>
    <path d="M20 -37 l4 4" stroke="url(#goldG)" stroke-width="4"/><circle cx="33" cy="-27" r="5.5" fill="#f0c9a0"/>`);
  return r;
}
function poseVanara(r, s, t) {
  r.root.setAttribute("transform", xf(s.x, s.y, s.s, s.flip || 1, s.rot));
  r.root.setAttribute("opacity", s.visible === false ? 0 : 1);
  r.armR.setAttribute("transform", `rotate(${s.armR || 0},14,-40)`);
  r.armL.setAttribute("transform", `rotate(${s.armL || 0},-12,-40)`);
  r.head.setAttribute("transform", `rotate(${s.head || 0},3,-46)`);
  r.tail.setAttribute("transform", `rotate(${Math.sin(t * 2.5 + s.x) * 8},-14,-12)`);
  show(r.smile, !s.cheer); show(r.cheer, !!s.cheer);
}

// SAGE — an old rishi sitting cross-legged: saffron robe, white bun and beard.
function makeSage(parent) {
  const root = el("g", {}, parent), r = { root };
  frag(root, `
    <path d="M-36 -6 Q0 -28 38 -6 Q32 3 0 1 Q-32 3 -36 -6 Z" fill="url(#robeG)" stroke="#a8501a" stroke-width="2"/>
    <path d="M-22 -14 Q-28 -60 -12 -80 Q6 -90 20 -78 Q30 -56 24 -14 Z" fill="url(#robeG)" stroke="#a8501a" stroke-width="2"/>
    <path d="M-12 -80 Q4 -56 24 -30" stroke="#ffd08a" stroke-width="4" fill="none" opacity="0.7"/>`);
  r.arm = frag(root, `<path d="M14 -76 Q30 -60 26 -38" stroke="#a8704a" stroke-width="12" stroke-linecap="round" fill="none"/>
    <path d="M14 -76 Q30 -60 26 -38" stroke="#f0c49c" stroke-width="9" stroke-linecap="round" fill="none"/>
    <circle cx="26" cy="-36" r="6" fill="#f6d2ae" stroke="#a8704a" stroke-width="1.5"/>`);
  r.head = frag(root, `
    <circle cx="-2" cy="-117" r="10" fill="#f4f0e8" stroke="#cbbfae" stroke-width="1.5"/>
    <circle cx="4" cy="-98" r="18" fill="url(#skinG)" stroke="#a8704a" stroke-width="2"/>
    <path d="M-13 -104 Q-16 -90 -10 -80" stroke="#f4f0e8" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M6 -110 h14 M6 -106 h14 M6 -102 h14" stroke="#fff" stroke-width="1.6" opacity="0.9"/>
    <circle cx="13" cy="-106" r="1.8" fill="#d42a3c"/>
    <path d="M2 -90 Q4 -60 16 -50 Q24 -66 24 -88 Q14 -84 2 -90 Z" fill="#f4f0e8" stroke="#cbbfae" stroke-width="1.2"/>
    <path d="M10 -97 Q15 -102 21 -98" stroke="#f4f0e8" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="22" cy="-93" rx="3" ry="2.2" fill="#d6926a"/>`);
  r.closed = frag(r.head, `<path d="M11 -95 Q14 -93 17 -95" stroke="#4a2a1a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`);
  r.open = frag(r.head, `<ellipse cx="14.5" cy="-95" rx="2.4" ry="2.8" fill="#2a1408"/><circle cx="15.2" cy="-96" r="0.8" fill="#fff"/>`);
  return r;
}
function poseSage(r, s, t) {
  r.root.setAttribute("transform", xf(s.x, s.y, s.s, s.flip || 1, 0));
  r.arm.setAttribute("transform", `rotate(${s.arm || 0},14,-76)`);
  r.head.setAttribute("transform", `rotate(${s.head || 0},4,-80)`);
  show(r.closed, !s.eyesOpen); show(r.open, !!s.eyesOpen);
}

// SURASA — the mother of serpents, rising from the sea (front view). open = how far the jaw drops.
function makeSurasa(parent) {
  const root = el("g", {}, parent), r = { root };
  let scales = "";
  for (let i = 0; i < 9; i++) { const y = 60 + i * 40, w = 52 + i * 3; scales += `<path d="M${-w} ${y} Q0 ${y + 14} ${w} ${y}" stroke="#b89a4a" stroke-width="2.5" fill="none"/>`; }
  r.neck = frag(root, `<path d="M-96 -10 Q-116 200 -150 460 L150 460 Q116 200 96 -10 Z" fill="url(#serpG)" stroke="#0a3a30" stroke-width="3"/>
    <path d="M-52 30 Q-62 200 -72 460 L72 460 Q62 200 52 30 Z" fill="url(#bellyG)"/>${scales}
    <g fill="#7fe0b8" opacity="0.35"><ellipse cx="-80" cy="120" rx="8" ry="12"/><ellipse cx="86" cy="180" rx="8" ry="12"/><ellipse cx="-96" cy="260" rx="9" ry="13"/></g>`);
  r.mouth = el("path", { fill: "#5a0818", stroke: "#2a0008", "stroke-width": 2 }, root);
  r.throat = el("ellipse", { cx: 0, rx: 44, fill: "#1a0006" }, root);
  r.tongue = el("path", { fill: "#e0506a", stroke: "#8a1a2a", "stroke-width": 2 }, root);
  r.jaw = frag(root, `<path d="M-96 0 Q-92 46 0 58 Q92 46 96 0 Q50 12 0 14 Q-50 12 -96 0 Z" fill="url(#serpG)" stroke="#0a3a30" stroke-width="3"/>
    <ellipse cx="0" cy="36" rx="48" ry="14" fill="url(#bellyG)" opacity="0.9"/>
    <g fill="#fffbea" stroke="#9a9070" stroke-width="1"><path d="M-62 7 l6 -16 l6 16 Z"/><path d="M50 7 l6 -16 l6 16 Z"/><path d="M-26 12 l5 -12 l5 12 Z"/><path d="M16 12 l5 -12 l5 12 Z"/></g>`);
  r.head = frag(root, `
    <path d="M-108 -60 L-172 -120 L-152 -62 L-194 -72 L-152 -32 L-198 -20 L-112 -6 Z" fill="#1a7a5e" stroke="#0a3a30" stroke-width="2.5"/>
    <path d="M108 -60 L172 -120 L152 -62 L194 -72 L152 -32 L198 -20 L112 -6 Z" fill="#1a7a5e" stroke="#0a3a30" stroke-width="2.5"/>
    <path d="M-112 4 Q-124 -110 0 -152 Q124 -110 112 4 Q56 -8 0 -10 Q-56 -8 -112 4 Z" fill="url(#serpG)" stroke="#0a3a30" stroke-width="3"/>
    <g fill="#8ff0c8" opacity="0.35"><ellipse cx="-30" cy="-120" rx="14" ry="8"/><ellipse cx="30" cy="-120" rx="14" ry="8"/><ellipse cx="0" cy="-134" rx="12" ry="7"/></g>
    <path d="M-34 -146 L-30 -178 L-14 -160 L0 -192 L14 -160 L30 -178 L34 -146 Q0 -156 -34 -146 Z" fill="url(#goldG)" stroke="#9a6200" stroke-width="2"/>
    <circle cx="0" cy="-160" r="6" fill="#d42a3c" stroke="#fff3b0" stroke-width="1.5"/>
    <ellipse cx="-16" cy="-36" rx="5" ry="3.5" fill="#0a2a22"/><ellipse cx="16" cy="-36" rx="5" ry="3.5" fill="#0a2a22"/>
    <g fill="#fffbea" stroke="#9a9070" stroke-width="1"><path d="M-68 -4 l7 22 l7 -22 Z"/><path d="M54 -4 l7 22 l7 -22 Z"/><path d="M-38 -8 l6 30 l6 -30 Z"/><path d="M26 -8 l6 30 l6 -30 Z"/></g>`);
  const eye = x => `<g transform="translate(${x},-84)"><ellipse rx="34" ry="26" fill="#ffe14a" opacity="0.35" filter="url(#glow)"/>
    <path d="M-23 0 Q0 -16 23 0 Q0 13 -23 0 Z" fill="#ffe14a" stroke="#6a4a00" stroke-width="2"/><ellipse rx="3.5" ry="10" fill="#1a0a00"/><circle cx="5" cy="-4" r="2.5" fill="#fff"/></g>`;
  r.angry = frag(r.head, eye(-50) + eye(50) + `<path d="M-84 -112 L-24 -94 M84 -112 L24 -94" stroke="#0a3a30" stroke-width="9" stroke-linecap="round"/>`);
  r.kind = frag(r.head, `<path d="M-70 -84 Q-50 -102 -30 -84 M30 -84 Q50 -102 70 -84" stroke="#0a2a22" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="-62" cy="-62" rx="12" ry="6" fill="#ff8a9a" opacity="0.5"/><ellipse cx="62" cy="-62" rx="12" ry="6" fill="#ff8a9a" opacity="0.5"/>
    <path d="M-64 12 Q0 40 64 12" stroke="#0a2a22" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  return r;
}
function poseSurasa(r, s, t) {
  const o = Math.max(0, s.open || 0);
  r.root.setAttribute("transform", `translate(${s.x},${s.y}) scale(${s.s * (s.wide || 1)},${s.s})`);
  r.root.setAttribute("opacity", s.visible === false ? 0 : 1);
  r.mouth.setAttribute("d", `M-96 -2 Q0 -14 96 -2 L96 ${o} Q0 ${o + 16} -96 ${o} Z`);
  r.throat.setAttribute("cy", (o * 0.55).toFixed(1)); r.throat.setAttribute("ry", (o * 0.28).toFixed(1));
  r.tongue.setAttribute("d", `M-40 ${o + 6} Q0 ${o - 26} 40 ${o + 6} Z`);
  [r.mouth, r.throat, r.tongue].forEach(e => e.setAttribute("opacity", o > 4 ? 1 : 0));
  r.jaw.setAttribute("transform", `translate(0,${o})`);
  r.head.setAttribute("transform", `rotate(${(s.tilt || 0) + Math.sin(t * 1.7) * 1.5})`);
  show(r.angry, !s.kind); show(r.kind, !!s.kind);
}

// SITA — seated on the ground in a yellow saree with a red border, a long braid.
function makeSita(parent) {
  const root = el("g", {}, parent), r = { root };
  frag(root, `
    <path d="M-8 -112 Q-26 -84 -21 -40" stroke="#0f0a1c" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M-24 -44 l3 12 l3 -12 Z" fill="#d42a3c"/>
    <path d="M-42 0 Q-46 -28 -20 -46 L18 -46 Q28 -32 48 -27 Q62 -20 58 0 Z" fill="url(#sareeG)" stroke="#b8862a" stroke-width="2"/>
    <path d="M14 -40 Q30 -26 50 -24" stroke="#d9a840" stroke-width="1.6" fill="none"/>
    <path d="M-42 -2 Q8 5 58 -2" stroke="#c0262d" stroke-width="5" fill="none"/>
    <path d="M-42 -2 Q8 5 58 -2" stroke="#ffd56a" stroke-width="1.5" stroke-dasharray="2 3" fill="none"/>
    <ellipse cx="60" cy="-4" rx="7" ry="3.6" fill="#f0bf94" stroke="#b87a54" stroke-width="1.2"/>
    <path d="M-16 -46 Q-20 -72 -10 -88 L14 -88 Q22 -72 20 -46 Z" fill="#c0262d" stroke="#7a1018" stroke-width="2"/>
    <path d="M-12 -88 Q6 -64 24 -46 L16 -44 Q-4 -62 -18 -80 Z" fill="url(#sareeG)" stroke="#b8862a" stroke-width="1.5"/>
    <path d="M-4 -88 Q6 -78 14 -88" stroke="url(#goldG)" stroke-width="3" fill="none"/>
    <rect x="-1" y="-97" width="10" height="11" fill="#f0bf94"/>`);
  r.head = frag(root, `
    <circle cx="-12" cy="-119" r="8" fill="url(#hairG)"/><circle cx="-17" cy="-123" r="3" fill="#fff"/><circle cx="-11" cy="-127" r="2.6" fill="#ffb03a"/>
    <circle cx="4" cy="-108" r="17" fill="url(#skinG)" stroke="#b87a54" stroke-width="1.8"/>
    <path d="M-13 -104 Q-16 -128 4 -127 Q19 -127 22 -114 Q12 -119 2 -112 Q-4 -106 -13 -104 Z" fill="url(#hairG)"/>
    <circle cx="-3" cy="-97" r="2.6" fill="url(#goldG)"/>
    <circle cx="17" cy="-115" r="1.9" fill="#d42a3c"/>
    <path d="M20 -107 Q22.5 -103 19.5 -101.5" stroke="#b87a54" stroke-width="1.3" fill="none"/>
    <ellipse cx="10" cy="-101" rx="3.5" ry="2" fill="#ff9a8a" opacity="0.45"/>`);
  r.open = frag(r.head, `<ellipse cx="14" cy="-108" rx="2.1" ry="2.7" fill="#2a1408"/><circle cx="14.7" cy="-109" r="0.8" fill="#fff"/>
    <path d="M11 -110.5 Q14 -112 17.5 -110" stroke="#2a1408" stroke-width="1.3" fill="none"/>`);
  r.down = frag(r.head, `<path d="M11.5 -107 Q14 -105 17 -107" stroke="#2a1408" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
  r.browN = el("path", { d: "M10.5 -114 Q14 -116 18 -114.5", stroke: "#3a2010", "stroke-width": 1.4, fill: "none" }, r.head);
  r.browS = el("path", { d: "M10.5 -114 Q14 -114.5 17.5 -116.5", stroke: "#3a2010", "stroke-width": 1.4, fill: "none" }, r.head);
  r.smile = el("path", { d: "M14.5 -98.5 Q18 -96 21 -99", stroke: "#b8324a", "stroke-width": 1.8, fill: "none", "stroke-linecap": "round" }, r.head);
  r.sad = el("path", { d: "M15 -97.5 Q18 -99.5 20.5 -97.5", stroke: "#b8324a", "stroke-width": 1.8, fill: "none", "stroke-linecap": "round" }, r.head);
  r.tear = el("path", { d: "M15 -104 q-2 4 0 5.5 q2 -1.5 0 -5.5 Z", fill: "#9be3ff", stroke: "#3a8fc0", "stroke-width": 0.8 }, r.head);
  r.arm = frag(root, `<path d="M12 -84 Q22 -66 26 -50" stroke="#b87a54" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M12 -84 Q22 -66 26 -50" stroke="#f0bf94" stroke-width="7.5" stroke-linecap="round" fill="none"/>
    <path d="M20 -58 l8 -1 M21 -55 l8 -1" stroke="url(#goldG)" stroke-width="2.2"/>`);
  r.hand = el("g", { transform: "translate(27,-48)" }, r.arm);
  r.ring = frag(r.hand, RING);
  frag(r.hand, `<circle r="5" fill="#f6cfa6" stroke="#b87a54" stroke-width="1.2"/>`);
  return r;
}
function poseSita(r, s, t) {
  r.root.setAttribute("transform", xf(s.x, s.y, s.s, s.flip || 1, 0));
  r.head.setAttribute("transform", `rotate(${s.head || 0},4,-92)`);
  r.arm.setAttribute("transform", `rotate(${s.arm || 0},12,-84)`);
  show(r.open, !s.down); show(r.down, !!s.down);
  show(r.browN, !s.sad); show(r.browS, !!s.sad);
  show(r.smile, !s.sad); show(r.sad, !!s.sad);
  r.tear.setAttribute("opacity", s.tear ? Math.max(0, Math.sin(t * 2)).toFixed(3) : 0);
  r.tear.setAttribute("transform", `translate(0,${((t * 6) % 10).toFixed(1)})`);
  show(r.ring, !!s.ring);
}

// RAKSHASA GUARD — Ravana's soldier: purple skin, horns, tusks, a spear.
function makeGuard(parent, cloth = "#a81c2a") {
  const root = el("g", {}, parent), r = { root };
  frag(root, `
    <path d="M-26 -196 L-21 0" stroke="#2a1a10" stroke-width="7" stroke-linecap="round"/><path d="M-26 -196 L-21 0" stroke="#6a4a2a" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M-26 -196 l-8 -4 l8 -26 l8 26 Z" fill="#d6dce6" stroke="#4a5060" stroke-width="2"/>
    <path d="M-10 -50 L-12 -6 M12 -50 L14 -6" stroke="#1e1030" stroke-width="15" stroke-linecap="round"/>
    <path d="M-10 -50 L-12 -6 M12 -50 L14 -6" stroke="#5e3f9a" stroke-width="11.5" stroke-linecap="round"/>
    <ellipse cx="-10" cy="-3" rx="12" ry="5" fill="#2a1a3a"/><ellipse cx="18" cy="-3" rx="12" ry="5" fill="#2a1a3a"/>
    <path d="M-32 -60 L32 -60 L30 -34 Q0 -26 -30 -34 Z" fill="${cloth}" stroke="#4a0a10" stroke-width="2"/>
    <path d="M-30 -35 Q0 -27 30 -35" stroke="url(#goldG)" stroke-width="3" fill="none"/>
    <path d="M-30 -56 Q-40 -98 -20 -120 Q4 -130 26 -118 Q42 -92 30 -56 Q0 -48 -30 -56 Z" fill="url(#demonG)" stroke="#1e1030" stroke-width="2.5"/>
    <ellipse cx="6" cy="-80" rx="18" ry="20" fill="#8a6ac0" opacity="0.6"/>
    <path d="M-28 -60 L30 -60" stroke="url(#goldG)" stroke-width="5"/>
    <path d="M-20 -112 Q-30 -92 -22 -74" stroke="#1e1030" stroke-width="14" stroke-linecap="round" fill="none"/>
    <path d="M-20 -112 Q-30 -92 -22 -74" stroke="#4e3388" stroke-width="10.5" stroke-linecap="round" fill="none"/>
    <circle cx="-22" cy="-72" r="7" fill="#5e3f9a" stroke="#1e1030" stroke-width="2"/>`);
  r.head = frag(root, `
    <path d="M-24 -150 l-10 -10 l13 2 l-2 -15 l11 10 l5 -15 l7 14 l9 -11 l1 15 l13 -5 l-7 14 Z" fill="#2a0a1a"/>
    <circle cx="-14" cy="-134" r="6" fill="none" stroke="url(#goldG)" stroke-width="3"/>
    <circle cx="3" cy="-140" r="22" fill="url(#demonG)" stroke="#1e1030" stroke-width="2.5"/>
    <path d="M-10 -158 q-7 -14 -3 -26 q6 11 10 23 Z M14 -160 q4 -14 0 -26 q-7 11 -9 23 Z" fill="#f4ead2" stroke="#8a7a5a" stroke-width="1.5"/>
    <path d="M4 -149 L15 -144 M18 -144 L28 -149" stroke="#12061e" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="25" cy="-131" rx="5.5" ry="4.2" fill="#7a5aae" stroke="#1e1030" stroke-width="1.2"/>
    <path d="M9 -123 Q18 -119 27 -124" stroke="#1e1030" stroke-width="2" fill="none"/>
    <path d="M11 -123 l-1 -8 l4 7 Z M25 -124 l1 -8 l-4 7 Z" fill="#fff"/>`);
  r.eyes = frag(r.head, `<ellipse cx="12" cy="-140" rx="3.6" ry="3" fill="#ff3a2a"/><ellipse cx="23" cy="-140" rx="3.2" ry="2.8" fill="#ff3a2a"/>
    <circle cx="12" cy="-140" r="1.2" fill="#fff6c0"/><circle cx="23" cy="-140" r="1.1" fill="#fff6c0"/>`);
  r.glow = frag(r.head, `<g filter="url(#glow)" fill="#ff2a1a"><circle cx="12" cy="-140" r="5"/><circle cx="23" cy="-140" r="4.5"/></g>`);
  r.arm = frag(root, `<path d="M22 -112 Q36 -92 32 -74" stroke="#1e1030" stroke-width="14" stroke-linecap="round" fill="none"/>
    <path d="M22 -112 Q36 -92 32 -74" stroke="#6a4aa8" stroke-width="10.5" stroke-linecap="round" fill="none"/>
    <path d="M24 -100 l11 -3" stroke="url(#goldG)" stroke-width="4"/>
    <circle cx="32" cy="-72" r="7" fill="#6a4aa8" stroke="#1e1030" stroke-width="2"/>`);
  return r;
}
function poseGuard(r, s, t) {
  r.root.setAttribute("transform", xf(s.x, s.y, s.s, s.flip || 1, s.rot || 0));
  r.root.setAttribute("opacity", s.visible === false ? 0 : (s.opacity ?? 1));
  r.head.setAttribute("transform", `rotate(${s.head || 0},3,-120)`);
  r.arm.setAttribute("transform", `rotate(${s.arm || 0},22,-112)`);
  r.glow.setAttribute("opacity", (s.glow || 0).toFixed(3));
}

// RAMA — blue-skinned prince with a gold crown, yellow dhoti, bow and quiver (from the squirrel reel).
function makeRama(parent) {
  const root = el("g", {}, parent), r = { root };
  frag(root, `
    <circle cx="4" cy="-196" r="74" fill="url(#halo)"/>
    <path d="M-12 -214 C-36 -200 -38 -168 -30 -146 C-26 -136 -14 -142 -12 -156 C-10 -172 -6 -190 -2 -204 Z" fill="url(#hairG)"/>
    <path d="M-28 -160 Q-30 -150 -24 -146" stroke="#4a5aa0" stroke-width="1.5" fill="none"/>
    <path d="M-36 -238 Q-106 -132 -36 -24" stroke="url(#bowG)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="-36" cy="-238" r="4" fill="url(#goldG)"/><circle cx="-36" cy="-24" r="4" fill="url(#goldG)"/>
    <path d="M-36 -238 L-36 -24" stroke="#f3e6c8" stroke-width="1.4"/>
    <g transform="rotate(16,-18,-150)">
      <rect x="-31" y="-198" width="18" height="74" rx="6" fill="url(#goldG)" stroke="#a06a00" stroke-width="2"/>
      <path d="M-31 -180 h18 M-31 -150 h18" stroke="#c0262d" stroke-width="3"/>
      <path d="M-27 -198 l0 -18 M-22 -198 l0 -22 M-17 -198 l0 -17" stroke="#7a5a3a" stroke-width="3"/>
      <path d="M-31 -216 l4 -8 l4 8 Z M-26 -220 l4 -8 l4 8 Z M-21 -215 l4 -8 l4 8 Z" fill="#e04d4d"/>
    </g>
    <ellipse cx="-14" cy="-1" rx="14" ry="6" fill="url(#ramaSkin)"/><ellipse cx="17" cy="-1" rx="14" ry="6" fill="url(#ramaSkin)"/>
    <path d="M-22 -8 h14 M9 -8 h14" stroke="url(#goldG)" stroke-width="3"/>
    <path d="M-30 -104 L30 -104 L35 -8 L11 -8 L3 -56 L-5 -8 L-35 -8 Z" fill="url(#dhotiG)" stroke="#b87400" stroke-width="2.5"/>
    <g stroke="#d99a00" stroke-width="1.8" fill="none" opacity="0.8">
      <path d="M-16 -98 Q-20 -60 -26 -14"/><path d="M18 -98 Q22 -60 27 -14"/><path d="M2 -96 Q4 -76 3 -58"/><path d="M-6 -98 Q-10 -70 -14 -40"/>
    </g>
    <path d="M-35 -15 L-8 -15 M10 -15 L35 -15" stroke="#c0262d" stroke-width="6"/>
    <path d="M-35 -15 L-8 -15 M10 -15 L35 -15" stroke="#ffd56a" stroke-width="2" stroke-dasharray="2 4"/>
    <path d="M-30 -172 Q-32 -150 -28 -104 L28 -104 Q32 -150 26 -172 Z" fill="url(#ramaSkin)" stroke="#3c62aa" stroke-width="2.5"/>
    <ellipse cx="-8" cy="-150" rx="12" ry="9" fill="#b8d4ff" opacity="0.35"/>
    <path d="M28 -166 Q32 -136 28 -106" stroke="#ffd6a0" stroke-width="3" fill="none" opacity="0.7"/>
    <path d="M-22 -170 L24 -106" stroke="#fff6dd" stroke-width="2.5"/>
    <path d="M-32 -106 L32 -106" stroke="#c0262d" stroke-width="9"/>
    <path d="M-32 -106 L32 -106" stroke="#ffd56a" stroke-width="2"/>
    <path d="M-4 -104 q-6 22 -12 40 l9 2 q5 -20 9 -42 Z" fill="#c0262d"/>
    <path d="M-18 -170 Q4 -136 26 -170" stroke="url(#goldG)" stroke-width="5" fill="none"/>
    <path d="M-14 -168 Q4 -142 22 -168" stroke="#fff" stroke-width="2" stroke-dasharray="1 3" fill="none"/>
    <path d="M4 -148 l6 8 l-6 8 l-6 -8 Z" fill="#2fa36b" stroke="url(#goldG)" stroke-width="2.5"/>
    <path d="M-28 -172 Q-6 -150 30 -112 L27 -103 Q-10 -138 -31 -160 Z" fill="url(#shawlG)"/>
    <path d="M-29 -170 Q-46 -140 -42 -94 L-31 -96 Q-35 -136 -21 -166 Z" fill="url(#shawlG)"/>
    <path d="M-38 -140 Q-39 -120 -37 -100" stroke="#b8400f" stroke-width="1.5" fill="none"/>
    <path d="M-24 -170 L-35 -108" stroke="url(#ramaSkin)" stroke-width="14" stroke-linecap="round"/>
    <ellipse cx="-29" cy="-146" rx="8" ry="3.5" fill="url(#goldG)" transform="rotate(-70 -29 -146)"/>
    <circle cx="-35" cy="-104" r="8" fill="url(#ramaSkin)"/>
    <rect x="-1" y="-180" width="12" height="12" fill="url(#ramaSkin)"/>`);
  r.arm = frag(root, `<path d="M24 -164 L36 -112" stroke="url(#ramaSkin)" stroke-width="14" stroke-linecap="round"/>
    <ellipse cx="29" cy="-144" rx="8" ry="3.5" fill="url(#goldG)" transform="rotate(75 29 -144)"/>
    <ellipse cx="35" cy="-118" rx="7" ry="3" fill="url(#goldG)" transform="rotate(75 35 -118)"/>
    <ellipse cx="38" cy="-106" rx="12" ry="7.5" fill="url(#ramaSkin)" stroke="#3c62aa" stroke-width="2"/>`);
  r.head = frag(root, `
    <circle cx="4" cy="-196" r="24" fill="url(#ramaSkin)" stroke="#3c62aa" stroke-width="2.5"/>
    <path d="M24 -210 Q31 -196 24 -180" stroke="#ffd6a0" stroke-width="3" fill="none" opacity="0.75"/>
    <ellipse cx="-6" cy="-193" rx="5" ry="7" fill="url(#ramaSkin)" stroke="#3c62aa" stroke-width="1.5"/>
    <circle cx="-6" cy="-181" r="5" fill="none" stroke="url(#goldG)" stroke-width="3"/>
    <path d="M-20 -206 Q-6 -226 27 -212 L27 -205 Q6 -214 -12 -200 L-14 -186 Q-22 -192 -20 -206 Z" fill="url(#hairG)"/>
    <path d="M-20 -212 L28 -212 L28 -221 L-20 -221 Z" fill="url(#goldG)" stroke="#a06a00" stroke-width="1.5"/>
    <path d="M-17 -216 h42" stroke="#fff" stroke-width="2" stroke-dasharray="1.5 3"/>
    <path d="M-18 -221 L-14 -249 L-6 -239 L4 -268 L14 -239 L22 -249 L26 -221 Z" fill="url(#goldG)" stroke="#a06a00" stroke-width="2.5"/>
    <path d="M2 -258 L-1 -226" stroke="#fff7d0" stroke-width="2.5" opacity="0.7"/>
    <circle cx="4" cy="-234" r="5.5" fill="#d42a3c" stroke="#fff3b0" stroke-width="1.5"/>
    <circle cx="-9" cy="-229" r="2.6" fill="#2fa36b"/><circle cx="17" cy="-229" r="2.6" fill="#2fa36b"/>
    <circle cx="4" cy="-271" r="3.2" fill="url(#goldG)"/>
    <path d="M9 -219 Q14 -206 19 -219" stroke="#fff" stroke-width="2" fill="none"/><path d="M14 -217 L14 -209" stroke="#d42a3c" stroke-width="2"/>
    <path d="M5 -205 Q10 -208 15 -205" stroke="#1b1530" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M18 -205 Q22 -207.5 26 -204.5" stroke="#1b1530" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="9" cy="-187" rx="4.5" ry="2.5" fill="#ff9ab0" opacity="0.35"/>
    <path d="M26 -197 Q29.5 -191 25 -189" stroke="#2f4f90" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M15 -182 Q20 -177.5 25 -182" stroke="#8a2a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
  r.eyes = frag(r.head, `
    <path d="M4.5 -198 Q10 -203.5 15.5 -198 Q10 -193.5 4.5 -198 Z" fill="#fff"/>
    <circle cx="11" cy="-198" r="2.7" fill="#2a1a10"/><circle cx="11.8" cy="-199" r="0.9" fill="#fff"/>
    <path d="M18.5 -198 Q22 -202.5 25.5 -198 Q22 -194.5 18.5 -198 Z" fill="#fff"/>
    <circle cx="22.6" cy="-198" r="2.3" fill="#2a1a10"/><circle cx="23.2" cy="-198.8" r="0.8" fill="#fff"/>
    <path d="M4.5 -198 Q10 -203.5 15.5 -198 M18.5 -198 Q22 -202.5 25.5 -198" stroke="#1b1530" stroke-width="1.4" fill="none"/>`);
  return r;
}

function poseRama(r, s, t) {
  r.root.setAttribute("transform", xf(s.x, s.y, s.s, s.flip || 1, 0));
  r.arm.setAttribute("transform", `rotate(${s.arm || 0},24,-164)`);
  r.eyes.setAttribute("transform", s.blink ? "translate(0,-198) scale(1,0.12) translate(0,198)" : "");
}

// RAVANA — the ten-headed demon king, seated, facing right. mouth: "grim" | "laugh" | "roar"
function ravanaHead(sc, x, y, dim) {
  return `<g transform="translate(${x},${y}) scale(${sc})">
    <path d="M-22 4 Q-32 30 -18 42 Q-8 30 -10 8 Z" fill="#14081a"/>
    <circle cx="4" cy="0" r="24" fill="url(#ravanaSkin)" stroke="#5a2a1a" stroke-width="2.5"/>
    <circle cx="-14" cy="10" r="5" fill="none" stroke="url(#goldG)" stroke-width="3"/>
    <path d="M-18 -16 L-16 -48 L-6 -36 L4 -66 L14 -36 L24 -48 L26 -16 Q4 -24 -18 -16 Z" fill="url(#goldG)" stroke="#9a6200" stroke-width="2"/>
    <circle cx="4" cy="-30" r="4.5" fill="#d42a3c" stroke="#fff3b0" stroke-width="1.2"/>
    <path d="M-14 -18 Q4 -24 24 -18" stroke="#fff" stroke-width="1.5" stroke-dasharray="1.5 3" fill="none"/>
    <path d="M13 -13 h12 M13 -10 h12" stroke="#fff" stroke-width="1.4"/><circle cx="19" cy="-11.5" r="1.4" fill="#d42a3c"/>
    <path d="M8 -6 L20 -1 M22 -1 L31 -5" stroke="#14081a" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="15" cy="2" rx="3.6" ry="3" fill="#fff"/><circle cx="16" cy="2.3" r="1.9" fill="#3a0a0a"/>
    <ellipse cx="25" cy="2" rx="3" ry="2.8" fill="#fff"/><circle cx="25.8" cy="2.3" r="1.7" fill="#3a0a0a"/>
    <path d="M28 4 Q34 10 28 12" stroke="#5a2a1a" stroke-width="1.8" fill="none"/>
    <path d="M12 16 Q22 10 32 16 Q38 20 42 14 Q41 24 32 21 Q22 18 12 22 Q6 24 4 18 Q8 16 12 16 Z" fill="#14081a"/>
    ${dim ? `<circle cx="4" cy="-8" r="34" fill="#2a0a1a" opacity="${dim}"/>` : ""}
  </g>`;
}
function makeRavana(parent) {
  const root = el("g", {}, parent), r = { root };
  const side = [-4, 5, -3, 4, -2, 3, -1, 2, 1].map(k => ravanaHead(0.82, 4 + k * 27, -250 + Math.abs(k) * 6, 0.12 + Math.abs(k) * 0.04)).join("");
  r.heads = frag(root, side);
  frag(root, `
    <path d="M-46 -226 Q-74 -150 -64 -60 L-20 -60 Q-30 -150 -10 -224 Z" fill="#5a0a2a" stroke="#2a0010" stroke-width="2"/>
    <path d="M-40 -112 L40 -114 Q72 -112 76 -82 L76 -8 L50 -8 L48 -72 L-34 -72 Q-48 -82 -40 -112 Z" fill="url(#royalG)" stroke="#2a0010" stroke-width="2.5"/>
    <path d="M-36 -74 L48 -74 M50 -10 L76 -10" stroke="url(#goldG)" stroke-width="4"/>
    <ellipse cx="70" cy="-4" rx="17" ry="6.5" fill="url(#ravanaSkin)" stroke="#5a2a1a" stroke-width="1.8"/>
    <path d="M-36 -110 Q-48 -172 -34 -216 Q0 -236 34 -216 Q48 -172 36 -110 Z" fill="url(#ravanaSkin)" stroke="#5a2a1a" stroke-width="2.5"/>
    <path d="M-4 -200 Q4 -180 -2 -166 M14 -200 Q20 -184 16 -168" stroke="#8a4a2a" stroke-width="1.8" fill="none"/>
    <path d="M-30 -214 Q0 -170 34 -118" stroke="#ffc23d" stroke-width="6" fill="none"/>
    <path d="M-22 -222 Q4 -196 28 -220" stroke="url(#goldG)" stroke-width="6" fill="none"/>
    <path d="M-26 -218 Q4 -182 32 -216" stroke="url(#goldG)" stroke-width="3.5" fill="none"/>
    <circle cx="4" cy="-198" r="5" fill="#2fa36b" stroke="#ffd56a" stroke-width="2"/>
    <path d="M-38 -112 L38 -112" stroke="url(#goldG)" stroke-width="8"/>
    <path d="M-30 -206 Q-48 -170 -44 -128" stroke="#5a2a1a" stroke-width="17" stroke-linecap="round" fill="none"/>
    <path d="M-30 -206 Q-48 -170 -44 -128" stroke="#c88a62" stroke-width="13.5" stroke-linecap="round" fill="none"/>
    <circle cx="-44" cy="-124" r="8.5" fill="#d9a07a" stroke="#5a2a1a" stroke-width="2"/>`);
  r.head = frag(root, ravanaHead(1, 4, -252, 0));
  r.mouths = {
    grim: frag(r.head, `<path d="M20 -223.5 Q27 -226 34 -223.5" stroke="#3a0a0a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
    laugh: frag(r.head, `<path d="M17 -226 Q27 -207 37 -226 Z" fill="#4a0a10" stroke="#3a0a0a" stroke-width="1.5"/><path d="M18 -225 L36 -225" stroke="#fff" stroke-width="2.4"/>`),
    roar: frag(r.head, `<path d="M16 -227 Q27 -200 38 -227 Z" fill="#4a0a10" stroke="#3a0a0a" stroke-width="1.5"/><path d="M18 -226 l3 5 l3 -5 M30 -226 l3 5 l3 -5" fill="#fff"/>`),
  };
  r.arm = frag(root, `<path d="M28 -208 Q46 -170 58 -128" stroke="#5a2a1a" stroke-width="17" stroke-linecap="round" fill="none"/>
    <path d="M28 -208 Q46 -170 58 -128" stroke="#d9a07a" stroke-width="13.5" stroke-linecap="round" fill="none"/>
    <path d="M36 -186 l14 -6" stroke="url(#goldG)" stroke-width="6" stroke-linecap="round"/><path d="M50 -144 l13 -3" stroke="url(#goldG)" stroke-width="5" stroke-linecap="round"/>
    <circle cx="59" cy="-124" r="9" fill="#e6b08a" stroke="#5a2a1a" stroke-width="2"/>`);
  return r;
}
function poseRavana(r, s, t) {
  r.root.setAttribute("transform", xf(s.x, s.y, s.s, s.flip || 1, 0));
  const shake = s.mouth === "roar" ? Math.sin(t * 40) * 1.5 : s.mouth === "laugh" ? Math.sin(t * 18) * 2 : 0;
  r.head.setAttribute("transform", `rotate(${(s.head || 0) + shake},4,-228)`);
  r.heads.setAttribute("transform", `translate(0,${s.mouth === "laugh" ? Math.abs(Math.sin(t * 9)) * -3 : 0})`);
  r.arm.setAttribute("transform", `rotate(${s.arm || 0},28,-208)`);
  for (const k in r.mouths) show(r.mouths[k], k === (s.mouth || "grim"));
}
function makeThrone(parent) {
  return frag(parent, `
    <path d="M-170 0 L210 0 L200 -16 L-160 -16 Z" fill="#6a4a1a"/><path d="M-150 -16 L190 -16 L180 -32 L-140 -32 Z" fill="#8a6428"/>
    <path d="M-160 -100 L-160 -336 Q12 -430 188 -336 L188 -100 Z" fill="url(#throneG)" stroke="#6a4a10" stroke-width="3"/>
    <path d="M-136 -112 L-136 -324 Q12 -398 164 -324 L164 -112 Z" fill="#8a1030"/>
    <path d="M-120 -130 L-120 -314 Q12 -380 148 -314 L148 -130" stroke="#ffd56a" stroke-width="2" fill="none" stroke-dasharray="3 5"/>
    <circle cx="14" cy="-408" r="26" fill="url(#throneG)" stroke="#6a4a10" stroke-width="2.5"/>
    <circle cx="14" cy="-408" r="11" fill="#d42a3c" stroke="#fff3b0" stroke-width="2"/>
    <path d="M-90 -32 L-90 -112 L-70 -112 L-70 -32 Z M98 -32 L98 -112 L118 -112 L118 -32 Z" fill="url(#throneG)" stroke="#6a4a10" stroke-width="2"/>
    <rect x="-96" y="-122" width="220" height="22" rx="10" fill="#b81a40" stroke="#5a0a20" stroke-width="2"/>
    <circle cx="-80" cy="-126" r="12" fill="url(#throneG)" stroke="#6a4a10" stroke-width="2"/><circle cx="108" cy="-126" r="12" fill="url(#throneG)" stroke="#6a4a10" stroke-width="2"/>`);
}

// Living AI images for the Gita long video (owner approved "test 1" of gita-live-test.html, minus any flowing movement).
// GLIVE.draw(n, view, lt, u, o) renders image gNN through WebGL into an offscreen 1920x1080 canvas and returns it:
//  - a gentle 3D camera parallax from the image's depth map (assets/gita/depth/gNN.png, tools/gita_depth.py): near things move more
//  - a soft pulsing halo on Krishna, diya / fire brightness flicker (brightness only: nothing in the picture is warped)
//  - god rays from the image's own sun, a light sweep over gold
//  - particles (dust / petals / stars) that hide behind anything nearer than their depth layer (drawn as GL points: cheap)
// Per-image positions in CFG (image fractions): s sun [x, y, strength], h halos [[x, y, size]], f flames [[x, y]], p particle kind
// (0 dust, 1 petals, 2 stars, -1 none), k parallax strength (0 for split-panel images).
(() => {
const W = 1920, H = 1080;
const CFG = {
  1: { f: [[0.94, 0.57]], p: 0 }, 2: { s: [0.84, 0.2, 1], h: [[0.44, 0.2, 1]] }, 3: { s: [0.6, 0.05, 0.6], h: [[0.23, 0.13, 1]] },
  4: { s: [0.93, 0.27, 0.9], h: [[0.63, 0.12, 1]] }, 5: { h: [[0.5, 0.22, 1], [0.5, 0.48, 2.2]], p: 2 }, 6: { s: [0.86, 0.08, 0.9], h: [[0.37, 0.12, 1]], f: [[0.71, 0.86]] },
  7: { s: [0.73, 0.18, 1], h: [[0.2, 0.15, 1]] }, 8: { h: [[0.47, 0.4, 1]] }, 9: { s: [0.73, 0.88, 0.6], p: 1 }, 10: { f: [[0.5, 0.74]] },
  11: { h: [[0.72, 0.12, 1]] }, 12: { h: [[0.27, 0.12, 1]], p: 2 }, 13: { s: [0.62, 0.35, 0.6], h: [[0.66, 0.08, 1]] },
  14: { s: [0.62, -0.05, 0.55], h: [[0.65, 0.12, 1]], f: [[0.077, 0.42]], p: 1 }, 15: { s: [0.91, 0.3, 1], h: [[0.5, 0.1, 1]], p: 1 },
  16: { s: [0.88, 0.02, 1] }, 17: { s: [0.8, 0.28, 0.8], h: [[0.42, 0.15, 1]], p: 1 }, 18: { s: [0.72, 0.17, 1], h: [[0.16, 0.15, 0.8]] },
  19: { f: [[0.012, 0.88]], k: 0 }, 20: { s: [0.68, 0.88, 0.7], h: [[0.25, 0.2, 1]] }, 21: { s: [0.2, 0.0, 0.7], k: 0 }, 22: { s: [0.05, 0.1, 0.6], k: 0 },
  23: { s: [0.82, 0.42, 0.8], h: [[0.6, 0.1, 1]] }, 24: { s: [0.58, 0.42, 0.6], h: [[0.72, 0.42, 0.8]] }, 25: { s: [0.66, 0.24, 0.9], h: [[0.45, 0.12, 0.8]] },
  26: { s: [0.56, 0.12, 1.2], h: [[0.56, 0.16, 1.4]], p: 2 }, 27: {}, 28: { s: [0.2, 0.15, 0.5] }, 29: { s: [0.15, 0.15, 0.5] }, 30: {}, 31: { p: -1 },
  32: { k: 0 }, 33: { s: [0.94, 0.18, 0.8] }, 34: { h: [[0.25, 0.12, 1]] }, 35: { h: [[0.33, 0.15, 1.4]] }, 36: { s: [0.5, 0.0, 0.5], h: [[0.6, 0.38, 0.8]] },
  37: { s: [0.85, 0.35, 0.6], h: [[0.27, 0.1, 1]] }, 38: { s: [0.5, 0.05, 0.4], h: [[0.3, 0.1, 1]] }, 39: { s: [0.79, 0.32, 1] }, 40: { s: [0.6, 0.0, 0.6] },
  41: { s: [0.6, 0.08, 0.6], h: [[0.62, 0.1, 1]] }, 42: { s: [0.95, 0.33, 0.7] }, 43: { h: [[0.65, 0.1, 1.2]] }, 44: { s: [0.5, 0.1, 0.9], h: [[0.53, 0.1, 1]] },
  45: { s: [0.68, 0.35, 0.8], h: [[0.8, 0.12, 1]] }, 46: { s: [0.42, 0.18, 1.1], h: [[0.5, 0.4, 0.8]] },
};
const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
const gl = cv.getContext("webgl", { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: false });
const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; v.y = 1.0 - v.y; gl_Position = vec4(p, 0.0, 1.0); }`;
const FS = `precision highp float; varying vec2 v;
uniform sampler2D im, dp; uniform vec2 cen, par; uniform float zm, focus, t, aspect; uniform vec3 sun; uniform vec3 HA[3]; uniform vec2 FL[2];
float D(vec2 u){ return texture2D(dp, u).r; }
void main(){
  vec2 uv = cen + (v - 0.5) / zm;
  vec2 s = uv; for (int i = 0; i < 8; i++) s = uv - par * (D(s) - focus);
  vec3 col = texture2D(im, s).rgb; float dep = D(s);
  float flick = 0.0; for (int i = 0; i < 2; i++) { if (FL[i].x < -1.0) continue; vec2 q = (s - FL[i]) / vec2(0.06, 0.08); flick += exp(-dot(q, q) * 1.6) * (0.18 + 0.12 * sin(t * 17.0 + float(i)) * sin(t * 7.3)); }
  col *= 1.0 + flick;
  for (int i = 0; i < 3; i++) { if (HA[i].z <= 0.0) continue; vec2 q = (s - HA[i].xy) / (vec2(0.13, 0.2) * HA[i].z); float d2 = dot(q, q);
    col += vec3(1.0, 0.82, 0.45) * 0.55 * (0.55 + 0.45 * sin(t * 2.2 + float(i))) * exp(-d2 * 2.2) * 0.5; }
  if (sun.z > 0.0) { vec2 sv = (s - sun.xy) * vec2(aspect, 1.0); float ang = atan(sv.y, sv.x), rd = length(sv);
    float ray = pow(0.5 + 0.5 * sin(ang * 14.0 + t * 0.25), 10.0) * 0.6 + pow(0.5 + 0.5 * sin(ang * 23.0 - t * 0.18), 14.0) * 0.4;
    col += vec3(1.0, 0.85, 0.55) * ray * sun.z * 0.16 * exp(-rd * 1.6) * (1.0 - 0.6 * smoothstep(0.5, 0.9, dep)); }
  float lum = dot(col, vec3(0.299, 0.587, 0.114)); float sw = exp(-pow((s.x + s.y * 0.5) - mod(t * 0.28, 2.2) + 0.4, 2.0) * 90.0);
  col += vec3(1.0, 0.9, 0.6) * sw * pow(lum, 3.0) * 0.35;
  gl_FragColor = vec4(col, 1.0); }`;
// particles: points in screen space; each hides where the picture under it is nearer than its depth layer
const PVS = `attribute vec4 a; uniform vec2 cen; uniform float zm; varying vec2 iu; varying float al; void main(){
  vec2 sc = a.xy; iu = cen + (sc - 0.5) / zm; al = a.w; gl_PointSize = a.z; gl_Position = vec4(sc.x * 2.0 - 1.0, 1.0 - sc.y * 2.0, 0.0, 1.0); }`;
const PFS = `precision highp float; uniform sampler2D dp; uniform float kind, layer; varying vec2 iu; varying float al; void main(){
  vec2 q = gl_PointCoord - 0.5; float k;
  if (kind > 0.5 && kind < 1.5) k = smoothstep(0.5, 0.2, length(q * vec2(1.0, 1.8))); else { float d = dot(q, q) * 4.0; k = exp(-d * 18.0) + 0.25 * exp(-d * 2.5); }
  float dep = texture2D(dp, iu).r; float vis = 1.0 - smoothstep(layer, layer + 0.08, dep);
  vec3 c = kind < 0.5 ? vec3(1.0, 0.86, 0.6) : kind < 1.5 ? vec3(1.0, 0.55, 0.7) : vec3(0.9, 0.95, 1.0);
  gl_FragColor = vec4(c * 0.9 * k * al * vis, 1.0); }`;
function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; }
function prog(v, f) { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); return p; }
const P1 = prog(VS, FS), P2 = prog(PVS, PFS);
const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
const pbuf = gl.createBuffer();
const U = (p, n) => gl.getUniformLocation(p, n);
function tex(img) { const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return tx; }
const DEP = {}, TX = {};
const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const ready = Promise.all(Object.keys(CFG).map(async n => { DEP[n] = await load(`assets/gita/depth/g${String(n).padStart(2, "0")}.png`); }));
const hash = n => { const x = Math.sin(n) * 43758.5453; return x - Math.floor(x); };
const ease = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
// v: the 2D crop from view() (image px). o: { rp: 2D ray point to use as the sun when the image has none }
function draw(n, im, v, lt, u, o = {}) {
  const C = CFG[n] || {}; if (!TX[n]) TX[n] = { i: tex(im), d: DEP[n] ? tex(DEP[n]) : null }; const T = TX[n]; if (!T.d) return null;
  // keep a small margin so the parallax never samples past the picture's edge
  let zm = Math.max(1.05, v.iw / v.vw), hw = 0.5 / zm;
  const cx = Math.min(1 - hw - 0.012, Math.max(hw + 0.012, (v.x + v.vw / 2) / v.iw)), cy = Math.min(1 - hw - 0.012, Math.max(hw + 0.012, (v.y + v.vh / 2) / v.ih));
  const k = (C.k ?? 1) * 0.02 * (window.DEPTHX || 1), sw = -1 + 2 * ease(Math.min(1, u)), vert = o.vert ? 1 : 0;
  gl.viewport(0, 0, W, H); gl.disable(gl.BLEND); gl.useProgram(P1);
  gl.bindBuffer(gl.ARRAY_BUFFER, quad); const L1 = gl.getAttribLocation(P1, "p"); gl.enableVertexAttribArray(L1); gl.vertexAttribPointer(L1, 2, gl.FLOAT, false, 0, 0);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.i); gl.uniform1i(U(P1, "im"), 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.d); gl.uniform1i(U(P1, "dp"), 1);
  gl.uniform2f(U(P1, "cen"), cx, cy); gl.uniform1f(U(P1, "zm"), zm); gl.uniform2f(U(P1, "par"), vert ? 0 : sw * k, (vert ? sw : -0.3 * sw) * k * 0.7);
  gl.uniform1f(U(P1, "focus"), 0.5); gl.uniform1f(U(P1, "t"), lt + n * 3.7); gl.uniform1f(U(P1, "aspect"), 16 / 9);
  const s = C.s || (o.rp ? [o.rp[0], o.rp[1], 0.7] : [0, 0, 0]); gl.uniform3f(U(P1, "sun"), s[0], s[1], s[2]);
  const HA = new Float32Array(9); (C.h || []).slice(0, 3).forEach((h, i) => HA.set(h, i * 3)); gl.uniform3fv(U(P1, "HA"), HA);
  const FL = new Float32Array([-9, -9, -9, -9]); (C.f || []).slice(0, 2).forEach((f, i) => FL.set(f, i * 2)); gl.uniform2fv(U(P1, "FL"), FL);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disableVertexAttribArray(L1);
  // particles
  const kind = C.p ?? 0; if (kind >= 0 && !o.nopt) {
    const N = kind === 0 ? 70 : kind === 1 ? 26 : 90, t = lt + n, A = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) { const sp = 0.012 + hash(i * 3.1) * 0.03; let x = hash(i + 0.5), y = hash(i * 7.7 + 0.5);
      if (kind === 0) { x += t * sp * 0.6 + 0.02 * Math.sin(t + i); y -= t * sp * 0.25; } else if (kind === 1) { x += 0.03 * Math.sin(t * 0.8 + i); y += t * sp * 1.4; }
      x -= Math.floor(x); y -= Math.floor(y);
      const r = kind < 2 ? 0.0028 + hash(i * 5.3) * 0.004 : 0.0018 + hash(i * 5.3) * 0.0025, tw = kind === 2 ? Math.pow(0.5 + 0.5 * Math.sin(t * (1.5 + hash(i) * 3) + i), 3) : 0.6 + 0.4 * Math.sin(t * 2 + i);
      A.set([x, y, r * H * (kind === 1 ? 2.8 : 6), tw], i * 4); }
    gl.useProgram(P2); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferData(gl.ARRAY_BUFFER, A, gl.DYNAMIC_DRAW); const L2 = gl.getAttribLocation(P2, "a"); gl.enableVertexAttribArray(L2); gl.vertexAttribPointer(L2, 4, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.d); gl.uniform1i(U(P2, "dp"), 1);
    gl.uniform2f(U(P2, "cen"), cx, cy); gl.uniform1f(U(P2, "zm"), zm); gl.uniform1f(U(P2, "kind"), kind); gl.uniform1f(U(P2, "layer"), C.dz ?? (kind === 2 ? 0.3 : 0.38));
    gl.drawArrays(gl.POINTS, 0, N); gl.disableVertexAttribArray(L2); gl.disable(gl.BLEND); }
  return cv; }
window.GLIVE = { draw, ready, CFG, off: new URLSearchParams(location.search).get("live") === "0" };
})();

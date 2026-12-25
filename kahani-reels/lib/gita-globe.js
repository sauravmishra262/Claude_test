// A 3D Earth for the first map moment of the Gita video (owner: "show it as a globe first, then India's map").
// GGLOBE.draw(lon0, lat0, R, t) renders the globe (orthographic, centred on lon0/lat0, radius R in 1920-px units) with stars,
// sunlight, a blue atmosphere rim and a warm glow on India into an offscreen 1920x1080 canvas and returns it.
// GGLOBE.proj(lon, lat, lon0, lat0, R) -> [x, y, visible] in 1920-px units. Texture: assets/gita/globe/earth.jpg (equirectangular).
(() => {
const W = 1920, H = 1080, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
const gl = cv.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
const FS = `precision highp float; varying vec2 v; uniform sampler2D tx; uniform vec2 rs; uniform float R, lon0, lat0, t;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 px = (v - 0.5) * rs; vec2 q = px / R; float d2 = dot(q, q); vec3 col = vec3(0.02, 0.015, 0.05);
  vec2 g = floor(v * rs / 2.0); float st = step(0.996, hash(g)); col += st * vec3(0.9, 0.9, 1.0) * (0.5 + 0.5 * sin(t * 2.0 + hash(g + 3.0) * 30.0));
  float rd = sqrt(d2);
  if (d2 < 1.0) {
    float z = sqrt(1.0 - d2); vec3 p = vec3(q.x, q.y, z);
    float cl = cos(lat0), sl = sin(lat0); vec3 r = vec3(p.x, p.y * cl + p.z * sl, -p.y * sl + p.z * cl);
    float lat = asin(clamp(r.y, -1.0, 1.0)), lon = lon0 + atan(r.x, r.z);
    vec2 uv = vec2(fract(lon / 6.2831853 + 0.5), 0.5 - lat / 3.14159265);
    vec3 c = texture2D(tx, uv).rgb; c = pow(c, vec3(0.9)) * 1.15;
    // warm glow on India
    vec2 dI = vec2((lon - 1.3614) * cos(lat), lat - 0.384); c += vec3(1.0, 0.7, 0.3) * 0.22 * exp(-dot(dI, dI) / 0.03);
    vec3 L = normalize(vec3(-0.5, 0.45, 0.75)); float lam = max(0.0, dot(p, L)); c *= 0.35 + 0.85 * lam;
    c += vec3(0.35, 0.6, 1.0) * pow(1.0 - z, 3.0) * 0.8;
    col = c;
  } else { float a = exp(-(rd - 1.0) * 14.0); col += vec3(0.3, 0.55, 1.0) * a * 0.9; }
  gl_FragColor = vec4(col, 1.0); }`;
function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; }
const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
const U = n => gl.getUniformLocation(pr, n); let tex = null;
const ready = new Promise(r => { const im = new Image(); im.onload = () => { tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); r(); }; im.onerror = () => r(); im.src = "assets/gita/globe/earth.jpg"; });
const RAD = Math.PI / 180;
function draw(lon0, lat0, R, t) { if (!tex) return null; gl.viewport(0, 0, W, H); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, buf); const L = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(L); gl.vertexAttribPointer(L, 2, gl.FLOAT, false, 0, 0);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U("tx"), 0); gl.uniform2f(U("rs"), W, H); gl.uniform1f(U("R"), R); gl.uniform1f(U("lon0"), lon0 * RAD); gl.uniform1f(U("lat0"), lat0 * RAD); gl.uniform1f(U("t"), t);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return cv; }
function proj(lon, lat, lon0, lat0, R) { const la = lat * RAD, lo = (lon - lon0) * RAD, c0 = Math.cos(lat0 * RAD), s0 = Math.sin(lat0 * RAD);
  const x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo); const yy = y * c0 - z * s0, zz = y * s0 + z * c0;
  return [W / 2 + x * R, H / 2 - yy * R, zz > 0]; }
window.GGLOBE = { draw, proj, ready };
})();

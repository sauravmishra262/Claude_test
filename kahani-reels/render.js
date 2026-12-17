// Renders a kahani reel HTML page to a 1080x1920 MP4.
// Usage: node render.js <reel.html> <out.mp4> [--fps 30] [--audio music.wav] [--stills 2,10,20] [--safe] [--query vo=1]
//        [--size 960x540] (page size in CSS px; the video is twice that) [--from 0 --to 120] (render one piece, video only)
// Pages are served over a local HTTP server (so ES modules such as three.js load), and
// WebGL runs through SwiftShader, so 3D reels render without a GPU.
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");
const http = require("http");

const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".ttf": "font/ttf", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json", ".glb": "model/gltf-binary", ".wav": "audio/wav" };
function serve(root) {
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(ok => server.listen(0, "127.0.0.1", () => ok(server)));
}

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
const [htmlFile, outFile] = args;
const fps = Number(opt("--fps", 30));
const audio = opt("--audio");
const stills = opt("--stills");
const safe = args.includes("--safe");   // draw the Instagram UI zones on top (for checking only)
const query = opt("--query");           // extra page query, e.g. vo=1 (the voiceover timing)
const [W, H] = opt("--size", "540x960").split("x").map(Number);
const from = opt("--from"), to = opt("--to");

(async () => {
  const root = path.dirname(path.resolve(htmlFile));
  const server = await serve(root);
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  page.on("pageerror", e => console.error("page error:", e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/${path.basename(htmlFile)}?render=1${safe ? "&safe=1" : ""}${query ? "&" + query : ""}`);
  await page.waitForFunction(() => typeof window.render === "function");
  await page.evaluate(async () => { await document.fonts.ready; if (window.READY) await window.READY; });
  await page.addStyleTag({ content: "body{min-height:0!important;display:block!important}" });
  const stage = await page.$("#stage");
  const duration = await page.evaluate(() => window.DURATION);

  if (stills) {
    for (const t of stills.split(",").map(Number)) {
      await page.evaluate(t => window.render(t), t);
      await stage.screenshot({ path: `${outFile}-${t}.png` });
    }
    await browser.close();
    server.close();
    return;
  }

  if (from !== undefined) {               // one piece: frames go straight into ffmpeg (no frames on disk)
    const { spawn } = require("child_process");
    const f0 = Math.round(Number(from) * fps), f1 = Math.min(Math.round(Number(to) * fps), Math.round(duration * fps));
    const enc = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "medium", "-crf", "20", outFile], { stdio: ["pipe", "inherit", "inherit"] });
    for (let f = f0; f < f1; f++) {
      await page.evaluate(t => window.render(t), f / fps);
      const buf = await stage.screenshot({ type: "jpeg", quality: 92 });
      if (!enc.stdin.write(buf)) await new Promise(ok => enc.stdin.once("drain", ok));
      if ((f - f0) % 300 === 0) process.stdout.write(`frame ${f - f0}/${f1 - f0}\n`);
    }
    enc.stdin.end(); await new Promise(ok => enc.on("close", ok));
    await browser.close(); server.close();
    console.log("wrote", outFile); return;
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "reel-"));
  const total = Math.round(duration * fps);
  for (let f = 0; f < total; f++) {
    await page.evaluate(t => window.render(t), f / fps);
    await stage.screenshot({ path: path.join(dir, `f${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
    if (f % 60 === 0) process.stdout.write(`frame ${f}/${total}\n`);
  }
  await browser.close();
  server.close();

  const ff = ["-y", "-framerate", String(fps), "-i", path.join(dir, "f%05d.jpg")];
  if (audio) ff.push("-i", audio);
  ff.push("-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "medium", "-crf", "20", "-movflags", "+faststart");
  if (audio) ff.push("-c:a", "aac", "-b:a", "160k", "-shortest");
  ff.push(outFile);
  execFileSync("ffmpeg", ff, { stdio: "inherit" });
  fs.rmSync(dir, { recursive: true, force: true });
  console.log("wrote", outFile);
})();

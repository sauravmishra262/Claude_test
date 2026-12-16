// Renders a kahani reel HTML page to a 1080x1920 MP4.
// Usage: node render.js <reel.html> <out.mp4> [--fps 30] [--audio music.wav] [--stills 2,10,20]
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
const [htmlFile, outFile] = args;
const fps = Number(opt("--fps", 30));
const audio = opt("--audio");
const stills = opt("--stills");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
  await page.goto("file://" + path.resolve(htmlFile) + "?render=1");
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: "body{min-height:0!important;display:block!important}" });
  const stage = await page.$("#stage");
  const duration = await page.evaluate(() => window.DURATION);

  if (stills) {
    for (const t of stills.split(",").map(Number)) {
      await page.evaluate(t => window.render(t), t);
      await stage.screenshot({ path: `${outFile}-${t}.png` });
    }
    await browser.close();
    return;
  }

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "reel-"));
  const total = Math.round(duration * fps);
  for (let f = 0; f < total; f++) {
    await page.evaluate(t => window.render(t), f / fps);
    await stage.screenshot({ path: path.join(dir, `f${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
    if (f % 60 === 0) process.stdout.write(`frame ${f}/${total}\n`);
  }
  await browser.close();

  const ff = ["-y", "-framerate", String(fps), "-i", path.join(dir, "f%05d.jpg")];
  if (audio) ff.push("-i", audio);
  ff.push("-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "medium", "-crf", "20", "-movflags", "+faststart");
  if (audio) ff.push("-c:a", "aac", "-b:a", "160k", "-shortest");
  ff.push(outFile);
  execFileSync("ffmpeg", ff, { stdio: "inherit" });
  fs.rmSync(dir, { recursive: true, force: true });
  console.log("wrote", outFile);
})();

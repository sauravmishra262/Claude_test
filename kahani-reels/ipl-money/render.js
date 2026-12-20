// Renders reel.html frame-by-frame with headless Chromium and pipes to ffmpeg.
//   node render.js                      -> out/video_noaudio.mp4
//   node render.js preview 1.0 3.5 ...  -> out/preview_<t>.png (with safe-zone overlay)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

(async () => {
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR', e));
  await page.goto('file://' + path.join(__dirname, 'reel.html') + '?capture');
  await page.evaluate(async () => { await document.fonts.load('900 60px Inter'); await document.fonts.load('700 60px Inter'); await document.fonts.ready; });
  const canvas = await page.$('canvas');

  if (process.argv[2] === 'preview') {
    await page.evaluate(() => window.setSafe(true));
    for (const t of process.argv.slice(3)) {
      await page.evaluate(t => window.render(t), parseFloat(t));
      await canvas.screenshot({ path: path.join(out, `preview_${t}.png`) });
    }
    await browser.close();
    return;
  }

  const FPS = 30;
  const N = Math.round(FPS * (await page.evaluate(() => window.DURATION)));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', path.join(out, 'video_noaudio.mp4')],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) {
    await page.evaluate(t => window.render(t), i / FPS);
    const buf = await canvas.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${N}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('done');
})();

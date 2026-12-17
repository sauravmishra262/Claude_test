// Renders reel4.html (character version) frame-by-frame -> out/v4_video_noaudio.mp4
//   node render2.js                    full render (uses out/vo/timeline.json for timing)
//   node render2.js preview 1.0 3.5    stills with the Instagram safe-zone overlay
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
(async () => {
  const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR', e)); page.on('console', m => console.log('console:', m.text()));
  await page.goto('file://' + path.join(__dirname, 'reel4.html') + '?capture');
  await page.evaluate(async () => { await document.fonts.load('800 60px Baloo'); await document.fonts.load('800 60px Baloo', '₹'); await document.fonts.ready; });
  const tl = path.join(out, process.env.VO || 'vo', 'timeline.json');
  if (fs.existsSync(tl)) await page.evaluate(v => window.setVO(v), JSON.parse(fs.readFileSync(tl, 'utf8')));
  const canvas = await page.$('canvas');
  if (process.argv[2] === 'preview') {
    await page.evaluate(() => window.setSafe(true));
    for (const t of process.argv.slice(3)) { await page.evaluate(t => window.render(t), parseFloat(t)); await canvas.screenshot({ path: path.join(out, `p4_${t}.png`) }); }
    await browser.close(); return;
  }
  const FPS = 30, N = Math.round(FPS * await page.evaluate(() => window.DURATION()));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', path.join(out, (process.env.TAG || 'v4') + '_video_noaudio.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) {
    await page.evaluate(t => window.render(t), i / FPS);
    const buf = await canvas.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.log(`frame ${i}/${N}`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close(); console.log('done', N);
})();

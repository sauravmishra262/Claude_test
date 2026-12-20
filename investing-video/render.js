// Usage: node render.js preview t1 t2 ...   -> PNG stills   (env HTML=file.html picks the page, default video.html)
//        audio may be '-' for a silent video; env D = timeline length in seconds (default 27)
//        node render.js video audio.wav out.mp4   (env TS stretches time: 32/27 for the 32s main cut, 30/27 for the voiceover cuts)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
(async () => {
  const [mode, ...args] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: +(process.env.VW || 1080), height: +(process.env.VH || 1920) } });
  await page.goto('file://' + path.resolve(__dirname, process.env.HTML || 'video.html'));
  if (process.env.BROLL_WIN) await page.evaluate(w => { window.BROLL = JSON.parse(w); }, process.env.BROLL_WIN);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => !window.HOST || (window.HOST.complete && window.HOST.naturalWidth > 0));
  const grab = async (t, fmt) => {
    const d = await page.evaluate(([t, fmt]) => { render(t); return document.getElementById('c').toDataURL(fmt, 0.95); }, [t, fmt]);
    return Buffer.from(d.split(',')[1], 'base64');
  };
  if (mode === 'preview') {
    const fs = require('fs'); const out = process.env.OUT || '.';
    for (const t of args) fs.writeFileSync(path.join(out, `frame_${t}.png`), await grab(+t, 'image/png'));
  } else {
    const [audio, out] = args, FPS = 30, TS = +(process.env.TS || 1), N = Math.round(+(process.env.D || 27) * TS * FPS);
    // env BROLL = a footage track (same length, 1080x1920): frames go out as PNG with alpha and are laid over it
    const BR = process.env.BROLL, fmt = BR ? 'image/png' : 'image/jpeg';
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', ...(BR ? ['-i', BR] : []), '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', BR ? 'png' : 'mjpeg', '-i', '-',
      ...(audio === '-' ? [] : ['-i', audio]), ...(BR ? ['-filter_complex', '[0:v][1:v]overlay=0:0:shortest=1[v]', '-map', '[v]', ...(audio === '-' ? [] : ['-map', '2:a'])] : []), '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p',
      ...(audio === '-' ? ['-an'] : ['-c:a', 'aac', '-b:a', '192k', '-shortest']), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = 0; f < N; f++) {
      if (!ff.stdin.write(await grab(f / FPS / TS, fmt))) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 90 === 0) console.log('frame', f, '/', N);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})();

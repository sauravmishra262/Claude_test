const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
 for (const n of process.argv.slice(2)) { await p.goto('file://' + path.resolve(__dirname, n + '.html')); await p.evaluate(async () => { await document.fonts.load('800 40px B'); await document.fonts.ready; }); await p.waitForTimeout(300); await p.screenshot({ path: path.resolve(__dirname, 'out-' + n + '.png') }); }
 await b.close(); })();

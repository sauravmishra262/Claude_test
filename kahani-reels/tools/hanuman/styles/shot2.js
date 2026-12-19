const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
 for (const s of ['flat', 'paper', 'neon', 'folk']) { await p.goto('file://' + __dirname + '/styles.html?s=' + s); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); await (await p.$('#s')).screenshot({ path: __dirname + '/st-' + s + '.png' }); }
 await b.close(); })();

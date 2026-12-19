const { chromium } = require("playwright");
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [f, o] of [["cb.html", "/home/user/Claude_test/kahani-reels/out/thumbnails/myth-barbarika-cover.png"], ["ck.html", "/home/user/Claude_test/kahani-reels/out/thumbnails/myth-kacha-cover.png"]]) {
    await p.goto("file://" + process.cwd() + "/" + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); await (await p.$("#c")).screenshot({ path: o }); }
  await b.close(); })();

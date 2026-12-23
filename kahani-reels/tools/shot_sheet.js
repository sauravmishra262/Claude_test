// Contact sheets of a long page: one still per shot (at a fraction into each shot), for checking faces, text and framing.
// node tools/shot_sheet.js <page.html> <outdir> [--size 960x540] [--frac 0.6] [--from i] [--to j] [--per 20] [--query k=v]
// Needs the page to expose window.SHOTS = [[startTime, ...], ...] and window.DURATION. Writes <outdir>/sheet-N.jpg (5 columns, labelled).
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path"), http = require("http"); const { execFileSync } = require("child_process");
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const [page, out] = args, [W, H] = opt("--size", "960x540").split("x").map(Number), frac = Number(opt("--frac", 0.6)), per = Number(opt("--per", 20));
const MIME = { ".html": "text/html", ".js": "text/javascript", ".ttf": "font/ttf", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json" };
(async () => { const root = path.dirname(path.resolve(page)); fs.mkdirSync(out, { recursive: true });
  const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": MIME[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, "127.0.0.1", ok));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }); p.on("pageerror", e => console.error("page error:", e.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/${path.basename(page)}?render=1${opt("--query", "") ? "&" + opt("--query", "") : ""}`); await p.waitForFunction(() => typeof window.render === "function"); await p.evaluate(async () => { await document.fonts.ready; if (window.READY) await window.READY; });
  const shots = await p.evaluate(() => window.SHOTS.map(s => s[0])), dur = await p.evaluate(() => window.DURATION), st = await p.$("#stage");
  const a = Number(opt("--from", 0)), z = Math.min(shots.length - 1, Number(opt("--to", shots.length - 1))), files = [];
  for (let i = a; i <= z; i++) { const t = shots[i] + ((shots[i + 1] || dur) - shots[i]) * frac, f = path.join(out, `s${String(i).padStart(3, "0")}.jpg`); await p.evaluate(t => window.render(t), t); await st.screenshot({ path: f, type: "jpeg", quality: 80 }); files.push([f, i, t]); }
  await b.close(); srv.close();
  fs.writeFileSync(path.join(out, "list.json"), JSON.stringify(files));
  execFileSync("python3", ["-c", `
import json,sys
from PIL import Image,ImageDraw
L=json.load(open(sys.argv[1]));per=int(sys.argv[2]);out=sys.argv[3]
for s in range(0,len(L),per):
  ch=L[s:s+per];cols=5;w,h=384,216;S=Image.new('RGB',(cols*w,((len(ch)+cols-1)//cols)*h));d=ImageDraw.Draw(S)
  for k,(f,i,t) in enumerate(ch):
    x,y=(k%cols)*w,(k//cols)*h;S.paste(Image.open(f).resize((w,h)),(x,y));d.rectangle([x,y,x+92,y+16],fill='black');d.text((x+3,y+2),'#%d %.1fs'%(i,t),fill='yellow')
  S.save(out+'/sheet-%d.jpg'%(s//per),quality=85)
`, path.join(out, "list.json"), String(per), out]);
  console.log("shots", shots.length, "sheets in", out); })();

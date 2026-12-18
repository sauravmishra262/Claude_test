import json, sys, time, os, re, urllib.parse, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cs
UA = {"User-Agent": "kahani-reels-asset-finder/1.0 (https://github.com/sauravmishra262)"}
OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
titles = [l.strip() for l in open(sys.argv[1]) if l.strip() and not l.startswith("#")]
man_p = os.path.join(OUT, "manifest.json")
man = json.load(open(man_p)) if os.path.exists(man_p) else {}
def strip(h): return re.sub(r"<[^>]+>", "", h or "").strip()
for i in range(0, len(titles), 20):
    batch = [t if t.startswith("File:") else "File:" + t for t in titles[i:i+20]]
    batch = [b for b in batch if b not in man]
    if not batch: continue
    r = cs.q({"action": "query", "titles": "|".join(batch), "prop": "imageinfo|videoinfo", "iiprop": "url|size|extmetadata|mime",
              "iiurlwidth": 1920, "viprop": "derivatives", "redirects": 1})
    for p in r["query"]["pages"].values():
        if "imageinfo" not in p: print("MISSING", p.get("title")); continue
        ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
        mime = ii.get("mime", "")
        if mime.startswith("video"):
            ders = (p.get("videoinfo") or [{}])[0].get("derivatives", [])
            ders = [d for d in ders if d.get("type", "").startswith("video/webm") and d.get("height")]
            pick = sorted(ders, key=lambda d: abs(d["height"] - 1080))
            url = pick[0]["src"] if pick else ii["url"]; ext = "webm"
        else:
            url = (ii.get("thumburl") or ii["url"]).replace("//thumb.wikimedia.org/", "//upload.wikimedia.org/").split("?")[0]; ext = "png" if url.lower().endswith(".png") else "jpg"
            if "/thumb/" not in url:
                sw = max([w for w in (250, 330, 500, 960, 1280) if w < ii["width"]] or [0])
                if sw:
                    o = ii["url"].split("?")[0]; base = o.split("/wikipedia/commons/")[1]; name = base.rsplit("/", 1)[1]
                    url = "https://upload.wikimedia.org/wikipedia/commons/thumb/" + base + f"/{sw}px-" + name
                    if name.lower().endswith((".tif", ".tiff", ".pdf")): url += ".jpg"
        idx = len(man) + 100; fn = f"a{idx:03d}.{ext}"
        man[p["title"]] = {"file": fn, "w": ii["width"], "h": ii["height"], "mime": mime,
            "license": md.get("LicenseShortName", {}).get("value", "?"), "artist": strip(md.get("Artist", {}).get("value")),
            "credit": strip(md.get("Credit", {}).get("value"))[:200], "page": ii.get("descriptionurl"), "src": url}
        for k in range(4):
            try:
                data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=300).read(); break
            except Exception as e:
                print("retry", fn, e); time.sleep(60); data = None
        if data: open(os.path.join(OUT, fn), "wb").write(data); print(fn, len(data) // 1024, "KB", p["title"][:70])
        else: man.pop(p["title"]); print("FAILED", p["title"])
        json.dump(man, open(man_p, "w"), ensure_ascii=False, indent=1)
        time.sleep(6)
    time.sleep(2)

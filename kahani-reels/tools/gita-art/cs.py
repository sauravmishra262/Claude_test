import json, sys, urllib.parse, urllib.request, urllib.error
def q(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({**params, "format": "json"})
    req = urllib.request.Request(url, headers={"User-Agent": "kahani-reels-asset-finder/1.0 (https://github.com/sauravmishra262)"})
    import time
    for k in range(6):
        try: return json.load(urllib.request.urlopen(req, timeout=30))
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(int(e.headers.get("Retry-After") or 0) or 10 * (k + 1))
    raise SystemExit("rate limited")
def search(term, n=20, mime=None):
    r = q({"action": "query", "generator": "search", "gsrsearch": term + (f" filemime:{mime}" if mime else ""), "gsrnamespace": 6, "gsrlimit": n,
           "prop": "imageinfo", "iiprop": "url|size|extmetadata|mime", "iiurlwidth": 1920})
    out = []
    for p in (r.get("query", {}).get("pages", {}) or {}).values():
        ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
        lic = md.get("LicenseShortName", {}).get("value", "?")
        out.append((p["title"], ii["width"], ii["height"], lic, ii.get("mime"), ii.get("thumburl") or ii["url"], ii["url"]))
    return out
if __name__ == "__main__":
    mime = sys.argv[2] if len(sys.argv) > 2 else None
    for t in search(sys.argv[1], 25, mime):
        print(f"{t[1]}x{t[2]} | {t[3][:22]:22} | {t[4]} | {t[0][:90]}")

def cat(name, n=60, typ="file"):
    r = q({"action": "query", "generator": "categorymembers", "gcmtitle": "Category:" + name, "gcmtype": typ, "gcmlimit": n,
           "prop": "imageinfo", "iiprop": "url|size|extmetadata|mime", "iiurlwidth": 1920})
    if "error" in r: return [("ERR " + r["error"]["code"], 0, 0, "", "", "", "")]
    out = []
    for p in (r.get("query", {}).get("pages", {}) or {}).values():
        if "imageinfo" not in p: out.append((p["title"], 0, 0, "", "", "", "")); continue
        ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
        out.append((p["title"], ii["width"], ii["height"], md.get("LicenseShortName", {}).get("value", "?"), ii.get("mime"), ii.get("thumburl") or ii["url"], ii["url"]))
    return out
def subcats(name):
    r = q({"action": "query", "list": "categorymembers", "cmtitle": "Category:" + name, "cmtype": "subcat", "cmlimit": 50})
    return [c["title"] for c in r.get("query", {}).get("categorymembers", [])]

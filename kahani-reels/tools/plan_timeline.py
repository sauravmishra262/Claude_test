#!/usr/bin/env python3
"""Provisional timeline from a script before the voice exists.
Usage: plan_timeline.py <lines.txt> <out-timeline.json> <dur1> <dur2> ...
Each line of lines.txt is one paragraph; give one duration (s) per line. Words are spread by length,
sub-lines split at … , ? ! । and . Same JSON shape as long_timeline.py, so the page works unchanged."""
import json, re, sys
lines = [l.strip() for l in open(sys.argv[1], encoding="utf-8") if l.strip()]
durs = [float(x) for x in sys.argv[3:]]
assert len(durs) == len(lines), (len(durs), len(lines))
t, paras = 0.0, []
for li, (text, d) in enumerate(zip(lines, durs)):
    parts = [p.strip() for p in re.split(r"(?<=[…,?!।.:])\s+", text) if p.strip()]
    wts = [sum(len(w) + 2 for w in p.split()) for p in parts]; tot = sum(wts)
    s0, subs = t + 0.15, []
    span = d - 0.45
    for p, w in zip(parts, wts):
        sd = span * w / tot; words = p.split(); ww = [len(x) + 2 for x in words]; acc, times = 0, []
        for x in ww: times.append(round(s0 + sd * acc / sum(ww), 3)); acc += x
        subs.append({"text": p, "start": round(s0, 3), "end": round(s0 + sd - 0.08, 3), "words": times}); s0 += sd
    paras.append({"part": 1, "start": round(t, 3), "end": round(t + d, 3), "text": text, "subs": subs}); t += d
json.dump({"duration": round(t, 2), "paras": paras}, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("duration", round(t, 2))

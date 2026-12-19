"""Build an English SRT from the Hindi SRT plus a sentence-by-sentence English translation.

Usage: python3 tools/build_en_srt.py voiceover/gita-10min-v2/gita-10min.srt voiceover/gita-10min-v2/gita-10min-en-sentences.txt out.srt

The Hindi cues are grouped into sentences (ending in । ? ! …); the translation file has one English line per
sentence, in order. Each English sentence takes the time span of its Hindi cues; long sentences are split into
balanced chunks of at most two ~42-character lines, with time shared by text length.
"""
import math, re, sys
hi, en_file, out_file = sys.argv[1:4]
def ts(s): h, m, r = s.split(':'); sec, ms = r.split(','); return int(h) * 3600 + int(m) * 60 + int(sec) + int(ms) / 1000
def fmt(t): ms = int(round(t * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
cues = []
for b in open(hi, encoding='utf-8').read().strip().split('\n\n'):
    l = b.split('\n'); a, c = l[1].split(' --> '); cues.append((ts(a), ts(c), ' '.join(l[2:])))
groups, cur = [], []
for cu in cues:
    cur.append(cu)
    if re.search(r'[।?!]["”]?$|\.\.\.$|…$', cu[2].strip()): groups.append(cur); cur = []
if cur: groups.append(cur)
E = [l.strip() for l in open(en_file, encoding='utf-8') if l.strip()]
assert len(E) == len(groups), f"{len(E)} English lines for {len(groups)} Hindi sentences"
def wrap2(t):
    if len(t) <= 42: return t
    w = t.split(); best = None
    for i in range(1, len(w)):
        a, b = ' '.join(w[:i]), ' '.join(w[i:]); s = max(len(a), len(b))
        if best is None or s < best[0]: best = (s, a + '\n' + b)
    return best[1]
def split_balanced(t, n):
    out, cur, target = [], [], len(t) / n
    for x in t.split():
        cur.append(x)
        if len(' '.join(cur)) >= target and len(out) < n - 1: out.append(' '.join(cur)); cur = []
    if cur: out.append(' '.join(cur))
    return out
res = []
for g, en in zip(groups, E):
    a, b = g[0][0], g[-1][1]; n = max(1, math.ceil(len(en) / 80))
    chunks = split_balanced(en, n) if n > 1 else [en]
    tot = sum(len(c) for c in chunks); t = a
    for c in chunks:
        d = (b - a) * len(c) / tot; res.append([t, t + d, wrap2(c)]); t += d
for i in range(len(res) - 1):
    nxt = res[i + 1][0]; res[i][1] = min(max(res[i][1], min(res[i][0] + 1.2, nxt)), nxt)
res[-1][1] = max(res[-1][1], res[-1][0] + 1.5)
open(out_file, 'w', encoding='utf-8').write('\n'.join(f"{i+1}\n{fmt(a)} --> {fmt(b)}\n{t}\n" for i, (a, b, t) in enumerate(res)))
print(len(res), 'cues')

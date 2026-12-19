"""Align a one-file reel voiceover to its script lines.

python3 tools/align/reel_align.py <voice.wav> <lines.txt> <out align.json>
lines.txt: one spoken line per row, in order. Each line is matched to the pauses in the voice
(same method as dp.py), and align.json is written in the format tools/long_timeline.py reads.
"""
import json, re, subprocess, sys
wav, lines_path, out = sys.argv[1:4]
paras = [l.strip() for l in open(lines_path) if l.strip()]
err = subprocess.run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "silencedetect=noise=-35dB:d=0.25", "-f", "null", "-"], capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
se = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err); dur = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
sil = list(zip(ss, se))
def weight(t): return len(re.sub(r"[\s—…।?!,\"'.]", "", t)) + 6 * len(re.findall(r"[।?!…—,.]", t))
lead = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
tail = sil[-1][0] if sil and sil[-1][1] > dur - 0.05 else dur
cand = [(a, b) for a, b in sil if a > lead + 0.3 and b < tail - 0.3]
W = [weight(p) for p in paras]; rate = (tail - lead) / sum(W); N, S = len(paras), len(cand)
pos_end = [lead] + [a for a, b in cand] + [tail]; pos_start = [lead] + [b for a, b in cand] + [tail]
sl = [0] + [b - a for a, b in cand] + [0]
INF = 1e18; best = [[INF] * (S + 2) for _ in range(N + 1)]; prev = [[-1] * (S + 2) for _ in range(N + 1)]; best[0][0] = 0
for n in range(1, N + 1):
    for j in range(1, S + 2):
        if (j == S + 1) != (n == N): continue
        for i in range(0, j):
            if best[n - 1][i] >= INF: continue
            d = pos_end[j] - pos_start[i]; pred = W[n - 1] * rate
            c = best[n - 1][i] + ((d - pred) / (0.25 * pred + 1.0)) ** 2 - (2.0 * sl[j] if j <= S else 0)
            if c < best[n][j]: best[n][j] = c; prev[n][j] = i
j, path = S + 1, []
for n in range(N, 0, -1): path.append(j); j = prev[n][j]
path = [0] + path[::-1]
spans = []
for n in range(N):
    s0, s1 = pos_start[path[n]], pos_end[path[n + 1]]; spans.append([round(s0, 2), round(s1, 2)])
    print(n, spans[-1], "len", round(s1 - s0, 1), "pred", round(W[n] * rate, 1), paras[n][:40])
json.dump([{"part": 1, "file": wav, "dur": round(dur, 2), "paras": [{"span": s, "text": t} for s, t in zip(spans, paras)]}], open(out, "w"), ensure_ascii=False, indent=1)

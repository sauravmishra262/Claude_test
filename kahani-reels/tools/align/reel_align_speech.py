# Align a one-file reel voice to its script lines by speaking time (pauses excluded); softer pauses (-28 dB, 0.15 s) as cut points.
# python3 tools/align/reel_align_speech.py <voice.wav> <lines.txt> <align.json>   (more reliable than reel_align.py for dramatic reads with many pauses)
import json, re, subprocess, sys
wav, lines_path, out = sys.argv[1:4]
paras = [l.strip() for l in open(lines_path) if l.strip()]
err = subprocess.run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "silencedetect=noise=-28dB:d=0.15", "-f", "null", "-"], capture_output=True, text=True).stderr
sil = list(zip([float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)], [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]))
m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err); dur = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
lead = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
tail = sil[-1][0] if sil and sil[-1][1] > dur - 0.05 else dur
cand = [(a, b) for a, b in sil if a > lead + 0.3 and b < tail - 0.3]
def speech(a, b): return (b - a) - sum(max(0, min(b, y) - max(a, x)) for x, y in cand)
W = [len(re.sub(r"[\s—…।?!,\"'.:-]", "", p)) for p in paras]
pe = [lead] + [a for a, b in cand] + [tail]; ps = [lead] + [b for a, b in cand] + [tail]; sl = [0] + [b - a for a, b in cand] + [0]
rate = speech(lead, tail) / sum(W); N, S = len(paras), len(cand); INF = 1e18
best = [[INF] * (S + 2) for _ in range(N + 1)]; prev = [[-1] * (S + 2) for _ in range(N + 1)]; best[0][0] = 0
for n in range(1, N + 1):
    for j in range(1, S + 2):
        if (j == S + 1) != (n == N): continue
        for i in range(j):
            if best[n - 1][i] >= INF: continue
            d = speech(ps[i], pe[j]); pred = W[n - 1] * rate
            c = best[n - 1][i] + ((d - pred) / (0.15 * pred + 0.3)) ** 2 - (6.0 * sl[j] if j <= S else 0)
            if c < best[n][j]: best[n][j] = c; prev[n][j] = i
j, path = S + 1, []
for n in range(N, 0, -1): path.append(j); j = prev[n][j]
path = [0] + path[::-1]; spans = []
for n in range(N):
    a, b = ps[path[n]], pe[path[n + 1]]; spans.append([round(a, 2), round(b, 2)])
    print(n, spans[-1], "speech", round(speech(a, b), 1), "pred", round(W[n] * rate, 1), paras[n][:34])
json.dump([{"part": 1, "file": wav, "dur": round(dur, 2), "paras": [{"span": s, "text": t} for s, t in zip(spans, paras)]}], open(out, "w"), ensure_ascii=False, indent=1)

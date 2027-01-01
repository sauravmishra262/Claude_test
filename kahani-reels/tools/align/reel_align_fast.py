# Same as reel_align_speech.py (lines matched to pauses by speaking time) but fast enough for a 9-minute, 100+ line voice:
# speech time between cut points comes from prefix sums, and a line may span at most 14 pauses.
# python3 tools/align/reel_align_fast.py <voice.wav> <lines.txt> <align.json>
import json, re, subprocess, sys
wav, lines_path, out = sys.argv[1:4]
paras = [l.strip() for l in open(lines_path) if l.strip()]
err = subprocess.run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "silencedetect=noise=-28dB:d=0.15", "-f", "null", "-"], capture_output=True, text=True).stderr
sil = list(zip([float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)], [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]))
m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err); dur = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
lead = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
tail = sil[-1][0] if sil and sil[-1][1] > dur - 0.05 else dur
cand = [(a, b) for a, b in sil if a > lead + 0.3 and b < tail - 0.3]
W = [len(re.sub(r"[\s—…।?!,\"'.:-]", "", p)) for p in paras]
pe = [lead] + [a for a, b in cand] + [tail]; ps = [lead] + [b for a, b in cand] + [tail]; sl = [0] + [b - a for a, b in cand] + [0]
# speech between ps[i] and pe[j] = pe[j] - ps[i] - sum of the pauses strictly between them
cs = [0.0]; 
for k in range(1, len(sl)): cs.append(cs[-1] + sl[k])
def speech(i, j): return (pe[j] - ps[i]) - (cs[j - 1] - cs[i] if j - 1 > i else 0.0)
S = len(cand); rate = (tail - lead - sum(b - a for a, b in cand)) / sum(W); N = len(paras); INF = 1e18; MAXSPAN = 14
best = [[INF] * (S + 2) for _ in range(N + 1)]; prev = [[-1] * (S + 2) for _ in range(N + 1)]; best[0][0] = 0
for n in range(1, N + 1):
    for j in range(1, S + 2):
        if (j == S + 1) != (n == N): continue
        for i in range(max(0, j - MAXSPAN), j):
            if best[n - 1][i] >= INF: continue
            d = speech(i, j); pred = W[n - 1] * rate
            c = best[n - 1][i] + ((d - pred) / (0.15 * pred + 0.3)) ** 2 - (6.0 * sl[j] if j <= S else 0)
            if c < best[n][j]: best[n][j] = c; prev[n][j] = i
j, path = S + 1, []
for n in range(N, 0, -1): path.append(j); j = prev[n][j]
path = [0] + path[::-1]; spans = []
for n in range(N):
    i, j = path[n], path[n + 1]; spans.append([round(ps[i], 2), round(pe[j], 2)])
    print(n, spans[-1], "speech", round(speech(i, j), 1), "pred", round(W[n] * rate, 1), paras[n][:34])
json.dump([{"part": 1, "file": wav, "dur": round(dur, 2), "paras": [{"span": s, "text": t} for s, t in zip(spans, paras)]}], open(out, "w"), ensure_ascii=False, indent=1)

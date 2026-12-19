import json, re
G = json.load(open("/tmp/gita-gaps.json"))
def weight(t):  # rough spoken length: letters plus a pause per punctuation mark
    return len(re.sub(r"[\s—…।?!,\"']", "", t)) + 6 * len(re.findall(r"[।?!…—,]", t))
res = []
for k, P in enumerate(G, 1):
    sil, dur, paras = P["sil"], P["dur"], P["paras"]
    lead = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
    tail = sil[-1][0] if sil and sil[-1][1] > dur - 0.05 else dur
    cand = [(a, b) for a, b in sil if a > lead + 0.5 and b < tail - 0.5]
    W = [weight(p) for p in paras]; rate = (tail - lead) / sum(W)
    N, S = len(paras), len(cand)
    # nodes: 0 = start, 1..S = candidate silences, S+1 = end
    pos_end = [lead] + [a for a, b in cand] + [tail]      # where a paragraph ending here stops
    pos_start = [lead] + [b for a, b in cand] + [tail]    # where the next one starts
    sl = [0] + [b - a for a, b in cand] + [0]
    INF = 1e18
    best = [[INF] * (S + 2) for _ in range(N + 1)]; prev = [[-1] * (S + 2) for _ in range(N + 1)]
    best[0][0] = 0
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
        s0, s1 = pos_start[path[n]], pos_end[path[n + 1]]
        spans.append([round(s0, 2), round(s1, 2)])
        print(k, n + 1, spans[-1], "len", round(s1 - s0, 1), "pred", round(W[n] * rate, 1), "gap", round(sl[path[n + 1]], 2), paras[n][:30])
    res.append({"part": k, "file": P["file"], "dur": round(dur, 2), "paras": [{"span": s, "text": t} for s, t in zip(spans, paras)]})
json.dump(res, open("voiceover/gita-10min-v2/align.json", "w"), ensure_ascii=False, indent=1)

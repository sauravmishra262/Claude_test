#!/usr/bin/env python3
"""Stitch one recording per voice into a conversation.
python3 tools/mahabharata/assemble.py <dir> <name>
<dir> holds lines.json ([num, speaker, text] in script order), <SPEAKER>.wav and <SPEAKER>-align.json
(from tools/align/reel_align_speech.py, one span per line of that speaker). Writes <name>-voice.wav,
<name>-timeline.json (paras with speaker + word times) and <name>-env.json (30 fps loudness for lip-sync)."""
import json, re, sys, wave, numpy as np
d, name = sys.argv[1], sys.argv[2]
LINES = json.load(open(f"{d}/lines.json"))
SR = 24000
def load(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        if w.getnchannels() == 2: a = a.reshape(-1, 2).mean(1)
        assert w.getframerate() == SR
    return a
spk = sorted({s for _, s, _ in LINES}); audio = {s: load(f"{d}/{s}.wav") for s in spk}
spans = {s: [p["span"] for p in json.load(open(f"{d}/{s}-align.json"))[0]["paras"]] for s in spk}
used = {s: 0 for s in spk}
GAP_SAME, GAP_SWITCH = 0.35, 0.55
EXTRA = {1: 1.4}   # after line 1 (cold open) room for the "कुछ क्षण पहले" card
out, paras, t, prev = [np.zeros(int(0.3 * SR), np.float32)], [], 0.3, None
for n, s, text in LINES:
    a, b = spans[s][used[s]]; used[s] += 1
    seg = audio[s][int(a * SR):int(b * SR)].copy()
    # trim to the speech inside the span
    e = np.abs(seg); thr = 0.02; idx = np.where(e > thr)[0]
    if len(idx): seg = seg[max(0, idx[0] - int(0.05 * SR)):idx[-1] + int(0.12 * SR)]
    f = int(0.02 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    if prev is not None:
        g = (GAP_SAME if prev == s else GAP_SWITCH) + EXTRA.get(prev_n, 0)
        out.append(np.zeros(int(g * SR), np.float32)); t += g
    st = t; out.append(seg); t += len(seg) / SR
    words = text.split(); W = [max(1, len(re.sub(r"[\s—…।?!,\"'.:-]", "", w))) for w in words]
    # word times: spread over the line by letter count, pauses at … and । inside the line (from the audio) are ignored
    c = np.cumsum([0] + W) / sum(W); dur = t - st
    paras.append({"n": n, "speaker": s, "start": round(st, 3), "end": round(t, 3), "text": text,
                  "subs": [{"text": text, "start": round(st, 3), "end": round(t, 3), "words": [round(st + x * dur, 3) for x in c[:-1]]}]})
    prev, prev_n = s, n
for s in spk: assert used[s] == len(spans[s]), (s, used[s], len(spans[s]))
out.append(np.zeros(int(1.2 * SR), np.float32)); v = np.concatenate(out)
with wave.open(f"{d}/{name}-voice.wav", "w") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes())
hop = SR // 30; env = [float(np.sqrt(np.mean(v[i:i + hop] ** 2))) for i in range(0, len(v) - hop, hop)]
m = np.percentile([x for x in env if x > 0.005] or [1], 95); env = [round(min(1, x / m), 3) for x in env]
json.dump(env, open(f"{d}/{name}-env.json", "w"))
json.dump({"duration": round(len(v) / SR, 3), "paras": paras}, open(f"{d}/{name}-timeline.json", "w"), ensure_ascii=False, indent=1)
for p in paras: print(p["n"], p["speaker"][:4], p["start"], p["end"], p["text"][:30])

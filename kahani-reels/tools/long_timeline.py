"""Builds the timeline of a long voiceover video from aligned parts.

python3 tools/long_timeline.py voiceover/gita-10min/align.json out_dir name [gap_seconds]
Reads align.json (parts, each with paragraphs and their spans in that part's wav), joins the parts with a gap,
and writes: <name>-voice.wav (the joined voice), <name>-timeline.json (paragraphs with global times,
subtitle phrases with per-word times) and <name>.srt.
Word times follow the speech: pauses found by silencedetect are skipped when spreading the words.
"""
import json, re, subprocess, sys, wave
import numpy as np

align_path, out_dir, name = sys.argv[1:4]
GAP = float(sys.argv[4]) if len(sys.argv) > 4 else 0.8
parts = json.load(open(align_path))
SR = 24000

def read(f):
    with wave.open(f) as w:
        assert w.getframerate() == SR and w.getnchannels() == 1
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)

def speech_chunks(f, dur):
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "silencedetect=noise=-35dB:d=0.18", "-f", "null", "-"], capture_output=True, text=True).stderr
    ss = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    se = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)] + [dur]
    out, cur = [], 0.0
    for a, b in zip(ss, se):
        if a - cur > 0.04: out.append((cur, a))
        cur = b
    if dur - cur > 0.04: out.append((cur, dur))
    return out

def phrases(text):
    bits = [b.strip() for b in re.split(r"(?<=[।?!…,])\s+|\s+(?=—)", text) if b.strip()]
    out = []
    for b in bits:
        w = b.split()
        while len(w) > 9:
            k = len(w) // 2; out.append(" ".join(w[:k])); w = w[k:]
        out.append(" ".join(w))
    merged = []
    for b in out:                                    # glue tiny pieces to the one before
        if merged and len(b.split()) < 3 and len(merged[-1].split()) + len(b.split()) <= 10: merged[-1] += " " + b
        else: merged.append(b)
    return merged

audio, paras, offset = [], [], 0.0
for p in parts:
    a = read(p["file"]); dur = len(a) / SR
    chunks = speech_chunks(p["file"], dur)
    for para in p["paras"]:
        s0, s1 = para["span"]
        sp = [(max(a0, s0), min(a1, s1)) for a0, a1 in chunks if a1 > s0 and a0 < s1] or [(s0, s1)]   # quiet speech: spread evenly
        total = sum(b - a_ for a_, b in sp) or (s1 - s0)
        def at(frac):                                # fraction of the spoken time -> real time in the part
            need = frac * total
            for a_, b in sp:
                if need <= b - a_: return a_ + need
                need -= b - a_
            return s1
        words = para["text"].split()
        weights = [len(w) + 1 for w in words]; cum = np.cumsum([0] + weights) / sum(weights)
        wt = [(offset + at(cum[i]), offset + at(cum[i + 1])) for i in range(len(words))]
        subs, i = [], 0
        for ph in phrases(para["text"]):
            n = len(ph.split())
            subs.append({"text": ph, "start": round(wt[i][0], 3), "end": round(wt[i + n - 1][1], 3), "words": [round(x[0], 3) for x in wt[i:i + n]]})
            i += n
        paras.append({"part": p["part"], "start": round(offset + s0, 3), "end": round(offset + s1, 3), "text": para["text"], "subs": subs})
    # optional "pad": seconds of silence inserted just before a paragraph (room for a visual beat; makes the video longer)
    pads = sorted(((pp["span"][0], pp["pad"]) for pp in p["paras"] if pp.get("pad")), reverse=True)
    mine = [q for q in paras if q is not None][-len(p["paras"]):]
    for at, pad in pads:
        cut = int(max(0, at - 0.12) * SR); a = np.concatenate([a[:cut], np.zeros(int(pad * SR), dtype=np.int16), a[cut:]])
        for q in mine:
            if q["start"] >= offset + at - 0.01:
                q["start"] = round(q["start"] + pad, 3); q["end"] = round(q["end"] + pad, 3)
                for sb in q["subs"]: sb["start"] = round(sb["start"] + pad, 3); sb["end"] = round(sb["end"] + pad, 3); sb["words"] = [round(x + pad, 3) for x in sb["words"]]
    dur = len(a) / SR
    audio.append(a); audio.append(np.zeros(int(GAP * SR), dtype=np.int16)); offset += dur + GAP

TAIL = float(sys.argv[5]) if len(sys.argv) > 5 else 0.0   # silence after the last line (for an ending)
voice = np.concatenate(audio[:-1] + [np.zeros(int(TAIL * SR), dtype=np.int16)])
with wave.open(f"{out_dir}/{name}-voice.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(voice.tobytes())
json.dump({"duration": round(len(voice) / SR, 3), "paras": paras}, open(f"{out_dir}/{name}-timeline.json", "w"), ensure_ascii=False, indent=1)

def ts(x):
    h, r = divmod(x, 3600); m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}"
with open(f"{out_dir}/{name}.srt", "w") as f:
    n = 1
    for p in paras:
        for s in p["subs"]:
            f.write(f"{n}\n{ts(s['start'])} --> {ts(s['end'] + 0.15)}\n{s['text']}\n\n"); n += 1
print("voice", round(len(voice) / SR, 2), "s;", len(paras), "paragraphs;", n - 1, "subtitles")

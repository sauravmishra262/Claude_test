import re, subprocess, sys, json
md = open("scripts/gita-10-min-youtube.md").read()
blocks = re.findall(r"### Part \d.*?\n```\n(.*?)```", md, re.S)
out = []
for k, b in enumerate(blocks, 1):
    paras = [p.strip() for p in b.split("\n\n") if p.strip()]
    f = f"voiceover/gita-10min-v2/part{k}.wav"
    err = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "silencedetect=noise=-35dB:d=0.3", "-f", "null", "-"], capture_output=True, text=True).stderr
    ss = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", err)]
    se = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    dur = float(re.search(r"Duration: (\d+):(\d+):([\d.]+)", err).group(3)) + 60 * int(re.search(r"Duration: (\d+):(\d+)", err).group(2))
    sil = [(a, b) for a, b in zip(ss, se)]
    print(k, len(paras), "paras", len(sil), "silences", round(dur, 1), "lengths:", sorted(round(b - a, 2) for a, b in sil)[-len(paras) - 3:])
    out.append({"paras": paras, "sil": sil, "dur": dur, "file": f})
json.dump(out, open("/tmp/gita-gaps.json", "w"), ensure_ascii=False)

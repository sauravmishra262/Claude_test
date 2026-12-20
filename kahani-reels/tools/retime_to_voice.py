"""Stretch an existing reel scene by scene so each scene matches a voice line.
Usage: python3 tools/retime_to_voice.py <old.mp4> <old_bounds> <timeline.json> <out.mp4> [tail_s]
old_bounds: comma list of the old scene boundaries, starting 0 and ending at the old length; one scene per voice paragraph.
Each new boundary sits halfway between one voice line's end and the next one's start; the last scene ends tail_s after the voice."""
import sys, json, subprocess, tempfile, os
old, ob, tl, out = sys.argv[1:5]; tail = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
ob = [float(x) for x in ob.split(",")]; P = json.load(open(tl))["paras"]; dur = json.load(open(tl))["duration"]
assert len(ob) - 1 == len(P), f"{len(ob)-1} scenes but {len(P)} voice lines"
nb = [0] + [(P[i]["end"] + P[i + 1]["start"]) / 2 for i in range(len(P) - 1)] + [dur + tail]
d = tempfile.mkdtemp(); parts = []
for i in range(len(P)):
    a, b, f = ob[i], ob[i + 1], (nb[i + 1] - nb[i]) / (ob[i + 1] - ob[i])
    p = os.path.join(d, f"s{i:02d}.mp4"); parts.append(p)
    print(f"scene {i}: old {a:.2f}-{b:.2f} -> new {nb[i]:.2f}-{nb[i+1]:.2f} (x{f:.2f} slower)")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-t", str(b - a), "-i", old, "-an",
                    "-vf", f"setpts=(PTS-STARTPTS)*{f},fps=30", "-t", f"{nb[i+1]-nb[i]:.3f}",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", p], check=True)
lst = os.path.join(d, "l.txt"); open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", out], check=True)

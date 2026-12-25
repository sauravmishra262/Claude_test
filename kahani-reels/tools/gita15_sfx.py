"""Sound effects for the Bhagavad Gita 15-min video (gita-15min.html): a boom under the title, a conch on "शंख बजाया",
a soft drum + low conch on every chapter card, a boom on the Vishwaroop. No whooshes or chimes (owner).
python3 tools/gita15_sfx.py <timeline.json> <out.wav> [duration]"""
import os, re, sys
src = open(os.path.join(os.path.dirname(__file__), "jyoti_long_sfx.py")).read().split("# ---- opening")[0]
exec(src)
_M = __import__('json').load(open(os.environ['O2N'])) if os.environ.get('O2N') else None
A = lambda i, f=0: (lambda j: S(j) + (E(j) - S(j)) * f if f else max(0, S(j) - 0.15))(_M[i] if _M else i)
put(norm(lp(rng.standard_normal(int(0.6 * sr)), 80)) * np.linspace(0, 1, int(0.6 * sr)), 0, 0.5); put(boom(), 0.25, 0.9)
put(conch(2.8), A(8) + 0.2, 0.55)
for i, p in enumerate(P):
    if p["text"].startswith("अध्याय ") and len(p["text"]) < 40:
        at = A(i); put(taiko(1.8), at, 0.7); put(conch(2.2), at + 0.2, 0.22)
put(boom(2.4), A(79), 0.6); put(boom(2.0), A(134), 0.5)
s = np.stack([L, R], 1); s = s / max(1.0, abs(s).max() / 0.9)
import wave
with wave.open(sys.argv[2], "w") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((s * 32767).astype(np.int16).tobytes())
print("wrote", sys.argv[2], round(D, 1), "s")

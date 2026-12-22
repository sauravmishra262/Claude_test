"""Sound effects for the Mahabharata 18-days long video (mahabharata-18days.html), timed from the voice timeline.
python3 tools/maha18_sfx.py <timeline.json> <out.wav> [duration]
War drum + conch on every day card, a conch on "शंख बजे", booms on the impact shots, whooshes on the astras and arrows.
The sound helpers are shared with tools/jyoti_long_sfx.py (everything above its "# ---- opening" line)."""
import os, re, sys
src = open(os.path.join(os.path.dirname(__file__), "jyoti_long_sfx.py")).read().split("# ---- opening")[0]
exec(src)
A = lambda i, f=0: S(i) + (E(i) - S(i)) * f if f else max(0, S(i) - 0.15)
# opening: low rumble and a boom under the title, a whoosh into each picture
put(norm(lp(rng.standard_normal(int(0.6 * sr)), 80)) * np.linspace(0, 1, int(0.6 * sr)), 0, 0.5); put(boom(), 0.25, 0.9)
for i in (1, 2, 3): put(whoosh(0.6, True), A(i) - 0.35, 0.3, (i % 2 - 0.5) * 0.6); put(taiko(), A(i), 0.6)
put(whoosh(1.2, True), A(13) - 0.6, 0.45); put(chime(3.0), A(13), 0.4); put(boom(2.4), A(13), 0.5)     # the Virat Roop
put(conch(2.8), A(17) + 0.3, 0.6); put(taiko(1.8), A(17) + 0.3, 0.9); put(boom(2.0), A(17) + 0.3, 0.6)  # "शंख बजे"
# every day card: drum + conch
for i, p in enumerate(P):
    if re.match(r"^दिन [^\s]+।$", p["text"]):
        at = A(i); put(taiko(1.8), at, 0.95); put(boom(1.6), at, 0.45); put(conch(2.4), at + 0.25, 0.35); put(whoosh(0.8, False), at - 0.5, 0.3)
# impacts (shots with a shake in the page)
for i in (29, 92, 113, 117, 156, 157, 163, 171, 186, 189, 208, 211):
    put(boom(1.8), A(i), 0.75); put(crack(0.5), A(i), 0.35); put(taiko(), A(i), 0.5)
# astras, arrows, spears (streaks and flashes)
for i, f in ((48, 0), (114, 0.05), (143, 0.05), (149, 0.1), (188, 0.05), (199, 0), (201, 0), (156, 0)):
    put(whoosh(0.9, True), A(i, f) - 0.2 if f else A(i), 0.5, 0.3); put(crack(0.4), A(i, f) + 0.6 if f else A(i) + 0.6, 0.3)
put(chime(3.0), A(116), 0.4)                                            # the astra becomes a garland
put(bed(E(174) - A(171), 400), A(171), 0.12)                             # the Narayana astra's fire
for i in (93, 195, 212): put(boom(2.6), A(i), 0.35)                       # Bhishma, Karna, Duryodhana fall
s = np.stack([L, R], 1); s = s / max(1.0, abs(s).max() / 0.9)
import wave
with wave.open(sys.argv[2], "w") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((s * 32767).astype(np.int16).tobytes())
print("wrote", sys.argv[2], round(D, 1), "s")

"""Upbeat music bed for the Money Secrets reels (120 BPM pop groove: kick, clap, hats, bass, plucks, pad).
python3 tools/money_bed.py <duration_s> <out.wav>
Instruments come from ipl-money/audio.py. Mix it under the voice with tools/mix_reel.sh."""
import sys, os, wave
import numpy as np
here = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(here, "..", "ipl-money", "audio.py")).read()
exec(src[:src.index("# ---------- music bed")])                    # SR + kick/clap/hat/bass/pluck/pad generators
DUR = float(sys.argv[1]); N = int(SR * DUR); ml = np.zeros(N); mr = np.zeros(N)
def put(sig, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[:N - i] * g; ml[i:i + len(sig)] += sig * (1 - max(0, pan)); mr[i:i + len(sig)] += sig * (1 + min(0, pan))
BPM = 120; beat = 60 / BPM; bar = beat * 4
prog = [(57, [69, 72, 76]), (53, [65, 69, 72]), (48, [67, 72, 76]), (55, [67, 71, 74])]
K, C, HH = kick(), clap(), hat()
for b in range(int(DUR / bar) + 1):
    t0 = b * bar; root, chord = prog[b % 4]
    put(pad(chord, bar + .2), t0, .8)
    for s in range(16):
        t = t0 + s * beat / 4
        if t >= DUR - .6: break
        if s % 4 == 0: put(K, t, .75)
        if s in (4, 12): put(C, t, .6)
        if s % 2 == 0: put(HH, t, .55 if s % 4 else .3, .3)
        if s % 2 == 0: put(bass(root - 12 + (12 if s % 8 == 6 else 0), beat / 2), t + .01, .45)
        if s % 2 == 0: put(pluck((chord + [chord[0] + 12])[(s * 3) % 4]), t, .7, -.4 if s % 4 else .4)
fade = np.ones(N); fo = int(1.2 * SR); fade[-fo:] = np.linspace(1, 0, fo) ** 1.5
mix = np.stack([ml * fade, mr * fade], 1); mix = mix / np.max(np.abs(mix)) * .8
with wave.open(sys.argv[2], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok", DUR)

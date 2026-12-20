"""Soundtrack for the character version: voiceover + ducked music bed + SFX -> out/v2_audio.wav"""
import json, wave, numpy as np, soundfile as sf
src = open('audio.py').read()
exec(src[:src.index('# ---------- music bed')])          # reuse instruments & SFX generators

tl = json.load(open('out/vo/timeline.json'))
P = lambda lid, f=0: next(l['start'] + l['dur'] * f for l in tl['lines'] if l['id'] == lid)
DUR = tl['total'] + .45
N = int(SR * DUR); L = np.zeros(N); Rr = np.zeros(N)
def put(buf_l, buf_r, sig, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[:N - i] * g
    buf_l[i:i + len(sig)] += sig * (1 - max(0, pan)); buf_r[i:i + len(sig)] += sig * (1 + min(0, pan))

# --- voice ---
vo = np.zeros(N)
for l in tl['lines']:
    a, sr = sf.read(f"out/vo/{l['id']}.wav"); assert sr == 24000
    a = np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)   # resample to 44.1k
    i = int(l['start'] * SR); a = a[:N - i]; vo[i:i + len(a)] += a
vo = vo / np.max(np.abs(vo)) * .9

# --- music bed (same groove as v1, quieter, ducked under the voice) ---
ml = np.zeros(N); mr = np.zeros(N)
BPM = 118; beat = 60 / BPM; bar = beat * 4
prog = [(57, [69, 72, 76]), (53, [65, 69, 72]), (48, [67, 72, 76]), (55, [67, 71, 74])]
K, C, HH = kick(), clap(), hat()
for b in range(int(DUR / bar) + 1):
    t0 = b * bar; root, chord = prog[b % 4]
    put(ml, mr, pad(chord, bar + .2), t0, .9)
    for s in range(16):
        t = t0 + s * beat / 4
        if t >= DUR - .8: break
        if s % 4 == 0: put(ml, mr, K, t, .7)
        if s in (4, 12): put(ml, mr, C, t, .7)
        if s % 2 == 0: put(ml, mr, HH, t, .6 if s % 4 else .35, .3)
        if s % 2 == 0: put(ml, mr, bass(root - 12 + (12 if s % 8 == 6 else 0), beat / 2), t + .01, .4)
        if s % 2 == 0: put(ml, mr, pluck((chord + [chord[0] + 12])[(s * 3) % 4]), t, .8, -.4 if s % 4 else .4)
# duck under voice (envelope follower)
env_v = np.abs(vo); k = int(.08 * SR); env_v = np.convolve(env_v, np.ones(k) / k, 'same'); env_v = env_v / env_v.max()
duck = 1 - .55 * np.clip(env_v * 6, 0, 1)
duck = np.convolve(duck, np.ones(int(.05 * SR)) / int(.05 * SR), 'same')
fade = np.ones(N); fo = int(1.5 * SR); fade[-fo:] = np.linspace(1, 0, fo) ** 1.5
ml *= duck * fade * .42; mr *= duck * fade * .42

# --- SFX ---
sl = np.zeros(N); sr_ = np.zeros(N)
cuts = [P('tv1') - .1, P('tv3') - .1, P('sp1') - .1, P('tk1') - .1, P('mr1') - .1, P('win1') - .1, P('win2') - .1, P('out1') - .1]
for c in cuts: put(sl, sr_, whoosh(.45), c - .25, .35)
for i in range(4): put(sl, sr_, pop(700), .4 + i * .85, .35)                       # paddle raises
put(sl, sr_, impact(.6), 3.65, .45); put(sl, sr_, pop(900), 3.65, .5)              # SOLD!
for i in range(3): put(sl, sr_, pop(500 + i * 120), P('hook2') + .15 + i * .22, .45)  # ? bubbles
put(sl, sr_, ding(1568), P('tv1') + .35, .3)                                          # TV on
for i in range(16): put(sl, sr_, tick(2200 + i * 40), P('tv2') + .5 + i * .1, .5)
put(sl, sr_, chaching(), P('tv2') + 2.1, .45)
for i in range(10): put(sl, sr_, ding(1568 * 2 ** ((i % 6) / 12)), P('tv3') + .8 + i * .2, .18)
put(sl, sr_, pop(800), P('tv3', .62), .45)
s2 = P('sp1', .32)
for dt in (.05, .45, .65, 1.0, 1.35): put(sl, sr_, whoosh(.3), s2 + dt - .4, .2); put(sl, sr_, pop(820), s2 + dt, .45); put(sl, sr_, ding(2349), s2 + dt + .05, .2)
t7 = P('tk1', .24)
for i in range(7): put(sl, sr_, pop(520 * 2 ** (i * 2 / 12)), t7 + i * .12, .45)
put(sl, sr_, impact(.4), P('tk1', .3), .35)
put(sl, sr_, chaching(), P('tk1', .5) + .6, .35)
s2 = P('mr1', .3)
for dt in (.15, .75, 1.3): put(sl, sr_, pop(650), s2 + dt, .45); put(sl, sr_, ding(2093), s2 + dt + .05, .2)
put(sl, sr_, impact(.7), P('win1') + .4, .45); put(sl, sr_, chaching(), P('win1', .48) + .3, .45)
put(sl, sr_, riser(1.6), P('win2') + .2, .35); put(sl, sr_, pop(760), P('win2', .4) + .5, .45)
put(sl, sr_, chaching(), P('out1', .52), .35); put(sl, sr_, pop(650), P('out2', .15), .55)


# --- v3 camera moves: whooshes on snap zooms / whips / cranes ---
for tt in (1.3, 2.25, 2.95, 3.5, 4.2): put(sl, sr_, whoosh(.3), tt, .3)
s2 = P('sp1', .32)
for dt in (.09, .53, .76, 1.09, 1.46): put(sl, sr_, whoosh(.22), s2 + dt - .28, .25)
put(sl, sr_, whoosh(.5), s2 + 1.9, .3)
put(sl, sr_, riser(.8), P('tk1', .24) - .1, .3); put(sl, sr_, whoosh(.6, False), P('tk1', .47) - .05, .35)
put(sl, sr_, whoosh(.3), P('win1', .48) - .1, .35)
for k, tt in enumerate((P('win1') + .4, P('win1') + .7, P('win1') + 1.1, P('win1') + 1.6, P('win1') + 2.0)): put(sl, sr_, impact(.25), tt, .25, (k % 2 - .5) * .6)
put(sl, sr_, impact(.9), P('win2', .4) + .05, .5)
put(sl, sr_, whoosh(.9, False), P('out1', .52) - .2, .4)

mixL = vo + ml + sl; mixR = vo + mr + sr_
mix = np.stack([mixL, mixR], 1)
mix = np.tanh(mix * 1.05) / np.tanh(1.05); mix /= np.max(np.abs(mix)) / .95
with wave.open('out/v3_audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('ok', DUR)

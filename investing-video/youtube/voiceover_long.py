# Natural-sounding long-form voiceover with Kokoro (Indian-speaker voices, en-gb phonemes).
# Each sentence is synthesised separately with slight pace variation and breathing pauses,
# then placed at the segment's timestamp. A light room reverb and compression avoid the "dry robot" feel.
# Usage: python3 voiceover_long.py <kokoro.onnx> <voices.bin> <out.wav> <voice>
import sys, re, wave
import numpy as np
from scipy.signal import resample_poly, butter, sosfilt, fftconvolve
from kokoro_onnx import Kokoro
MODEL, VOICES, OUT, VOICE = sys.argv[1:5]
SR = 44100; DUR = 300.0
rs = np.random.default_rng(7)

SEGMENTS = [  # (start s, must end by s, text) — synced to first_salary_system.html
 (0.3, 9.1,  "First salary. Thirty-five thousand rupees. Week one, you feel rich. By the twentieth? Empty account. Sound familiar?"),
 (9.5, 19.8, "In the next five minutes, here's a simple system for your first salary. Just five steps. And the maths says it could grow to two point four seven crore."),
 (20.6, 29.6, "Welcome to Paisa Badhao. Let's build your first salary money system, step by step."),
 (30.4, 33.4, "Chapter one. Why does salary disappear?"),
 (33.6, 50.0, "Most of us do this. Salary comes in, we spend, and we save whatever's left. By month end? Nothing's left. So, flip the order. Save first, then spend the rest, guilt-free. Same salary. Different order."),
 (51.0, 64.6, "The easiest way? Set up an auto-transfer on salary day. Say, seven thousand rupees, straight into savings. Set it once, and forget it. Because money you don't see, you don't spend."),
 (65.4, 68.4, "Chapter two. The fifty, thirty, twenty split."),
 (68.6, 85.0, "Here's the split. Fifty percent for needs. Seventeen thousand five hundred. Rent, groceries, travel, bills. Thirty percent for wants. Ten thousand five hundred. And twenty percent for your future. Seven thousand rupees."),
 (85.4, 114.4, "Whether you earn twenty-five thousand or sixty thousand, the rule is the same. Look at that last row. The future row is what builds your wealth. If rent alone eats more than half your salary, that's okay. Start with ten percent, and grow it every year. Remember, the percentage matters less than the habit."),
 (115.4, 118.4, "Chapter three. The emergency fund."),
 (118.6, 133.2, "How much? Six months of your needs. Seventeen thousand five hundred, times six. That's one lakh, five thousand rupees. Why? Because life happens. A job loss. A medical bill. A family emergency."),
 (133.8, 147.6, "If you put your future seven thousand here every month, it's ready in about fifteen months. And once it's built, investing becomes stress-free."),
 (148.2, 159.6, "Where to keep it? Somewhere safe and easy to withdraw, like a savings account or an FD. Not the stock market. Emergencies don't wait for markets to recover."),
 (160.4, 163.4, "Chapter four. Protection."),
 (163.6, 174.2, "Office health cover is great. But if the job goes, the cover goes. It's often only three to five lakh. And buying later can cost more."),
 (174.6, 199.6, "Term insurance does one simple job. If you're not around, your family stays protected. There are no returns here. It's pure protection, and it matters once someone depends on your income. So remember one line. Insurance is protection. Investing is growth. Keep them separate."),
 (200.4, 203.4, "Chapter five. Let compounding work."),
 (203.6, 219.2, "After your emergency fund, invest that same seven thousand every month. Assume twelve percent a year, for thirty years. You put in about twenty-five lakh. And it could become..."),
 (219.7, 227.9, "Two point four seven crore. About ten times what you put in. Not a guarantee. Just maths."),
 (228.4, 254.6, "Look at the milestones. Your first lakh takes fourteen months. Ten lakh, around seven years. Twenty-five lakh, around thirteen. And one crore, around twenty-three. Notice something? Twenty-five lakh to one crore takes just ten years. That's money making money. One more boost. Invest half of every raise. Just thirty-five hundred extra a month could add one point two four crore."),
 (255.4, 258.4, "Chapter six. Three first-job traps."),
 (258.6, 284.6, "Trap one. The EMI stack. A bike and a phone EMI together can take thirty-two percent of a thirty-five thousand salary. Trap two. The credit card minimum due. On a fifty thousand bill, paying only the minimum takes fifteen years, and costs one point four nine lakh. Trap three. Lifestyle creep. Salary goes up twenty percent. Savings? Zero. Remember, affordable doesn't mean cheap."),
 (285.4, 299.4, "So, here's your system. Save first. Split fifty, thirty, twenty. Build an emergency fund. Get protected. Invest the rest, and step it up every year. Your biggest asset? Time. See you in the next one."),
]
tts = Kokoro(MODEL, VOICES)
def say(s, speed):
    y, sr = tts.create(s, voice=VOICE, speed=speed, lang='en-gb')
    nz = np.where(np.abs(y) > 0.008)[0]
    y = y[max(0, nz[0] - 240): nz[-1] + 1200] if len(nz) else y
    return resample_poly(y, 441, sr // 100)
def build(text, base, pause_k):
    parts = [p for p in re.split(r'(?<=[.?!])\s+', text) if p]
    out = []
    for i, p in enumerate(parts):
        y = say(p, base * rs.uniform(0.97, 1.03)); y = y / (np.abs(y).max() + 1e-9) * rs.uniform(0.88, 1.0)
        out.append(y)
        if i < len(parts) - 1:
            gap = (0.55 if p.endswith('?') else 0.38) * pause_k * rs.uniform(0.85, 1.15)
            out.append(np.zeros(int(gap * SR)))
    return np.concatenate(out)
track = np.zeros(int(DUR * SR))
for st, en, text in SEGMENTS:
    slot = en - st; base, pk = 0.95, 1.0
    y = build(text, base, pk)
    while len(y) / SR > slot and (pk > 0.6 or base < 1.12):
        if pk > 0.6: pk -= 0.1
        else: base += 0.03
        y = build(text, base, pk)
    i = int(st * SR); track[i:i + len(y)] += y[:len(track) - i]
    print(f"{st:6.1f}s  {len(y)/SR:5.1f}/{slot:4.1f}s  speed {base:.2f} pause {pk:.1f}" + ("  <-- OVER" if len(y)/SR > slot else ""))
# polish: rumble cut, gentle warmth, soft compression, small-room reverb
track = sosfilt(butter(2, 75, 'high', fs=SR, output='sos'), track)
track = track + 0.15 * sosfilt(butter(2, [150, 400], 'band', fs=SR, output='sos'), track)
env = np.sqrt(np.convolve(track ** 2, np.ones(441) / 441, 'same')) + 1e-6
gain = np.minimum(1.0, (0.25 / env) ** 0.35); track = track * gain
t = np.arange(int(0.3 * SR)) / SR
ir = rs.standard_normal(len(t)) * np.exp(-t * 22); ir = sosfilt(butter(2, 3500, 'low', fs=SR, output='sos'), ir); ir /= np.abs(ir).sum()
track = 0.93 * track + 0.07 * fftconvolve(track, ir)[:len(track)] * 40
track = track / np.abs(track).max() * 0.95
with wave.open(OUT, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((track * 32767).astype('<i2').tobytes())

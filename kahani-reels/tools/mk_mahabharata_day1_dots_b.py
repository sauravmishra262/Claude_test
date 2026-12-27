# Day 1 in Dots Style for the owner's second channel, on the look-B voice (voiceover/day1-3d-b).
# Builds mahabharata-day1-dots-b.html from mahabharata-day1-dots.html: the old story beats run on a
# time-warped copy of the old timeline (OT), captions / titles / cards follow the new voice (TL).
# Run from kahani-reels/: python3 tools/mk_mahabharata_day1_dots_b.py
s = open("mahabharata-day1-dots.html").read()
def R(a, b):
    global s
    assert s.count(a) == 1, (a[:90], s.count(a))
    s = s.replace(a, b)

lines = [l.strip() for l in open("voiceover/day1-3d-b/lines.txt", encoding="utf-8") if l.strip()]
import json
i = s.index("const LINES = ["); j = s.index("\n", i)
s = s[:i] + "const LINES = " + json.dumps(lines, ensure_ascii=False) + ";" + s[j:]
i = s.index("const KEY = ["); j = s.index("\n", i)
s = s[:i] + 'const KEY = ["चौबीस लाख", "पंद्रह लाख", "भीष्म", "शंख", "कौरव", "अभिमन्यु", "ध्वज", "शल्य", "उत्तर", "श्वेत", "क्रौंच व्यूह", "सोलह साल", "तीरों"];' + s[j:]

i = s.index("let TL = null;"); j = s.index("window.DURATION", i); j = s.index("\n", j)
s = s[:i] + r'''let TL = null, OT = null; const B = i => OT.paras[i].start, E = i => OT.paras[i].end, WD = (i, k) => OT.paras[i].words[k] ?? B(i);
const NB = i => TL.paras[i].start, NE = i => TL.paras[i].end, NWD = (i, k) => TL.paras[i].words[k] ?? NB(i);
// old beat time -> new voice time (piecewise linear): formation at 0, conch, Bhishma's swoop, Abhimanyu, flag cut, the sons, sunset, crane
const WA = [[16.19, 0], [18.68, 1.9], [23.39, 4.0], [27.06, 4.88], [29.71, 5.75], [31.42, 7.99], [33.35, 10.0], [35.09, 12.57], [35.42, 16.03], [39.22, 19.87], [39.41, 22.26], [42.43, 23.47], [48.88, 31.6], [51.14, 34.24], [56.32, 38.28], [56.73, 39.36], [57.59, 39.9]];
function warp(o) { if (o <= WA[0][0]) return o - WA[0][0]; for (let k = 1; k < WA.length; k++) if (o <= WA[k][0]) { const [a0, b0] = WA[k - 1], [a1, b1] = WA[k]; return b0 + (o - a0) / (a1 - a0) * (b1 - b0); } const [a, b] = WA[WA.length - 1]; return b + o - a; }
const flat = p => (p.subs || []).flatMap(s => s.words || []);
const READY_TL = Promise.all([fetch("voiceover/day1-3d-b/day1b-timeline.json").then(r => r.json()), fetch("voiceover/day1-warroom/day1w6-timeline.json").then(r => r.json())]).then(([d, o]) => {
  TL = { duration: d.duration, paras: d.paras.map((p, i) => ({ start: p.start, end: p.end, text: LINES[i], words: flat(p) })) };
  OT = { paras: o.paras.map(p => ({ start: warp(p.start), end: warp(p.end), words: flat(p).map(warp) })) };
  window.DURATION = Math.round((TL.duration + 2.4) * 10) / 10; });''' + s[j:]

# camera on the new beats
i = s.index("function camAt(t) { const K = ["); j = s.index("  let c = K[0][1];", i)
s = s[:i] + r'''function camAt(t) { const K = [[0, [270, 345, 0.7]], [NWD(0, 6), [270, 330, 0.78]], [NB(1), [270, 345, 1.05]], [NWD(1, 7), [270, 360, 1.25]], [NB(2), [270, 430, 1.5]], [NB(3), [270, 450, 1.0]],
    [NB(4), [230, 420, 1.45]], [NB(5), [255, 440, 1.85]], [NB(6), [320, 490, 1.4]], [NB(7), [255, 450, 1.3]], [NB(8), [270, 330, 0.75]], [NB(9), [270, 520, 1.25]], [NWD(9, 15), [270, 430, 0.82]]];
''' + s[j:]

# state: Pandava flanks scatter (line 4), the sons fall on their own words, sunset on line 9
R("function state(t) {", "function state0(t) {")
R("const ARW = Array.from(", r'''function state(t) { const S = state0(t);
  const fl = ease(seg(t, NB(3) + 0.2, NB(3) + 1.8)) * (1 - ease(seg(t, NB(4) + 1.0, NB(4) + 3.0)));
  S.broken = Math.max(S.broken, 0.75 * fl);
  const f1 = NWD(6, 8), f2 = NWD(7, 10); S.son1 = seg(t, f1 - 0.2, f1 + 0.3); S.son2 = seg(t, f2 - 0.2, f2 + 0.3); S.charge = ease(seg(t, NWD(7, 2), NWD(7, 7)));
  S.sunset = seg(t, NB(8) - 0.2, NB(8) + 1.2) * (1 - seg(t, NB(9), NB(9) + 1.2)); S.ret = ease(seg(t, NB(8) + 0.2, NB(8) + 2.4)) * (1 - S.crane); return S; }
const ARW = Array.from(''')
# Uttara stands on the RIGHT (Shalya's side); Shweta charges Bhishma from the left and falls there
R('H.push({ n: "उत्तर", x: 206, y: 512,', 'H.push({ n: "उत्तर", x: 334, y: 512,')
R('H.push({ n: "श्वेत", x: 334, y: 512, side: "p", s: 0.95, show: 1 - S.son2,', 'H.push({ n: "श्वेत", x: lerp(206, 252, S.charge || 0), y: lerp(512, S.bz + 30, S.charge || 0), side: "p", s: 0.95, show: 1 - S.son2, star: (S.charge || 0) > 0 && S.son2 < 0.5 ? 1 : 0,')
# no "plan" arrow (the new voice has no plan line)
R("if (t >= B(6) && t < B(7) + 0.4) {", "if (false) {")
# titles, cards, end card on the new voice
i = s.index("  const TT = [["); j = s.index("  for (const [a, b, s] of TT)", i)
s = s[:i] + '''  const TT = [[0, NB(1), "महाभारत · पहला दिन"], [NB(1), NB(2), "शंखनाद · कौरवों का हमला"], [NB(2), NB(3), "भीष्म के बाण"], [NB(3), NB(4), "पांडवों के किनारे बिखरे"], [NB(4), NB(6), "अभिमन्यु बनाम भीष्म"],
    [NB(6), NB(7), "शल्य बनाम उत्तर"], [NB(7), NB(8), "श्वेत का बदला"], [NB(8), NB(9), "सूर्यास्त · पांडव लौटे"], [NB(9), 999, "कल · क्रौंच व्यूह"]];
''' + s[j:]
R("if (t >= WD(5, 1) - 0.1) {", "if (t >= -1) {")
R("opacity:${seg(t, WD(5, 1) - 0.1, WD(5, 1) + 0.15)}", "opacity:1")
R("opacity:${seg(t, WD(1, 8) - 0.1, WD(1, 8) + 0.15)}", "opacity:1")
R('<div class="b">दिन 2 · पार्ट 1: क्रौंच बनाम पक्षी!</div><div class="c">क्या अर्जुन भीष्म को रोक पाएँगे?</div>', '<div class="b">दिन 2: पांडवों का क्रौंच व्यूह!</div><div class="c">क्या भीष्म रुकेंगे?</div>')
i = s.index("window.SFX = {"); j = s.index("\n", i)
s = s[:i] + "window.SFX = { get hits() { return [0.02, WD(4, 8) + 0.4, NWD(1, 0), NWD(1, 10), NWD(5, 9), NWD(6, 8), NWD(7, 10)]; } };" + s[j:]
s = s.replace("Voice: script v6 (voiceover/day1-warroom/day1w6), so the audio of out/mahabharata-day1-bird.mp4 fits.", "Second-channel copy: voice voiceover/day1-3d-b (built by tools/mk_mahabharata_day1_dots_b.py).")
R("* (1 - S.broken) * (1 - S.crane), seg(S.crane", "* (1 - S.broken) * (1 - S.crane) * (1 - (S.ret || 0)), seg(S.crane")
# the bird's wings swing down round the shoulders and strike both Vajra flanks (owner: "make sure that wings attack too")
R("    let x = hx, y = hy;\n    // landing", "    let x = hx, y = hy;\n    if (part === 4 && S.wk > 0) [x, y] = wingXY(hx, hy, S.wk);\n    // landing")
R("function state(t) { const S = state0(t);", """function wingXY(x, y, k) { const sd = x < 270 ? -1 : 1, px = 270 + sd * 65, py = 190, dx = x - px, dy = y - py, a = sd * 1.3 * k, c = Math.cos(a), sn = Math.sin(a), w = clamp(Math.abs(dx) / 350);
  return [px + dx * c - dy * sn - sd * 150 * k * w, py + dx * sn + dy * c]; }
function state(t) { const S = state0(t);
  S.wk = ease(seg(t, NWD(1, 6), NB(2) + 0.6)) * (1 - 0.25 * ease(seg(t, NB(4), NB(4) + 1.5))) * (1 - ease(seg(t, NB(8), NB(8) + 2.2)));""")
R("const al = COVER ? [1, 1, 0] : [seg(t, 0.3, 0.9) *", "const al = COVER ? [1, 1, 0] : [(1 - (S.wk || 0)) * seg(t, 0.3, 0.9) *")
# cover (?cover=1) for the second channel: the wings closing on the Vajra, Bhishma diving in
R("function coverState() { const s = state(0); return Object.assign(s, { t: 0, land: 1, form: 1, dive: 0, hit: 0, war: 0,", "function coverState() { const s = state(0); return Object.assign(s, { t: 0, land: 1, form: 1, dive: 0.3, hit: 0, war: 0.7, wk: 0.8, ret: 0,")
R("bz: 312 }); }", "bz: 362 }); }")
R("const al = COVER ? [1, 1, 0] :", "const al = COVER ? [0, 1, 0] :")
i = s.index("function coverText(P) {"); j = s.index("window.render = render;", i)
s = s[:i] + """function coverText(P) { document.getElementById("stage").classList.add("cover");
  let h = `<div class="cv1">24 LAKH VS 15 LAKH · BHISHMA'S FIRST ATTACK</div><div class="cv2">MAHABHARATA · DAY 1</div><div class="cv3">पक्षी के पंखों ने पांडवों को घेरा!</div>`;
  const wl = wingXY(40, 105, 0.8), wr = wingXY(500, 105, 0.8);
  for (const [n, x, y, dx, dy] of [["Kaurava Wing", wl[0], wl[1], 0, -40], ["Kaurava Wing", wr[0], wr[1], -40, -40], ["Senapati Bhishma", 270, 362, 78, 12], ["Bhima", 270, 398, -60, 22], ["Krishna & Arjun", 270, 452, 76, 10], ["Pandava Army", 270, 720, -48, 10]]) { const p = P(x, y); h += `<div class="lab" style="left:${p[0] + dx}px;top:${p[1] + dy}px">${n}</div>`; }
  h += `<div class="cv4">Day 1: Bhishma Broke the Pandava Lines — and a 16-Year-Old Struck Back</div><div class="cv5">महाभारत</div>`; ov.innerHTML = h; }
""" + s[j:]
# Pandavas pull back to their camp at sunset
R("    if (S.crane > 0) { const k = ease(clamp(S.crane * 1.5 - c1 * 0.5));", "    if (S.ret > 0) y += 70 * S.ret * (0.6 + 0.4 * c1);\n    if (S.crane > 0) { const k = ease(clamp(S.crane * 1.5 - c1 * 0.5));")
R("const H = heroes(S); for (const e of H) {", "const H = heroes(S); for (const e of H) if (e.side === \"p\" && S.ret > 0 && e.id !== \"ar\") e.y += 70 * S.ret; for (const e of H) {")
R("const H = heroes(S); for (const e of H) if", "const H = heroes(S); for (const e of H) if (e.side === \"k\" && S.wk > 0 && Math.abs(e.x - 270) > 90 && e.y < 230) [e.x, e.y] = wingXY(e.x, e.y, S.wk); for (const e of H) if")
open("mahabharata-day1-dots-b.html", "w").write(s)
print("ok")

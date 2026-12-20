// ===================================================================== Hanuman Lanka, 3 parts in the puppet style: shots, captions, overlays
// hanuman-puppet-lanka.html?part=1|2|3  (needs lib/puppet.js). Voice timelines: voiceover/hanuman-lanka/hanuman-p{N}-timeline.json + -env.json
const Q = new URLSearchParams(location.search), RENDER = Q.has("render"), PART = +(Q.get("part") || 1);
let TL = null, ENV = [];
const VO = "voiceover/hanuman-lanka/hanuman-p" + PART;
const READY_TL = Promise.all([fetch(VO + "-timeline.json").then(r => r.json()), fetch(VO + "-env.json").then(r => r.json())])
  .then(([d, e]) => { TL = d; ENV = e; window.DURATION = Math.round((d.duration + 1.0) * 10) / 10; });
const env = t => { const i = t * 30, a = Math.floor(i), f = i - a; return lerp(ENV[a] || 0, ENV[a + 1] || 0, f); };
const PA = i => TL.paras[i], B = i => i <= 0 ? 0 : (PA(i - 1).end + PA(i).start) / 2, T = (i, f) => PA(i).start + f * (PA(i).end - PA(i).start);
// who speaks when (quoted lines only): lip sync from the voice loudness
const SPEAK = { 1: [["sage", 20.3, 22.26], ["bear", 23.85, 26.2], ["hanuman", 31.6, 32.56]],
                2: [["surasa", 9.0, 11.31], ["surasa", 21.0, 24.45], ["hanuman", 36.5, 39.34]],
                3: [["ravana", 18.4, 20.47], ["hanuman", 36.1, 38.0]] }[PART];
let NOW = 0;
const talk = who => SPEAK.some(([w, a, b]) => w === who && NOW >= a && NOW <= b) ? clamp(env(NOW) * 1.15) : 0;
const SEED = { hanuman: 1, baby: 2, bear: 3, sage: 4, vanara: 5, vanara2: 6, surasa: 7, sita: 8, rama: 9, ravana: 10, guardG: 11, guardR: 12 };
const pp = (kind, P, who = kind) => puppet(kind, Object.assign({ blink: blinkAt(NOW, SEED[kind] + P.x * 0.001), mouth: talk(who) }, P), NOW);
const HOOKS = { 1: ["अपनी शक्ति", "कैसे भूले? 🤔"], 2: ["राक्षसी के मुँह से", "कैसे बचे? 😳"], 3: ["पूँछ की आग से", "लंका कैसे जली? 🔥"] };
const ENDS = { 1: "पार्ट 2 देखें ➜", 2: "पार्ट 3 देखें ➜", 3: null };
function qmark(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 5) * 10); g.rotate(Math.sin(t * 3) * 0.12); g.font = `800 ${180 * s}px 'Baloo 2'`; g.textAlign = "center"; g.lineWidth = 14 * s; g.strokeStyle = OL; g.strokeText("?", 0, 0); g.fillStyle = "#ffd84a"; g.fillText("?", 0, 0); g.restore(); }
function bang(x, y, s, t) { g.save(); g.translate(x, y); g.scale(1 + 0.08 * Math.sin(t * 20), 1); g.font = `800 ${200 * s}px 'Baloo 2'`; g.textAlign = "center"; g.lineWidth = 16 * s; g.strokeStyle = OL; g.strokeText("!", 0, 0); g.fillStyle = "#ff4a3a"; g.fillText("!", 0, 0); g.restore(); }
function giantGhost(x, y, s, a, t) { g.save(); g.globalAlpha = a; g.filter = "blur(3px)"; puppet("hanuman", { x, y, s, armL: [0.5, 0.3], armR: [0.5, 0.3], hold: "gada", turn: 0.2, look: [0, 0], brows: 1, smile: 0.6 }, t); g.filter = "none"; g.restore(); FACES.pop(); }
// flying pose; x, y = the middle of the body (the pose pivots at the feet, so move the feet back along the body)
const fly = (o) => { const P = Object.assign({ fly: 1, rot: 1.15, armL: [2.2, 0.5], armR: [3.0, 0.05], turn: 0.7, look: [1, 0.6], brows: 1, smile: 0.5, eyes: 1.1 }, o);
  P.x -= Math.sin(P.rot) * 500 * P.s * (P.flip ? -1 : 1); P.y += Math.cos(P.rot) * 500 * P.s; return P; };

// ------------------------------------------------------- shots: [start, draw(lt, t)]; each ends where the next starts
function shotsP1() { return [
  [0, (lt, t) => { drawBG("shore", 0.7, 0.62, 2.0, 12); const k = seg(lt, 0, 0.5);       // hook: Hanuman forgot his power; his golden giant self fades behind him
    rays(540, 1000, t, "rgba(255,220,90,.25)", 0.8);
    if (lt < 0.5) speedLines(t, 0, 18);
    pp("hanuman", { x: 540, y: 2380, s: 1.4, sit: 0, flip: 1, armL: [0.45, 1.9], armR: [0.3, 0.4], turn: 0.3, look: [0.2, 0.7], brows: 2, smile: -0.4, tilt: 0.08 }, t);
    qmark(820, 980 - k * 40, 1, t); }],
  [B(1), (lt, t) => { drawBG("shore", 0.5, 0.56, 1.15 + lt * 0.03);                       // vanaras see the huge ocean
    pp("vanara", { x: 260, y: 1720, s: 0.62, armR: [2.5, -0.1], point: 1, armL: [0.3, 0.3], turn: 0.4, look: [0.8, -0.8], brows: 2, mouth: 0.4 }, t);
    pp("vanara2", { x: 560, y: 1760, s: 0.56, armL: [2.5, 0.9], armR: [2.5, 0.9], turn: 0.3, look: [0.6, -0.8], brows: 2, mouth: 0.6, eyes: 1.2 }, t);
    pp("bear", { x: 860, y: 1740, s: 0.6, flip: 1, hold: "staff", armL: [0.6, -0.4], armR: [0.3, 0.4], turn: 0.3, look: [0.3, -0.6], brows: 2 }, t); }],
  [T(1, 0.5), (lt, t) => { drawBG("seaday", 0.5, 0.6, 1.4 + lt * 0.05); splash(800, 1300, (lt * 0.8) % 1); splash(250, 1350, (lt * 0.8 + 0.5) % 1); // vanara: "so big!"
    pp("vanara", { x: 520, y: 2350, s: 1.35, armL: [2.6, 1.2], armR: [2.6, 1.2], turn: 0.1, look: [0, -0.5], brows: 2, mouth: 0.75, eyes: 1.3 }, t); }],
  [B(2), (lt, t) => { drawBG("shore", 0.62, 0.6, 1.25);                                  // Hanuman sits silent, alone on the rock
    pp("hanuman", { x: 800, y: 1560, s: 0.72, sit: 1, flip: 1, armL: [0.55, 1.75], armR: [0.4, 0.6], turn: 0.2, look: [0.3, 0.9], brows: 2, smile: -0.4, tilt: 0.12 }, t);
    pp("vanara", { x: 230, y: 1760, s: 0.48, armL: [0.3, 0.3], armR: [0.4, 0.3], turn: 0.5, look: [1, 0], brows: 2 }, t); }],
  [T(2, 0.55), (lt, t) => { drawBG("shore", 0.75, 0.6, 2.3, 14);  // he does not remember his strength
    pp("hanuman", { x: 540, y: 2330, s: 1.45, flip: 1, armL: [0.4, 1.9], armR: [0.3, 0.4], turn: 0.2, look: [0.5, -0.6], brows: 2, smile: -0.5, tilt: -0.06 }, t);
    qmark(250, 900, 0.9, t); qmark(860, 820, 0.7, t + 1); }],
  // childhood (same shots as the approved sample, moved to this voice)
  [B(3), (lt, t) => { drawBG("sky", 0.4 + lt * 0.04, 0.55, 1.1); speedLines(t, -0.75); const k = lt / 1.5;
    pp("baby", { x: lerp(260, 600, clamp(k)), y: lerp(1620, 1380, clamp(k)), s: 0.6, rot: 0.55, fly: 1, armL: [2.7, 0.1], armR: [2.6, 0.2], turn: 0.6, look: [0.8, -0.8], eyes: 1.2, mouth: 0.5, smile: 1 }, t); }],
  [13.3, (lt, t) => { drawBG("sky", 0.7, 0.4, 2.2, 14); glow(860, 300, 700, "rgba(255,230,150,1)", 0.6);
    pp("baby", { x: 500, y: 2150 + Math.sin(t * 3) * 12, s: 1.3, armL: [0.35, 0.5], armR: [2.75, 0.15], turn: 0.5, look: [1, -1], eyes: 1.3, mouth: 0.75, smile: 1, brows: 1, blink: 0 }, t); }],
  [14.55, (lt, t) => { drawBG("sun", 0.5, 0.52, 1 + lt * 0.06); glow(540, 980, 900, "rgba(255,255,220,1)", 0.4 + 0.2 * Math.sin(t * 8));
    const k = easeOut(seg(lt, 0, 0.9)); pp("baby", { x: lerp(180, 430, k), y: lerp(1700, 1380, k), s: 0.55, rot: 0.35, fly: 1, armL: [2.9, 0.2], armR: [2.7, 0.1], turn: 0.7, look: [1, -0.6], eyes: 1.2, mouth: lt > 0.8 ? 0.95 : 0.4, smile: 1, brows: 1 }, t);
    if (lt > 0.85) { g.save(); g.globalAlpha = 0.9; for (let i = 0; i < 6; i++) sparkle(560 + Math.cos(i + t * 4) * 150, 1100 + Math.sin(i + t * 4) * 150, 34, "#fff"); g.restore(); } }],
  [B(4), (lt, t) => { drawBG("ashram", 0.5, 0.62, 1.1);
    pp("sage", { x: 330, y: 1620, s: 0.62, sit: 1, flip: 1, armL: [0.5, -1.4], armR: [0.5, -1.4], blink: 1, smile: 0.2 }, t);
    const hop = Math.abs(Math.sin(lt * 7)) * 120; pp("baby", { x: 760, y: 1640 - hop, s: 0.45, armL: [2.6, 0.4], armR: [2.8, 0.2], turn: -0.6, look: [-1, 0], mouth: 0.6, smile: 1, eyes: 1.1 }, t);
    const pk = seg(lt, 0.5, 1.3); pot(lerp(470, 560, pk), lerp(1540, 1700, pk) - Math.sin(pk * Math.PI) * 120, 0.9, pk * 5); }],
  [17.7, (lt, t) => { drawBG("ashram", 0.3, 0.6, 2.4, 14);
    const open = seg(lt, 0.15, 0.3), angry = seg(lt, 0.9, 1.1); pp("sage", { x: 540, y: 1900, s: 1.5, flip: 1, sit: 1, armL: [0.5, -1.4], armR: [0.5, -1.4], blink: 1 - open, eyes: 1 + 0.25 * angry, brows: angry > 0.5 ? -1 : 0, mouth: 0, smile: -0.6 * angry, look: [0.6, 0] }, t);
    if (angry > 0) shock(540, 1000, 300, t); }],
  [19.1, (lt, t) => { drawBG("ashram", 0.5, 0.65, 1.35, 4);
    pp("sage", { x: 760, y: 1700, s: 0.8, flip: 1, armR: [1.45, 0.15], armL: [0.3, 0.2], point: 1, turn: 0.5, look: [0.9, 0.2], brows: -1, smile: -0.5 }, t);
    const droop = seg(lt, 1.6, 2.6); pp("baby", { x: 270, y: 1700, s: 0.52, armL: [0.4 - droop * 0.2, 0.9], armR: [0.4 - droop * 0.2, 0.9], turn: 0.6, look: [1, 0.2 + droop * 0.6], eyes: 1.25, brows: 2, mouth: 0.3, smile: -0.6, tilt: droop * 0.15 }, t);
    for (let i = 0; i < 10; i++) { const q = (t * 0.9 + i / 10) % 1; sparkle(lerp(560, 330, q), lerp(1060, 1150, q) + Math.sin(q * 9 + i) * 40, 22 * Math.sin(q * Math.PI), "rgba(190,120,255,.9)"); } }],
  [B(5), (lt, t) => { drawBG("shore", 0.5, 0.6, 1.1 + lt * 0.03);                         // Jambavan walks to the sad Hanuman
    pp("bear", { x: 300, y: 1690, s: 0.74, hold: "staff", armL: [0.6, -0.4], armR: [0.3, 0.3], turn: 0.5, look: [1, 0.2] }, t);
    pp("hanuman", { x: 790, y: 1560, s: 0.8, sit: 1, flip: 1, armL: [0.55, 1.75], armR: [0.4, 0.6], turn: 0.2, look: [0.4, 0.9], brows: 2, smile: -0.4, tilt: 0.12 }, t); }],
  [23.75, (lt, t) => { drawBG("shore", 0.25, 0.55, 2.3, 14);
    pp("bear", { x: 470, y: 2380, s: 1.45, hold: "staff", armL: [0.6, -0.4], armR: [1.5, 0.1], point: 1, turn: 0.55, look: [1, 0], brows: 1, smile: 0.5 }, t); }],
  [26.15, (lt, t) => { drawBG("shore", 0.75, 0.6, 2.3, 14); const k = seg(lt, 0.05, 0.6);  // he remembers
    rays(560, 900, t, "rgba(255,220,90,.35)", k); glow(560, 900, 650, "rgba(255,210,90,1)", 0.7 * k);
    pp("hanuman", { x: 540, y: 2330, s: 1.45, flip: 1, armL: [0.25, 0.35], armR: [0.25, 0.35], turn: 0.25, look: [0.3, -0.3], eyes: 1 + 0.3 * k, brows: k > 0.5 ? 1 : 2, mouth: 0.2 * k, smile: lerp(-0.4, 0.7, k), blink: 0 }, t); }],
  [T(6, 0.3), (lt, t) => { drawBG("shore", 0.5, 0.45, 1.0); const k = easeOut(seg(lt, 0.1, 1.8));   // grows as big as a mountain
    rays(540, 700, t, "rgba(255,220,90,.3)", k); glow(540, 800, 800, "rgba(255,210,90,1)", 0.5 * k);
    pp("hanuman", { x: 540, y: 1880, s: lerp(0.55, 1.6, k), armL: [0.7, 0.3], armR: [0.6, 0.2], hold: "gada", turn: 0.1, look: [0, 0.3], brows: 1, smile: 0.7, eyes: 1.1 }, t);
    for (const [x, f] of [[170, 0], [910, 1]]) pp(f ? "vanara2" : "vanara", { x, y: 1760, s: 0.3, flip: f, armL: [2.5, 0.8], armR: [2.5, 0.8], turn: 0.4, look: [0.6, -1], eyes: 1.4, mouth: 0.8, brows: 1 }, t); }],
  [B(7), (lt, t) => { drawBG("sky", 0.5, 0.3, 1.6, 8); rays(540, 760, t * 2, "rgba(255,230,120,.4)", 1); glow(540, 760, 700, "rgba(255,220,120,1)", 0.6);  // JAI SHRI RAM
    pp("hanuman", { x: 540, y: 2250, s: 1.45, armL: [0.6, 0.5], armR: [2.6, 0.3], hold: "gadaUp", turn: 0, look: [0, -0.2], brows: -1, smile: 0.5, eyes: 1.15 }, t);
    shock(540, 1060, 280, t); }],
  [B(8), (lt, t) => { drawBG("seaday", 0.3 + lt * 0.12, 0.62, 1.3); speedLines(t, 0, 26);   // flies over the endless sea
    pp("hanuman", fly({ x: lerp(440, 620, lt / 1.8), y: 1150 + Math.sin(t * 3) * 20, s: 0.8 }), t);
    g.save(); g.globalAlpha = 0.85; cloud(g, lerp(1200, -200, (lt * 0.7) % 1), 1700, 1.3); g.restore(); }],
  [T(8, 0.6), (lt, t) => { drawBG("sky", 0.3, 0.3, 2.0, 12); speedLines(t, 0, 30);
    pp("hanuman", fly({ x: 360, y: 1320, s: 1.25, rot: 0.75, armR: [2.9, 0.1], turn: 0.5, look: [1, -0.2], brows: -1, smile: 0.4 }), t); }],
  [B(9), (lt, t) => { drawBG("storm", 0.5, 0.55, 1.1); whirl(540, 1480, t, seg(lt, 0, 1));  // but below the waves...
    pp("hanuman", fly({ x: lerp(360, 680, lt / 2.2), y: 700, s: 0.62, look: [0.6, 1], brows: 2, smile: 0 }), t); }],
  [T(9, 0.55), (lt, t) => { drawBG("storm", 0.5, 0.85, 1.6, 6); whirl(540, 1300, t, 1);
    eyes(540, 1350, easeOut(seg(lt, 0.3, 1.0)), t); }],
  [B(10), (lt, t) => { drawBG("storm", 0.5, 0.4, 2.0, 12); eyes(540, 1700, 1, t);
    pp("hanuman", fly({ x: 400, y: 1150, s: 1.1, rot: 0.9, turn: 0.4, look: [0.6, 1], brows: 1, eyes: 1.35, mouth: 0.5, smile: -0.3 }), t);
    bang(860, 760, 0.9, t); }],
]; }

function shotsP2() { return [
  [0, (lt, t) => { drawBG("storm", 0.5, 0.5, 1.3, 4); const k = seg(lt, 0, 2.5);   // hook: a demoness' huge mouth, tiny Hanuman
    pp("surasa", { x: 700, y: 2500, s: 1.7, flip: 1, armL: [0.9, 1.0], armR: [1.1, 0.8], turn: 0.3, look: [1, 0.4], maw: 0.75 + 0.15 * Math.sin(t * 4), brows: -1 }, t);
    pp("hanuman", fly({ x: lerp(180, 300, k), y: 1080, s: 0.42, rot: 1.0, eyes: 1.4, mouth: 0.6, brows: 1, smile: -0.3 }), t);
    if (lt < 0.5) speedLines(t, 0, 16); }],
  [B(1), (lt, t) => { drawBG("seaday", 0.3 + lt * 0.12, 0.62, 1.3); speedLines(t, 0, 26);
    pp("hanuman", fly({ x: lerp(440, 620, lt / 2), y: 1150 + Math.sin(t * 3) * 20, s: 0.8 }), t); }],
  [T(1, 0.5), (lt, t) => { drawBG("sky", 0.3, 0.3, 2.0, 12); speedLines(t, 0, 30);
    pp("hanuman", fly({ x: 310, y: 1340, s: 1.2, rot: 0.75, armR: [2.9, 0.1], turn: 0.5, look: [1, -0.2], brows: 1, smile: 0.6 }), t); }],
  [B(2), (lt, t) => { drawBG("seaday", 0.5, 0.62, 1.2); const r = easeOut(seg(lt, 0, 1.0));   // Surasa rises from the sea
    splash(760, 1500, seg(lt, 0, 1.2)); pp("surasa", { x: 780, y: lerp(2700, 2050, r), s: 1.0, flip: 1, armL: [1.2, 0.6], armR: [1.4, 0.5], turn: 0.4, look: [1, 0], brows: -1, smile: 0.3 }, t);
    pp("hanuman", fly({ x: 260, y: 820, s: 0.55, rot: 0.25, armL: [0.8, 0.4], armR: [0.9, 0.4], turn: 0.5, look: [1, 0.3], eyes: 1.3, brows: 1, mouth: 0.4, smile: -0.2 }), t); }],
  [9.0, (lt, t) => { drawBG("seaday", 0.6, 0.5, 2.2, 12);                                 // "you must enter my mouth!"
    pp("surasa", { x: 620, y: 2350, s: 1.4, flip: 1, armL: [0.9, 1.0], armR: [1.5, 0.15], point: 1, turn: 0.5, look: [1, 0], brows: -1, smile: 0.2 }, t); }],
  [10.55, (lt, t) => { drawBG("seaday", 0.3, 0.45, 2.2, 12);
    pp("hanuman", { x: 470, y: 2330, s: 1.45, armL: [0.3, 0.4], armR: [0.4, 0.5], turn: 0.4, look: [1, 0], eyes: 1.3, brows: 1, mouth: 0.35, smile: -0.2 }, t); bang(850, 820, 0.8, t); }],
  [B(3), (lt, t) => { drawBG("seaday", 0.5, 0.55, 1.15); const k = easeOut(seg(lt, 0.1, 1.6));   // grow contest
    pp("surasa", { x: 800, y: 2150, s: lerp(1.0, 1.3, k), flip: 1, armL: [1.0, 0.6], armR: [1.2, 0.5], turn: 0.4, look: [1, 0], maw: lerp(0.3, 0.9, k), brows: -1 }, t);
    pp("hanuman", fly({ x: 220, y: lerp(900, 1000, k), s: lerp(0.45, 0.8, k), rot: 0.2, armL: [0.7, 0.4], armR: [0.7, 0.4], turn: 0.5, look: [1, 0], brows: -1, smile: 0.3 }), t); }],
  [T(3, 0.6), (lt, t) => { drawBG("seaday", 0.6, 0.5, 2.4, 14); const k = easeOut(seg(lt, 0, 0.7));
    pp("surasa", { x: 560, y: 2700, s: 2.0, flip: 1, armL: [1.0, 0.6], armR: [1.2, 0.5], turn: 0.2, look: [0.6, -0.2], maw: lerp(0.8, 1, k), brows: -1 }, t); shock(560, 980, 380, t); }],
  [B(4), (lt, t) => { drawBG("seaday", 0.5, 0.55, 1.15); const k = easeOut(seg(lt, 0.2, 0.6));   // thumb-size!
    pp("surasa", { x: 760, y: 2150, s: 1.3, flip: 1, armL: [1.0, 0.6], armR: [1.2, 0.5], turn: 0.4, look: [1, 0.2], maw: 0.9, brows: -1 }, t);
    if (lt < 0.45) pp("hanuman", fly({ x: 260, y: 1000, s: 0.85, rot: 0.2, armL: [1.2, 0.2], armR: [1.2, 0.2], turn: 0.5, look: [1, 0], brows: 1, smile: 0.6 }), t);
    else { glow(300, 1050, 140, "rgba(255,230,120,1)", 0.9); pp("hanuman", fly({ x: 280, y: 1110, s: 0.12, rot: 1.1 }), t); FACES.pop(); }
    if (lt > 0.3 && lt < 1.1) poof(290, 1080, seg(lt, 0.3, 1.1)); }],
  [T(4, 0.32), (lt, t) => { drawBG("seaday", 0.6, 0.5, 2.4, 14); const k = seg(lt, 0, 1.2);   // in...
    pp("surasa", { x: 560, y: 2700, s: 2.0, flip: 1, armL: [1.0, 0.6], armR: [1.2, 0.5], turn: 0.2, look: [-0.4 + k, 0], maw: 1, brows: -1 }, t);
    if (k < 1) { glow(lerp(80, 560, k), lerp(700, 1080, k), 120, "rgba(255,230,120,1)", 0.9); pp("hanuman", fly({ x: lerp(60, 560, k), y: lerp(760, 1120, k), s: 0.14, rot: 1.6 }), t); FACES.pop(); } }],
  [T(4, 0.62), (lt, t) => { drawBG("seaday", 0.6, 0.5, 2.4, 14); const k = easeOut(seg(lt, 0.1, 0.8));   // ...and out, phurr!
    pp("surasa", { x: 560, y: 2700, s: 2.0, flip: 1, armL: [1.0, 0.6], armR: [1.2, 0.5], turn: 0.1, look: [-1, -1], eyes: 1.35, maw: lerp(1, 0.25, seg(lt, 0.4, 1.0)), brows: 1 }, t);
    if (lt > 0.1) { speedLines(t, -0.5, 14, "rgba(255,255,255,.5)"); glow(lerp(560, 140, k), lerp(1100, 560, k), 130, "rgba(255,230,120,1)", 0.9); pp("hanuman", fly({ x: lerp(560, 140, k), y: lerp(1140, 600, k), s: 0.14, flip: 1, rot: 0.9 }), t); FACES.pop(); } }],
  [B(5), (lt, t) => { drawBG("seaday", 0.6, 0.5, 2.2, 12);                                // she smiles: "you are wise"
    rays(620, 900, t, "rgba(255,240,170,.25)", seg(lt, 0, 0.8));
    pp("surasa", { x: 620, y: 2350, s: 1.4, flip: 1, armL: [0.9, 1.0], armR: [1.2, 0.8], turn: 0.4, look: [1, 0], brows: 1, smile: 0.9 }, t); }],
  [T(5, 0.42), (lt, t) => { drawBG("seaday", 0.5, 0.55, 1.15);                             // two-shot, blessing
    pp("surasa", { x: 790, y: 2150, s: 1.05, flip: 1, armL: [1.0, 0.6], armR: [1.6, 0.4], turn: 0.4, look: [1, 0], brows: 1, smile: 0.9 }, t);
    pp("hanuman", fly({ x: 280, y: 1110, s: 0.62, rot: 0.15, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0.5, look: [1, 0], brows: 0, smile: 0.9 }), t);
    for (let i = 0; i < 8; i++) { const q = (t * 0.7 + i / 8) % 1; sparkle(lerp(640, 330, q), lerp(1000, 950, q) + Math.sin(q * 8 + i) * 50, 20 * Math.sin(q * Math.PI), "rgba(255,240,150,.95)"); } }],
  [B(6), (lt, t) => { drawBG("lanka", 0.5, 0.5, 1.05 + lt * 0.03);                        // golden Lanka at night
    pp("hanuman", fly({ x: lerp(240, 520, lt / 2), y: 760, s: 0.5, rot: 0.9, look: [1, 0.8], brows: 1, eyes: 1.3, smile: 0.2 }), t); }],
  [T(6, 0.45), (lt, t) => { drawBG("lanka", 0.4, 0.66, 1.8); const step = Math.abs(Math.sin(lt * 5)) * 30;  // tiny, sneaking
    pp("hanuman", { x: lerp(180, 640, lt / 2.4), y: 1380 - step, s: 0.38, armL: [0.9, 1.4], armR: [1.2, 1.5], turn: 0.6, look: [1, 0], brows: 1, smile: 0.1, tilt: 0.1 }, t); }],
  [B(7), (lt, t) => { drawBG("vatika", 0.5, 0.5, 1.0 + lt * 0.02);                         // Ashok Vatika, Sita alone and sad
    pp("sita", { x: 540, y: 1600, s: 0.62, sit: 1, armL: [0.5, 1.8], armR: [0.4, 1.6], turn: 0.1, look: [0, 0.8], brows: 2, smile: -0.4, tilt: 0.1 }, t);
    pp("hanuman", { x: 760, y: 860, s: 0.26, sit: 1, flip: 1, armL: [0.8, 1.2], armR: [0.8, 1.2], turn: 0.6, look: [0.8, 1], brows: 2 }, t); }],
  [T(7, 0.55), (lt, t) => { drawBG("vatika", 0.5, 0.75, 2.2, 12);
    pp("sita", { x: 540, y: 2020, s: 1.45, sit: 1, armL: [0.5, 1.8], armR: [0.4, 1.6], turn: 0.15, look: [0.3, 0.7], brows: 2, smile: -0.5, tilt: 0.08 }, t);
    const q = (lt * 0.6) % 1; ell(470, 1060 + q * 160, 10, 16, "rgba(170,220,255,.9)", 0); }],
  [B(8), (lt, t) => { drawBG("vatika", 0.5, 0.62, 1.25);                                   // the ring of Rama
    pp("sita", { x: 760, y: 1640, s: 0.7, sit: 1, flip: 1, armL: [0.5, 1.8], armR: [0.9, 1.0], turn: 0.5, look: [1, 0.2], brows: 1, smile: 0.1 }, t);
    pp("hanuman", { x: 300, y: 1720, s: 0.62, armL: [0.3, 0.3], armR: [1.3, 0.3], hold: "ring", turn: 0.6, look: [1, -0.2], brows: 0, smile: 0.7 }, t); }],
  [36.5, (lt, t) => { drawBG("vatika", 0.3, 0.6, 2.2, 12);                                  // "Mother, Lord Rama is coming!"
    pp("hanuman", { x: 470, y: 2330, s: 1.45, armL: [0.3, 0.3], armR: [1.2, 0.6], hold: "ring", turn: 0.5, look: [1, 0], brows: 1, smile: 0.8 }, t); }],
  [38.1, (lt, t) => { drawBG("vatika", 0.7, 0.6, 2.2, 12); glow(560, 1250, 300, "rgba(255,230,140,1)", 0.7);
    pp("sita", { x: 600, y: 2020, s: 1.45, sit: 1, flip: 1, armL: [0.5, 1.8], armR: [0.9, 1.4], hold: "ring", turn: 0.4, look: [1, 0.2], eyes: 1.15, brows: 1, smile: 0.9 }, t);
    const q = (lt * 0.6) % 1; ell(650, 1010 + q * 160, 10, 16, "rgba(170,220,255,.9)", 0); }],
  [B(9), (lt, t) => { drawBG("vatika", 0.15, 0.6, 1.5); g.fillStyle = "rgba(160,0,20,.18)"; g.fillRect(0, 0, CW, CH);   // the guards saw him
    pp("guardG", { x: 470, y: 1860, s: 0.85, armR: [1.5, 0.1], point: 1, armL: [0.3, 0.2], turn: 0.5, look: [1, 0], brows: -1, mouth: 0.6, smile: -0.2 }, t);
    pp("guardR", { x: 230, y: 1880, s: 0.8, hold: "spear", armR: [0.4, 1.0], armL: [0.3, 0.2], turn: 0.5, look: [1, 0], brows: -1 }, t); }],
  [T(9, 0.58), (lt, t) => { drawBG("vatika", 0.6, 0.6, 2.2, 12); g.fillStyle = "rgba(160,0,20,.18)"; g.fillRect(0, 0, CW, CH);
    pp("hanuman", { x: 540, y: 2330, s: 1.45, flip: 1, armL: [0.3, 0.3], armR: [0.3, 0.3], turn: 0.7, look: [1, 0], eyes: 1.35, brows: 1, mouth: 0.4, smile: -0.3 }, t); bang(220, 760, 0.8, t); }],
  [B(10), (lt, t) => { drawBG("court", 0.5, 0.55, 1.1 + lt * 0.03);                      // Ravana, what next?
    pp("ravana", { x: 540, y: 1700, s: 0.9, sit: 1, armL: [0.9, 1.3], armR: [0.9, 1.3], turn: 0, look: [0, 0.2], brows: -1, mouth: 0.4 + 0.3 * Math.abs(Math.sin(t * 8)), smile: 0.6 }, t); }],
]; }

function shotsP3() { return [
  [0, (lt, t) => { drawBG("fire", 0.5, 0.6, 1.7, 10); embers(t, 50);                  // hook: tail on fire, Hanuman smiles
    if (lt < 0.5) speedLines(t, 0, 16, "rgba(255,200,120,.6)");
    pp("hanuman", { x: 620, y: 2380, s: 1.42, flip: 1, armL: [0.4, 0.4], armR: [0.4, 0.4], turn: 0.1, look: [-0.2, 0], brows: 1, smile: 0.9, fire: 1.1, tail: 0 }, t); }],
  [B(1), (lt, t) => { drawBG("vatika", 0.5, 0.62, 1.25);                               // found Sita, but caught
    pp("sita", { x: 760, y: 1640, s: 0.7, sit: 1, flip: 1, armL: [0.5, 1.8], armR: [0.9, 1.4], hold: "ring", turn: 0.5, look: [1, 0.2], brows: 1, smile: 0.7 }, t);
    pp("hanuman", { x: 300, y: 1720, s: 0.62, armL: [0.3, 0.3], armR: [0.4, 1.9], turn: 0.6, look: [1, -0.2], smile: 0.8 }, t); }],
  [T(1, 0.42), (lt, t) => { drawBG("lanka", 0.5, 0.75, 1.3); const k = easeOut(seg(lt, 0, 0.6));
    pp("guardG", { x: lerp(-100, 220, k), y: 1880, s: 0.85, armR: [1.5, 0.3], armL: [0.3, 0.2], turn: 0.5, look: [1, 0], brows: -1, mouth: 0.5, smile: -0.2 }, t);
    pp("guardR", { x: lerp(1180, 860, k), y: 1880, s: 0.85, flip: 1, armR: [1.5, 0.3], hold: "spear", armL: [0.3, 0.2], turn: 0.5, look: [1, 0], brows: -1, smile: -0.2 }, t);
    pp("hanuman", { x: 540, y: 1840, s: 0.68, armL: [0.2, 0.2], armR: [0.2, 0.2], turn: 0, look: [0, 0], smile: 0.6, brows: 0 }, t);
    g.strokeStyle = "#c8a060"; g.lineWidth = 10; g.beginPath(); g.moveTo(lerp(-100, 330, k), 1450); g.lineTo(450, 1420); g.moveTo(630, 1420); g.lineTo(lerp(1180, 750, k), 1450); g.stroke(); }],
  [B(2), (lt, t) => { drawBG("court", 0.4, 0.6, 1.2);                                   // the court: Ravana laughs, no seat
    pp("ravana", { x: 680, y: 1680, s: 0.78, sit: 1, flip: 1, armL: [0.9, 1.3], armR: [0.9, 1.3], turn: 0.3, look: [1, 0.2], brows: -1, mouth: 0.4 + 0.35 * Math.abs(Math.sin(t * 8)), smile: 0.6 }, t);
    pp("hanuman", { x: 200, y: 1840, s: 0.6, armL: [0.2, 0.2], armR: [0.2, 0.2], turn: 0.6, look: [1, -0.3], smile: 0.4 }, t); }],
  [T(2, 0.48), (lt, t) => { drawBG("court", 0.5, 0.5, 2.0, 12);
    pp("ravana", { x: 600, y: 1900, s: 1.25, sit: 1, flip: 1, armL: [0.9, 1.3], armR: [0.9, 1.3], turn: 0.3, look: [1, 0.3], brows: -1, mouth: 0.45 + 0.4 * Math.abs(Math.sin(t * 9)), smile: 0.6, tilt: -0.05 + 0.05 * Math.sin(t * 9) }, t); }],
  [B(3), (lt, t) => { drawBG("court", 0.4, 0.6, 1.2); const k = easeOut(seg(lt, 0.1, 2.0));   // a seat from his tail, higher than the throne
    pp("ravana", { x: 720, y: 1680, s: 0.72, sit: 1, flip: 1, armL: [0.9, 1.3], armR: [0.9, 1.3], turn: 0.3, look: [-1 + 0.0, -1 * k], eyes: 1 + 0.3 * k, brows: k > 0.6 ? 2 : -1, mouth: 0.3 * k, smile: -0.3 }, t);
    const top = coil(230, 1840, 820, k); pp("hanuman", { x: 230, y: top + 45, s: 0.55, sit: 1, armL: [0.8, 2.1], armR: [0.8, 2.1], turn: 0.5, look: [1, 0.4], smile: 0.8, brows: 1 }, t); }],
  [T(3, 0.52), (lt, t) => { drawBG("court", 0.2, 0.35, 2.0, 12);
    coil(470, 2600, 1400, 1); pp("hanuman", { x: 470, y: 1480, s: 1.2, sit: 1, armL: [0.8, 2.1], armR: [0.8, 2.1], turn: 0.5, look: [1, 0.6], smile: 0.9, brows: 1 }, t); }],
  [B(4), (lt, t) => { drawBG("court", 0.5, 0.5, 2.0, 12); g.fillStyle = "rgba(170,0,20,.2)"; g.fillRect(0, 0, CW, CH);   // Ravana roars
    pp("ravana", { x: 600, y: lerp(2260, 2140, easeOut(seg(lt, 0, 0.5))), s: 1.25, flip: 1, armL: [0.6, 0.6], armR: [0.6, 0.6], turn: 0.3, look: [1, -0.4], eyes: 1.2, brows: -1, smile: -0.5 }, t);
    if (lt > 0.3) shock(600, 1100, 340, t); }],
  [18.3, (lt, t) => { drawBG("court", 0.45, 0.6, 1.3); g.fillStyle = "rgba(170,0,20,.15)"; g.fillRect(0, 0, CW, CH);
    pp("ravana", { x: 700, y: 1900, s: 0.92, flip: 1, armR: [1.55, 0.1], point: 1, armL: [0.4, 0.3], turn: 0.5, look: [1, 0], brows: -1, smile: -0.5 }, t);
    coil(150, 1880, 1350, 1); pp("hanuman", { x: 150, y: 1395, s: 0.42, sit: 1, armL: [0.8, 2.1], armR: [0.8, 2.1], turn: 0.5, look: [1, 0], smile: 0.6 }, t); }],
  [B(5), (lt, t) => { drawBG("court", 0.6, 0.62, 1.25);                                  // tail set on fire
    pp("guardR", { x: 200, y: 1880, s: 0.85, hold: "torch", armR: [1.2, 0.4], armL: [0.3, 0.2], turn: 0.5, look: [1, 0.3], brows: -1, smile: 0.5 }, t);
    pp("hanuman", { x: 660, y: 1860, s: 0.72, armL: [0.3, 0.3], armR: [0.3, 0.3], turn: 0.2, look: [-0.3, 0], smile: 0.7, fire: seg(lt, 0.5, 1.0), tail: 2 }, t); }],
  [T(5, 0.42), (lt, t) => { drawBG("court", 0.6, 0.6, 2.2, 12); embers(t, 30);
    pp("hanuman", { x: 620, y: 2380, s: 1.42, flip: 1, armL: [0.4, 0.4], armR: [0.4, 0.4], turn: 0.1, look: [-0.2, 0], brows: 1, smile: 0.9, fire: 1.1 }, t); }],
  [B(6), (lt, t) => { drawBG("lanka", 0.5, 0.6, 1.15); const k = seg(lt, 0, 2.0);   // roof to roof
    for (let i = 0; i < 3; i++) if (k > i * 0.33) flame(200 + i * 330, 1300 - (i % 2) * 90, 1.4, t, i);
    pp("hanuman", { x: lerp(120, 940, k), y: lerp(1400, 1300, k) - Math.sin(k * Math.PI * 1.5) * 650, s: 0.6, rot: 0.5, fly: 1, armL: [2.6, 0.3], armR: [2.8, 0.1], turn: 0.6, look: [1, 0.3], smile: 1, brows: 1, fire: 1 }, t); }],
  [T(6, 0.33), (lt, t) => { drawBG("fire", 0.4, 0.62, 1.15); cityFire(t, 1310); embers(t, 40);
    const k = seg(lt, 0, 2.2); pp("hanuman", { x: lerp(960, 160, k), y: 1450 - Math.sin(k * Math.PI) * 400, s: 0.7, flip: 1, rot: 0.5, fly: 1, armL: [2.6, 0.3], armR: [2.8, 0.1], turn: 0.6, look: [1, 0.3], smile: 1, brows: 1, fire: 1 }, t); }],
  [T(6, 0.66), (lt, t) => { drawBG("fire", 0.5, 0.5, 1.0 + lt * 0.04); cityFire(t, 1320); embers(t, 70);   // all of Lanka burns
    pp("hanuman", { x: 540, y: 1250 + Math.sin(t * 3) * 15, s: 0.85, fly: 1, rot: 0, armL: [2.7, 0.2], armR: [2.7, 0.2], hold: "gadaUp", turn: 0, look: [0, 0.4], smile: 1, mouth: 0.5, brows: 1, fire: 1 }, t); }],
  [B(7), (lt, t) => { drawBG("seaday", 0.5, 0.6, 1.2);                                   // cools the tail in the sea: waist-deep, the fire hisses out
    const k = seg(lt, 0.3, 1.0); pp("hanuman", { x: 620, y: 1760, s: 0.8, armL: [0.9, 0.4], armR: [0.9, 0.4], turn: 0.3, look: [-0.6, 0.4], smile: 0.8, fire: 1 - k, tail: 1.6 }, t);
    const wg = g.createLinearGradient(0, 1380, 0, 1700); wg.addColorStop(0, "rgba(40,130,200,.92)"); wg.addColorStop(1, "rgba(20,80,150,.97)"); g.fillStyle = wg; g.fillRect(-40, 1400, CW + 80, 600);
    g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 8; for (let i = 0; i < 8; i++) { const x = (i * 160 + lt * 80) % (CW + 200) - 100; g.beginPath(); g.moveTo(x, 1405); g.quadraticCurveTo(x + 40, 1388, x + 80, 1405); g.stroke(); }
    splash(620, 1420, (lt * 0.9) % 1); steam(t, 460, 1120 + 200 * k); }],
  [B(8), (lt, t) => { drawBG("shore", 0.5, 0.6, 1.15);                                    // back to Rama
    pp("rama", { x: 300, y: 1740, s: 0.8, armL: [0.3, 0.3], armR: [0.6, 0.6], turn: 0.5, look: [1, 0.3], brows: 0, smile: 0.7 }, t);
    pp("hanuman", { x: 780, y: 1640, s: 0.72, sit: 1, flip: 1, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0.5, look: [1, -0.3], smile: 0.8, brows: 1 }, t); }],
  [36.1, (lt, t) => { drawBG("shore", 0.75, 0.6, 2.3, 14); glow(540, 1000, 600, "rgba(255,220,120,1)", 0.4);
    pp("hanuman", { x: 560, y: 2330, s: 1.45, flip: 1, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0.4, look: [1, -0.1], brows: 1, smile: 0.9 }, t); }],
  [37.45, (lt, t) => { drawBG("shore", 0.25, 0.55, 2.3, 14); rays(540, 900, t, "rgba(255,230,150,.3)", 1);
    pp("rama", { x: 500, y: 2380, s: 1.42, armL: [0.3, 0.3], armR: [1.4, 0.8], turn: 0.5, look: [1, 0], brows: 0, smile: 0.9 }, t); }],
  [B(9), (lt, t) => { drawBG("sky", 0.5, 0.35, 1.3); const k = seg(lt, 0, 0.8);         // the lesson
    rays(540, 1000, t, "rgba(255,225,110,.35)", k); glow(540, 1050, 800, "rgba(255,210,90,1)", 0.6 * k);
    pp("hanuman", { x: 540, y: 1900, s: 1.0, armL: [0.6, 0.3], armR: [0.5, 0.2], hold: "gada", turn: 0, look: [0, 0], brows: 1, smile: 0.8 }, t);
    for (let i = 0; i < 12; i++) { const q = (t * 0.4 + i / 12) % 1; sparkle(540 + Math.cos(i * 2.1) * 420, 1800 - q * 1200, 24 * Math.sin(q * Math.PI), "rgba(255,240,150,.95)"); } }],
]; }

let SHOTS = [], SHAKE = [], FLASH = [], BIG = [];
READY_TL.then(() => {
  SHOTS = ({ 1: shotsP1, 2: shotsP2, 3: shotsP3 })[PART]();
  FLASH = SHOTS.map(s => s[0]).filter(a => a > 0);
  SHAKE = { 1: [[B(7), B(7) + 0.5], [15.4, 15.7], [17.7 + 0.9, 17.7 + 1.2], [T(6, 0.3) + 0.6, T(6, 0.3) + 1.3]], 2: [[T(3, 0.6), T(3, 0.6) + 0.4], [B(2), B(2) + 0.5]], 3: [[B(4) + 0.3, B(4) + 0.8], [18.3, 20.4]] }[PART];
  BIG = { 1: [B(7), 15.4], 2: [T(3, 0.6)], 3: [B(4) + 0.3] }[PART];
  document.querySelector("#hook .q1").textContent = HOOKS[PART][0]; document.querySelector("#hook .q2").textContent = HOOKS[PART][1];
  document.querySelector("#endtag span").textContent = ENDS[PART] || "";
});

// ------------------------------------------------------- captions: 2-3 words, spoken word gold, never on a face
let CHUNKS = [];
READY_TL.then(() => { for (const p of TL.paras) for (const s of p.subs) { const w = s.text.split(" ").map(x => x.replace(/["]/g, "")), tm = s.words;
  for (let i = 0; i < w.length; i += 3) { let n = Math.min(3, w.length - i); if (w.length - i === 4) n = 2; CHUNKS.push({ words: w.slice(i, i + n), times: tm.slice(i, i + n), start: tm[i], end: i + n < tm.length ? tm[i + n] : s.end + 0.25 }); } }
  for (let i = 1; i < CHUNKS.length; i++) if (CHUNKS[i - 1].end > CHUNKS[i].start) CHUNKS[i - 1].end = CHUNKS[i].start; });
const capEl = document.getElementById("cap"), hookEl = document.getElementById("hook"), hookBg = document.getElementById("hookbg"), flashEl = document.getElementById("flash");
const endEl = document.getElementById("endtag"), titleEl = document.getElementById("title"), chipEl = document.getElementById("chip");
let lastCap = null;
const hits = b => FACES.some(f => b[0] < f[2] && b[2] > f[0] && b[1] < f[3] && b[3] > f[1]);
function caption(t) {
  const c = CHUNKS.find(x => t >= x.start - 0.05 && t < x.end);
  if (c !== lastCap) { capEl.innerHTML = c ? c.words.map(w => `<span>${w}</span>`).join(" ") : ""; lastCap = c; capEl._y = null; }
  if (!c) return; capEl.querySelectorAll("span").forEach((e, i) => e.className = t >= c.times[i] - 0.02 && (i + 1 >= c.times.length || t < c.times[i + 1]) ? "on" : "");
  const w = [...capEl.children].reduce((a, e) => a + e.offsetWidth + 10, 20), box = y => [270 - w / 2, y - 6, 270 + w / 2, y + 50];
  if (capEl._y == null || hits(box(capEl._y))) { capEl._y = [612, 700, 520, 780, 430, 850].find(y => !hits(box(y))) ?? 612; capEl.style.top = capEl._y + "px"; }
}

// ------------------------------------------------------- frame
async function render(t) {
  await READY; NOW = t;
  FACES = []; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH);
  let si = SHOTS.findIndex((s, i) => i + 1 === SHOTS.length || t < SHOTS[i + 1][0]); const S = SHOTS[si], lt = t - S[0];
  const push = 1 + 0.035 * lt, sh = SHAKE.some(([a, b]) => t > a && t < b) ? 10 : 0;
  g.setTransform(push, 0, 0, push, CW / 2 * (1 - push) + Math.sin(t * 50) * sh, CH / 2 * (1 - push) + Math.cos(t * 43) * sh);
  S[1](lt, t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  const vg = g.createRadialGradient(CW / 2, CH / 2, CH * 0.35, CW / 2, CH / 2, CH * 0.75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(30,10,20,.35)"); g.fillStyle = vg; g.fillRect(0, 0, CW, CH);
  const hk = 1 - seg(t, 3.9, 4.25); hookEl.style.opacity = hk; hookBg.style.opacity = hk; hookEl.querySelector("i").style.left = (((t * 0.8) % 1.6) * 260 - 60).toFixed(0) + "px";
  hookEl.querySelector(".q2").style.filter = `brightness(${(1 + 0.12 * Math.sin(t * 4)).toFixed(3)})`;
  const f = Math.max(0, ...FLASH.map(a => t >= a ? 0.3 * (1 - seg(t, a, a + 0.12)) : 0), ...BIG.map(a => t >= a ? 0.85 * (1 - seg(t, a, a + 0.4)) : 0));
  flashEl.style.opacity = f.toFixed(3);
  const e = ENDS[PART] ? seg(t, B(10) + 0.2, B(10) + 0.5) : 0; endEl.style.opacity = e; endEl.style.transform = `scale(${(1 + 0.04 * Math.sin(t * 6)).toFixed(3)})`;
  titleEl.style.opacity = PART === 3 ? seg(t, 40.8, 41.2) : 0;
  const chipOn = PART === 2 && t > T(4, 0.62) + 0.2 && t < B(5); chipEl.style.opacity = chipOn ? 1 : 0; if (chipOn) { chipEl.textContent = "फुर्र! 💨"; chipEl.style.left = "300px"; chipEl.style.top = "150px"; }
  caption(t);
}
window.render = render;
if (Q.has("clean")) { const st = document.createElement("style"); st.textContent = ".ov{display:none!important}"; document.head.appendChild(st); }
const READY = Promise.all([READY_TL, document.fonts.load("800 40px 'Baloo 2'")]).then(() => document.fonts.ready);
window.READY = READY;
if (!RENDER) { const s0 = performance.now(); const loop = async () => { await render(((performance.now() - s0) / 1000) % window.DURATION); requestAnimationFrame(loop); }; READY.then(loop); }

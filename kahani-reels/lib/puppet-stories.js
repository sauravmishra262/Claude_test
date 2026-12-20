// ===================================================================== 5 Hanuman stories, puppet style: hanuman-puppet-stories.html?s=1..5
// Voice: voiceover/hanuman-stories/s{N}-timeline.json + -env.json. Each reel opens on its most dramatic moment (cold open),
// cuts every ~1.5-2 s, and ends on the opening shot again so the reel loops.
const Q = new URLSearchParams(location.search), RENDER = Q.has("render"), ST = +(Q.get("s") || 1);
let TL = null, ENV = [];
const VO = "voiceover/hanuman-stories/s" + ST;
const READY_TL = Promise.all([fetch(VO + "-timeline.json").then(r => r.json()), fetch(VO + "-env.json").then(r => r.json())])
  .then(([d, e]) => { TL = d; ENV = e; window.DURATION = Math.round((d.duration + 0.8) * 10) / 10; });
const env = t => { const i = t * 30, a = Math.floor(i), f = i - a; return lerp(ENV[a] || 0, ENV[a + 1] || 0, f); };
const PA = i => TL.paras[i], B = i => i <= 0 ? 0 : (PA(i - 1).end + PA(i).start) / 2, T = (i, f) => PA(i).start + f * (PA(i).end - PA(i).start);
let NOW = 0, SPEAK = [];
const talk = who => SPEAK.some(([w, a, b]) => w === who && NOW >= a && NOW <= b) ? clamp(env(NOW) * 1.15) : 0;
const SEED = { hanuman: 1, baby: 2, bear: 3, sage: 4, vanara: 5, vanara2: 6, surasa: 7, sita: 8, rama: 9, ravana: 10, guardG: 11, guardR: 12, bhima: 13, oldmonkey: 14, makar: 15, ahiravan: 16, lakshman: 17, hanumanS: 18 };
const pp = (kind, P, who = kind) => puppet(kind, Object.assign({ blink: blinkAt(NOW, SEED[kind] + P.x * 0.001), mouth: talk(who) }, P), NOW);
function qmark(x, y, s, t, ch = "?") { g.save(); g.translate(x, y + Math.sin(t * 5) * 10); g.rotate(Math.sin(t * 3) * 0.12); g.font = `800 ${180 * s}px 'Baloo 2'`; g.textAlign = "center"; g.lineWidth = 14 * s; g.strokeStyle = OL; g.strokeText(ch, 0, 0); g.fillStyle = "#ffd84a"; g.fillText(ch, 0, 0); g.restore(); }
function bang(x, y, s, t) { g.save(); g.translate(x, y); g.scale(1 + 0.08 * Math.sin(t * 20), 1); g.font = `800 ${200 * s}px 'Baloo 2'`; g.textAlign = "center"; g.lineWidth = 16 * s; g.strokeStyle = OL; g.strokeText("!", 0, 0); g.fillStyle = "#ff4a3a"; g.fillText("!", 0, 0); g.restore(); }
const fly = (o) => { const P = Object.assign({ fly: 1, rot: 1.15, armL: [2.2, 0.5], armR: [3.0, 0.05], turn: 0.7, look: [1, 0.6], brows: 1, smile: 0.5, eyes: 1.1 }, o);
  P.x -= Math.sin(P.rot) * 500 * P.s * (P.flip ? -1 : 1); P.y += Math.cos(P.rot) * 500 * P.s; return P; };
const tint = (col) => { g.fillStyle = col; g.fillRect(-40, -40, CW + 80, CH + 80); };
// Rama and Lakshmana riding on Hanuman's shoulders (x, y = Hanuman's feet; s = Hanuman's scale)
function riders(x, y, s, flip) { const d = flip ? -1 : 1; pp("rama", { x: x - 150 * s * d, y: y - 690 * s, s: 0.33 * s, sit: 1, flip, armL: [0.6, 0.4], armR: [1.2, 0.6], turn: 0.4, smile: 0.8 }); pp("lakshman", { x: x + 150 * s * d, y: y - 690 * s, s: 0.33 * s, sit: 1, flip, armL: [0.6, 0.4], armR: [1.2, 0.6], turn: 0.4, smile: 0.8 }); }

// ------------------------------------------------------- CLEAN look (owner: "very cluttered, text not readable")
// no rays / sparks / sweat / VS / shock lines / speed lines / question marks; every background slightly blurred so characters pop
for (const f of ["shock", "sweat", "speedLines", "windLines", "vs", "clashSparks", "qmark", "bang", "rays", "sparkle"]) window[f] = () => {};
const _drawBG = drawBG; window.drawBG = (n, u, v, z, b = 0) => _drawBG(n, u, v, z, Math.max(b, 4));
// hook background: the scene, heavily blurred and darkened, so only the one character stands out
function hookBG(n, u, v, z) { _drawBG(n, u, v, z, 16); g.fillStyle = "rgba(10,4,20,.25)"; g.fillRect(-40, -40, CW + 80, CH + 80); }
// plain dark band over the top third so the hook text is always readable
function topShade() { if (NOW > 4.3 && NOW < TL.duration - 1.7) return; const gr = g.createLinearGradient(0, 0, 0, 760); gr.addColorStop(0, "rgba(12,4,22,.85)"); gr.addColorStop(0.6, "rgba(12,4,22,.55)"); gr.addColorStop(1, "rgba(12,4,22,0)"); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = gr; g.fillRect(0, 0, CW, 760); g.restore(); }

// ------------------------------------------------------- story configs: hook text, speakers (para -> who), shots, sound hits
const STORIES = {
// 1. Bhima and the old monkey's tail ------------------------------------------------------------------------
1: { hook: ["भीम भी ये पूँछ", "नहीं उठा पाए! 😳"], speak: { 3: "bhima", 4: "oldmonkey", 7: "bhima" },
 shots: () => { const H = (lt, t) => { hookBG("forest", 0.6, 0.72, 1.6);                       // clean hook: Bhima alone, straining at the tail
    longTail(1180, 1900, 880 + Math.sin(t * 30) * 4, 1470, t);
    pp("bhima", { x: 420, y: 2180, s: 1.15, armL: [-0.9, 0.2], armR: [1.0, 0.9], turn: 0.5, look: [1, 0.3], brows: -1, blink: 0.4, mouth: 0.25, smile: -0.6, flush: 0.5, tilt: -0.06 }); topShade(); };
  return [
  [0, H],
  [2.5, (lt, t) => { drawBG("forest", 0.5, 0.62, 1.2); const pull = Math.sin(t * 26) * 6;       // the wide shot: a calm old monkey
    longTail(860, 1640, 420 + pull, 1500, t);
    pp("oldmonkey", { x: 860, y: 1700, s: 0.5, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [0.4, 1.6], turn: 0.5, look: [1, 0], smile: 0.8, blink: 0.5 });
    pp("bhima", { x: 260 + pull, y: 1760, s: 0.78, armL: [-1.2, 0.4], armR: [1.0, 0.9], turn: 0.5, look: [1, 0.4], brows: -1, flush: 0.7, smile: -0.5 }); sweat(260, 1050, t, 5); }],
  [B(1), (lt, t) => { drawBG("forest", 0.3 + lt * 0.05, 0.6, 1.15); const step = Math.abs(Math.sin(lt * 6)) * 25;   // Bhima of the Mahabharata
    pp("bhima", { x: lerp(260, 520, lt / 2.4), y: 1780 - step, s: 0.9, hold: "gada", armL: [0.4, 0.3], armR: [0.5, 0.2], turn: 0.5, look: [1, 0], brows: 1, smile: 0.8 }); }],
  [B(2), (lt, t) => { drawBG("forest", 0.5, 0.64, 1.2);                                          // an old monkey, tail across the path
    longTail(800, 1650, 100, 1560, t);
    pp("oldmonkey", { x: 820, y: 1720, s: 0.7, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [0.4, 1.6], turn: 0.4, look: [0.3, 0.4], smile: 0.3, blink: 1 }); }],
  [T(2, 0.55), (lt, t) => { drawBG("forest", 0.7, 0.62, 2.2, 12);
    pp("oldmonkey", { x: 560, y: 2150, s: 1.3, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [0.4, 1.6], turn: 0.3, look: [0.3, 0.3], smile: 0.4, blink: 0.85 + 0.15 * Math.sin(t * 2), tilt: 0.06 }); }],
  [B(3), (lt, t) => { drawBG("forest", 0.3, 0.6, 2.2, 12);                                        // "Hey monkey! Move!"
    pp("bhima", { x: 470, y: 2250, s: 1.35, hold: "gada", armL: [0.4, 0.3], armR: [1.55, 0.1], point: 1, turn: 0.5, look: [1, 0.2], brows: -1, smile: -0.5 }); shock(470, 1100, 260, t); }],
  [T(3, 0.62), (lt, t) => { drawBG("forest", 0.7, 0.62, 2.2, 12);
    pp("oldmonkey", { x: 560, y: 2150, s: 1.3, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [0.4, 1.6], turn: 0.4, look: [1, 0], smile: 0.5, blink: lt < 0.4 ? 1 : 0.3 }); }],
  [B(4), (lt, t) => { drawBG("forest", 0.5, 0.64, 1.3);                                          // "I am too old, son... you move it"
    longTail(800, 1680, 300, 1600, t);
    pp("bhima", { x: 250, y: 1800, s: 0.82, hold: "gada", armL: [0.4, 0.3], armR: [0.6, 0.2], turn: 0.5, look: [1, 0.3], brows: -1, smile: -0.3 });
    pp("oldmonkey", { x: 820, y: 1740, s: 0.62, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [1.1, 0.4], turn: 0.5, look: [1, 0], smile: 0.6, blink: 0.3 }); }],
  [T(4, 0.55), (lt, t) => { drawBG("forest", 0.7, 0.62, 2.2, 12);
    pp("oldmonkey", { x: 560, y: 2150, s: 1.3, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [1.2, 0.4], turn: 0.5, look: [1, 0], smile: 0.7, blink: 0.3 }); }],
  [B(5), (lt, t) => { drawBG("forest", 0.3, 0.6, 2.2, 12);                                        // Bhima laughs
    pp("bhima", { x: 470, y: 2250, s: 1.35, armL: [0.4, 0.3], armR: [0.9, 1.6], turn: 0.4, look: [1, 0.5], brows: 1, mouth: 0.6 + 0.3 * Math.abs(Math.sin(t * 9)), smile: 1, tilt: -0.05 * Math.sin(t * 9) }); }],
  [T(5, 0.42), (lt, t) => { drawBG("forest", 0.55, 0.7, 1.6, 6); const tug = Math.sin(t * 22) * 8;  // one hand... nothing
    longTail(1180, 1450, 800 + tug, 1360, t);
    pp("bhima", { x: 300 + tug, y: 2000, s: 1.05, armL: [0.4, 0.3], armR: [1.0, 0.9], turn: 0.5, look: [1, 0.4], brows: 2, flush: 0.4, smile: -0.2 }); qmark(560, 760, 0.9, t); }],
  [B(6), (lt, t) => { H(lt, t); }],                                                              // both hands, sweating
  [T(6, 0.62), (lt, t) => { drawBG("forest", 0.5, 0.62, 1.2); const k = easeOut(seg(lt, 0, 0.5));  // falls on his back
    longTail(860, 1640, 420, 1560, t);
    pp("oldmonkey", { x: 860, y: 1700, s: 0.5, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [0.4, 1.6], turn: 0.5, look: [1, 0.3], smile: 0.9, blink: 0.4 });
    pp("bhima", { x: 300, y: 1800 + 30 * k, s: 0.78, sit: 1, armL: [0.9, 0.3], armR: [0.9, 0.3], turn: 0.3, look: [Math.sin(t * 6), Math.cos(t * 6)], eyes: 1.3, brows: 2, mouth: 0.5, smile: -0.3, flush: 0.5, tilt: 0.1 * Math.sin(t * 4) }); sweat(300, 1180, t, 5);
    for (let i = 0; i < 4; i++) sparkle(300 + Math.cos(t * 5 + i * 1.57) * 120, 1050 + Math.sin(t * 5 + i * 1.57) * 30, 22, "#ffe45a"); }],
  [B(7), (lt, t) => { drawBG("forest", 0.5, 0.64, 1.3);                                          // "Who are you, Lord?"
    pp("bhima", { x: 280, y: 1780, s: 0.82, sit: 1, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0.5, look: [1, -0.2], brows: 2, smile: 0.2 });
    pp("oldmonkey", { x: 800, y: 1740, s: 0.62, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [0.4, 1.6], turn: 0.5, look: [1, 0], smile: 0.8, blink: 0.2 }); }],
  [T(7, 0.55), (lt, t) => { drawBG("forest", 0.5, 0.5, 1.2); const k = seg(lt, 0.1, 0.7);        // ...and the monkey became Hanuman!
    rays(560, 900, t, "rgba(255,220,90,.35)", k); glow(560, 1000, 800, "rgba(255,210,90,1)", 0.8 * k);
    if (k < 0.5) pp("oldmonkey", { x: 600, y: 1800, s: 0.75, sit: 1, flip: 1, notail: 1, armL: [0.5, 1.9], armR: [0.4, 1.6], turn: 0.2, smile: 0.8, alpha: 1 - k * 2 });
    else pp("hanuman", { x: 600, y: 1900, s: lerp(0.8, 1.05, seg(lt, 0.35, 1.2)), flip: 1, hold: "gada", armL: [0.6, 0.3], armR: [0.5, 0.2], turn: 0.3, look: [1, 0], brows: 1, smile: 0.8 });
    if (lt > 0.25 && lt < 1.0) poof(600, 1300, seg(lt, 0.25, 1.0)); }],
  [B(8), (lt, t) => { drawBG("forest", 0.5, 0.55, 1.2); for (const a of [-0.6, -0.2, 0.2]) windLines(540, 900 + a * 300, Math.PI + a, t, 400);   // brothers, sons of the Wind
    pp("bhima", { x: 280, y: 1820, s: 0.85, armL: [0.4, 0.3], armR: [1.2, 1.0], turn: 0.5, look: [1, -0.1], brows: 1, smile: 0.9 });
    pp("hanuman", { x: 790, y: 1820, s: 0.9, flip: 1, armL: [0.4, 0.3], armR: [1.2, 1.0], turn: 0.5, look: [1, -0.1], brows: 1, smile: 0.9 }); }],
  [T(8, 0.55), (lt, t) => { drawBG("forest", 0.7, 0.55, 2.2, 12); rays(540, 900, t, "rgba(255,230,150,.3)", 1);
    pp("hanuman", { x: 560, y: 2330, s: 1.45, flip: 1, armL: [0.4, 0.3], armR: [1.3, 1.2], turn: 0.4, look: [1, 0], brows: 1, smile: 0.9 }); }],
  [B(9), (lt, t) => { drawBG("forest", 0.5, 0.6, 1.25);                                           // the lesson: no pride in strength
    pp("bhima", { x: 300, y: 1800, s: 0.82, sit: 1, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0.5, look: [1, -0.3], brows: 2, smile: 0.5 });
    pp("hanuman", { x: 780, y: 1820, s: 0.9, flip: 1, armL: [0.4, 0.3], armR: [2.3, 0.5], turn: 0.5, look: [1, 0.2], smile: 0.8 }); glow(620, 960, 200, "rgba(255,240,170,1)", 0.6); }],
  [TL.duration - 1.6, H]]; },
 hits: () => [0.02, B(3), B(6), T(6, 0.62), T(7, 0.55) + 0.3] },

// 2. Makardhwaj, Hanuman's son ------------------------------------------------------------------------------
2: { hook: ["हनुमान जी का बेटा?", "और वो भी दुश्मन! 😱"], speak: { 6: "makar", 7: "hanuman" },
 shots: () => { const H = (lt, t) => { hookBG("gate", 0.5, 0.62, 1.5);                         // clean hook: Makardhwaj alone, proud, with his spear
    pp("makar", { x: 560, y: 2230, s: 1.3, flip: 1, hold: "spear", armL: [1.0, 1.4], armR: [0.5, 0.8], turn: 0.3, look: [0.5, 0], brows: 1, smile: 0.6, blink: 0, eyes: 1.1 }); topShade(); };
  const H2 = (lt, t) => { drawBG("gate", 0.5, 0.62, 1.4, 6); const k = Math.sin(t * 7);              // father vs son (story middle)
    pp("hanuman", { x: 260 + k * 10, y: 1900, s: 0.92, hold: "gadaUp", armL: [0.6, 0.4], armR: [2.5, 0.3], turn: 0.5, look: [1, 0], brows: -1, smile: -0.2 });
    pp("makar", { x: 820 - k * 10, y: 1900, s: 0.92, flip: 1, hold: "gadaUp", armL: [0.6, 0.4], armR: [2.5, 0.3], turn: 0.5, look: [1, 0], brows: -1, smile: -0.2 }); };
  return [
  [0, H],
  [B(1), (lt, t) => { drawBG("fire", 0.5, 0.5, 1.1); cityFire(t, 1320); embers(t, 50);           // after burning Lanka
    pp("hanuman", fly({ x: lerp(300, 640, lt / 1.8), y: 900, s: 0.75, fire: 1 }), t); }],
  [T(1, 0.5), (lt, t) => { drawBG("seaday", 0.5, 0.6, 1.2); const k = seg(lt, 0.3, 1.0);          // cools his tail in the sea
    pp("hanuman", { x: 620, y: 1760, s: 0.8, armL: [0.9, 0.4], armR: [0.9, 0.4], turn: 0.3, look: [-0.6, 0.4], smile: 0.8, fire: 1 - k, tail: 1.6 });
    const wg = g.createLinearGradient(0, 1380, 0, 1700); wg.addColorStop(0, "rgba(40,130,200,.92)"); wg.addColorStop(1, "rgba(20,80,150,.97)"); g.fillStyle = wg; g.fillRect(-40, 1400, CW + 80, 600);
    splash(620, 1420, (lt * 0.9) % 1); steam(t, 460, 1120 + 200 * k); }],
  [B(2), (lt, t) => { drawBG("seaday", 0.5, 0.5, 2.2, 12); const q = seg(lt, 0.6, 1.8);           // one drop of sweat falls
    pp("hanuman", { x: 540, y: 2330, s: 1.45, armL: [0.3, 0.3], armR: [2.6, 1.4], turn: 0.2, look: [0.6, 0.8], smile: 0.6 });
    glow(760, lerp(1000, 1900, q), 120, "rgba(255,240,170,1)", 1); ell(760, lerp(1000, 1900, q), 22, 30, "#bfeaff", 4); }],
  [T(2, 0.45), (lt, t) => { drawBG("underwater", 0.5, 0.5, 1.1); const k = seg(lt, 0, 1.6);       // a giant fish swallows it
    const dy = lerp(300, 900, clamp(k * 1.4)); if (k < 0.75) { glow(560, dy, 120, "rgba(255,240,170,1)", 1); ell(560, dy, 18, 24, "#ffffff", 3); }
    fish(lerp(-200, 430, easeOut(k)), 1000, 1.1, 0, t, k > 0.55 && k < 0.8 ? 1 : 0.3); }],
  [B(3), (lt, t) => { drawBG("underwater", 0.5, 0.55, 1.3); const k = seg(lt, 0.2, 1.2);          // ...and from the fish: Makardhwaj!
    if (k < 0.6) { fish(540, 1150, 1.0, 0, t, 0.2); glow(540, 1150, 500, "rgba(255,240,170,1)", k * 1.5); }
    else { rays(540, 900, t, "rgba(255,230,140,.35)", 1); pp("makar", { x: 540, y: 1840, s: lerp(0.7, 0.95, seg(lt, 0.7, 1.6)), armL: [2.4, 1.3], armR: [2.4, 1.3], turn: 0, look: [0, 0], brows: 1, smile: 0.9 }); }
    if (lt > 0.6 && lt < 1.5) poof(540, 1150, seg(lt, 0.6, 1.5)); }],
  [B(4), (lt, t) => { drawBG("patala", 0.5, 0.6, 1.15); whirl(540, 1500, t, 1);                 // Ahiravan takes Rama and Lakshmana to Patala
    pp("ahiravan", { x: lerp(780, 600, lt / 1.6), y: 1860, s: 0.9, flip: 1, armL: [1.2, 1.5], armR: [1.2, 1.5], turn: 0.4, look: [1, 0.3], brows: -1, smile: 0.8, mouth: 0.5 });
    pp("rama", { x: lerp(600, 420, lt / 1.6), y: 1120, s: 0.3, rot: -1.45, blink: 1, smile: 0.3 }); pp("lakshman", { x: lerp(690, 510, lt / 1.6), y: 1060, s: 0.3, rot: -1.45, blink: 1, smile: 0.3 }); }],
  [T(4, 0.55), (lt, t) => { drawBG("patala", 0.5, 0.5, 2.0, 10);
    pp("ahiravan", { x: 560, y: 2300, s: 1.35, flip: 1, armL: [0.9, 1.3], armR: [0.9, 1.3], turn: 0.3, look: [0.6, 0], brows: -1, mouth: 0.4 + 0.35 * Math.abs(Math.sin(t * 9)), smile: 0.7 }); }],
  [B(5), (lt, t) => { drawBG("patala", 0.5, 0.45, 1.2); speedLines(t, Math.PI / 2, 20, "rgba(200,150,255,.5)");   // Hanuman dives down to rescue
    pp("hanuman", fly({ x: 540, y: lerp(700, 1000, lt / 1.8), s: 0.8, rot: 2.6, armR: [3.0, 0.05], turn: 0.3, look: [0, 1], brows: -1 }), t); }],
  [T(5, 0.45), (lt, t) => { drawBG("gate", 0.5, 0.65, 1.15);                                       // a guard at the gate!
    pp("hanuman", { x: 200, y: 1880, s: 0.72, armL: [0.4, 0.3], armR: [0.5, 0.3], turn: 0.6, look: [1, 0], brows: 1, eyes: 1.2, smile: -0.1 });
    pp("makar", { x: 760, y: 1880, s: 0.85, flip: 1, hold: "spear", armL: [1.3, 0.4], armR: [0.5, 0.8], turn: 0.5, look: [1, 0], brows: -1, smile: -0.3 }); }],
  [B(6), (lt, t) => { drawBG("gate", 0.6, 0.6, 2.2, 12);                                           // "I am Makardhwaj, Hanuman's son!"
    pp("makar", { x: 600, y: 2330, s: 1.42, flip: 1, hold: "spear", armL: [1.0, 1.4], armR: [0.5, 0.8], turn: 0.5, look: [1, 0], brows: -1, smile: 0.2 }); }],
  [B(7), (lt, t) => { drawBG("gate", 0.3, 0.6, 2.2, 12);                                           // "My son?!"
    pp("hanuman", { x: 470, y: 2330, s: 1.45, armL: [0.4, 0.3], armR: [0.4, 0.3], turn: 0.4, look: [1, 0], eyes: 1.4, brows: 1, smile: -0.2 }); bang(860, 760, 0.8, t); }],
  [T(7, 0.4), H2],                                                                                  // father and son fight
  [T(7, 0.72), (lt, t) => { drawBG("gate", 0.5, 0.62, 1.3, 4); const k = Math.sin(t * 9);
    pp("makar", { x: 760, y: 1880 - Math.abs(k) * 40, s: 0.85, flip: 1, armL: [2.0, 0.6], armR: [2.4, 0.4], turn: 0.4, look: [1, 0], brows: -1, mouth: 0.5, rot: 0.1 * k });
    pp("hanuman", { x: 260, y: 1880, s: 0.85, hold: "gada", armL: [0.6, 0.3], armR: [1.9, 0.2], turn: 0.5, look: [1, 0], brows: -1, smile: 0 }); clashSparks(560, 1250, t); }],
  [B(8), (lt, t) => { drawBG("gate", 0.5, 0.62, 1.3); const k = easeOut(seg(lt, 0, 0.7));         // tied up in Hanuman's tail
    pp("hanuman", { x: 250, y: 1880, s: 0.8, armL: [0.4, 0.3], armR: [0.9, 0.5], turn: 0.5, look: [1, 0], smile: 0.8, brows: 1 });
    pp("makar", { x: 760, y: 1880, s: 0.8, flip: 1, armL: [0.15, 0.1], armR: [0.15, 0.1], turn: 0.4, look: [1, 0], brows: 2, mouth: 0.3, smile: -0.5 });
    g.save(); g.globalAlpha = k; ropeCoils(760, 1600, 0.85); g.restore(); }],
  [T(8, 0.5), (lt, t) => { drawBG("patala", 0.5, 0.3, 1.3); speedLines(t, -Math.PI / 2, 20, "rgba(255,230,150,.5)");   // Rama and Lakshmana rescued
    const y = lerp(2000, 1800, lt / 1.6); pp("hanuman", { x: 540, y, s: 0.85, fly: 1, armL: [0.6, 0.3], armR: [0.6, 0.3], turn: 0, smile: 0.9, brows: 1 }); riders(540, y, 0.85); }],
  [B(9), (lt, t) => { drawBG("palace", 0.5, 0.6, 1.2); const k = seg(lt, 0.4, 1.0);               // Rama crowns Makardhwaj king
    pp("rama", { x: 250, y: 1860, s: 0.82, armL: [0.3, 0.3], armR: [1.6, 0.6], turn: 0.5, look: [1, 0.2], smile: 0.8 });
    pp("makar", { x: 780, y: 1860, s: 0.8, flip: 1, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0.5, look: [1, -0.2], smile: 0.9, brows: 1 });
    glow(780, 1050, 260, "rgba(255,230,140,1)", k); for (let i = 0; i < 8; i++) sparkle(780 + Math.cos(i + t * 3) * 160, 1050 + Math.sin(i + t * 3) * 120, 24 * k, "#fff6c0"); }],
  [TL.duration - 1.5, H]]; },
 hits: () => [0.02, T(2, 0.45) + 1.0, B(7), T(7, 0.4), T(7, 0.72)] },

// 3. Panchmukhi Hanuman -------------------------------------------------------------------------------------
3: { hook: ["हनुमान जी के", "5 मुख क्यों? 🔥"], speak: { 8: "ahiravan" },
 shots: () => { const H = (lt, t, hi = -1, blow = 0) => { hookBG("patala", 0.5, 0.5, 1.25);   // cold open: five faces blazing
    panchmukhi(540, 2050, 1.0, t, 4, hi, blow);
    pp("hanuman", { x: 540, y: 2050, s: 1.0, armL: [1.2, 0.5], armR: [1.2, 0.5], turn: 0, look: [0, 0], brows: -1, smile: 0.3, eyes: 1.15, mouth: blow }); topShade(); };
  const lamps = (lit, t) => [[160, 1250], [920, 1250], [270, 1650], [810, 1650], [540, 1080]].forEach(([x, y], i) => { const l = typeof lit === "function" ? lit(i) : lit; diya(x, y, 0.9, t, l, i); if (l < 0.95 && l > 0) smoke(x, y - 80, 1 - l); });
  return [
  [0, H],
  [B(1), (lt, t) => { drawBG("camp", 0.5, 0.65, 1.15);                                              // Ahiravan sneaks up on the sleeping brothers
    pp("rama", { x: 160, y: 1600, s: 0.5, rot: -1.5, flip: 1, blink: 1, smile: 0.3 }); pp("lakshman", { x: 120, y: 1760, s: 0.5, rot: -1.5, flip: 1, blink: 1, smile: 0.3 });
    pp("ahiravan", { x: lerp(980, 800, lt / 2.4), y: 1780, s: 0.88, flip: 1, armL: [1.4, 0.8], armR: [1.4, 0.8], turn: 0.5, look: [1, 0.5], brows: -1, smile: 0.7 }); }],
  [T(1, 0.5), (lt, t) => { drawBG("patala", 0.5, 0.5, 1.15); whirl(540, 1500, t, 1);
    pp("ahiravan", { x: 560, y: 1860, s: 0.9, flip: 1, armL: [1.2, 1.5], armR: [1.2, 1.5], turn: 0.4, look: [1, 0.3], brows: -1, smile: 0.8, mouth: 0.5 });
    pp("rama", { x: 380, y: 1120, s: 0.3, rot: -1.45, blink: 1, smile: 0.3 }); pp("lakshman", { x: 470, y: 1060, s: 0.3, rot: -1.45, blink: 1, smile: 0.3 }); }],
  [B(2), (lt, t) => { drawBG("patala", 0.5, 0.62, 1.2);                                             // ready to sacrifice them
    pp("rama", { x: 200, y: 1800, s: 0.6, sit: 1, armL: [0.2, 0.1], armR: [0.2, 0.1], turn: 0.5, look: [1, 0], brows: 2, smile: -0.3 }); pp("lakshman", { x: 440, y: 1830, s: 0.58, sit: 1, armL: [0.2, 0.1], armR: [0.2, 0.1], turn: 0.5, look: [1, 0], brows: 2, smile: -0.3 });
    pp("ahiravan", { x: 850, y: 1880, s: 0.9, flip: 1, armL: [2.4, 0.6], armR: [2.4, 0.6], turn: 0.5, look: [1, 0], brows: -1, mouth: 0.4 + 0.3 * Math.abs(Math.sin(t * 8)), smile: 0.8 }); }],
  [T(2, 0.5), (lt, t) => { drawBG("patala", 0.5, 0.5, 2.0, 10);
    pp("ahiravan", { x: 560, y: 2300, s: 1.35, flip: 1, armL: [0.9, 1.3], armR: [0.9, 1.3], turn: 0.2, look: [0.4, 0], brows: -1, mouth: 0.3, smile: 0.7 }); shock(560, 1100, 300, t); }],
  [B(3), (lt, t) => { drawBG("patala", 0.5, 0.55, 1.15); lamps(1, t);                              // his life is in five lamps
    glow(540, 1450, 200, "rgba(200,80,255,1)", 0.9); g.strokeStyle = "rgba(220,140,255,.6)"; g.lineWidth = 6; g.setLineDash([16, 14]);
    for (const [x, y] of [[160, 1200], [920, 1200], [270, 1600], [810, 1600], [540, 1030]]) { g.beginPath(); g.moveTo(540, 1450); g.lineTo(x, y); g.stroke(); } g.setLineDash([]);
    sparkle(540, 1450, 60 + 10 * Math.sin(t * 8), "#f0c0ff"); }],
  [T(3, 0.5), (lt, t) => { drawBG("patala", 0.3 + lt * 0.1, 0.6, 2.2, 10); diya(330 + lt * 80, 1300, 2.2, t, 1, 0); diya(830 + lt * 80, 1650, 1.6, t, 1, 2); }],
  [B(4), (lt, t) => { drawBG("patala", 0.5, 0.6, 1.15); lamps(1, t);                               // all five at the same instant!
    pp("hanuman", { x: 540, y: 1880, s: 0.75, armL: [0.4, 0.3], armR: [2.6, 1.4], turn: 0, look: [Math.sin(t * 3), -0.3], brows: 1, smile: -0.1 }); qmark(830, 900, 1, t, "5?"); }],
  [B(5), (lt, t) => { drawBG("patala", 0.5, 0.5, 2.0, 10); const k = seg(lt, 0.2, 1.0);           // he changes form
    rays(540, 1000, t, "rgba(255,220,90,.35)", k); glow(540, 1000, 700, "rgba(255,210,90,1)", 0.8 * k);
    pp("hanuman", { x: 540, y: 2300, s: 1.4, armL: [0.4, 0.3], armR: [0.4, 0.3], turn: 0, look: [0, -0.2], brows: -1, eyes: 1 + 0.3 * k, smile: 0.2 }); }],
  [T(5, 0.5), (lt, t) => { drawBG("patala", 0.5, 0.5, 1.25, 4); const k = seg(lt, 0.1, 1.6) * 4;   // five heads appear
    panchmukhi(540, 2050, 1.0, t, k); pp("hanuman", { x: 540, y: 2050, s: 1.0, armL: [1.2, 0.5], armR: [1.2, 0.5], turn: 0, brows: -1, smile: 0.3, eyes: 1.15 });
    for (let i = 0; i < 4; i++) { const a = k - i; if (a > 0 && a < 1) poof([295, 785, 395, 685][i], [1240, 1240, 1010, 1010][i], a); } }],
  [B(6), (lt, t) => { const d = (PA(6).end - PA(6).start) / 5, i = clamp(Math.floor((t - PA(6).start) / d), 0, 4); H(lt, t, [0, 1, 2, 3, 4][i]); }],   // each face lights up as it is named
  [B(7), (lt, t) => { H(lt, t, -1, 0.9); for (const [x, y, a] of [[540, 1100, -Math.PI / 2], [330, 1200, Math.PI], [750, 1200, 0], [360, 1040, -2.4], [720, 1040, -0.7]]) windLines(x, y, a, t, 300); }],   // one breath
  [T(7, 0.45), (lt, t) => { drawBG("patala", 0.5, 0.55, 1.15); lamps(i => 1 - seg(lt, 0.05 + i * 0.12, 0.3 + i * 0.12), t); }],   // all five go out
  [B(8), (lt, t) => { drawBG("patala", 0.5, 0.5, 2.0, 10); tint("rgba(0,0,0,.3)");                // "This can't be!"
    pp("ahiravan", { x: 560, y: 2300, s: 1.35, flip: 1, armL: [2.4, 1.0], armR: [2.4, 1.0], turn: 0, look: [0, -0.5], eyes: 1.35, brows: 1, smile: -0.6 }); shock(560, 1100, 320, t); }],
  [T(8, 0.55), (lt, t) => { drawBG("patala", 0.5, 0.55, 1.2); const k = seg(lt, 0.1, 1.2);        // and he was finished
    pp("ahiravan", { x: 760, y: 1880, s: 0.85, flip: 1, rot: -0.9 * easeOut(k), armL: [2.4, 1.0], armR: [2.4, 1.0], eyes: 1.3, brows: 1, smile: -0.6, alpha: 1 - seg(lt, 0.8, 1.6) });
    pp("hanuman", { x: 260, y: 1880, s: 0.85, hold: "gadaUp", armL: [0.6, 0.4], armR: [2.5, 0.3], turn: 0.5, look: [1, 0], brows: -1, smile: 0.5 }); if (lt > 0.8) poof(760, 1500, seg(lt, 0.8, 1.6)); }],
  [B(9), (lt, t) => { drawBG("camp", 0.5, 0.4, 1.2); speedLines(t, -Math.PI / 2, 18, "rgba(255,230,150,.5)");   // back with Rama and Lakshmana
    const y = lerp(2050, 1850, lt / 3); pp("hanuman", { x: 540, y, s: 0.85, fly: 1, armL: [0.6, 0.3], armR: [0.6, 0.3], turn: 0, smile: 0.9, brows: 1 }); riders(540, y, 0.85); }],
  [T(9, 0.5), (lt, t) => { drawBG("camp", 0.5, 0.4, 2.0, 10); rays(540, 900, t, "rgba(255,230,150,.3)", 1);
    pp("rama", { x: 540, y: 2350, s: 1.4, armL: [0.3, 0.3], armR: [1.4, 0.8], turn: 0.1, look: [0, 0], smile: 0.9 }); }],
  [TL.duration - 1.6, H]]; },
 hits: () => [0.02, T(2, 0.5), B(5) + 0.2, B(7), B(8), T(8, 0.55) + 0.8] },

// 4. Hanuman's own Ramayana, thrown into the sea --------------------------------------------------------------
4: { hook: ["अपनी रामायण", "समुद्र में फेंकी? 🌊"], speak: { 4: "hanuman", 5: "sage", 8: "hanuman" },
 shots: () => { const H = (lt, t) => { hookBG("cliff", 0.4, 0.6, 1.4);                          // clean hook: Hanuman lifts his Ramayana to throw it
    slab(540, 1010 + Math.sin(t * 3) * 8, 1.05, 0, 1, t);
    pp("hanuman", { x: 540, y: 2200, s: 1.2, armL: [2.8, 0.2], armR: [2.8, 0.2], turn: 0, look: [0, -0.1], brows: 1, smile: 0.7 }); topShade(); };
  const H2 = (lt, t) => { drawBG("cliff", 0.35, 0.62, 1.35, 4); const k = ((t * 0.55) % 1);        // hurling the rocks (story middle)
    pp("hanuman", { x: 330, y: 1960, s: 1.12, armL: [0.8, 0.4], armR: [2.9 - k * 1.2, 0.2], turn: 0.5, look: [1, -0.2], brows: -1, smile: 0.4, mouth: 0.3 });
    slab(lerp(620, 960, k), 900 - Math.sin(k * Math.PI) * 300 + k * 450, 1.0, k * 4, 1, t); };
  return [
  [0, H],
  [B(1), (lt, t) => { drawBG("himalaya", 0.6, 0.62, 1.15); const k = seg(lt, 0.3, 2.6);           // writing with his nails on the rocks
    slab(820, 1330, 1.05, -0.08, k, t);
    pp("hanuman", { x: 420, y: 1760, s: 0.75, sit: 1, armL: [0.5, 1.4], armR: [1.4, 0.4], point: 1, turn: 0.6, look: [1, 0.4], smile: 0.6, brows: 1 });
    sparkle(lerp(700, 940, (t * 0.8) % 1), 1300 + Math.sin(t * 9) * 40, 26, "#fff3a0"); }],
  [T(1, 0.55), (lt, t) => { drawBG("himalaya", 0.6, 0.6, 2.0, 10); slab(560, 1050, 2.4, -0.05, 1, t); }],
  [B(2), (lt, t) => { drawBG("himalaya", 0.3 + lt * 0.05, 0.62, 1.15); const step = Math.abs(Math.sin(lt * 5)) * 20;   // Valmiki comes with his Ramayana
    pp("sage", { x: lerp(200, 420, lt / 3), y: 1800 - step, s: 0.85, hold: "book", armL: [0.3, 0.2], armR: [1.2, 1.1], turn: 0.5, look: [1, 0], smile: 0.8 }); }],
  [B(3), (lt, t) => { drawBG("himalaya", 0.6, 0.62, 1.15); slab(820, 1330, 1.05, -0.08, 1, t);    // he reads Hanuman's rocks
    pp("sage", { x: 420, y: 1800, s: 0.85, hold: "book", armL: [0.3, 0.2], armR: [0.9, 1.1], turn: 0.6, look: [1, -0.1], eyes: 1.3, brows: 1, smile: 0.2 }); }],
  [T(3, 0.5), (lt, t) => { drawBG("himalaya", 0.3, 0.6, 2.2, 12);                                 // ...and becomes sad
    pp("sage", { x: 470, y: 1950, s: 1.45, flip: 0, sit: 1, armL: [0.5, -1.4], armR: [0.5, -1.4], turn: 0.4, look: [0.4, 0.6], brows: 2, smile: -0.5 });
    const q = (lt * 0.6) % 1; ell(560, 1060 + q * 140, 10, 16, "rgba(170,220,255,.9)", 0); }],
  [B(4), (lt, t) => { drawBG("himalaya", 0.7, 0.6, 2.2, 12);                                       // "What happened, sage?"
    pp("hanuman", { x: 560, y: 2330, s: 1.45, flip: 1, armL: [0.4, 0.3], armR: [1.2, 0.9], turn: 0.5, look: [1, 0], brows: 2, smile: 0.1 }); }],
  [B(5), (lt, t) => { drawBG("himalaya", 0.5, 0.62, 1.25);                                         // "Your Ramayana is so beautiful..."
    pp("sage", { x: 300, y: 1800, s: 0.85, hold: "book", armL: [0.3, 0.2], armR: [1.4, 0.6], turn: 0.5, look: [1, 0], brows: 2, smile: -0.2 });
    pp("hanuman", { x: 790, y: 1800, s: 0.85, flip: 1, armL: [0.4, 0.3], armR: [0.4, 0.3], turn: 0.5, look: [1, 0], brows: 2, smile: 0 }); }],
  [T(5, 0.45), (lt, t) => { drawBG("himalaya", 0.3, 0.6, 2.2, 12);
    pp("sage", { x: 470, y: 1950, s: 1.45, sit: 1, armL: [0.5, -1.4], armR: [0.5, -1.4], turn: 0.4, look: [1, 0], brows: 2, smile: -0.4 }); }],
  [B(6), (lt, t) => { drawBG("himalaya", 0.6, 0.6, 1.2); const k = easeOut(seg(lt, 0.4, 1.4));    // Hanuman smiles and lifts all the rocks
    slab(lerp(820, 470, k), lerp(1330, 700, k), 1.0, -0.08 * (1 - k), 1, t);
    pp("hanuman", { x: 470, y: 1800, s: 0.9, armL: [lerp(0.4, 2.8, k), 0.2], armR: [lerp(0.4, 2.8, k), 0.2], turn: 0, look: [0, -0.4 * k], brows: 1, smile: 0.9 }); }],
  [T(6, 0.55), (lt, t) => { drawBG("cliff", 0.3 + lt * 0.08, 0.55, 1.15); const run = Math.abs(Math.sin(lt * 8)) * 30;   // runs to the edge
    const x = lerp(100, 320, lt / 2.2); slab(x + 30, 760 - run, 0.8, 0, 1, t);
    pp("hanuman", { x, y: 1520 - run, s: 0.8, armL: [2.8, 0.2], armR: [2.8, 0.2], turn: 0.4, look: [1, -0.2], brows: -1, smile: 0.6 }); }],
  [B(7), H2],                                                                                        // and throws them into the sea!
  [T(7, 0.55), (lt, t) => { drawBG("underwater", 0.5, 0.5, 1.1); const k = seg(lt, 0, 1.6);       // the Ramayana sinks forever
    slab(540, lerp(300, 1500, k), 1.3, k * 0.6, 1 - k * 0.7, t); slab(300, lerp(100, 1300, k), 0.8, -k * 0.5, 1 - k * 0.8, t); }],
  [B(8), (lt, t) => { drawBG("cliff", 0.4, 0.4, 2.0, 12); g.save(); g.globalAlpha = 0.35; pp("rama", { x: 540, y: 2050, s: 2.1, armL: [0.3, 0.3], armR: [1.4, 0.8], smile: 0.9 }); g.restore(); FACES.pop();   // "I only want Rama"
    pp("hanuman", { x: 540, y: 2330, s: 1.45, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0, look: [0, -0.1], brows: 1, smile: 0.9 }); }],
  [B(9), (lt, t) => { drawBG("himalaya", 0.5, 0.62, 1.25);                                         // the world reads Valmiki's Ramayana
    pp("sage", { x: 300, y: 1800, s: 0.85, hold: "book", armL: [0.3, 0.2], armR: [1.2, 1.1], turn: 0.5, look: [1, 0], smile: 0.9, brows: 1 });
    pp("hanuman", { x: 790, y: 1800, s: 0.85, flip: 1, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0.5, look: [1, 0], smile: 0.9 }); }],
  [TL.duration - 1.6, H]]; },
 hits: () => [0.02, 1.83, B(7) + 0.4, T(6, 0.55), T(7, 0.55)] },

// 5. Why Hanuman wears sindoor ------------------------------------------------------------------------------
5: { hook: ["पूरे शरीर पर", "सिंदूर क्यों? 🧡"], speak: { 2: "hanuman", 3: "sita", 7: "rama", 8: "rama" },
 shots: () => { const H = (lt, t) => { hookBG("palace", 0.5, 0.55, 1.6);                       // clean hook: orange Hanuman, big grin
    pp("hanumanS", { x: 540, y: 2300, s: 1.4, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0, look: [0, -0.1], eyes: 1.1, brows: 1, smile: 1 }); topShade(); };
  return [
  [0, H],
  [B(1), (lt, t) => { drawBG("palace", 0.5, 0.62, 1.2);                                           // one morning, Hanuman sees Sita
    pp("sita", { x: 760, y: 1640, s: 0.72, sit: 1, flip: 1, armL: [0.4, 1.6], armR: [2.6, 1.6], turn: 0.4, look: [1, -0.2], smile: 0.6, sindoor: seg(lt, 0.4, 1.8) });
    pp("hanuman", { x: 210, y: 1860, s: 0.62, armL: [0.5, 1.6], armR: [0.4, 0.4], turn: 0.6, look: [1, 0], eyes: 1.2, brows: 1, smile: 0.3 }); }],
  [T(1, 0.5), (lt, t) => { drawBG("palace", 0.6, 0.55, 2.2, 12);
    pp("sita", { x: 560, y: 2020, s: 1.45, sit: 1, flip: 1, armL: [0.4, 1.6], armR: [2.6, 1.6], turn: 0.2, look: [0.4, -0.3], smile: 0.6, sindoor: 1 }); }],
  [B(2), (lt, t) => { drawBG("palace", 0.3, 0.55, 2.2, 12);                                        // "Mother, why the red colour?"
    pp("hanuman", { x: 470, y: 2330, s: 1.45, armL: [0.4, 0.3], armR: [2.6, 1.5], turn: 0.5, look: [1, -0.1], brows: 1, smile: 0.4, tilt: 0.1 }); qmark(860, 820, 0.8, t); }],
  [B(3), (lt, t) => { drawBG("palace", 0.6, 0.55, 2.2, 12);                                        // "So that Lord Rama lives long"
    pp("sita", { x: 580, y: 2020, s: 1.45, sit: 1, flip: 1, armL: [0.4, 1.6], armR: [1.2, 1.0], turn: 0.5, look: [1, 0], smile: 0.8, sindoor: 1 }); }],
  [T(3, 0.55), (lt, t) => { drawBG("palace", 0.5, 0.62, 1.25);
    pp("sita", { x: 760, y: 1640, s: 0.72, sit: 1, flip: 1, armL: [0.4, 1.6], armR: [1.2, 1.0], turn: 0.5, look: [1, 0], smile: 0.8, sindoor: 1 });
    pp("hanuman", { x: 260, y: 1860, s: 0.68, armL: [0.4, 0.3], armR: [2.6, 1.5], turn: 0.6, look: [1, 0], brows: 1, smile: 0.6 }); }],
  [B(4), (lt, t) => { drawBG("palace", 0.4, 0.5, 2.2, 12);                                         // a pinch... so the whole body?
    pp("hanuman", { x: 520, y: 2330, s: 1.45, armL: [0.4, 0.3], armR: [2.6, 1.5], turn: 0.2, look: [0.5, -0.8], brows: 1, smile: 0.3 }); if (lt > 1.0) bulb(820, 780, t); else qmark(820, 800, 0.8, t); }],
  [T(4, 0.55), (lt, t) => { drawBG("palace", 0.5, 0.55, 1.6, 6);                                    // grabs the whole pot!
    pp("hanuman", { x: 540, y: 2050, s: 1.1, hold: "pot", armL: [0.5, 0.4], armR: [1.4, 1.2], turn: 0.2, look: [0.6, 0.2], eyes: 1.3, brows: 1, smile: 1 }); }],
  [B(5), (lt, t) => { drawBG("palace", 0.5, 0.55, 1.6, 6); const k = seg(lt, 0.2, 0.6);           // poof: orange from head to toe
    if (lt > 0.1) powder(540, 1250, seg(lt, 0.1, 1.4)); pp(k < 0.5 ? "hanuman" : "hanumanS", { x: 540, y: 2050, s: 1.1, armL: [2.6, 0.4], armR: [2.6, 0.4], turn: 0, eyes: 1.2, brows: 1, smile: 1, mouth: 0.4 }); if (lt > 0.15 && lt < 0.7) poof(540, 1250, seg(lt, 0.15, 0.7)); }],
  [T(5, 0.45), (lt, t) => { drawBG("palace", 0.3 + lt * 0.08, 0.62, 1.2); const step = Math.abs(Math.sin(lt * 6)) * 25;   // walks proudly into the court
    pp("hanumanS", { x: lerp(200, 520, lt / 2), y: 1850 - step, s: 0.85, armL: [0.5, 0.3], armR: [0.6, 0.3], turn: 0.5, look: [1, 0], brows: 1, smile: 1 }); }],
  [B(6), (lt, t) => { drawBG("palace", 0.5, 0.62, 1.2); const sh = Math.abs(Math.sin(t * 10));   // the court laughs
    pp("vanara", { x: 200, y: 1860, s: 0.62, armL: [0.9, 1.6], armR: [0.9, 1.6], turn: 0.5, look: [1, 0], mouth: 0.5 + 0.4 * sh, smile: 1, brows: 1, tilt: -0.1 * sh });
    pp("vanara2", { x: 880, y: 1860, s: 0.6, flip: 1, armL: [0.9, 1.6], armR: [0.9, 1.6], turn: 0.5, look: [1, 0], mouth: 0.5 + 0.4 * sh, smile: 1, brows: 1, tilt: 0.1 * sh });
    pp("hanumanS", { x: 540, y: 1840, s: 0.72, armL: [0.5, 0.3], armR: [0.6, 0.3], turn: 0, look: [0, 0], brows: 1, smile: 0.9 }); }],
  [T(6, 0.5), (lt, t) => { drawBG("palace", 0.5, 0.45, 2.2, 12);                                    // ...but Rama's eyes fill with tears
    pp("rama", { x: 540, y: 2350, s: 1.42, flip: 1, armL: [0.3, 0.3], armR: [0.4, 0.3], turn: 0.3, look: [1, 0.1], brows: 2, smile: 0.7 }); const q = (lt * 0.6) % 1; ell(610, 1110 + q * 140, 10, 16, "rgba(170,220,255,.9)", 0); }],
  [B(7), (lt, t) => { drawBG("palace", 0.5, 0.62, 1.2);                                              // "No devotee like you!"
    pp("rama", { x: 780, y: 1860, s: 0.85, flip: 1, armL: [1.6, 0.5], armR: [1.6, 0.5], turn: 0.5, look: [1, 0], smile: 0.9, brows: 1 });
    pp("hanumanS", { x: 280, y: 1860, s: 0.8, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0.5, look: [1, -0.1], smile: 0.9, brows: 1 }); }],
  [B(8), (lt, t) => { drawBG("palace", 0.5, 0.45, 2.2, 12); rays(540, 900, t, "rgba(255,230,150,.3)", 1);   // the boon
    pp("rama", { x: 540, y: 2350, s: 1.42, armL: [0.3, 0.3], armR: [2.0, 0.8], turn: 0.1, look: [0, 0], smile: 0.9, brows: 1 }); }],
  [T(8, 0.55), (lt, t) => { drawBG("temple", 0.5, 0.55, 1.1);                                       // every Tuesday, sindoor for Hanuman
    pp("hanumanS", { x: 540, y: 1600, s: 0.85, hold: "gada", armL: [0.6, 0.3], armR: [0.5, 0.2], turn: 0, look: [0, 0], smile: 0.8, blink: 0 });
    for (const x of [200, 380, 700, 880]) diya(x, 1760, 0.8, t, 1, x); for (let i = 0; i < 14; i++) ell(130 + i * 63, 560 + Math.sin(i) * 20, 24, 24, i % 2 ? "#ffb020" : "#ff7a1a", 3); }],
  [B(9), (lt, t) => { drawBG("temple", 0.5, 0.5, 2.0, 10);
    pp("hanumanS", { x: 540, y: 2330, s: 1.42, armL: [1.0, 1.9], armR: [1.0, 1.9], turn: 0, look: [0, 0], smile: 0.9, brows: 1 }); for (const x of [200, 880]) diya(x, 1800, 1.2, t, 1, x); }],
  [TL.duration - 1.5, H]]; },
 hits: () => [0.02, B(5) + 0.25, B(6), T(4, 0.55)] },
};
const CFG = STORIES[ST];

// ------------------------------------------------------- speech windows from quotes in the script
function speakWindows() { const out = [];
  for (const [pi, who] of Object.entries(CFG.speak)) { const p = PA(+pi); const W = []; for (const s of p.subs) s.text.split(" ").forEach((w, i) => W.push({ w, t: s.words[i], end: i + 1 < s.words.length ? s.words[i + 1] : s.end }));
    let a = null; for (const x of W) { const q = (x.w.match(/"/g) || []).length; if (!q) continue; if (a == null) { a = x.t; if (q >= 2) { out.push([who, a, x.end]); a = null; } } else { out.push([who, a, x.end]); a = null; } }
    if (a != null) out.push([who, a, p.end]); }
  return out; }

let SHOTS = [], FLASH = [], HITS = [];
READY_TL.then(() => { SHOTS = CFG.shots(); FLASH = SHOTS.map(s => s[0]).filter(a => a > 0); HITS = CFG.hits(); SPEAK = speakWindows();
  document.querySelector("#hook .q1").textContent = CFG.hook[0]; document.querySelector("#hook .q2").textContent = CFG.hook[1];
  window.SFX = { cuts: FLASH, hits: HITS }; });

// ------------------------------------------------------- captions: 2-3 words, spoken word gold, never on a face
let CHUNKS = [];
READY_TL.then(() => { for (const p of TL.paras) for (const s of p.subs) { const w = s.text.split(" ").map(x => x.replace(/["]/g, "")), tm = s.words;
  for (let i = 0; i < w.length; i += 3) { let n = Math.min(3, w.length - i); if (w.length - i === 4) n = 2; CHUNKS.push({ words: w.slice(i, i + n), times: tm.slice(i, i + n), start: tm[i], end: i + n < tm.length ? tm[i + n] : s.end + 0.25 }); } }
  for (let i = 1; i < CHUNKS.length; i++) if (CHUNKS[i - 1].end > CHUNKS[i].start) CHUNKS[i - 1].end = CHUNKS[i].start; });
const capEl = document.getElementById("cap"), hookEl = document.getElementById("hook"), hookBg = document.getElementById("hookbg"), flashEl = document.getElementById("flash");
let lastCap = null;
const hits = b => FACES.some(f => b[0] < f[2] + 14 && b[2] > f[0] - 14 && b[1] < f[3] + 24 && b[3] > f[1] - 14);
function caption(t) {
  const c = CHUNKS.find(x => t >= x.start - 0.05 && t < x.end);
  if (c !== lastCap) { capEl.innerHTML = c ? c.words.map(w => `<span>${w}</span>`).join(" ") : ""; capEl.style.display = c ? "block" : "none"; lastCap = c; capEl._y = null; }
  if (!c) return; capEl.querySelectorAll("span").forEach((e, i) => e.className = t >= c.times[i] - 0.02 && (i + 1 >= c.times.length || t < c.times[i + 1]) ? "on" : "");
  const w = capEl.offsetWidth, box = y => [270 - w / 2, y - 6, 270 + w / 2, y + 50];
  if (capEl._y == null || hits(box(capEl._y))) { capEl._y = [612, 700, 520, 780, 430, 850].find(y => !hits(box(y))) ?? 612; capEl.style.top = capEl._y + "px"; }
}

// ------------------------------------------------------- frame: punch-in at every cut, shake on hits
async function render(t) {
  await READY; NOW = t;
  FACES = []; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH);
  const si = SHOTS.findIndex((s, i) => i + 1 === SHOTS.length || t < SHOTS[i + 1][0]), S = SHOTS[si], lt = t - S[0];
  const punch = 0.06 * (1 - easeOut(seg(lt, 0, 0.35))), push = 1 + 0.03 * lt + punch;
  const hit = HITS.find(a => t >= a && t < a + 0.45), sh = hit != null ? 10 * (1 - (t - hit) / 0.45) : 0;
  g.setTransform(push, 0, 0, push, CW / 2 * (1 - push) + Math.sin(t * 50) * sh, CH / 2 * (1 - push) + Math.cos(t * 43) * sh);
  S[1](lt, t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  const vg = g.createRadialGradient(CW / 2, CH / 2, CH * 0.35, CW / 2, CH / 2, CH * 0.75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(30,10,20,.35)"); g.fillStyle = vg; g.fillRect(0, 0, CW, CH);
  const hk = 1 - seg(t, 3.9, 4.25); hookEl.style.opacity = hk; hookBg.style.opacity = hk; hookEl.querySelector("i").style.left = (((t * 0.8) % 1.6) * 260 - 60).toFixed(0) + "px";
  hookEl.querySelector(".q2").style.filter = `brightness(${(1 + 0.12 * Math.sin(t * 4)).toFixed(3)})`;
  const f = Math.max(0, ...HITS.map(a => t >= a && a > 0.1 ? 0.35 * (1 - seg(t, a, a + 0.25)) : 0));
  flashEl.style.opacity = f.toFixed(3);
  caption(t);
}
window.render = render;
if (Q.has("clean")) { const st = document.createElement("style"); st.textContent = ".ov{display:none!important}"; document.head.appendChild(st); }
const READY = Promise.all([READY_TL, document.fonts.load("800 40px 'Baloo 2'")]).then(() => document.fonts.ready);
window.READY = READY;
if (!RENDER) { const s0 = performance.now(); const loop = async () => { await render(((performance.now() - s0) / 1000) % window.DURATION); requestAnimationFrame(loop); }; READY.then(loop); }

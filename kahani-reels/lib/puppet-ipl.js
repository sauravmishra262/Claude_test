// ===================================================================== Money Secrets: how IPL owners make money, Puppet Style (ipl-puppet.html)
// Voice: voiceover/ipl-puppet/ipl-timeline.json (+ ipl-env.json for lip sync once the owner's voice exists; until then the
// timeline is provisional from tools/plan_timeline.py and the mouths flap on the word times).
// Same engine rules as the Hanuman puppet stories: cold open, a cut every ~2 s with a punch-in and a whoosh, clean look
// (blurred backgrounds, caption strip, few labels), and the last shot is the first shot again so the reel loops.
const Q = new URLSearchParams(location.search), RENDER = Q.has("render");
let TL = null, ENV = null;
const VO = "voiceover/ipl-puppet/ipl";
const READY_TL = fetch(VO + "-timeline.json").then(r => r.json()).then(d => { TL = d; window.DURATION = Math.round((d.duration + 0.8) * 10) / 10; })
  .then(() => fetch(VO + "-env.json").then(r => r.ok ? r.json() : null).catch(() => null)).then(e => { ENV = e; });
const PA = i => TL.paras[i], B = i => i <= 0 ? 0 : (PA(i - 1).end + PA(i).start) / 2, T = (i, f) => PA(i).start + f * (PA(i).end - PA(i).start);
let NOW = 0, SPEAK = [];
const env = t => { if (ENV) { const i = t * 30, a = Math.floor(i), f = i - a; return lerp(ENV[a] || 0, ENV[a + 1] || 0, f); } return 0.35 + 0.45 * Math.abs(Math.sin(t * 13)); };
const talk = who => SPEAK.some(([w, a, b]) => w === who && NOW >= a && NOW <= b) ? clamp(env(NOW) * 1.15) : 0;
const pp = (kind, P, who = kind) => person(kind, Object.assign({ blink: blinkAt(NOW, IPL_SEED[kind] + P.x * 0.001), mouth: talk(who) }, P), NOW);
const bg = (n, u, v, z, b = 4) => drawBG(n, u, v, z, b);
function hookBG(n, u, v, z) { drawBG(n, u, v, z, 16); g.fillStyle = "rgba(10,4,20,.25)"; g.fillRect(-40, -40, CW + 80, CH + 80); }
function topShade() { if (NOW > 4.3 && NOW < TL.duration - 1.7) return; const gr = g.createLinearGradient(0, 0, 0, 760); gr.addColorStop(0, "rgba(12,4,22,.85)"); gr.addColorStop(0.6, "rgba(12,4,22,.55)"); gr.addColorStop(1, "rgba(12,4,22,0)"); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = gr; g.fillRect(0, 0, CW, 760); g.restore(); }
const pop = (lt, a, d = 0.35) => backOut(clamp(seg(lt, a, a + d)));
function coinsArc(lt, a, n, x0, y0, x1, y1, h, r = 34) { for (let i = 0; i < n; i++) { const p = seg(lt, a + i * 0.09, a + i * 0.09 + 0.7); if (p <= 0 || p >= 1) continue; coin(lerp(x0, x1, p), lerp(y0, y1, p) - h * Math.sin(p * Math.PI), r, p * 9 + i); } }
function confetti(lt, x, y, n = 50) { for (let i = 0; i < n; i++) { const a = i * 2.4, v = 500 + (i * 37) % 400, p = lt; const xx = x + Math.cos(a) * v * p * 0.8, yy = y - Math.abs(Math.sin(a)) * v * p + 900 * p * p; if (yy > 2000) continue;
  g.save(); g.translate(xx, yy); g.rotate(i + p * 6); g.fillStyle = ["#ffd23f", "#16b5a8", "#ff4f8b", "#ffffff", "#8c5be8"][i % 5]; g.fillRect(-14, -7, 28, 14); g.restore(); } }
function stall(x, y, cols, items, t) { const ap = new Path2D(); ap.rect(x - 300, y - 560, 600, 560); blob(ap, "#8a4a2a", 7);
  for (let i = 0; i < 6; i++) { g.fillStyle = cols[i % 2]; g.beginPath(); g.moveTo(x - 330 + i * 110, y - 620); g.lineTo(x - 220 + i * 110, y - 620); g.lineTo(x - 220 + i * 110, y - 540); g.quadraticCurveTo(x - 275 + i * 110, y - 500, x - 330 + i * 110, y - 540); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); }
  items(x, y); const cp = new Path2D(); cp.rect(x - 290, y - 200, 580, 200); blob(cp, "#c07a45", 6); }
function miniJersey(x, y, s, col, num) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-60, -70], [-25, -80], [0, -66], [25, -80], [60, -70], [85, -30], [55, -15], [50, 80], [-50, 80], [-55, -15], [-85, -30]], col, 5); outlinedText(num, 0, 10, 60, "#ffd23f", OL, 0.12); g.restore(); }
function miniCap(x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); const cp = new Path2D(); cp.moveTo(-60, 0); cp.bezierCurveTo(-60, -80, 60, -80, 60, 0); cp.closePath(); blob(cp, col, 5); poly([[20, -8], [100, 0], [95, 14], [20, 10]], "#0e7c73", 4); g.restore(); }
function miniFlag(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); limb(0, 60, 0, -140, 10, "#7a4a24"); const w = Math.sin(t * 6) * 10, fp = new Path2D(); fp.moveTo(0, -140); fp.quadraticCurveTo(60, -150 + w, 120, -135); fp.lineTo(120, -60); fp.quadraticCurveTo(60, -75 + w, 0, -60); fp.closePath(); blob(fp, "#16b5a8", 5); g.restore(); }
function chart(x, y, w, h, k, t) { const bp = new Path2D(); bp.roundRect(x - w / 2, y - h, w, h, 24); blob(bp, "#1e1a40", 8); outlinedText("TEAM VALUE", x, y - h + 50, 40, "#ffd23f", "#ffd23f", 0);
  g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 6; g.beginPath(); g.moveTo(x - w / 2 + 50, y - h + 90); g.lineTo(x - w / 2 + 50, y - 50); g.lineTo(x + w / 2 - 40, y - 50); g.stroke();
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * k; pts.push([x - w / 2 + 60 + u * (w - 110), y - 60 - Math.pow(u, 2.6) * (h * 1.6) - Math.sin(u * 14) * 10 * u]); }
  g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = OL; g.lineWidth = 26; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.strokeStyle = "#2fd86a"; g.lineWidth = 15; g.stroke();
  const e = pts[pts.length - 1]; return e; }

// ------------------------------------------------------- shots (B(i) = start of voice line i, T(i, f) = a point inside it)
function note(x, y, rot, k = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); const np = new Path2D(); np.roundRect(-75, -38, 150, 76, 10); blob(np, "#7ed07a", 4); ell(0, 0, 20, 20, "#4aa04a", 0); outlinedText("₹", 0, 2, 30, "#e8fbe0", "#e8fbe0", 0); g.restore(); }
// hook = the contradiction in one picture: he throws money away... and laughs, because more is coming back
const ownerHook = (lt, t) => { hookBG("auction", 0.5, 0.55, 1.5); const sh = Math.abs(Math.sin(t * 8));
  const o = pp("owner", { x: 430, y: 2420, s: 1.45, hold: "cash", armL: [0.4, 0.3], armR: [2.3, 0.4], turn: 0.15, look: [0.3, -0.2], brows: 1, laugh: 1, mouth: 0.3 + 0.5 * sh, tilt: -0.05 * sh });
  for (let i = 0; i < 8; i++) { const p = (t * 0.7 + i / 8) % 1; note(960 - 200 * p - (i % 4) * 55 + Math.sin(t * 3 + i) * 30, 600 - 260 * p + 1250 * p * p, p * 6 + i, 0.95); }  // notes rain down beside him, away from his face
  topShade(); };
function buildShots() { return [
  [0, ownerHook],
  [T(0, 0.3), (lt, t) => { bg("auction", 0.5, 0.6, 1.25); const k = pop(lt, 0.05);                                   // the auction: ₹120 Cr spent on players
    board(560, 720, 640, 330, "PLAYERS BOUGHT", "₹120 Cr", k);
    pp("auctioneer", { x: 250, y: 1900, s: 0.82, hold: "gavel", gavelRot: lt < 0.15 ? -0.9 : 0.15, armL: [0.3, 0.2], armR: [lt < 0.15 ? 2.6 : 1.6, 0.6], turn: 0.5, look: [1, 0], brows: 1, smile: 0.5 }, "auctioneer");
    pp("owner", { x: 830, y: 1980, s: 0.72, flip: 1, hold: "paddle", armL: [0.3, 0.2], armR: [1.5, 0.3], turn: 0.4, look: [1, -0.3], brows: 1, smile: 1 }); }],
  [T(0, 0.62), (lt, t) => { bg("auction", 0.6, 0.55, 2.2, 12);                                                          // ...and he's getting RICHER. How?
    pp("owner", { x: 560, y: 2330, s: 1.45, armL: [0.3, 0.2], armR: [1.2, 1.9], turn: 0.3, look: [1, -0.1], brows: 1, smile: 0.95, tilt: 0.05 * Math.sin(t * 3) }); }],
  [B(1), (lt, t) => { bg("living", 0.5, 0.6, 1.15); const six = lt > 0.6;                                              // secret 1: TV rights
    tvSet(560, 900, 560, 340, (w, h) => { const gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, "#2b2466"); gr.addColorStop(1, "#2fa855"); g.fillStyle = gr; g.fillRect(-w / 2, -h / 2, w, h);
      person("player", { x: 0, y: 150, s: 0.26, hold: "bat", batRot: six ? -2.2 : 0.35, armL: [six ? 2.4 : 0.6, 0.4], armR: [six ? 2.6 : 0.8, 0.5], turn: 0.3, smile: 1 }, t);
      if (six) { outlinedText("SIX!", 0, -80, 110 * pop(lt, 0.6), "#ffd23f", OL, 0.14); } });
    const ch = six ? Math.abs(Math.sin(t * 7)) : 0;
    pp("dad", { x: 300, y: 1880 - ch * 30, s: 0.78, armL: six ? [2.6, 0.3] : [0.4, 0.3], armR: six ? [2.6, 0.3] : [1.3, 1.6], turn: 0.3, look: [0.6, -0.6], brows: 1, mouth: six ? 0.7 : 0, smile: 1 });
    pp("kid", { x: 760, y: 1880 - ch * 50, s: 0.68, armL: six ? [2.7, 0.2] : [0.4, 0.3], armR: six ? [2.7, 0.2] : [0.4, 0.3], turn: -0.3, look: [-0.6, -0.6], brows: 1, mouth: six ? 0.8 : 0.2, smile: 1 }); }],
  [T(1, 0.45), (lt, t) => { bg("vault", 0.5, 0.6, 1.15); const k = clamp(lt / 2);                                    // the money pours into BCCI's jar
    tvSet(250, 640, 300, 190, (w, h) => { g.fillStyle = "#2fa855"; g.fillRect(-w / 2, -h / 2, w, h); outlinedText("LIVE", 0, 0, 60, "#ffffff", "#e2412f", 0.2); });
    coinsArc(lt, 0, 18, 300, 720, 700, 1150, 260, 30);
    jar(720, 1700, 1.05, 0.15 + 0.7 * easeOut(k), "BCCI", "₹" + Math.round(48390 * easeOut(clamp(lt / 1.8))).toLocaleString("en-IN") + " Cr"); }],
  [B(2), (lt, t) => { bg("vault", 0.5, 0.62, 1.1);                                                                      // half goes to the 10 teams
    const cols = ["#ffb36b", "#ff8fb5", "#7fb2ff", "#ffe27a", "#ff8080", "#7fe0a0", "#8fe6f0", "#c98aa8", "#d9d9e6"];
    for (let i = 0; i < 9; i++) { const x = 80 + i * 115, y = 1300, p = seg(lt, 0.1 + i * 0.1, 0.6 + i * 0.1);
      if (p > 0 && p < 1) coin(x, lerp(700, y - 150, p), 24, p * 8); moneyBag(x, y, 0.42, lerp(0.5, 1.0, easeOut(p)), "", cols[i], 1); }
    moneyBag(560, 1880, 0.95, lerp(0.5, 1.35, easeOut(seg(lt, 0.9, 1.7))), "OURS");
    pp("owner", { x: 870, y: 1960, s: 0.7, flip: 1, armL: [0.9, 1.0], armR: [1.4, 1.0], turn: 0.5, look: [1, 0.4], brows: 1, smile: 1, mouth: 0.4 }); }],
  [T(2, 0.62), (lt, t) => { bg("stadium", 0.5, 0.6, 1.6, 10);                                                           // ...even if they lose!
    pp("rival", { x: 380, y: 2150, s: 1.1, armL: [0.2, 0.1], armR: [0.9, 1.3], turn: 0.3, look: [0.3, 0.6], brows: 2, smile: -0.5 });
    moneyBag(820, 1980, 0.85, 1.25 * pop(lt, 0.4, 0.5) + 0.01, "", "#e2412f"); if (lt > 0.6) { for (let i = 0; i < 4; i++) sparkle(820 + Math.cos(t * 4 + i * 1.6) * 230, 1700 + Math.sin(t * 4 + i * 1.6) * 120, 26, "#ffe45a"); } }],
  [B(3), (lt, t) => { bg("studio", 0.5, 0.6, 1.2); const st = B(3) + 0, tt = [0.75, 1.05, 1.3, 1.6, 1.9].map(a => T(3, 0) - st + a);   // secret 2: logos on every inch
    const lg = { chest: pop(lt, tt[0]), slL: pop(lt, tt[1]), slR: pop(lt, tt[2]), helmet: pop(lt, tt[3]), bat: pop(lt, tt[4]) };
    pp("player", { x: 540, y: 1930, s: 0.92, hold: "bat", batRot: 0.3, helmet: 1, logos: lg, armL: [0.35, 0.15], armR: [0.5, 0.2], turn: 0, look: [0, 0.2], smile: 0.6, brows: lt > tt[2] ? 1 : 0 }); }],
  [T(3, 0.62), (lt, t) => { bg("studio", 0.5, 0.5, 2.2, 12);                                                            // "every inch is rented!"
    pp("player", { x: 540, y: 2400, s: 1.5, helmet: 1, logos: { chest: 1, slL: 1, slR: 1, helmet: 1 }, armL: [0.4, 0.2], armR: [0.4, 0.2], turn: 0, look: [0, 1], eyes: 1.3, brows: 1, mouth: 0.5, smile: 0 }); }],
  [B(4), (lt, t) => { bg("gate", 0.5, 0.62, 1.15);                                                                      // secret 3: tickets
    const bp = new Path2D(); bp.rect(80, 1180, 330, 520); blob(bp, "#e2412f", 7); tag(245, 1150, 280, 70, "TICKETS", 1, "#ffd23f", "#2a1640");
    g.save(); const wp = new Path2D(); wp.rect(110, 1260, 270, 200); g.fillStyle = "#ffe9c9"; g.fill(wp); g.clip(wp); pp("clerk", { x: 245, y: 1720, s: 0.5, armL: [0.3, 0.2], armR: [1.4, 1.2], turn: 0.6, look: [1, 0], smile: 0.8 }); g.restore(); g.lineWidth = 7; g.strokeStyle = OL; g.strokeRect(110, 1260, 270, 200);
    pp("fan", { x: 560, y: 1880, s: 0.72, flip: 1, hold: "cash", armL: [0.3, 0.2], armR: [1.6, 0.4], turn: 0.5, look: [1, 0], smile: 1 });
    pp("woman", { x: 780, y: 1900, s: 0.68, flip: 1, armL: [0.3, 0.1], armR: [0.3, 0.1], turn: 0.4, look: [1, 0], smile: 0.8 });
    pp("kid", { x: 960, y: 1920, s: 0.55, flip: 1, hold: "flag", armL: [0.3, 0.2], armR: [2.4, 0.4], turn: 0.4, look: [1, -0.3], smile: 1 }); }],
  [T(4, 0.42), (lt, t) => { bg("stadium", 0.5, 0.45, 1.1); const j = Math.abs(Math.sin(t * 7));                       // seven packed home games
    for (let i = 0; i < 7; i++) { const k = pop(lt, 0.15 + i * 0.12, 0.3); g.save(); g.translate(180 + i * 120, 400); g.scale(k, k); ell(0, 0, 48, 48, "#16b5a8", 6); outlinedText(String(i + 1), 0, 4, 56, "#ffffff", OL, 0); g.restore(); }
    pp("fan", { x: 230, y: 1960 - j * 40, s: 0.75, armL: [2.6, 0.3], armR: [2.6, 0.3], turn: 0.1, look: [0, -0.5], brows: 1, mouth: 0.8, smile: 1 });
    pp("kid", { x: 540, y: 1960 - (1 - j) * 50, s: 0.65, hold: "flag", armL: [2.5, 0.3], armR: [2.4, 0.4], turn: 0, look: [0, -0.5], brows: 1, mouth: 0.8, smile: 1 });
    pp("woman", { x: 850, y: 1960 - j * 35, s: 0.72, armL: [2.6, 0.3], armR: [2.6, 0.3], turn: -0.1, look: [0, -0.5], brows: 1, mouth: 0.7, smile: 1 }); }],
  [T(4, 0.75), (lt, t) => { bg("gate", 0.5, 0.62, 1.4, 6);                                                              // the gate money stays home
    coinsArc(lt, 0, 12, 200, 1300, 680, 1600, 300, 32);
    moneyBag(680, 1880, 0.95, lerp(0.7, 1.35, easeOut(seg(lt, 0.3, 1.4))), "HOME");
    pp("owner", { x: 300, y: 2000, s: 0.85, armL: [2.4, 0.4], armR: [2.4, 0.4], turn: 0.4, look: [1, 0.3], brows: 1, smile: 1, mouth: 0.4 }); }],
  [B(5), (lt, t) => { bg("street", 0.5, 0.62, 1.15); const s3 = [0.5, 1.1, 1.7];                                      // secret 4: merch
    stall(560, 1700, ["#16b5a8", "#ffffff"], (x, y) => { miniJersey(x - 180, y - 380, 0.8, "#16b5a8", "7"); miniCap(x, y - 340, 0.8, "#16b5a8"); miniFlag(x + 170, y - 300, 0.9, t); }, t);
    pp("vendor", { x: 760, y: 1560, s: 0.5, armL: [0.3, 0.2], armR: [1.5, 1.0], turn: -0.5, look: [-1, 0], smile: 1 });
    const kJ = lt > s3[0], kC = lt > s3[1], kF = lt > s3[2];
    pp(kJ ? "fanJ" : "fan", { x: 300, y: 1960, s: 0.85, cap: kC ? "#16b5a8" : null, hold: kF ? "flag" : null, armL: [0.3, 0.2], armR: kF ? [2.4, 0.4] : [0.4, 0.2], turn: 0.4, look: [1, 0], brows: 1, smile: 1, mouth: kF ? 0.6 : 0 }, "fan");
    const spots = [[300, 1600], [300, 1080], [480, 1300]]; s3.forEach((a, i) => { if (lt > a && lt < a + 0.45) { g.save(); g.globalAlpha = 0.8; g.translate(spots[i][0], spots[i][1]); g.scale(0.55, 0.55); poof(0, 0, seg(lt, a, a + 0.45)); g.restore(); } }); }],
  [T(5, 0.62), (lt, t) => { bg("street", 0.5, 0.55, 2.0, 12); const j = Math.abs(Math.sin(t * 6));                     // fans happily pay
    pp("kid", { x: 540, y: 2250 - j * 30, s: 1.25, cap: "#16b5a8", hold: "flag", armL: [2.4, 0.3], armR: [2.4, 0.4], turn: 0, look: [0, -0.2], brows: 1, mouth: 0.7, smile: 1 }); }],
  [B(6), (lt, t) => { bg("stadium", 0.5, 0.5, 1.2); const up = easeOut(seg(lt, 0, 0.6));                               // secret 5: win the trophy
    pp("captain", { x: 540, y: 1950, s: 0.9, hold: "trophy", armL: [lerp(0.3, 2.9, up), 0.3], armR: [lerp(0.3, 2.9, up), 0.3], turn: 0, look: [0, -0.6], brows: 1, mouth: 0.7, smile: 1 }); if (lt > 0.3) confetti(lt - 0.3, 540, 700); }],
  [T(6, 0.5), (lt, t) => { bg("stadium", 0.5, 0.55, 1.6, 10);                                                          // ...and twenty crore more
    cheque(560, 860, 1.0 * pop(lt, 0.05, 0.4) + 0.001, "₹20 Cr");
    pp("owner", { x: 560, y: 2420, s: 1.1, armL: [1.8, 0.5], armR: [1.8, 0.5], turn: 0, look: [0, -0.4], brows: 1, smile: 1, mouth: 0.5 }); }],
  [B(7), (lt, t) => { bg("office", 0.5, 0.6, 1.15);                                                                     // the real jackpot: the team itself
    moneyBag(560, 1880, 1.4, 1.5, "");
    pp("owner", { x: 560, y: 1500, s: 0.7, sit: 1, armL: [0.5, 1.5], armR: [1.3, 1.9], turn: 0.2, look: [0.3, -0.2], brows: 1, smile: 0.9 }); }],
  [T(7, 0.3), (lt, t) => { bg("office", 0.5, 0.55, 1.2); const k = easeOut(clamp(lt / 2.2));                          // ₹5,625 Cr in 2021... and rising
    const e = chart(620, 1650, 640, 620, 0.25 + 0.75 * k, t); outlinedText("🚀", e[0], e[1] - 20, 90, "#ffffff", "rgba(0,0,0,0)", 0);
    board(620, 760, 600, 280, "GUJARAT TITANS", "₹5,625 Cr", pop(lt, 0.2));
    pp("owner", { x: 200, y: 2050, s: 0.85, armL: [0.3, 0.2], armR: [2.0, 0.4], point: 1, turn: 0.5, look: [1, -0.6], brows: 1, smile: 1 }); }],
  [T(7, 0.75), (lt, t) => { bg("office", 0.5, 0.5, 2.0, 12);                                                           // ...worth even more today!
    pp("owner", { x: 560, y: 2330, s: 1.45, armL: [2.6, 0.3], armR: [2.6, 0.3], turn: 0, look: [0, -0.8], eyes: 1.35, brows: 1, mouth: 0.8, smile: 1 });
    for (let i = 0; i < 10; i++) { const p = ((lt * 0.7 + i * 0.1) % 1); coin(100 + (i * 113) % 880, -80 + p * 1600, 34, p * 10 + i); } }],
  [B(8), (lt, t) => { bg("office", 0.55, 0.5, 2.2, 12);                                                                // "I'm not spending... I'm investing!"
    pp("owner", { x: 560, y: 2330, s: 1.45, armL: [0.3, 0.2], armR: [1.3, 1.6], point: 0, turn: 0, look: [0, 0], brows: 1, smile: 0.9, ...(NOW > T(8, 0.62) && NOW < T(8, 0.7) ? { blink: 1 } : {}) }, "owner"); }],
  [TL.duration - 1.4, ownerHook]]; }
const HITS_AT = () => [0.02, T(0, 0.3) + 0.05, T(1, 0.45) + 0.1, T(7, 0.3) + 0.2];
const TITLES = () => [[B(1), "SECRET #1", "TV RIGHTS 📺"], [B(3), "SECRET #2", "SPONSORS"], [B(4), "SECRET #3", "TICKETS 🎟️"], [B(5), "SECRET #4", "MERCH"], [B(6), "SECRET #5", "PRIZE MONEY 🏆"], [B(7), "THE REAL", "JACKPOT 💰"]];
const SPEAK_PARAS = { 8: "owner" };

// ------------------------------------------------------- speech windows from quotes in the script
function speakWindows() { const out = [];
  for (const [pi, who] of Object.entries(SPEAK_PARAS)) { const p = PA(+pi); const W = []; for (const s of p.subs) s.text.split(" ").forEach((w, i) => W.push({ w, t: s.words[i], end: i + 1 < s.words.length ? s.words[i + 1] : s.end }));
    let a = null; for (const x of W) { const q = (x.w.match(/"/g) || []).length; if (!q) continue; if (a == null) { a = x.t; if (q >= 2) { out.push([who, a, x.end]); a = null; } } else { out.push([who, a, x.end]); a = null; } }
    if (a != null) out.push([who, a, p.end]); }
  return out; }

let SHOTS = [], FLASH = [], HITS = [], TTL = [];
READY_TL.then(() => { SHOTS = buildShots(); FLASH = SHOTS.map(s => s[0]).filter(a => a > 0); HITS = HITS_AT(); SPEAK = speakWindows(); TTL = TITLES();
  document.querySelector("#hook .q1").textContent = "He spent ₹120 Cr…"; document.querySelector("#hook .q2").textContent = "and got RICHER 🤑";
  window.SFX = { cuts: FLASH, hits: HITS }; });

// ------------------------------------------------------- captions: 2-3 words, spoken word gold, never on a face
let CHUNKS = [];
READY_TL.then(() => { for (const p of TL.paras) for (const s of p.subs) { const w = s.text.split(" ").map(x => x.replace(/["]/g, "")), tm = s.words;
  for (let i = 0; i < w.length; i += 3) { let n = Math.min(3, w.length - i); if (w.length - i === 4) n = 2; CHUNKS.push({ words: w.slice(i, i + n), times: tm.slice(i, i + n), start: tm[i], end: i + n < tm.length ? tm[i + n] : s.end + 0.25 }); } }
  for (let i = 1; i < CHUNKS.length; i++) if (CHUNKS[i - 1].end > CHUNKS[i].start) CHUNKS[i - 1].end = CHUNKS[i].start; });
const capEl = document.getElementById("cap"), hookEl = document.getElementById("hook"), hookBg = document.getElementById("hookbg"), flashEl = document.getElementById("flash"), titleEl = document.getElementById("title");
let lastCap = null, lastTitle = null;
const hits = b => FACES.some(f => b[0] < f[2] + 14 && b[2] > f[0] - 14 && b[1] < f[3] + 24 && b[3] > f[1] - 14);
function caption(t) {
  const hookUp = t < 4.1 || t > TL.duration - 1.45;
  const c = hookUp ? null : CHUNKS.find(x => t >= x.start - 0.05 && t < x.end);
  if (c !== lastCap) { capEl.innerHTML = c ? c.words.map(w => `<span>${w}</span>`).join(" ") : ""; capEl.style.display = c ? "block" : "none"; lastCap = c; capEl._y = null; }
  if (!c) return; capEl.querySelectorAll("span").forEach((e, i) => e.className = t >= c.times[i] - 0.02 && (i + 1 >= c.times.length || t < c.times[i + 1]) ? "on" : "");
  const w = capEl.offsetWidth, box = y => [270 - w / 2, y - 6, 270 + w / 2, y + 50];
  if (capEl._y == null || hits(box(capEl._y))) { capEl._y = [612, 700, 520, 780, 430, 850].find(y => !hits(box(y))) ?? 612; capEl.style.top = capEl._y + "px"; }
}
function title(t) { const it = TTL.find(([a]) => t >= a && t < a + 2.2); titleEl.style.opacity = it ? (Math.min(seg(t, it[0], it[0] + 0.2), 1 - seg(t, it[0] + 1.9, it[0] + 2.2))).toFixed(3) : 0;
  if (it && it !== lastTitle) { titleEl.querySelector(".a").textContent = it[1]; titleEl.querySelector(".b").textContent = it[2]; lastTitle = it; } }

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
  const hk = 1 - seg(t, 3.9, 4.25) + (t > TL.duration - 1.4 ? seg(t, TL.duration - 1.4, TL.duration - 1.1) : 0); hookEl.style.opacity = clamp(hk); hookBg.style.opacity = clamp(hk);
  hookEl.querySelector("i").style.left = (((t * 0.8) % 1.6) * 260 - 60).toFixed(0) + "px";
  hookEl.querySelector(".q2").style.filter = `brightness(${(1 + 0.12 * Math.sin(t * 4)).toFixed(3)})`;
  const f = Math.max(0, ...HITS.map(a => t >= a && a > 0.1 ? 0.3 * (1 - seg(t, a, a + 0.25)) : 0)); flashEl.style.opacity = f.toFixed(3);
  title(t); caption(t);
}
window.render = render;
if (Q.has("clean")) { const st = document.createElement("style"); st.textContent = ".ov{display:none!important}"; document.head.appendChild(st); }
const READY = Promise.all([READY_TL, document.fonts.load("800 40px 'Baloo 2'")]).then(() => document.fonts.ready);
window.READY = READY;
if (!RENDER) { const s0 = performance.now(); const loop = async () => { await render(((performance.now() - s0) / 1000) % window.DURATION); requestAnimationFrame(loop); }; READY.then(loop); }

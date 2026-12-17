// people.js — everyday Indian characters and props for the "money" reels (loaded after reel-kit.js).
// Same upgraded-2D look as the kit: gradient shading, dark outlines, faces drawn 3/4 to the right.
// Each character stands with its feet at (0,0) and is about 205 units tall at scale 1.

const PEOPLE_DEFS = `
  <radialGradient id="skinA" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stop-color="#f6c79a"/><stop offset="1" stop-color="#c98a5a"/></radialGradient>
  <radialGradient id="skinB" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stop-color="#d9a070"/><stop offset="1" stop-color="#9a6238"/></radialGradient>
  <linearGradient id="shirtBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ea8f0"/><stop offset="1" stop-color="#2f6fc0"/></linearGradient>
  <linearGradient id="shirtVest" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d8dde6"/></linearGradient>
  <linearGradient id="jeansG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a4f86"/><stop offset="1" stop-color="#26355e"/></linearGradient>
  <linearGradient id="lungiG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f9a6a"/><stop offset="1" stop-color="#256b48"/></linearGradient>
  <linearGradient id="phoneG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3f4f"/><stop offset="1" stop-color="#15171f"/></linearGradient>
  <linearGradient id="screenG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eaf0fa"/></linearGradient>
  <radialGradient id="piggyG" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stop-color="#b9a4ff"/><stop offset="0.6" stop-color="#7d5ce0"/><stop offset="1" stop-color="#4f33a8"/></radialGradient>
  <radialGradient id="coinG" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff2a8"/><stop offset="0.5" stop-color="#ffc23d"/><stop offset="1" stop-color="#c98a10"/></radialGradient>
  <linearGradient id="boxG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4f63"/><stop offset="1" stop-color="#1e2130"/></linearGradient>
  <radialGradient id="krishnaSkin" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stop-color="#8fb8ff"/><stop offset="0.6" stop-color="#4f7fd6"/><stop offset="1" stop-color="#34589e"/></radialGradient>
  <linearGradient id="pitambar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe066"/><stop offset="0.6" stop-color="#ffc23d"/><stop offset="1" stop-color="#e09000"/></linearGradient>
  <linearGradient id="arjunDhoti" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f2f2f6"/><stop offset="1" stop-color="#c9cfdc"/></linearGradient>
  <linearGradient id="armorG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="0.5" stop-color="#e8b040"/><stop offset="1" stop-color="#a8701a"/></linearGradient>
  <linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a50"/><stop offset="1" stop-color="#8a5428"/></linearGradient>`;
(function addPeopleDefs() { const d = el("defs", {}, null); d.innerHTML = PEOPLE_DEFS; $("svg").insertBefore(d, $("svg").firstChild); })();

// ---------------------------------------------------------------- a person
// o: { skin, shirt, pants, hair: "neat"|"side", mustache, vest (sleeveless vest + gamcha), lungi, grey }
function makePerson(parent, o = {}) {
  const root = el("g", {}, parent), p = { root, seed: (makePerson.n = (makePerson.n || 0) + 1) * 1.37 };
  p.shadow = el("ellipse", { cx: 3, cy: 1, rx: 36, ry: 7, fill: "#000", opacity: 0.22 }, root);
  const skin = o.skin || "url(#skinA)", line = o.line || "#4a2a18", hairC = o.grey ? "#b8b4c0" : "url(#hairG)";
  const legsG = el("g", {}, root);
  p.up = el("g", {}, root);
  const upRoot = p.up;
  const limb = (d, c, w) => `<path d="${d}" stroke="${line}" stroke-width="${w + 4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // back arm (behind the body): shoulder (-13,-142)
  if (o.longHair) p.hairBack = frag(upRoot, `<path d="M-14 -214 C-38 -196 -40 -164 -30 -140 C-24 -132 -14 -140 -12 -154 Z" fill="url(#hairG)"/>`);
  p.armB = el("g", {}, upRoot);
  const sleeve = o.vest || o.bare || o.armor ? skin : o.shirt || "url(#shirtBlue)";
  frag(p.armB, limb("M-13 -142 Q-19 -118 -16 -96", sleeve, 13) + (o.bare || o.armor ? `<path d="M-22 -128 L-10 -126" stroke="url(#goldG)" stroke-width="4" stroke-linecap="round"/>` : "") +
    `<circle cx="-16" cy="-92" r="7" fill="${skin}" stroke="${line}" stroke-width="2"/>`);
  p.itemB = el("g", { transform: "translate(-16,-92)" }, p.armB);
  // legs
  const pants = o.pants || "url(#jeansG)";
  p.legs = { stand: el("g", {}, legsG), sit: el("g", {}, legsG) };
  const LG = p.legs.stand;
  if (o.dhoti) {
    frag(LG, limb("M-7 -40 L-9 -8", skin, 10) + limb("M9 -40 L12 -8", skin, 10) +
      `<path d="M-25 -94 L25 -94 L30 -34 Q18 -28 10 -34 L3 -60 L-4 -34 Q-14 -28 -28 -34 Z" fill="${o.dhoti}" stroke="${line}" stroke-width="2.2"/>
       <path d="M-27 -36 Q-14 -30 -4 -36 M10 -36 Q18 -30 29 -36" stroke="url(#goldG)" stroke-width="3" fill="none"/>
       <path d="M-14 -88 Q-18 -60 -22 -38 M14 -88 Q18 -60 22 -38 M2 -90 L1 -64" stroke="#000" stroke-width="1.4" fill="none" opacity="0.18"/>
       <path d="M-12 -12 h8 M6 -12 h9" stroke="url(#goldG)" stroke-width="3"/>`);
  } else if (o.lungi) {
    frag(LG, limb("M-6 -60 L-8 -8", skin, 10) + limb("M8 -60 L11 -8", skin, 10) +
      `<path d="M-24 -92 L24 -92 L28 -26 Q0 -20 -26 -26 Z" fill="${o.lungi}" stroke="${line}" stroke-width="2.2"/>
       <path d="M-25 -40 Q0 -34 27 -40 M-25 -52 Q0 -46 27 -52" stroke="#ffe07a" stroke-width="2" fill="none" opacity="0.8"/>`);
  } else {
    frag(LG, limb("M-8 -90 Q-6 -46 -9 -10", pants, 17) + limb("M9 -90 Q14 -46 12 -10", pants, 17) +
      `<path d="M3 -84 Q5 -60 4 -40" stroke="#1a2440" stroke-width="1.5" fill="none" opacity="0.5"/>`);
  }
  frag(LG, `<path d="M-20 -8 Q-20 -16 -10 -15 L1 -14 Q4 -6 1 0 L-18 0 Q-22 -2 -20 -8 Z" fill="${o.barefoot ? skin : "#3a2a22"}" stroke="${line}" stroke-width="1.8"/>
    <path d="M3 -8 Q3 -16 13 -15 L26 -13 Q30 -6 27 0 L5 0 Q1 -2 3 -8 Z" fill="${o.barefoot ? skin : "#4a362c"}" stroke="${line}" stroke-width="1.8"/>`);
  // sitting cross-legged (the upper body drops by 66)
  frag(p.legs.sit, `<path d="M-44 -4 Q-30 -30 2 -22 Q34 -32 46 -6 Q40 4 2 0 Q-36 4 -44 -4 Z" fill="${o.dhoti || o.lungi || pants}" stroke="${line}" stroke-width="2.2"/>
    <ellipse cx="38" cy="-6" rx="10" ry="5.5" fill="${skin}" stroke="${line}" stroke-width="1.6"/><ellipse cx="-34" cy="-7" rx="10" ry="5.5" fill="${skin}" stroke="${line}" stroke-width="1.6"/>
    <path d="M-30 -14 Q2 -8 34 -16" stroke="url(#goldG)" stroke-width="2.5" fill="none" opacity="${o.dhoti ? 1 : 0}"/>`);
  // torso
  p.body = el("g", {}, upRoot);
  if (o.bare || o.armor) {
    frag(p.body, `<path d="M-23 -150 Q-29 -120 -24 -88 L24 -88 Q29 -120 23 -150 Q0 -158 -23 -150 Z" fill="${skin}" stroke="${line}" stroke-width="2.4"/>
      <path d="M18 -148 Q26 -120 22 -92" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.25"/>` +
      (o.armor ? `<path d="M-20 -146 Q0 -138 20 -146 L22 -96 Q0 -88 -22 -96 Z" fill="url(#armorG)" stroke="#8a5a10" stroke-width="2"/>
        <path d="M-12 -128 Q0 -120 12 -128 M-14 -112 Q0 -104 14 -112" stroke="#8a5a10" stroke-width="1.8" fill="none"/><circle cx="0" cy="-134" r="4" fill="#d42a3c" stroke="#fff3b0" stroke-width="1.2"/>`
      : `<path d="M-18 -148 Q0 -126 18 -148" stroke="url(#goldG)" stroke-width="4" fill="none"/><path d="M-12 -146 Q0 -118 12 -146" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="1 3"/>
        <path d="M0 -122 l5 7 l-5 7 l-5 -7 Z" fill="#2fa36b" stroke="url(#goldG)" stroke-width="2"/>`) +
      `<path d="M-24 -150 Q-2 -132 22 -96 L19 -88 Q-6 -122 -27 -140 Z" fill="${o.sash || "url(#shawlG)"}" stroke="${line}" stroke-width="1.2"/>
       <path d="M-26 -92 L26 -92" stroke="#c0262d" stroke-width="7"/><path d="M-26 -92 L26 -92" stroke="#ffd56a" stroke-width="2" stroke-dasharray="2 4"/>`);
  } else if (o.vest) {
    frag(p.body, `<path d="M-22 -150 Q-29 -120 -24 -88 L24 -88 Q29 -120 22 -150 Q0 -158 -22 -150 Z" fill="${skin}" stroke="${line}" stroke-width="2.4"/>
      <path d="M-18 -149 Q-24 -120 -21 -88 L21 -88 Q25 -120 18 -149 Q12 -130 0 -128 Q-12 -130 -18 -149 Z" fill="url(#shirtVest)" stroke="#9aa2b4" stroke-width="1.6"/>
      <path d="M-24 -150 Q-4 -138 4 -112 Q6 -100 2 -90" stroke="#e8541b" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-24 -150 Q-4 -138 4 -112 Q6 -100 2 -90" stroke="#ffb35a" stroke-width="2" fill="none" stroke-dasharray="3 4"/>`);
  } else {
    frag(p.body, `<path d="M-23 -150 Q-30 -120 -24 -86 L25 -86 Q30 -120 23 -150 Q0 -158 -23 -150 Z" fill="${o.shirt || "url(#shirtBlue)"}" stroke="${line}" stroke-width="2.4"/>
      <path d="M-9 -152 L1 -138 L11 -152" fill="#fff" stroke="${line}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M1 -138 L1 -92" stroke="${line}" stroke-width="1.4" opacity="0.5"/>
      <g fill="#fff" opacity="0.85"><circle cx="1" cy="-126" r="1.6"/><circle cx="1" cy="-112" r="1.6"/><circle cx="1" cy="-98" r="1.6"/></g>
      <path d="M12 -130 h8 v8 h-8 Z" fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6"/>
      <path d="M18 -148 Q26 -120 22 -88" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.25"/>
      <path d="M-24 -90 L25 -90" stroke="#3a2a22" stroke-width="5"/><rect x="-3" y="-93" width="8" height="6" fill="#d9b25a"/>`);
  }
  // head: pivot at the neck (2,-150)
  p.head = el("g", {}, upRoot);
  frag(p.head, `<path d="M-6 -160 L-6 -146 L10 -146 L10 -160 Z" fill="${skin}" stroke="${line}" stroke-width="2"/>`);
  if (o.hair === "side" || o.grey) frag(p.head, `<path d="M-22 -196 Q-28 -176 -18 -160 Q-26 -180 -14 -196 Z" fill="${hairC}"/>`);
  frag(p.head, `<ellipse cx="-14" cy="-176" rx="6" ry="8" fill="${skin}" stroke="${line}" stroke-width="2"/>
    <path d="M-15 -180 Q-12 -176 -15 -172" stroke="${line}" stroke-width="1.4" fill="none"/>
    <path d="M-12 -196 Q-14 -218 6 -220 Q30 -220 30 -196 L31 -178 Q32 -160 22 -152 Q10 -146 0 -150 Q-12 -156 -12 -172 Z" fill="${skin}" stroke="${line}" stroke-width="2.4"/>
    <path d="M24 -196 Q30 -178 26 -160" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.25"/>`);
  // hair
  if (o.grey) frag(p.head, `<path d="M-14 -190 Q-16 -214 4 -219 Q26 -222 31 -204 Q20 -212 8 -210 Q-4 -208 -8 -196 Z" fill="${hairC}" stroke="#8a8494" stroke-width="1.5"/>`);
  else frag(p.head, `<path d="M-15 -184 Q-20 -214 2 -224 Q24 -230 34 -210 Q36 -200 31 -196 Q26 -208 12 -206 Q16 -200 8 -198 Q0 -206 -6 -196 Q-8 -188 -15 -184 Z" fill="${hairC}" stroke="#0f0a1c" stroke-width="1.5"/>
    <path d="M4 -220 Q16 -224 26 -216" stroke="#5a5070" stroke-width="2" fill="none" opacity="0.7"/>`);
  // face
  p.face = el("g", {}, p.head);
  p.eyes = frag(p.face, `<ellipse cx="10" cy="-186" rx="4.6" ry="5.4" fill="#fff" stroke="${line}" stroke-width="1.1"/>
    <ellipse cx="23" cy="-186" rx="4" ry="5" fill="#fff" stroke="${line}" stroke-width="1.1"/>`);
  p.pupils = frag(p.eyes, `<circle cx="11.5" cy="-185.5" r="2.8" fill="#2a1408"/><circle cx="24" cy="-185.5" r="2.6" fill="#2a1408"/>
    <circle cx="12.4" cy="-187" r="1" fill="#fff"/><circle cx="24.8" cy="-187" r="0.9" fill="#fff"/>`);
  const browC = o.grey ? "#8a8494" : "#2a1a14";
  const brow = d => el("path", { d, stroke: browC, "stroke-width": 2.8, fill: "none", "stroke-linecap": "round" }, p.face);
  p.brows = { normal: brow("M5 -195 Q10 -198 15 -195.5 M19 -195.5 Q23 -198 28 -195"), up: brow("M5 -198 Q10 -202 15 -199 M19 -199 Q23 -202 28 -198"),
    sad: brow("M5 -194 Q10 -195 15 -198 M19 -198 Q23 -195 28 -194"), angry: brow("M5 -198 Q10 -197 15 -193 M19 -193 Q23 -197 28 -198") };
  frag(p.face, `<path d="M18 -184 Q21 -174 17 -171 Q19 -169 22 -170" stroke="${line}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="6" cy="-170" rx="5" ry="3" fill="#ff8a7a" opacity="0.35"/>`);
  if (o.mustache) frag(p.face, `<path d="M8 -164 Q14 -170 19 -166 Q24 -170 30 -164 Q24 -161 19 -163 Q14 -160 8 -164 Z" fill="${o.grey ? "#d8d4e0" : "#1a1210"}" stroke="${line}" stroke-width="1"/>`);
  if (o.tilak) frag(p.face, `<path d="M16 -206 L16 -197" stroke="#e8341b" stroke-width="3" stroke-linecap="round"/>`);
  const m = (d, fill) => frag(p.face, fill ? `<path d="${d}" fill="#5a1a10" stroke="${line}" stroke-width="1.4"/><path d="M13 -160.5 L25 -160.5" stroke="#fff" stroke-width="2"/>`
    : `<path d="${d}" stroke="${line}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
  p.mouths = { smile: m("M12 -161 Q18.5 -155 25 -161"), sad: m("M13 -157 Q18.5 -161 24 -157"), flat: m("M13 -159 L24 -159"),
    grin: m("M11 -161.5 Q18.5 -149 26 -161.5 Z", true),
    open: frag(p.face, `<ellipse cx="18.5" cy="-157" rx="5" ry="6" fill="#5a1a10" stroke="${line}" stroke-width="1.4"/><ellipse cx="18.5" cy="-154" rx="3" ry="2" fill="#ff7a8a"/>`) };
  if (o.glasses) frag(p.face, `<g fill="none" stroke="#1a1210" stroke-width="2"><circle cx="10" cy="-186" r="7"/><circle cx="24" cy="-186" r="6.5"/><path d="M17 -186 h0.5 M3 -187 L-10 -184"/></g>`);
  // front arm: shoulder (15,-142) -> elbow (19,-116) -> hand (21,-92)
  // crowns
  if (o.crown === "feather") frag(p.head, `<path d="M-12 -206 Q8 -214 30 -206 L30 -214 Q8 -222 -12 -214 Z" fill="url(#goldG)" stroke="#9a6200" stroke-width="1.5"/>
      <path d="M-8 -214 L-4 -236 L6 -226 L12 -246 L18 -226 L26 -234 L28 -214 Q8 -222 -8 -214 Z" fill="url(#goldG)" stroke="#9a6200" stroke-width="2"/>
      <circle cx="12" cy="-226" r="4" fill="#d42a3c" stroke="#fff3b0" stroke-width="1.2"/>
      <g transform="translate(-4,-232) rotate(-22)"><path d="M0 0 Q-6 -26 0 -48 Q8 -26 0 0 Z" fill="#2fa36b" stroke="#145a3a" stroke-width="1.4"/>
        <ellipse cx="0" cy="-34" rx="5.5" ry="7" fill="#1f6fd0"/><ellipse cx="0" cy="-34" rx="3" ry="4" fill="#0a2a6a"/><circle cx="0" cy="-35" r="1.4" fill="#ffd84a"/></g>`);
  if (o.crown === "tall") frag(p.head, `<path d="M-14 -206 Q8 -214 30 -206 L30 -214 Q8 -222 -14 -214 Z" fill="url(#goldG)" stroke="#9a6200" stroke-width="1.5"/>
      <path d="M-11 -214 L-7 -234 Q8 -246 24 -234 L28 -214 Q8 -222 -11 -214 Z" fill="url(#goldG)" stroke="#9a6200" stroke-width="2"/>
      <path d="M-4 -232 L8 -252 L20 -232" fill="url(#goldG)" stroke="#9a6200" stroke-width="2" stroke-linejoin="round"/><circle cx="8" cy="-254" r="3.5" fill="url(#goldG)"/>
      <path d="M-11 -218 Q8 -226 28 -218" stroke="#fff" stroke-width="1.6" stroke-dasharray="1.5 3" fill="none"/>
      <path d="M2 -240 L0 -222" stroke="#fff7d0" stroke-width="2" opacity="0.7"/><circle cx="9" cy="-228" r="4.5" fill="#d42a3c" stroke="#fff3b0" stroke-width="1.2"/>`);
  if (o.crown) frag(p.head, `<circle cx="-14" cy="-166" r="4" fill="none" stroke="url(#goldG)" stroke-width="2.6"/>`);
  p.armF = el("g", {}, upRoot);
  frag(p.armF, limb("M15 -142 Q20 -130 19 -116", sleeve, 13) + (o.bare || o.armor ? `<path d="M12 -128 L25 -126" stroke="url(#goldG)" stroke-width="4" stroke-linecap="round"/>` : ""));
  p.fore = el("g", {}, p.armF);
  frag(p.fore, limb("M19 -116 Q21 -104 21 -94", sleeve, 12) + (o.bare || o.armor ? `<path d="M15 -100 L27 -99" stroke="url(#goldG)" stroke-width="3.5" stroke-linecap="round"/>` : ""));
  if (!o.vest && !o.bare && !o.armor) frag(p.fore, `<path d="M15 -108 L27 -106" stroke="${line}" stroke-width="1.5" opacity="0.4"/>`);
  p.hand = el("g", { transform: "translate(21,-90)" }, p.fore);
  p.item = el("g", {}, p.hand);
  frag(p.hand, `<circle r="7" fill="${skin}" stroke="${line}" stroke-width="2"/><path d="M3 -4 Q8 -3 7 2" stroke="${line}" stroke-width="1.3" fill="none"/>`);
  return p;
}
// s: { x, y, s, flip, armF, elbow, armB, head, lookX, lookY, brow, mouth, blink, lean, bob, item,
//      talk (0..1: the mouth moves and the front hand gestures), still (no breathing / idle sway) }
// When blink is left out the character blinks by itself every few seconds.
function posePerson(p, s, t) {
  const live = !s.still, sd = p.seed;
  if (s.talk) {
    s = Object.assign({}, s);
    s.armF = (s.armF || 0) + Math.sin(t * 3.1 + sd) * 14 * s.talk; s.elbow = (s.elbow || 0) + Math.sin(t * 2.3 + sd) * 12 * s.talk;
    s.head = (s.head || 0) + Math.sin(t * 2.7) * 3 * s.talk;
    const ph = Math.sin(t * 15 + sd) + Math.sin(t * 9.3);
    if (ph > 0.4) s.mouth = "open";
  }
  if (live && s.blink === undefined) s.blink = ((t + sd * 2.1) % 3.6) < 0.12;
  const breath = live ? Math.sin(t * 2.2 + sd) : 0;
  const bob = s.bob ? Math.abs(Math.sin(t * s.bob)) * 4 : 0;
  p.root.setAttribute("transform", `translate(${s.x},${s.y - bob}) scale(${s.s * (s.flip || 1)},${s.s}) rotate(${s.lean || 0},0,-20)`);
  p.root.setAttribute("opacity", s.visible === false ? 0 : (s.opacity ?? 1));
  show(p.legs.stand, !s.sit); show(p.legs.sit, !!s.sit);
  p.up.setAttribute("transform", `translate(0,${((s.sit ? 66 : 0) - 1.2 * breath).toFixed(2)})`);
  if (p.hairBack) p.hairBack.setAttribute("transform", live ? `rotate(${(Math.sin(t * 1.9 + sd) * 4).toFixed(2)},-14,-205)` : "");
  p.shadow.setAttribute("rx", s.sit ? 50 : 36);
  p.armF.setAttribute("transform", `rotate(${s.armF || 0},15,-142)`);
  p.fore.setAttribute("transform", `rotate(${s.elbow || 0},19,-116)`);
  p.armB.setAttribute("transform", `rotate(${s.armB || 0},-13,-142)`);
  p.head.setAttribute("transform", `rotate(${((s.head || 0) + (live ? Math.sin(t * 1.3 + sd) * 1.6 : 0)).toFixed(2)},2,-150)`);
  p.pupils.setAttribute("transform", `translate(${s.lookX || 0},${s.lookY || 0})`);
  p.eyes.setAttribute("transform", s.blink ? "translate(0,-186) scale(1,0.12) translate(0,186)" : "");
  for (const k in p.brows) show(p.brows[k], k === (s.brow || "normal"));
  for (const k in p.mouths) show(p.mouths[k], k === (s.mouth || "smile"));
  p.item.setAttribute("opacity", s.item === false ? 0 : 1);
  p.itemB.setAttribute("opacity", s.itemB === false ? 0 : 1);
}
const blinkAt = (t, list) => list.some(b => t > b && t < b + 0.13);

// ---------------------------------------------------------------- props
// a phone held in the hand (drawn in the hand's space, screen facing us)
function phoneInHand(p) {
  const g = frag(p.item, `<g transform="rotate(-8) translate(-2,-30)">
    <rect x="-13" y="-22" width="26" height="46" rx="5" fill="url(#phoneG)" stroke="#0a0c12" stroke-width="1.5"/>
    <rect x="-10.5" y="-18" width="21" height="37" rx="2" fill="url(#screenG)"/>
    <rect x="-7" y="-14" width="14" height="14" fill="none" stroke="#7d5ce0" stroke-width="2"/><rect x="-3" y="-10" width="6" height="6" fill="#7d5ce0"/></g>`);
  return g;
}
// the "UPI app" as a purple piggy bank that fills up with coins
function makePiggy(parent) {
  const root = el("g", {}, parent), g = { root };
  frag(root, `<ellipse cx="0" cy="2" rx="52" ry="8" fill="#000" opacity="0.18"/>
    <path d="M-30 -10 L-32 4 L-20 4 L-18 -8 Z M18 -8 L20 4 L32 4 L30 -10 Z" fill="#5f40c0" stroke="#2e1a6e" stroke-width="2"/>
    <path d="M-50 -40 Q-60 -36 -58 -30 Q-54 -32 -50 -32" fill="none" stroke="#5f40c0" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="0" cy="-38" rx="50" ry="38" fill="url(#piggyG)" stroke="#2e1a6e" stroke-width="2.5"/>
    <path d="M-12 -74 L-4 -90 L6 -74 Z" fill="#7d5ce0" stroke="#2e1a6e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-14 -76 L-12 -79" stroke="#2e1a6e"/>
    <rect x="-14" y="-78" width="24" height="5" rx="2.5" fill="#2e1a6e"/>
    <ellipse cx="48" cy="-36" rx="11" ry="13" fill="#9a80f0" stroke="#2e1a6e" stroke-width="2"/>
    <circle cx="45" cy="-39" r="2.4" fill="#2e1a6e"/><circle cx="51" cy="-34" r="2.4" fill="#2e1a6e"/>
    <circle cx="26" cy="-52" r="4.6" fill="#fff"/><circle cx="27.5" cy="-52" r="2.6" fill="#1a0e40"/>
    <path d="M-28 -66 Q-12 -74 8 -70" stroke="#fff" stroke-width="3" fill="none" opacity="0.35" stroke-linecap="round"/>
    <text x="-6" y="-28" text-anchor="middle" font-size="19" font-weight="800" fill="#fff" stroke="#2e1a6e" stroke-width="4" paint-order="stroke">APP</text>`);
  return g;
}
function makeCoin(parent, r = 11) {
  return frag(parent, `<g><circle r="${r}" fill="url(#coinG)" stroke="#9a6200" stroke-width="1.8"/>
    <text y="${r * 0.38}" text-anchor="middle" font-size="${r * 1.15}" font-weight="800" fill="#9a6200">₹</text></g>`);
}
// coins flying from (x0,y0) to (x1,y1) in an arc: n coins, one every gap seconds from t0
function makeCoinStream(parent, n = 6) {
  const coins = []; for (let i = 0; i < n; i++) coins.push(makeCoin(parent, 10));
  return coins;
}
function flyCoins(coins, t, t0, gap, dur, x0, y0, x1, y1, arc = 60) {
  coins.forEach((c, i) => {
    const k = seg(t, t0 + i * gap, t0 + i * gap + dur);
    const e = easeInOut(k), x = lerp(x0, x1, e), y = lerp(y0, y1, e) - Math.sin(e * Math.PI) * arc;
    c.setAttribute("opacity", k > 0 && k < 1 ? 1 : 0);
    c.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(k * 360).toFixed(0)}) scale(${(1 - 0.3 * k).toFixed(2)},1)`);
  });
}
// a rounded label "bubble" with text (and optional emoji), centred on (0,0)
function makeBubble(parent, text, o = {}) {
  const g = el("g", { opacity: 0 }, parent), size = o.size || 20;
  const tx = el("text", { x: 0, y: size * 0.36, "text-anchor": "middle", "font-size": size, "font-weight": 800, fill: o.color || "#24103a" }, null);
  tx.textContent = text; g.appendChild(tx);
  const w = tx.getComputedTextLength() + size * 1.3, h = size * 1.9;
  g.insertBefore(el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: o.rx ?? h / 2, fill: o.bg || "#fff", stroke: o.stroke || "#24103a", "stroke-width": 3 }, null), tx);
  if (o.tail) g.insertBefore(el("path", { d: `M-8 ${h / 2 - 2} L0 ${h / 2 + 12} L8 ${h / 2 - 2} Z`, fill: o.bg || "#fff", stroke: o.stroke || "#24103a", "stroke-width": 3, "stroke-linejoin": "round" }, null), g.firstChild);
  return g;
}
// pop a bubble in (and out) at (x,y)
function popAt(g, t, t0, t1, x, y, sc = 1) {
  const k = seg(t, t0, t0 + 0.3), out = 1 - seg(t, t1 - 0.2, t1);
  g.setAttribute("opacity", (k * out).toFixed(3));
  g.setAttribute("transform", `translate(${x},${y}) scale(${((0.5 + 0.5 * backOut(k)) * sc).toFixed(3)})`);
}

// Krishna's flute (front hand) and Arjun's bow (either hand: p.item or p.itemB)
function fluteInHand(p) {
  return frag(p.item, `<g transform="rotate(-70)"><rect x="-4" y="-46" width="8" height="70" rx="4" fill="#8a5a2a" stroke="#4a2a10" stroke-width="1.5"/>
    <g fill="#2a1408"><circle cx="0" cy="-34" r="1.6"/><circle cx="0" cy="-24" r="1.6"/><circle cx="0" cy="-14" r="1.6"/><circle cx="0" cy="-4" r="1.6"/></g>
    <path d="M-4 10 h8 M-4 16 h8" stroke="url(#goldG)" stroke-width="2.5"/><path d="M0 20 q8 8 2 16" stroke="#d42a3c" stroke-width="2" fill="none"/></g>`);
}
function bowIn(g) {
  return frag(g, `<g><path d="M-6 -82 Q-60 0 -6 82" stroke="url(#bowG)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="-6" cy="-82" r="4" fill="url(#goldG)"/><circle cx="-6" cy="82" r="4" fill="url(#goldG)"/>
    <path d="M-6 -82 L-6 82" stroke="#f3e6c8" stroke-width="1.4"/><path d="M-36 -6 h8 M-36 6 h8" stroke="url(#goldG)" stroke-width="3"/></g>`);
}
const KRISHNA = { skin: "url(#krishnaSkin)", line: "#24306a", bare: true, dhoti: "url(#pitambar)", crown: "feather", longHair: true, barefoot: true };
const ARJUN = { skin: "url(#skinA)", armor: true, dhoti: "url(#arjunDhoti)", crown: "tall", longHair: true, sash: "url(#shawlG)" };

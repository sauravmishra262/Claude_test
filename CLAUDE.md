# Kahani videos: guide for new sessions

All the work lives in `kahani-reels/`. Read `kahani-reels/README.md` for the short reels. This file covers how the owner likes to work and the 3D toon pipeline used for the 10-minute Bhagavad Gita YouTube video.

Most of this work was done on the branch `claude/epic-rubin-ibaw2y`. If you're on a different branch, merge or check out that branch first (`git fetch origin claude/epic-rubin-ibaw2y`).

## One topic per session (read this first)
The owner keeps **one chat session per topic** (e.g. one for Gita, one for Hanuman, one for Money Secrets), and every session must know what the others made.
1. **Read `VIDEOS.md`** (repo root) first. It lists every video by topic with its page, MP4, script, voice and status. When the owner says "like the XYZ video", find it there.
2. **Stay on your topic.** Name new files with the topic prefix (`gita-…`, `hanuman-…`, `upi-…`).
3. **When a video is delivered, add or update its row in `VIDEOS.md`**, plus any new lesson about the owner's taste in this file. Then commit and push, so the next session sees it.
   - **Keep `main` up to date.** The owner has approved this permanently. After pushing your work branch, also update `main`: `git fetch origin main`, merge it into your branch if needed, then `git push origin HEAD:main`. Never force-push `main`.
4. Reuse the approved styles and tools from older videos rather than starting from scratch.

## How the owner likes to work
- **Style names:** the owner calls the three looks **3D Toon Style** (Gita 10-min, Barbarika, Kacha), **AI Image Style** (owner's AI images animated, `hanuman-2d.html`) and **Puppet Style** (code-drawn 2D cut-out, `lib/puppet.js`). See the table at the top of `VIDEOS.md`.
- **Short reels: about 40–45 s, a new surprise roughly every 10 s, no intro, hook text and motion from frame 1.** Data: the 100-s Gita reel stalled at 1.5k views with 43% swiped away and only 21 s average viewed.
- **Show a short sample first** (a few stills or a 30–60 s clip) and get approval before any long render.
- **Visuals:** vibrant, big characters, lots of motion. Flat or dull scenes and small characters get rejected. A painted style and real footage were tried and rejected. The approved look is the **3D toon style** in `gita-3d-full.html`.
- **Captions:** centred, 2–3 words at a time, with the spoken word in gold. They shouldn't be too big (39px on the 960×540 page).
- **Overlays must never cover faces.**
  - Hook text sits in a slim ribbon at the bottom.
  - Chapter titles show as a bottom banner for about 4 s.
  - The chapter number and name sit top-right.
  - Info cards sit top-left.
- **Krishna looks divine:** halo, glow, sparkles, and eyes open (closed eyes read as "sleeping").
- **Voice:** the owner records it in Google AI Studio from a script, often in 4 parts. Give them the script plus a **one-line** voice style; long style notes don't carry across parts. Then align the recording with the tools below.
- **Thumbnails (1280×720):**
  - Text on the **left** on a dark panel, visual on the **right**.
  - Text: "पूरी भगवद गीता 10 मिनट में" plus a question that promises a lesson.
  - The visual should take up about 60% of the frame: a rich custom 3D scene with lighting effects, not a plain frame from the video.
  - Long text breaks are set by hand.
- **Deliverables:** send the files, and give SEO title/description/tags plus YouTube chapter timestamps on request, in Hindi and/or English.

## 10-minute Gita video (3D toon): files
| What | Where |
|---|---|
| Page (all scenes, characters, overlays) | `kahani-reels/gita-3d-full.html` (approved sample: `gita-3d.html`) |
| Script (4 parts, Hindi) | `kahani-reels/scripts/gita-10-min-youtube.md` |
| YouTube chapters | `kahani-reels/scripts/gita-10min-youtube-chapters.txt` |
| Voice parts → joined voice | `kahani-reels/voiceover/gita-10min-v2/part1-4.wav` → `gita-10min-voice.wav` |
| Paragraph alignment / timeline | `align.json` → `gita-10min-timeline.json` (same folder) |
| Subtitles | `gita-10min.srt` (Hindi), `gita-10min-en.srt` (English); translation source: `gita-10min-en-sentences.txt` |
| Music bed events | `soft-bed-events.json` (same folder) |
| Thumbnails | `kahani-reels/out/thumbnails/` (sources: `kahani-reels/tools/thumbnails/final/`) |

**Final MP4s over 100 MB are not in git** (GitHub's limit; see `kahani-reels/.gitignore`). Rebuild them with the steps below. Samples and reels under 100 MB are in `kahani-reels/out/`.

## 10-minute Gita video: rebuild steps (run inside `kahani-reels/`)
1. **Align a new voice.**
   - `python3 tools/align/gaps.py` finds the silences in each part.
   - `python3 tools/align/dp.py` writes `align.json`: each script paragraph is matched to the pauses.
   - `python3 tools/long_timeline.py voiceover/gita-10min-v2/align.json voiceover/gita-10min-v2 gita-10min` writes the voice wav, the timeline JSON and the Hindi SRT.
2. **Music:** `bash tools/mix_gita_long.sh /tmp/gita-mix.wav` builds the soft synth bed (string pad, bansuri, bells) and ducks it under the voice.
3. **Check stills:** `node render.js gita-3d-full.html /tmp/s.mp4 --size 960x540 --stills 10,80,140`. Output is 2× (1920×1080).
4. **Full render:** `MIX=/tmp/gita-mix.wav bash tools/render_full_parallel.sh`.
   - Renders 4 pieces in parallel (about 45 min), joins them, adds the 1.5 s fade at the end, and encodes about 263 MB to `out/gita-3d-full-youtube.mp4`.
   - To redo only part of the video, render it with `--from A --to B` and splice it in with frame-accurate trims.
   - Don't use several `[0:v]` trims in one ffmpeg graph: it runs out of memory. Cut each segment to its own file, then concat.
5. **Page URL options:**
   - `clean=1` hides the overlays.
   - `green=1` renders on green for cutouts.
   - `tshot=<json>` renders one custom shot (set, `who` positions, faces, poses, `divine`, camera `c: {t, az, d, h, lh, fov}`). This is how the thumbnail scenes were made; see `tools/thumbnails/hero.sh` and `tools/thumbnails/cut.sh`.
6. **English subtitles from a translation:** `python3 tools/build_en_srt.py <hindi.srt> <english-sentences.txt> <out.srt>`. The text file has one English line per Hindi sentence.

## Finance long videos (Paisa Badhao)
- Lives in `investing-video/` (repo root). Long videos: `investing-video/youtube/`. List of videos: the "Finance long videos" section of `VIDEOS.md`.
- Style: flat 2D motion graphics on a 1920×1080 canvas (dark navy, gold/green accents, tricolour wipes between scenes, chapter cards, big numbers, charts). Engine `youtube/engine16.js`: a page defines `SCENES=[{at, acc, fn(u,t)}]` and the engine's `render(t)` draws the scene active at time t.
- Stills: from `investing-video/`, `HTML=youtube/<page>.html VW=1920 VH=1080 OUT=<dir> node render.js preview 15 120 225`. A still on a scene's exact `at` time shows only the wipe. Video: `HTML=… VW=1920 VH=1080 D=<seconds> node render.js video <audio.wav|-> <out.mp4>`.
- Audience and rules: Hinglish, first-jobbers; education, not advice; no product names; every return figure says "illustrative, @12% p.a., actual returns vary".

## Sharing
- SendUserFile limit is 400 MB, so keep the final video around 3.4 Mb/s (about 263 MB for 9:41).
- Don't name the model in commits or files.
- The 400 MB cap is the chat's file-sending limit, not a setting the owner can change. For an 18-min video keep the total near 2.7 Mb/s (2.5M video + 160k audio = 366 MB). This session cannot create GitHub releases (403), and the repo `sauravmishra262/Claude_test` is **public**, so everything pushed (voices, AI images, samples) is visible to anyone; the owner was told (Dec 2026). A higher-quality file would need splitting into parts the owner joins on their computer; the owner declined that.

## Vertical 3D reels (mythological short reels)
- `kahani-reels/hanuman-lanka.html` (3 parts via `?part=1|2|3`) is built from `tools/hanuman/story.js` + the engine in `myth-kacha.html` by `python3 tools/hanuman/build.py`; edit story.js, then rebuild. Before the voice exists, `tools/plan_timeline.py` writes a provisional timeline from the script lines.
- `kahani-reels/myth-barbarika.html` is the vertical (540×960 page → 1080×1920) version of the 3D toon engine; copy it for new myth reels.
- Align a one-file voice: `python3 tools/align/reel_align.py <voice.wav> <lines.txt> <align.json>`, then `python3 tools/long_timeline.py <align.json> <dir> <name>`.
- Render: 4 pieces in parallel with `node render.js <page> <piece.mp4> --size 540x960 --from A --to B` (about 5 min for 70 s), concat, then add the mix (`tools/make_soft_bed.py` + the sidechain mix from `tools/mix_gita_long.sh`).
- Captions sit at top 612px (inside the Shorts safe zone); hook / titles at the top around 140px.
- Reel music must be clearly audible under the voice (the Barbarika/Kacha beds at volume 0.32 with ratio-4 ducking were too quiet). Use `tools/mix_reel.sh <voice.wav> <bed.wav> <out.wav>` (bed 0.75, gentle ducking).
- Reel hooks must be **clean**: one big character with the face clear, a simple background, and only two text pieces (gold name tag + one red question line). The Barbarika/Kacha hooks (giant Krishna + arrows + armies, 3 text lines) were called cluttered.
- Reel hooks: frame 1 shows the hero's name on a gold tag plus the story's big question (e.g. "कृष्ण ने इसका सिर क्यों माँगा? 😳"). The owner rejected a hook that didn't name the hero or the story.
- Reel covers (1080×1920) are **Shorts covers, not long-video thumbnails**: no dark side/top panel, no yellow border (that layout is only for 16:9 long videos). Use a full-bleed custom 3D scene (render it with the page's `tshot=` param plus `clean=1`, never a frame from the video), big faces, and text in the same style as the reel hook (gold name tag, yellow outlined line, red tilted tag) in empty sky at the top. Files: `tools/thumbnails/reels/<name>.html`, shot with `node tools/thumbnails/reels/shot.js <name>`.
- **Illustrated 2.5D reels (hybrid):** the owner makes character sheets and backgrounds in an AI image tool from my prompts (`scripts/hanuman-lanka-image-prompts.md`). `python3 tools/hanuman2/cutout.py <sheet> <outdir> <prefix>` cuts the white-background figures into sprites (`assets/hanuman/sprites/`); backgrounds go to `assets/hanuman/bg/` at 1080×1920. `hanuman-2d.html?part=N` animates them on a canvas (camera moves, breathing, glows, rays, particles; shots planned per voice paragraph in `PLANS`). It renders fast (about 1 min for 45 s).
- **Text never on faces (automatic):** `hanuman-2d.html` keeps a face box for every sprite (`FACES`) and moves captions, name plates and chips to the next free spot when they would land on a face. Add a face box for every new sprite.
- **Reel hook text (approved look v2):** gold name tag with a shine sweep, then the question in 2 big outlined lines (white, then yellow with a red outline), over a soft dark top gradient. The owner disliked words popping in: **all hook text is there and still from frame 1** (only the shine moves and the question glows softly; `hookfx=a`). Each part's hook is a question in the same pattern, e.g. "अपनी शक्ति / कैसे भूले? 🤔". The hook holds for at least 4 s; a hook of 2–3 s was too short. Check cutout sprites for leftover white gaps between arms and bodies.
- Also: characters in a conversation must face each other. Check which way each sprite's face is turned (zoom on the head: the nose sits off-centre toward where it looks) and flip it to look at the other character; a pointing finger must point at the other character. The owner caught this twice, so check every two-character shot before sending. AI images carry a faint watermark star at the bottom-right: remove it from backgrounds with `tools/hanuman2/dewatermark.py` (originals kept in `assets/hanuman/bg-wm/`). Don't show two characters facing away from each other, keep every character fully in frame, and keep the hero large in flying shots (about 30% of the frame height).
- **Illustrated reel covers:** `tools/thumbnails/reels/hanuman-p1/2/3.html` build the cover from the sprites (2× upscaled into `tools/thumbnails/reels/img/`) and backgrounds, with a custom layout (e.g. the thinking Hanuman with his forgotten power as a golden giant behind him). The name tag carries the part number ("हनुमान पार्ट 1").
- **Owner's decision (Dec 2026): to make many videos quickly, use styles I can make end to end myself** (the 3D toon engine, code-drawn 2D/2.5D styles, and other code-made styles). The owner then only approves the script and records the voice. Don't ask for AI images or Veo clips per scene; that was too slow for 10-minute videos. The hybrid route (owner's AI images + `hanuman-2d.html`) stays available when the owner offers images. Earlier feedback on the 3D style still applies: hooks must be clean (one big face, simple background, steady 2-line hook text), characters face each other, nothing cluttered.
- Reference the owner liked (Dec 2026): Instagram alphabet reels in a "3D paper-craft / clay diorama" look (chibi clay characters, layered paper backgrounds, maroon/teal/mustard with gold, marigolds, text in a plain top third). Aim my own styles toward that warmth when it fits.
- **Why the illustrated Hanuman reels got ~150 views in 3 h with a high skip rate (my diagnosis, Dec 2026):** a calm first second (sitting hero, slow push, still text), a well-known story with a weak curiosity gap, "Part 1" framing, the common AI-art devotional look, characters that don't act, and no subtitles in the first 4 s. What to test next: action and a sound effect at second 0, cuts every 1.5–2.5 s, characters that talk and react, one complete story per reel, a lesser-known angle, subtitles from frame 1.
- **Puppet style (2D cut-out, like the owner's Jambavan reference reel):** `hanuman-puppet.html` draws jointed characters in code (`puppet(kind, pose, t)`: Hanuman, baby Hanuman, Jambavan the bear, a sage), with blinking, brows, a lip-sync mouth driven by the voice loudness (`env` in the sample timeline JSON), pointing hands, quick shots (`SHOTS`), blurred-background close-ups, shock lines and a whoosh at second 0. Text stays off faces automatically.
- **Puppet engine for full reels:** `lib/puppet.js` holds the characters (`KINDS`: hanuman, baby, vanara/vanara2, bear, sage, rama, sita, ravana with 10 heads, guardG/guardR, surasa the serpent with a `maw` mouth), places (`BUILD`: sky, sun, ashram, shore, sunset, seaday, storm, lanka, vatika, court, fire) and effects (flames, embers, steam, whirlpool, glowing eyes, poof, splash, tail `fire`, `coil` tail seat). `hanuman-puppet-lanka.html?part=N` + `lib/puppet-lanka-shots.js` show how a part is built: shots start at paragraph times (`B(i)`, `T(i, f)`), `SPEAK` lists who lip-syncs when (quoted lines only), and `fly()` takes the body centre (poses pivot at the feet). Per-frame lip-sync loudness: `voiceover/.../<name>-env.json`. Check a contact sheet of mid-shot stills for facing, framing and text before rendering.
- **Hooks v3 (Dec 2026, owner: "your hooks are not working"):** open cold on the story's most dramatic moment (not its beginning), with an impact sound + shake at second 0, a whoosh on every cut (`tools/sfx_track.py`), a punch-in zoom at each cut, a short 2-line question, and end on the opening shot again so the reel loops. Keep the face clear of effects in the hook (powder/particles go behind the character). Built in `hanuman-puppet-stories.html` (5 Hanuman stories); more characters in `lib/puppet-more.js` (Bhima, old monkey, Makardhwaj, Ahiravan, Lakshmana, sindoor Hanuman, giant fish, five-faced Panchmukhi heads, diyas, rock slabs, powder bursts).
- **Clean look v4 (Dec 2026, owner: "very unclean, very cluttered, texts not easy to read"):** the v3 effects (rays, sparks, sweat drops, "VS", powder, shock/speed/wind lines, question marks, white flash on every cut, constant shake) made every frame busy. Now: the hook is ONE big character on a heavily blurred background with a plain dark top third for the text; captions sit on a dark rounded strip; every background is slightly blurred; no decorative effects (`lib/puppet-stories.js` turns them off at the top). Keep the cuts, whooshes and punch-in zoom. No red/flushed faces (the owner found Bhima's red face odd). Always check stills for clutter before rendering.
- Dramatic recordings with many pauses: align with `tools/align/reel_align_speech.py` (matches lines by speaking time), not `reel_align.py`, which put the first line at 7.5 s instead of 5 s.
- **3D toon story reels (vertical):** `hanuman-stories-3d.html` is built by `tools/hanuman/build_stories3d.py` (engine + `story.js` characters + `stories3d.js`, which holds new characters, sets, props and the shot list per story). The vertical camera is narrow (visible width ≈ 0.48 × distance): put two talking characters 2–3 units apart and frame them with `TWO()`, or they fall out of frame. Hair caps can wrap past the cheek and read as an eye patch on close-ups; check close-ups. Each 45 s reel renders in about 4 min (4 pieces in parallel).

- **Reference reel the owner called clean and easy to read (Dec 2026, competitor "100-second series #5: Hanuman never dies", 99 s, English):**
  - **Look:** flat 2D cartoon with thick black outlines, warm saturated colours, and a soft paper texture and glow on the backgrounds. Characters are simple pin-shaped bodies with stick legs and big heads, but with rich costume detail (patterned dhotis, jewellery, tall crowns). Expressions are big (laughing with eyes shut, a crying Rama).
  - **Text, only three kinds:**
    1. The opening title sits top-left for about 3 s: a small yellow series line, then 4 short lines in white bold caps with a dark outline.
    2. Captions are 1–2 words in big white bold with a thin dark outline and **no box**, with the spoken word in yellow. They always sit at the same spot, about 75% down, over the body, never on a face.
    3. The first time a character appears, a small cream paper name card with a dark-red edge shows top-left (e.g. "ANJANA / his mother").
    - At the end there is one dark call-to-action card ("Send this to someone who needs Hanuman's strength / follow for more stories").
  - **Calm frames:** 1–3 characters, centred, with lots of space. Each background shows the place at a glance (one landmark: the sun, a cave, Lanka, a snowy mountain). No bursts, flashes or effects over faces; only gentle drifting leaves or petals in the background. The motion is soft camera drift and small bounces.
  - **Pace:** a new picture about every 2 s, using soft cuts. A narrator character opens and closes the reel, so it loops.

- **Reference reel 2, praised for its storytelling and maps (Dec 2026, competitor "12 Jyotirlingas, not one alike", 115 s, English, dark 3D with gold lighting):**
  - **Story structure:**
    1. **Open loop at second 0:** a close-up of an empty hollow ("You're looking at a Jyotirlinga. Can't see it? Hold that thought."). It is only paid off at item 8 ("Remember the one you couldn't see? Trimbakeshwar").
    2. **One-line promise at 5 s:** "There are twelve… and not one looks the same", with a stamped "NOT ONE ALIKE".
    3. **Countdown list:** a top-left tag "3 OF 12 · MAHAKAL" with a small source line under it ("3D model · from darshan photos"), so the viewer always knows how far there is to go.
    4. **Each item is about 8 s:** fly on the map, then the place, then one surprising fact, then proof. The proof is a real 1960 photo, a 1910 British record quote card, a painting, or a "no camera allowed" icon, each with a small red "REAL PHOTO / LEGEND / TRADITION" tag.
    5. **A teaser before the mid-video follow ask:** "And number nine… is BROKEN" + "FOLLOW so you see all twelve".
    6. **The end repeats the promise** ("Twelve lingas. Not one alike") and asks a question that brings comments ("How many have YOU seen? Comment your NUMBER", "?/12").
  - **Map movement:** a dark 3D relief map of India, tilted like a globe in space with a vignette.
    - Every place is a vertical beam of light with a small serif label (name + state).
    - A gold line draws from the last place to the next, so the route builds up as the story goes.
    - The camera glides and tilts to the new beam, then dives down into it; a bright flash through the beam is the cut into the place.
    - Between items it pulls back out to the map, so the viewer feels the journey.
  - **Captions:** the whole sentence (2 lines) shows at once, dimmed. Words light up white as they are spoken, and key words are in orange-gold caps. They sit lower-middle on a soft dark band, never on the subject. Visuals are one object per shot, centred, with slow push-ins and warm light on black.

- **Reference reel 3, "not cartoonish" (Dec 2026, Hindi, Abhimanyu in the Chakravyuh, 99 s, made with Claude by someone else).** I call it **Parchment Miniature Style**: a warm ochre/rust/maroon/purple palette on heavy paper texture with a vignette; small flat figures with realistic proportions, like Indian miniature or Pattachitra art (no big heads or eyes); spectacle from scale (hundreds of repeated soldiers in concentric rings seen from a tilted top-down camera); big camera moves with depth of field and motion blur; black shadow-puppet silhouettes for the violent moments; one glowing object (a trishul) as the accent. Text: lower-third captions with the spoken word in gold, cream label tags with a maroon edge ("जयद्रथ", "अकेला", "कैसे?") and a small source line ("महाभारत, द्रोण पर्व"). Buildable in code (instanced figures on a tilted plane).
- **Instagram results for the 5 Hanuman story reels (Dec 2026) and what they mean:** every reel got 1,000–1,400 views but none got past 1.4k. The skip rate was about 43%, and the average watch time was under 20 s (some in single digits) on 42–49 s reels. Instagram stops pushing a reel past its first test audience when people skip it and leave early.
  - **My diagnosis from the scripts:**
    1. The gold "हनुमान" tag gives away story 1's twist (the old monkey *is* Hanuman).
    2. The hook text and the first spoken line say different things, so people read one line and hear another.
    3. Line 2 always goes back to a slow start ("Bhima was walking through the forest") right when people decide whether to stay.
    4. These are well-known stories with no counter or structure, so viewers can't tell how long it lasts or what is still coming.
    5. The lines are long and dramatic, with pauses.
    6. A moral and "comment karein" at the end signal that it's over.
  - **Formula to test next (from reference reel 2):**
    1. Second 0: one intriguing picture plus the same 5–7 words spoken and on screen.
    2. By 5 s: a one-line promise with a countdown ("1 OF 5").
    3. Every 6–8 s: a new, specific, lesser-known fact (a name, place, number or proof).
    4. A mystery opened at the start and paid off near the end.
    5. 30–40 s total, with short spoken lines (about 6–8 words).
    6. End by repeating the promise plus a question people want to answer, so the reel loops.

- **Always ask which style before building a new video (owner, Dec 2026: "Which style are you making this video in? Did you ask me?").** I built the 5-places map reel in 3D Toon Style without asking; the owner wanted the **"Hanuman Never Dies" reference style** (flat 2D paper cut-out cartoon, pin bodies with stick legs, thick outlines, rich patterned costumes, paper-texture backgrounds). The map must be like the **Jyotirlinga reference**: realistic satellite-like relief from real elevation, globe curve in dark space, coast glow, beams, gold route and a camera dive. My toon map (`hanuman-places-3d.html`, `tools/hanuman/places3d.js`, draft `out/hanuman-5places-3d.mp4`) is NOT approved; the voice and timeline (`voiceover/hanuman-5places/`) and the official India outline (`assets/hanuman/india-map.json`, Natural Earth India view) can be reused.
- **Hanuman 5-places v2 (Dec 2026), after "not in reference to the reference video":** the reference is a *paper diorama*: flat characters standing in deep sets (perspective ground with grass and tiny flowers, detailed props, blurred back layers), characters filling about 45–60% of the frame on long stick legs, and the title top-left. `hanuman-places-2d.html` now has `back(px, fn)` (blurred back layer), `ground()`/`grassGround()`, `canopy()`, `stone()`, `pillar()`, `palace` set for the hook; `CUT.draw` takes `legs` (extra stick-leg length) and `face: "none"` (statues and murtis).
- **The approved replacement (Dec 2026): `kahani-reels/hanuman-places-2d.html`**, one standalone page (no build step).
  - **Characters:** `lib/cutout.js`, called as `CUT.draw(ctx, kind, x, y, scale, {face, pose, look, lookY, sit, rot, fire, gada, flip, hands})`. Kinds: hanuman, baby, oldm, rama, bhima, sage, man, woman. Poses: idle, open, namaste, point, bless, lift, chin, read, hold, carry, fly. `look` turns the face sideways so two characters can face each other.
  - **Places:** painted in code with a paper-texture overlay (`BG.*`).
  - **Map:** Three.js with `assets/hanuman/map/color.jpg` + `height.png`, made from Mapzen terrarium tiles by a scratch script. It is displaced, curved like a globe and sits in starry space. India has a glowing outline, beams, gold route tubes, `glideDive()` into each beam and a flash cut.
  - **Text:** reference-1 captions (2–3 big white words, the spoken word yellow, no box), a "N / 5" tag top-left, cream proof cards ("आज भी …"), and the hook on the first and last frame so the reel loops.
  - **Render:** about 2 minutes for 37 s in 4 pieces. Use this page as the template for new map or countdown reels.
- **12 Jyotirlinga reel (Dec 2026), `kahani-reels/jyotirlinga-12.html`:**
  - **Style:** the owner chose a "mix": the dark, gold-lit look of the reference (relief map dimmed, temples painted in code on black with warm rim light), plus cut-out characters only where a story needs them. `lib/cutout.js` gained `ravana` (ten heads) and `shiva`.
  - **Length:** the owner wanted the same length as the reference (115 s) "to test it". Their energetic take of part 1 alone ran 1:02, so I cut the script by a third; the final voice is 104 s.
  - **Voice:** the owner cannot split one script into parts themselves. Give long scripts already split into Part 1 / Part 2 blocks. The calm voice style was "too slow" and the energetic one "too fast"; the one that worked is "brisk natural pace like telling an exciting secret to a friend".
- **Owner verdict on both code-drawn map reels (Dec 2026):** "very dull", "not attractive", "I don't understand what you're doing".
  - The Jyotirlinga reel opened on a dim flooded temple, so viewers couldn't tell what it was about. The reference opens on a close-up of a Jyotirlinga with "Jyotirlinga" written on it. **The first frame must show the topic itself, with the topic word on screen.**
  - The cut-out Hanuman reel was less vibrant and less expressive than the reference.
  - My diagnosis: simple shapes drawn in code can't match artist-made or real imagery, however much colour I add.
  - Options I offered: real free-licence temple photos (Wikimedia) with a gold grade and motion; the owner's AI images, animated by me; or pushing the code style further (won't reach the reference).
  - I recommended real photos for place videos and AI images for character stories, with 3 sample frames shown first.
  - **Hooks: a dramatic story moment beats a calm object.** The owner preferred the Kedarnath flood splitting round the rock to a decorated Shivling ("people will just skip this hook"). Put the topic word in the tag on that dramatic picture ("केदारनाथ ज्योतिर्लिंग").
  - **Never draw a face on a Shivling or a deity murti** (owner: "the shivling that you have made with a smile… looking so weird"). Draw the Shivling as polished black stone with an ash tripund, a kumkum dot, bel leaves and flowers on a brass jaladhari (`lingam()` in `jyotirlinga-12.html`). Draw Shakti as a sindoor pindi under a red chunri with a gold mukut.
  - The owner dropped the photo idea (Wikimedia returned 429 and Pixabay blocks bots) and kept option 3, improving the code-drawn look: shading on the characters, livelier eyes and brows (`lib/cutout.js`).

- **Karna & Bhishma (Dec 2026), the first multi-voice dialogue scene:** the 3D Toon sample was rejected ("impact is not at all good"); the owner then asked for **Parchment Style** ("Make it in parchment style"), meaning the Abhimanyu chakravyuh look. Built in `kahani-reels/mahabharata-karna-parchment.html` on the shared `lib/parchment.js` (profile miniature figures + `rot`, `kneel`, `lean`, `nod`, `shut`/`sad`/`down` eyes, `tear`, `talk` mouth, `kavach`, `kundal`, `sari`/`veil`, `spear`, `walk`, poses plead/weep/bless/namaste/hold). The world is drawn in page px with `cam(fx, fy, z)`; face boxes from `fig()` keep the line captions off faces automatically. The full line shows at once and each word turns gold as it is spoken; dialogue lines carry a cream speaker tag. Sepia cutaways show what a line refers to. Render: 4 pieces, about 10 min for 2:20.

- **"Same topic, same way" means the same topic and format with OUR OWN script (owner, Dec 2026: "I hope you have not kept the same script as reference video").** My first day-1 script followed the reference's order and near-identical lines, which is a copy. Always write a new hook, a different structure, at least one scene the reference lacks, and a different ending question. Compare my lines with the reference's captions before sending.

## Money Secrets (finance short reels)
- This topic has its own chat. Reels so far: UPI (`upi-free-money.html`, built with `lib/reel-kit.js` + `lib/people.js`) and IPL teams (`kahani-reels/ipl-money/`, its own canvas engine).
- Lessons from the IPL reel (Dec 2026): it needs **people**: cartoon characters acting out each money source, like the UPI reel, not only motion graphics. Static scenes were called "very basic". The fix with snap zooms, whip pans, shakes, extra characters and pop-up labels was "too busy, texts haywire". What was delivered: one or two slow camera moves per scene, soft cross-fades, few props, and one fixed caption card in the centre safe zone with yellow keywords.
- **Check every hook BEFORE sending it (owner, Dec 2026: "if you know these issues, fix them beforehand").** Rate it and fix it first, against:
  1. **One idea, one number.** Text, voice and the first picture all say the same thing (the first IPL hook showed ₹120 Cr in text while the voice said ₹27 Cr).
  2. **A gap the viewer can't close on their own:** a contradiction ("He spent ₹120 Cr… and got RICHER") or something about the viewer ("You pay for IPL… without knowing"). Not a question they half-know ("still in profit?").
  3. **The picture shows the contradiction** (he throws money and laughs), with a big face showing a clear feeling.
  4. **Only 2 text pieces on frame 1** (tag + 2-line question). No caption under the hook while the hook says the same line.
  5. **The ending answers the hook,** so the loop feels complete.
- **Puppet Style for finance reels:** `lib/puppet-people.js` adds modern people to the puppet engine (`person(kind, pose, t)`: owner, auctioneer, player, captain, rival, dad, kid, woman, fan/fanJ, vendor, clerk; same pose fields as `puppet()` plus `walk`, `helmet`, `cap`, `logos`), places (auction, living, vault, studio, stadium, gate, street, office) and money props (coin, moneyBag, jar, cheque, trophyProp, tvSet, board). `ipl-puppet.html` + `lib/puppet-ipl.js` is the template for a new Money Secrets puppet reel. Music: `python3 tools/money_bed.py <dur> <out.wav>` (upbeat 120 BPM bed).
- Voice: I can make a test voice offline with Kokoro (`ipl-money/vo.py`, model files from the GitHub release `thewh1teagle/kokoro-onnx` model-files-v1.0, voice `af_heart` at 1.12×). The owner preferred it to the Hindi male voices (`hm_omega`/`hm_psi`) reading English, and usually records the final voice in Google AI Studio. Always deliver a version without voice (music + SFX, music kept quiet) with a table of line start times.

## Mythological long videos (12 Jyotirlinga, 8:35)
- Page `kahani-reels/jyotirlinga-9min.html`; scenes in `lib/jyoti/` (`common.js` helpers, `pillar.js`, `shrine.js`, `map.js` relief globe map with beams/routes/tokens, `somnath.js`, `temple.js` for temples 2–12 + cosmos race); UI in `lib/jyoti-ui.js` (counter top-right, card top-left, captions, mini-map bottom-right). The director is a list of `add(start, fn)` segments keyed to paragraph/sub times (`S(i)`, `E(i)`, `SUB(i,k)`).
- **Only public-domain photos over 100 years old** may be used (monetization safety). Everything else is drawn in code.
- **Code-drawn animals look weak and clumsy** (owner on the swan and boar). Show gods and story characters as glowing light-forms with trails (`TM.light()` / `lightAt()`), not bodies.
- **Length:** the owner wants the full video over 8 minutes. If the voice is short, add `"pad": <seconds>` to paragraphs in `align.json` (silence before that paragraph, used for map journeys) and a tail as the 5th argument of `tools/long_timeline.py`.
- **Music:** the owner wanted the bed louder twice; `tools/mix_jyoti_long.sh` now uses bed volume 1.1 with gentle ducking (ratio 2). Don't go lower.
- **Check stills for these before a full render:** hills/mountains must not fill the camera (keep cones narrow and far), lights must be big enough to read in daylight, map sprites need `renderOrder` above the transparent map mesh, props must not appear before their story moment.
- **Check the sync of the last minute against the voice before the final render** (owner caught the ending 2–3 s off): the paragraph aligner can assign a short trailing phrase ("और एक… जो दिखता ही नहीं") to the wrong pause, which shifts every later paragraph. Compare the sub times with the speech chunks of the voice (energy gaps) for the last few paragraphs.
- **Mahabharata 18 days (Dec 2026) lessons:** the owner wants vibrant code scenes (bright crimson+gold vs royal blue armies, golden sand, a clear blue day sky with no clouds; sunset skies only for dusk scenes), a big film-title hook (huge shiny gold word, thin gold rule, one white line; `?hd=a` in `mahabharata-18days.html`), and found my code-synthesized war score (`tools/maha18_war_bed.py`) not good: for long videos, offer real free music (YouTube Audio Library) that the owner downloads, rather than generating it; music about 10 dB below the voice (−26.5 dB rms with the voice at −17); no whoosh/swipe sounds on picture changes and no chime over the music (the owner called them weird). `render.js` takes page params only via `--query k=v`. The owner then asked for the War-Room look of the day-1 reel in the long video too: `lib/maha18-wr.js` (`WRK()` swaps M/DAY/HOST/DUSK/GRID for flat top-down war-room drawings; HOST = 11 copper blocks vs 7 gold spark blocks; plain block armies split into regiments).
- Render: 4 pieces in parallel (`node render.js jyotirlinga-9min.html pN.mp4 --size 960x540 --from A --to B`), about 50 min for 8:35; mix in about 1.5 min with `bash tools/mix_jyoti_long.sh <out.wav>`.
- **Reference reel 3, praised for its storytelling (Dec 2026, "Vedas to Vikings" series, "The Brother Who Never Knew" Part 18 "The Bed of Arrows", 150 s, English, 9:16, near-realistic 3D):**
  - Cold open on a dialogue line from the middle of the scene ("You're Arjuna's equal with a bow, Karna."), then a "MOMENTS EARLIER" card and a one-line recap of the conflict.
  - Mostly dialogue. Each character speaks in their own voice; a narrator gives one short line of context between them. The caption shows the whole line in serif type, with quotes for dialogue and a small speaker tag under it ("BHISHMA", "KARNA", "THE KINGS").
  - Source tags such as "BHISHMA PARVA" and "UDYOGA PARVA" add credibility. Short cutaways show what a line refers to (Krishna and Kunti asking, Duryodhana crowning him).
  - The emotional arc closes inside the reel (insult, truth, forgiveness, leave to fight), then a "THE SAME MORNING" card turns to the next conflict.
  - End card: series name, part number, title, next part's title, "FOLLOW FOR PART 19". It's serialized, with every part a complete scene.
  - **Multi-voice workflow (my proposal):** the owner records one file per voice in Google AI Studio (narrator, then each character), with numbered lines and a pause between them. AI Studio's multi-speaker mode handles 2 speakers at most. I split each file at the pauses and place the lines on the timeline in script order. For a scene with only 2 voices, the owner may record one multi-speaker file instead: the script goes in conversation order, each line starting with the speaker's name (`Bhishma: …`), and a voice is set per speaker name. I then split the file at the pauses and assign the lines to speakers in script order.
- **Pace lesson (Abhimanyu reel, Dec 2026, owner: "extremely slow, even the script is slow"):** my v1 voice was 35% silence (the "…" in my script makes the voice actor pause) and the picture changed every 3–5 s; the reference talks without stopping, its camera never stops and a new keyword tag shows every 1–2 s. Now: write scripts with no "…", short sentences, a fact in every line; cut long pauses with `tools/tighten_pauses.py <in> <out> 0.25`; one shot per spoken sentence; every shot moves (push-in + a punch-in at the cut); a keyword tag on every shot. Hooks: the owner wants a hook *of the same kind* as a reference (a question the viewer can't answer, paid off mid-story), never the reference's own line.
- **Parchment Style framing (Abhimanyu v3, owner: "not up to mark", "too many close-ups"):** the reference keeps the formation on screen the whole time as one huge structure (thousands of tiny soldiers in thick coloured bands) seen from a high three-quarter camera, the formation fills the top half and small characters act on open ground below, with a dark lower third for captions. The camera glides between keyframes (`WS()` segments in `abhimanyu-chakravyuh.html`) instead of cutting to standing close-ups. Characters breathe, bob and move their arms (`FT` in `figure()`).
- **War-Room Style (Dec 2026, owner: "Copy this style. This looks very good")**: from the owner's English "Day 1 · Part 1" reference reel. Near-black warm background with dust, armies as abstract glowing shapes (Kauravas = copper rounded blocks with a hex-dot fill; Pandavas = gold sparks that pour into the formation shape), heroes as tiny glowing tokens (chariot, elephant, banner, blue dot) with thin leader lines to small labels, one centred caption line on a dark lower band, a small "दिन N · पार्ट N" tag, sunset turns the screen orange, "आगे: पार्ट N" end card. Template: `kahani-reels/mahabharata-day1-warroom.html` (formations from `inVajra()` strokes, `vajra(t, form, {push})`, `kauravas()`, `token()`, `label()`, `beam()`, scene keyed to line times `B(i)`/`E(i)`). Owner notes: start on the formations themselves with "महाभारत · पहला दिन" on frame 1 and also spoken; the brisk voice style was "too fast" for this calm look: use "Calm, deep Hindi documentary narrator, unhurried pace, a short natural pause after every sentence" (Charon) and ~140 words for 70 s; "slightly grander" = army extending past the frame edges, slow light rays behind the formation, rising embers, bigger tokens.
- **War-Room Day 1 result (Dec 2026): 40%+ skip, owner: "your start was too slow".** The first 2 s were a label line ("महाभारत का पहला दिन") over a still picture, the question took 10 s to say in a calm voice with pauses (24% silence), then "क्यों? पहले देखिए" announced a setup and the formation dissolved into a dim cloud for 14 s. Rules for every reel, whatever the style: speak the contradiction itself in the first 2 s (the same words as the hook text), never a setup line ("पहले देखिए", "चलिए जानते हैं"), keep the screen bright and moving in the first 15 s, a boom + camera push at 0, and a medium-fast voice with no pauses ("Confident Hindi storyteller, medium-fast pace, no pauses between sentences, dramatic but clear"). The calm documentary voice suits only the middle of a reel, not the opening. Script v3: `scripts/mahabharata-day1-warroom-script-v3.md`.
- **"Didn't feel the impact" (War-Room Day 1 v3, Dec 2026):** things fading in and forming slowly read as calm, even when they start at frame 1. Impact = a hit you see and hear on the same frame: the object crashes in (falls from off-screen in ~0.15 s), a boom, a short shake, a warm flash, and the key numbers/words slamming in huge (scale 2.6→1 in 0.16 s) exactly on the spoken word, each with its own boom. The music must play from frame 1 (`make_soft_bed.py` events take `"fadein": 0.05`; it also used to drop the first chord, now fixed).


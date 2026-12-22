# All videos: one list, sorted by topic

Every session reads this file first, and adds its own video here when done.
All files are inside `kahani-reels/`. "Page" is the animation source; "Video" is the rendered MP4 in `out/`.

## Style names (the owner uses these names in every chat)
| Name | What it is | Made by | Examples |
|---|---|---|---|
| **3D Toon Style** | 3D cartoon characters and sets built in code (Three.js toon engine) | me, end to end | Full Gita in 10 minutes (`gita-3d-full.html`), Barbarika, Kacha, Hanuman Lanka 3D toon parts (`hanuman-lanka.html`) |
| **AI Image Style** | the owner's AI images (character sheets + backgrounds) cut out and animated in 2.5D | owner makes images, I animate | Hanuman Lanka illustrated parts 1–3 (`hanuman-2d.html`) |
| **Puppet Style** | 2D cut-out puppet cartoon: jointed characters drawn in code, lip sync, fast cuts | me, end to end | Hanuman Lanka puppet parts 1–3 (`hanuman-puppet-lanka.html`, engine `lib/puppet.js`) |
| **Cut-out Map Style** | flat 2D paper cut-out cartoon like the owner's "Hanuman Never Dies" reference (pin bodies, stick legs, thick outlines, patterned costumes, paper texture) + a realistic relief map like the Jyotirlinga reference | me, end to end | Hanuman 5 places (`hanuman-places-2d.html`, characters `lib/cutout.js`) |

| **Parchment Style** (Parchment Miniature Style) | Indian-miniature look, not cartoonish: slim flat figures with profile faces, warm ochre/rust/maroon/purple on paper texture, hundreds of soldiers in formations seen by a tilted camera, depth blur, black shadow-puppet silhouettes for violent moments, cream tags with a maroon edge | me, end to end | Abhimanyu chakravyuh samples (`abhimanyu-chakravyuh.html`, `out/abhimanyu-samples.jpg`); based on the owner's reference reel 3 |
When the owner says "make it in Puppet Style" (or 3D Toon / AI Image Style), use the matching engine above.

Status: **FINAL** = delivered to the owner · sample = test or preview · rejected = owner didn't like it (keep only as a lesson).

## Topic: Bhagavad Gita
| Video | Format | Page | Video file | Script / voice | Status |
|---|---|---|---|---|---|
| Gita in 100 seconds | Short reel 9:16 | `gita-100-seconds.html` | `out/gita-100-seconds-vo.mp4` (+ `.srt`) | `scripts/gita-100-seconds-voiceover.md`, `voiceover/gita-100-seconds-vo.wav` | FINAL |
| Full Gita in 10 minutes (3D toon) | Long YouTube 16:9, 9:41 | `gita-3d-full.html` | `out/gita-3d-full-youtube.mp4` (263 MB, not in git: rebuild, see `CLAUDE.md`) | `scripts/gita-10-min-youtube.md`, `voiceover/gita-10min-v2/` (Hindi + English SRT) | FINAL |
| 10-min thumbnails (Hindi + English) | 1280×720 | `tools/thumbnails/final/` | `out/thumbnails/` | — | FINAL |
| 3D toon opening sample | 16:9 sample | `gita-3d.html` | `out/gita-3d-sample-v4.mp4` | — | sample (approved look) |
| 10-min, flat 2D versions | 16:9 | `gita-10min.html`, `gita-10min-v3.html` | `out/gita-10min-youtube.mp4` | `voiceover/gita-10min/` (old voice) | rejected: dull, small characters |
| 10-min, paintings + footage | 16:9 | `gita-10min-art.html` | `out/gita-10min-art-youtube.mp4` | — | rejected: painted look |

## Topic: Ramayana / Hanuman
| Video | Format | Page | Video file | Script / voice | Status |
|---|---|---|---|---|---|
| Hanuman's Journey to Lanka, parts 1–3 (old flat version) | Short reels | `hanuman-part1/2/3.html` | `out/hanuman-part1/2/3.mp4` (music only); with the owner's Hindi voice: `out/hanuman-part1/2/3-vo.mp4` (stretched to the voice by `tools/retime_to_voice.py`) | `scripts/hanuman-lanka-3parts-script.md`, voice `voiceover/hanuman-lanka/` | FINAL |
| Hanuman's Journey to Lanka, 3D toon, parts 1–3 | Short reels 9:16, ~42 s each | `hanuman-lanka.html?part=1/2/3` (source `tools/hanuman/story.js`) | hook sample `out/hanuman-3d-hooks-sample.mp4` | `scripts/hanuman-lanka-3parts-script.md`, `voiceover/hanuman-lanka/` | superseded by the illustrated version below |
| How fast did Hanuman fly? (Ramayana × Science) | Short reel | `hanuman-leap-science.html` | `out/hanuman-leap-science-vo.mp4` (+ `.srt`) | `scripts/hanuman-leap-science-voiceover.md` | FINAL |
| Hanuman's Journey to Lanka, illustrated 2.5D (owner's AI images animated), parts 1–3 | `kahani-reels/hanuman-2d.html?part=N` | `out/hanuman-2d-part1.mp4`, `-part2.mp4`, `-part3.mp4` | `scripts/hanuman-lanka-3parts-script.md`, image prompts `scripts/hanuman-lanka-image-prompts.md` | `voiceover/hanuman-lanka/` | all 3 delivered, with covers (`out/thumbnails/hanuman-part1-3-cover.png`) and SEO (`scripts/hanuman-lanka-seo.md`) |
| Hanuman puppet-style sample (2D cut-out, jointed characters, lip sync from the voice) | 15-s sample 9:16 | `kahani-reels/hanuman-puppet.html` | `out/hanuman-puppet-sample.mp4` | voice: lines 4–6 of Part 1 (`voiceover/hanuman-lanka/puppet-sample-*`) | sample sent; the owner asked for all 3 parts in this style |
| Hanuman Lanka Parts 1–3, puppet style (2D cut-out, code-drawn: vanaras, Jambavan, sage, Surasa, Sita, Rama, ten-headed Ravana, demon guards) | 3 reels 9:16, ~44–47 s each | `kahani-reels/hanuman-puppet-lanka.html?part=1\|2\|3` (engine `lib/puppet.js`, shots `lib/puppet-lanka-shots.js`) | `out/hanuman-puppet-part1/2/3.mp4` | owner voice H1–H3 (`voiceover/hanuman-lanka/hanuman-p{N}-*`, lip sync `-env.json`, SFX `puppet-p{N}-bed-events.json`) | v2 clean sent, waiting for feedback |
| Hanuman: 5 lesser-known stories (Bhima & the tail, Makardhwaj, Panchmukhi, Hanuman's Ramayana, Sindoor) | 5 short reels 9:16, 42–49 s, Puppet Style, cold-open hooks + loop ending; v2 clean look (one-character hooks, caption strip, no effects clutter) after owner said v1 was cluttered | `kahani-reels/hanuman-puppet-stories.html?s=1..5` (shots `lib/puppet-stories.js`, extra characters `lib/puppet-more.js`) | `out/hanuman-story1..5-puppet.mp4` | `scripts/hanuman-5-stories-scripts.md`, owner voice in `voiceover/hanuman-stories/s1..5-*` | sent, waiting for feedback |
| Hanuman: same 5 stories, **3D Toon version** (owner: puppet look "not attractive") | 5 short reels 9:16, same voice and timings, 3D toon engine, clean one-character hooks, caption strip | `kahani-reels/hanuman-stories-3d.html?s=1..5` (built by `python3 tools/hanuman/build_stories3d.py` from the engine + `tools/hanuman/story.js` characters + `tools/hanuman/stories3d.js`) | `out/hanuman-story1..5-3d.mp4` | same script; SEO set 2 in `scripts/hanuman-5-stories-scripts.md` | sent, waiting for feedback |
| Hanuman: 5 places where his marks remain (map reel, countdown 1/5…5/5, open question ending) | Short reel 9:16, 37 s, **Cut-out Map Style**: flat 2D paper cut-out characters (`lib/cutout.js`) + real relief map of India (`assets/hanuman/map/`) with beams, gold route and camera dives | `hanuman-places-2d.html` | `out/hanuman-5places-2d.mp4` | `scripts/hanuman-5-places-map-script.md` (short v2), owner voice Enceladus `voiceover/hanuman-5places/` | owner: dull next to the reference. v2 (Dec 2026) redone as a paper diorama like the reference: deep blurred sets, perspective grass, palace hook with the title top-left, smaller stick-leg characters, statue without a face. Waiting for owner feedback |
| Hanuman 5 places, first 3D toon map draft | 9:16, 37 s | `hanuman-places-3d.html` | `out/hanuman-5places-3d.mp4` | same voice | rejected: wrong style (I didn't ask) |
| 12 Jyotirlinga: 12 रहस्य (open loop "a rock saved a temple", paid off at no. 11 Kedarnath; counter 1/12…12/12; follow ask halfway; "? / 12" ending) | Short reel 9:16, 1:45 (length test, same as the competitor reference), **mix**: dark gold-lit relief map and temple shots like the Jyotirlinga reference + cut-out characters (Ravana, Ram, Shiva statue) | `jyotirlinga-12.html` | `out/jyotirlinga-12.mp4` | `scripts/jyotirlinga-12-script.md` (v3), owner voice in 2 parts joined: `voiceover/jyotirlinga-12/` | owner: "not attractive", and the smiling Shivling looked weird. Re-rendered (Dec 2026): it opens on a realistic Shivling with no face (black stone, tripund, bel leaves, golden halo, falling marigold petals; the pouring pot was removed because the stream looked odd) and "12 ज्योतिर्लिंग"; Shakti is a sindoor pindi; the Nageshwar Shiva is a bronze statue silhouette; colours are brighter. Hook: the owner preferred the Kedarnath opening (flood streams splitting round the rock behind the temple) to a decorated Shivling ("people will skip this"), so it is back, with the tag "केदारनाथ ज्योतिर्लिंग" and a solid textured rock. Waiting for owner feedback |
| The little squirrel of Ram Setu | Short reel | `squirrel-ram-setu.html` | `out/squirrel-ram-setu-reel.mp4` | — | FINAL |

## Topic: Panchatantra / kids' stories
| Video | Format | Page | Video file | Status |
|---|---|---|---|---|
| The Monkey & the Crocodile | Short reel | `monkey-crocodile.html` | `out/monkey-crocodile-reel.mp4` | FINAL |
| प्यासा कौआ (Thirsty Crow) | Short reel | `pyaasa-kauwa.html` | `out/pyaasa-kauwa-reel.mp4` | FINAL |

## Topic: Money Secrets
| Video | Format | Page | Video file | Script / voice | Status |
|---|---|---|---|---|---|
| UPI is free, so how do UPI apps make money? | Short reel | `upi-free-money.html` | `out/upi-free-money-vo.mp4` (+ `.srt`) | `scripts/upi-free-money-voiceover.md` | FINAL |
| How do IPL teams make money? (auction, TV rights, sponsors, tickets, merch, prize money, team value) | Short reel 9:16, 47.6 s; v4 = calm 2D cartoon: one or two slow camera moves per scene, cross-fades, one fixed caption card | `ipl-money/reel4.html` (scenes `ipl-money/scenes4.js`, characters `ipl-money/rig.js`; own folder, made outside the `lib/` kit) | `ipl-money/out/ipl_teams_money_reel_v4.mp4` (Kokoro female voice); `_v4_no_vo.mp4` (music + SFX only, for the owner's own voice); `_v4_silent.mp4` | `ipl-money/SCRIPT.md` (script, shot list, line times, facts, rebuild steps) | sent; owner adding their own voice |
| How do IPL owners make money? **Puppet Style** (hook: "He spent ₹120 Cr… and got RICHER 🤑", he laughs while throwing money; 5 secrets + the team-value jackpot, loop ending; modern puppets: owner, auctioneer, players, fans, vendor) | Short reel 9:16, ~45 s | `ipl-puppet.html` (shots `lib/puppet-ipl.js`, modern characters + places + money props `lib/puppet-people.js`) | draft without voice: `out/ipl-puppet-draft.mp4` (provisional timing, music `tools/money_bed.py` + cut SFX) | `scripts/ipl-puppet-script.md` (English + Hinglish, one-line voice style, facts), lines `voiceover/ipl-puppet/ipl-lines.txt` | draft v2 (new hook) sent with the script; waiting for the owner's voice |
| IPL money, older versions | Short reel 9:16 | `ipl-money/reel.html`, `reel2.html`, `reel3.html` | `ipl-money/out/ipl_franchise_money_reel.mp4` (v1), `_v2.mp4`, `_v3.mp4`, `_v4_male.mp4` | same | rejected: v1 had no people; v2 static, basic scenes; v3 too busy, messy text; male Hindi Kokoro voice worse than the female one |

## Topic: Finance long videos (Paisa Badhao)
Long 16:9 YouTube videos on money for first-jobbers (22–28, ₹25k–₹60k/month), in Hinglish. Education, not advice: no fund names or stock tips, and every money claim carries "Illustrative maths, actual returns vary". One chat session handles this topic. Files live in `investing-video/` at the repo root (not in `kahani-reels/`); long videos go in `investing-video/youtube/`, named `finance-…` from now on. The 30-day content plan (reels + weekly long video) is `investing-video/CONTENT_PLAN.md`.

| Video | Format | Page | Video file | Script / voice | Status |
|---|---|---|---|---|---|
| First Salary Money System (order problem, 50-30-20, emergency fund, protection, compounding, 3 traps) | Long YouTube 16:9, 5:00 | `investing-video/youtube/first_salary_system.html` (engine `engine16.js`) | `investing-video/youtube/First_Salary_Money_System_16x9.mp4` (music only), `…_VO_Female.mp4`, `…_VO_Male.mp4` (generated English voices, `voiceover_long.py`) | script, title options, description, chapters and Shorts cuts in `investing-video/youtube/VOICEOVER_AND_YOUTUBE.md` | made in an earlier chat (branch `claude/trusting-gauss-5n7h6o`), copied here Dec 2026 |

The ~23 Paisa Badhao short reels (`investing-video/series/`) are still only on branch `claude/trusting-gauss-5n7h6o`.

## Topic: Mythological long videos
Long 16:9 YouTube videos on mythology (this topic has its own chat). File prefix: the subject (`jyotirlinga-…`).
| Video | Format | Page | Video file | Script / voice | Status |
|---|---|---|---|---|---|
| 12 ज्योतिर्लिंग: पूरी यात्रा (opening on Shiva's pillar of light + Brahma/Vishnu race; relief map of India with beams and a gold route that grows from 1 to 12; every temple drawn in code with its story told by glowing light-forms, no faces on lingas; countdown 1/12…12/12, mini-map, info cards top-left; open loop "the linga you can't see" paid off at no. 10 Trimbakeshwar; mid teaser + subscribe ask; ending: all 12 on the map, "?/12" comment ask, हर हर महादेव) | Long YouTube 16:9, 8:35 (1920×1080) | `kahani-reels/jyotirlinga-9min.html` (scenes `lib/jyoti/*.js`: pillar, shrine, map, somnath, temple; UI `lib/jyoti-ui.js`) | `out/jyotirlinga-9min-youtube.mp4` (~220 MB, not in git: rebuild below); sample `out/jyotirlinga-sample/jyotirlinga-9min-first-95s.mp4` | `scripts/jyotirlinga-9min-youtube.md`; voice `voiceover/jyotirlinga-9min/` (J1–J4 → `align.json` with `pad` gaps → timeline, SRT); mix `tools/mix_jyoti_long.sh` (bed 1.1 + SFX `tools/jyoti_long_sfx.py`) | full video sent (8:35, 215 MB) |
| महाभारत युद्ध: 18 दिन (v2 Dec 2026: gold film-title hook, vivid red/blue armies, blue day sky; music = owner's 4 YouTube Audio Library tracks via `tools/maha18_track_bed.py`, files in `assets/mahabharata/music/`, not in git; opening D: "दुनिया का सबसे बड़ा युद्ध" → brother vs brother, guru, God as charioteer; Gita + Virat Roop; day card + war-table map of every day's formations (bird, vajra, garuda, crescent, makara, hawk, mandala, kurma, sarvatobhadra, shakata, turning chakravyuh, day-14 triple); hero beams, ground arrows, lamps that go out for deaths; ending: 7 + 3 survivors, "असली विजेता कौन?") | Long YouTube 16:9, 18:24 (1920×1080) | **hybrid**: the owner's 31 AI images (`assets/mahabharata/ai/01–31.jpg`, 2× Real-ESRGAN upscaled to 2560 px) with Ken Burns + light FX for the big moments, code war-table maps (`lib/wartable.js`, `lib/grand.js`, `lib/parchment.js`) for formations; page `kahani-reels/mahabharata-18days.html`, director `lib/maha18.js` (shot per line, `A(i, f)` times) | `out/mahabharata-18days-youtube.mp4` (~370 MB, not in git: render 4 pieces with `--from/--to` at 960x540, about 50 min, then concat + `tools/mix_maha18.sh`); sample `out/mahabharata-18days-sample.mp4` (first 2:11) | `scripts/mahabharata-18days-youtube.md` (6 parts), image prompts `scripts/mahabharata-18days-image-prompts.md`, chapters `scripts/mahabharata-18days-youtube-chapters.txt`; voice `voiceover/mahabharata-18days/` (owner, Alnilam-style bold voice, 6 parts aligned with `reel_align_speech.py`, 1.6 s `pad` before each day card); SFX `tools/maha18_sfx.py`; contact-sheet checker `tools/shot_sheet.js` | **delivered** (full video sent) |

## Topic: Mythological short reels
Lesser-known myth stories as vertical reels. Ideas list (10 stories): `scripts/myth-reels-ideas.md`. File prefix: `myth-`.

| Video | Format | Page | Video file | Script / voice | Status |
|---|---|---|---|---|---|
| Barbarika | Short reel 9:16, 70 s, 3D toon | `myth-barbarika.html` | `out/myth-barbarika.mp4` | `scripts/myth-barbarika-script.md`, `voiceover/myth-barbarika/` (voice, timeline, Hindi SRT) | FINAL (new hook: name + "कृष्ण ने इसका सिर क्यों माँगा?"); cover `out/thumbnails/myth-barbarika-cover.png` |
| Kacha | Short reel 9:16, 48 s, 3D toon | `myth-kacha.html` | `out/myth-kacha.mp4` | `scripts/myth-kacha-script.md`, `voiceover/myth-kacha/` | first version sent; cover `out/thumbnails/myth-kacha-cover.png` |
| Karna & Bhishma: the bed of arrows (multi-voice: narrator + Bhishma + Karna recorded as 3 files and stitched; cold open on a quote, "कुछ क्षण पहले" card, serif line captions with speaker tag, sepia flashback, SFX layer) | Short reel 9:16, full scene 2:20; 40-s sample of lines 1–7 | 3D sample rejected ("impact not good"); now **Parchment Style**: `mahabharata-karna-parchment.html` (helpers `lib/parchment.js`, from the Abhimanyu page); old 3D `mahabharata-karna-3d.html` (build: `tools/mahabharata/build_karna3d.py` from `karna3d.js`) | sample `out/mahabharata-karna-bhishma-sample.mp4` | `scripts/mahabharata-karna-bhishma-script.md`; voice `voiceover/karna-bhishma/` (`tools/mahabharata/assemble.py` stitches the 3 voices; SFX `tools/mahabharata/karna_sfx.py`) | **delivered** (Parchment Style, 2:20): `out/mahabharata-karna-bhishma-parchment.mp4` (sample `out/mahabharata-karna-parchment-sample.mp4`) |
| Kurukshetra day 1: पक्षी बनाम बिजली (battle formations walkthrough: 9 Kaurava + 9 Pandava warriors shown where they stand, then the 4 fights of day 1; own script after the owner's formation reference reel) | Short reel 9:16, 88 s | Parchment war-table look: `mahabharata-day1-vyuh.html` (tilted map, armies as miniature sprites in a bird and a Vajra outline, heroes on chariots/elephants, camera glides per line; uses `lib/parchment.js`) | sample frames `out/mahabharata-day1-vyuh-samples.jpg` | `scripts/mahabharata-day1-vyuh-script.md` (v4); voice `voiceover/day1-vyuh/` (one file, aligned with `reel_align_speech.py`; SFX `sfx.json` + bed `bed-events.json`) | **delivered** for review: `out/mahabharata-day1-vyuh.mp4` |
| Abhimanyu in the Chakravyuh (full length like the reference, open loop: 'his death was decided before birth', paid off with Varchas son of Chandra, Adi Parva) | Short reel 9:16, 112.6 s, **Parchment Style** | `kahani-reels/abhimanyu-chakravyuh.html` | `out/abhimanyu-chakravyuh.mp4` | `scripts/abhimanyu-chakravyuh-script.md`, `voiceover/abhimanyu/` (owner's 2 parts joined, timeline, SRT) | first version sent, waiting for owner feedback |
| Abhimanyu in the Chakravyuh **v2 FAST** (owner: v1 too slow vs the reference; new hook 'इसे रोकने के लिए किसने तोड़ा नियम?', paid off mid-story by Karna on Drona's advice) | Short reel 9:16, 103 s, **Parchment Style**, one shot per sentence (49 cuts), constant push-in + punch at each cut, a keyword tag on every shot | `kahani-reels/abhimanyu-chakravyuh.html` (now v2) | `out/abhimanyu-chakravyuh-v2.mp4` | `scripts/abhimanyu-chakravyuh-script-v2-fast.md`, `voiceover/abhimanyu-v2/` (pauses cut to 0.25 s with `tools/tighten_pauses.py`) | sent, waiting for owner feedback |
| Abhimanyu in the Chakravyuh **v3** (owner: v2 'not like the reference, too many close-ups, characters not lively') | Short reel 9:16, 103 s, **Parchment Style** rebuilt as ONE continuous chakravyuh world: 7 dense bands (~6,000 soldiers), high three-quarter camera gliding between keyframes, small lively characters on open ground below, the front tears open (V breach + flash), Jayadratha blocks it, it closes; dark lower third | `kahani-reels/abhimanyu-chakravyuh.html` (now v3; `world()`, `WS()` segments) | `out/abhimanyu-chakravyuh-v3.mp4` | same v2 script and voice | sent, waiting for owner feedback |

## Topic: Kisse Kahani short reels
Lesser-known Panchatantra-style fables (**not mythological**) for an **adult** audience, each ending with a "real life" line. Vertical 9:16, **about 30 s** (the owner's choice for this topic: longer videos get a lower hit rate). Ideas list (10 stories), format and 30-s structure: `kahani-reels/scripts/kissa-reels-ideas.md`. File prefix: `kissa-`. The old kids' reels are under "Panchatantra / kids' stories" above.

| Video | Format | Page | Video file | Script / voice | Status |
|---|---|---|---|---|---|
| (none yet) | | | | | |

## Style tests (not for upload)
| Test | Page | Video file | Result |
|---|---|---|---|
| Upgraded 2D style | `2d-plus-test-squirrel.html` | `out/2d-plus-style-test.mp4` | test |
| 3D style | `3d-test-squirrel.html` | `out/3d-style-test.mp4` | led to the approved 3D toon look |

## How to add a new video here
Add one row under its topic (make a new `## Topic:` heading if needed) with page, video file, script/voice and status. Keep file names starting with the topic, e.g. `hanuman-...`, `gita-...`, `upi-...`.

# Kahani Reels

Animated short story reels (Hindi and English): vertical 1080×1920 MP4s, ready for Instagram Reels, YouTube Shorts and WhatsApp Status.

| Reel | Story | Length |
|------|-------|--------|
| `out/pyaasa-kauwa-reel.mp4` | प्यासा कौआ (The Thirsty Crow): moral "जहाँ चाह, वहाँ राह" | 33 s |
| `out/monkey-crocodile-reel.mp4` | The Monkey & the Crocodile (Panchatantra, English): moral "Keep calm, think smart!" | 42 s |
| `out/squirrel-ram-setu-reel.mp4` | The Little Squirrel of Ram Setu (Ramayana, English): moral "No help is too small!" | 44 s |
| `out/hanuman-part1.mp4` | Hanuman's Journey to Lanka, Part 1: the forgotten powers and the great leap (cliffhanger: the sea monster) | 42 s |
| `out/hanuman-part2.mp4` | Part 2: Surasa the sea monster, Lanka at night, Rama's ring for Sita (cliffhanger: the guards) | 42 s |
| `out/hanuman-part3.mp4` | Part 3: Ravana's court, the tail seat, Lanka on fire, back to Rama: moral "Believe in your own strength!" | 41.5 s |
| `out/hanuman-leap-science.mp4` | Ramayana × Science: how fast did Hanuman fly to Lanka? 100 yojanas ≈ 1,300 km, best angle 45°, ≈13,000 km/h, 325 km high (in space!), about 9 minutes | 42 s |
| `out/hanuman-leap-science-vo.mp4` (+ `.srt`) | The same reel with the voiceover: each shot stretched to its voice line, music ducked under the voice | 49 s |
| `out/upi-free-money.mp4` | Money Secrets: UPI is free… so how do UPI apps make money? Soundbox rent, loans, products, scratch-card ads, small fees, your data | 50 s |
| `out/upi-free-money-vo.mp4` (+ `.srt`) | The same reel with the voiceover | 54 s |
| `out/gita-100-seconds.mp4` | पूरी भगवद गीता 100 सेकंड में (Hindi): hook, all 18 chapters with a chapter counter and countdown timer, outro | 100 s |
| `out/gita-100-seconds-vo.mp4` (+ `.srt`) | The same reel with the Hindi voiceover | 95 s |
| `out/gita-3d-sample-v4.mp4` | 3D toon sample for the long Gita video (approved style) | 60 s |
| `out/gita-3d-full-youtube.mp4` (not in git, over 100 MB: rebuild with `tools/render_full_parallel.sh`) | पूरी भगवद गीता 10 मिनट में: 16:9 YouTube video, 3D toon, all 18 chapters, Hindi + English subtitles in `voiceover/gita-10min-v2/` | 9:41 |

The 3D pipeline, the owner's preferences and the rebuild steps are in `../CLAUDE.md`.

## How it works
- `pyaasa-kauwa.html`, `monkey-crocodile.html`, `squirrel-ram-setu.html`: each reel is an SVG scene animated by `render(t)`. Open it in a browser for a live, looping preview.
- `hanuman-part1.html` … `hanuman-part3.html` and `hanuman-leap-science.html` share `lib/reel-kit.js` (the money reels also load `lib/people.js`: everyday Indian characters, a phone, the app piggy bank, coins and bubbles): the camera, the centred word-by-word captions, the hook and end cards, and the characters (Hanuman, Jambavan, vanaras, a sage, Sita, Surasa, Ravana and his throne, guards, Rama, fire).
- `lib/cinema.js` (used by `gita-100-seconds.html`) adds the cinematic look: a keyframed camera per shot (dolly in to faces, pans, pull-backs, shake), light rays, bloom, floating dust/petals/embers/stars, soft clouds, horizon haze and out-of-focus lights. `lib/people.js` characters now breathe, sway their hair, blink on their own and can talk (`talk: 1`). Krishna and Arjun presets live there too.
- Layout rules for every reel:
  - Everything that matters stays inside the Instagram/Shorts safe zone: clear of the top ~250px (app header), the bottom ~480px (channel name, description, audio) and the button column on the right (1080×1920 pixels).
  - The caption sits in the middle of that zone and the action is framed just above or below it, so the eye never has to jump.
  - Check with `node render.js reel.html preview --stills 2,10 --safe`, which draws the app's UI zones on the frames.
- `make_audio.py`: makes an original soundtrack (drone, plucked melody, chimes, pebble "plops") with numpy.
- `render.js`: steps through time frame by frame in headless Chromium (Playwright) and encodes the frames with ffmpeg.

```bash
python3 make_audio.py monkey-crocodile audio.wav      # or: pyaasa-kauwa, squirrel-ram-setu, hanuman-part1/2/3, hanuman-leap-science
node render.js monkey-crocodile.html out/monkey-crocodile-reel.mp4 --audio audio.wav
# quick check frames:
node render.js pyaasa-kauwa.html preview --stills 2,12,20
```

Font: Baloo 2 (SIL Open Font License), in `assets/`.

## Adding a voiceover

1. Generate the voice from `scripts/<story>-voiceover.md` (one file, the lines in order, a short pause between lines).
2. Save it as `voiceover/<story>-vo.wav` and list each line's start/end in `voiceover/<story>.json`
   (find the pauses with `ffmpeg -i vo.wav -af silencedetect=noise=-35dB:d=0.3 -f null -`).
3. `python3 mix_voiceover.py voiceover/<story>.json /tmp/vo`: writes the warp points, the SRT and the mixed audio.
4. Copy the printed warp points into the page's `WARP` table, then
   `node render.js <story>.html out/<story>-vo.mp4 --query vo=1 --audio /tmp/vo/<story>-vo-mix.wav`.

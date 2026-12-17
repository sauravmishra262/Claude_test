# How IPL Teams Make Money: Reel Script (v2, character version)

**File:** `out/ipl_teams_money_reel_v2.mp4` · 1080×1920 (9:16) · 47.6 s · 30 fps · voiceover + music + SFX

**Style:** a 2D cartoon explainer in the style of the reference reel. It has recurring characters (the **Team Owner**, a **Fan**, a **Player**, a family, a ticket clerk and a shopkeeper), illustrated sets and a mascot: **the TEAM money bag**, which shrinks and grows as money goes out and comes in. Captions pop in word by word in time with the voiceover, with key words in yellow.

**Safe zone:** the section label and captions sit at y ≈ 600–900 px and the characters/sets at y ≈ 880–1420 px. The top 250 px (Reels header) and the bottom 420 px (caption/username area) hold only background, and nothing important sits under the like/comment/share column on the right.

---

| Time | Scene (on screen) | Voiceover | Caption |
|---|---|---|---|
| 0:00 – 0:05 | **Auction room.** The Team Owner keeps raising his "07" paddle while the bid board climbs. Cash flies out of the TEAM bag, which shrinks. "SOLD!" | IPL teams spend up to one hundred and twenty crore on players, every season. | IPL teams spend up to **₹120 Cr** on **players**, every season 💸 |
| 0:05 – 0:07 | The Owner scratches his head and sweats, with "?" bubbles. The TEAM bag looks sad. | So how do the owners still make crazy money? | So how do the owners still make **crazy money?** 🤔 |
| 0:07 – 0:09 | **Living room.** Dad and kid on the sofa. The TV switches on to a live match; a phone streams it too. The kid cheers. | Secret one: TV rights. | Secret #1: **TV rights** 📺 |
| 0:09 – 0:14 | Coins stream out of the TV and phone into a big yellow card: "TO BCCI ₹48,390 Cr" (counts up). Chip: "📺 + 📱 rights · 2023–27". | Broadcasters paid BCCI over forty-eight thousand crore, for five years of IPL. | Broadcasters paid BCCI **₹48,390 Cr** for **5 years** of IPL (2023–27) |
| 0:14 – 0:18 | **Owner's office.** The "BCCI POOL" pot tips and pours coins into the TEAM bag, which swells. Chips: "½ → 10 teams", then "≈ 60% of income". The Owner jumps for joy. | Half of it is shared among all ten teams. That's their biggest income! | **Half** of it goes to all **10 teams**. That's their **biggest income!** |
| 0:18 – 0:23 | **Dressing room.** The Player stands by the lockers. Sponsor stickers fly in and stick to his chest ("BRAND"), both sleeves ("AD"), helmet ("LOGO") and bat ("BAT CO."), each with a green "₹" chip. | Secret two: sponsors. Every inch of the jersey is rented out to brands. | Secret #2: **Sponsors** 🤝 / Every inch of the jersey is **rented to brands** |
| 0:23 – 0:28 | **Outside the stadium at dusk.** Floodlights are on and the crowd is bobbing. The Fan pays cash at the ticket booth and a "HOUSEFULL!" sign flips up. Seven match dots pop in. Coins fly from the booth into the TEAM bag. | Secret three: tickets. Seven packed home games, and the home team keeps most of the gate money. | Secret #3: **Tickets** 🎟️ / **7 packed** home games… / and the home team keeps **most of the gate money** |
| 0:28 – 0:33 | **Merch stall** (striped awning, old shopkeeper). The Fan, in a plain grey tee, pays. *Poof*: team jersey and face paint. *Poof*: cap. *Poof*: waving flag. Chips: "✓ ₹ paid", "+ cap ✓". | Secret four: merch. Fans happily pay for jerseys, caps and flags. | Secret #4: **Merch** 🧢 / Fans happily pay for **jerseys, caps & flags** |
| 0:33 – 0:36 | **Stage under spotlights.** The Player lifts the trophy overhead, confetti bursts, and a giant prize cheque appears: "₹20,00,00,000". | Secret five: winning. Champions take home twenty crore. | Secret #5: **Winning** 🏆 / Champions take home **₹20 Cr** |
| 0:36 – 0:42 | **Office.** The Owner points at a "TEAM VALUE" chart that rockets up from 2008 to today 🚀. Chip: "₹5,625 Cr ✓". Coins drop into the TEAM bag. | And team values keep exploding. Gujarat Titans was bought for over five thousand crore! | Team values keep **exploding** 🚀 / Gujarat Titans was bought for **₹5,625 Cr** in 2021 |
| 0:42 – 0:45 | **Finale.** Coins rain down; the Owner dances next to a huge, happy TEAM bag. | So IPL isn't just cricket. It's a money machine! | IPL isn't just cricket… It's a **money machine!** 💰 |
| 0:45 – 0:47 | The screen dims and a pink **"Follow for more ➜"** button pops up. | Follow for more money secrets! | **Follow** for more money secrets! 👉 |

**Voiceover:** about 110 words. It's generated with an offline TTS voice (Kokoro "af_heart"). You can swap in your own recording, since the lines above are timed to the scenes.

---

## Suggested Instagram caption

> IPL teams blow ₹120 Cr on players every season… so how are owners still minting money? 💸🏏
> 1️⃣ TV rights 2️⃣ Sponsors 3️⃣ Tickets 4️⃣ Merch 5️⃣ Winning + team value
> Which one surprised you? 👇 Send this to your cricket-crazy friend!
> #IPL #CricketBusiness #BusinessOfSports #MoneySecrets #Finance #Cricket #BCCI #Reels

## Facts (please double-check before posting)
- **₹120 Cr:** per-team player auction purse for the 2025 mega-auction cycle.
- **₹48,390 Cr:** IPL media rights for 2023–2027 (TV + digital), sold by BCCI in June 2022.
- **Half to teams:** the widely reported 50% share of BCCI's central revenue (media rights + central sponsors) split among the 10 franchises.
- **≈60% of income:** a rough industry estimate that varies by team.
- **7 home games:** each team's home matches in the 74-match format.
- **₹20 Cr:** the IPL winner's prize money in recent seasons.
- **₹5,625 Cr:** CVC Capital's 2021 winning bid for the Ahmedabad franchise (Gujarat Titans).

## Re-rendering
```bash
cd ipl-reel
python3 vo.py <dir with kokoro-v1.0.onnx + voices-v1.0.bin> af_heart 1.12   # voiceover -> out/vo/
node render2.js                    # frames -> out/v2_video_noaudio.mp4 (~3.5 min)
python3 audio2.py                  # VO + music + SFX -> out/v2_audio.wav
ffmpeg -y -i out/v2_video_noaudio.mp4 -i out/v2_audio.wav -c:v copy \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -shortest \
  -movflags +faststart out/ipl_teams_money_reel_v2.mp4
node render2.js preview 3 12 30    # stills with the Instagram safe-zone overlay
```
The Kokoro model files come from the `model-files-v1.0` release of github.com/thewh1teagle/kokoro-onnx. Open `reel2.html` in a browser for a live preview.

*(v1, the motion-graphics version without characters, is still in `reel.html` / `out/ipl_franchise_money_reel.mp4`.)*

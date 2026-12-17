# How IPL Franchises Make Money: Reel Script

**Format:** 1080×1920 (9:16), 47.5 s, 30 fps · **File:** `out/ipl_franchise_money_reel.mp4`
**Safe zone:** all text and key visuals sit between y ≈ 340 and 1420 px and inside x ≈ 120–950 px. That keeps them clear of the Reels header, the caption/username area at the bottom and the like/comment/share icons on the right.

The video works with the sound off: every point is on screen as kinetic text, over a synced music bed and SFX. The voiceover (VO) lines below are timed to the scenes. Record them yourself or use Instagram's text-to-speech if you want narration.

---

| Time | Scene | On-screen visuals | Voiceover (optional) |
|---|---|---|---|
| 0:00 – 0:03 | **Hook** | A price tag slams in and counts up to **₹120 CR**: "PLAYER AUCTION PURSE". Cash flies out. Caption: "ON PLAYERS. EVERY SEASON." | "IPL teams spend up to 120 crore rupees on players every season…" |
| 0:03 – 0:05 | **Twist** | Screen shake + coin rain. "SO HOW DO THEY STILL MAKE **MONEY?**" → "Let's follow the money ↓" | "…so how do they still make crazy money?" |
| 0:05 – 0:07 | **Roadmap** | A big "5", then "MONEY MACHINES": icons for Media, Sponsors, Tickets, Merch and Winning pop in | "Five money machines." |
| 0:07 – 0:15 | **#1 Media rights** | TV + phone go LIVE; coins pour into a counter: **₹48,390 CR** "for 5 years of IPL (2023–27)". The central pool splits 50/50: BCCI keeps half and coins fly to all 10 team shields. A donut fills to **~60%**: "THE BIGGEST SLICE OF A TEAM'S INCOME" (the pool also gets title-sponsor money) | "Number one: media rights. Broadcasters paid BCCI 48,390 crore for five years of IPL. Half of that central pool is shared among the 10 teams, and it's the biggest slice of their income." |
| 0:15 – 0:21 | **#2 Sponsors** | Jersey: "YOUR BRAND" lands on the chest, ads on the sleeves and a kit logo. The jersey flips to show a back sponsor. "EVERY INCH IS **SOLD**". A red **SOLD!** stamp hits | "Number two: sponsors. Front, sleeves, back… every inch of the jersey is sold to brands." |
| 0:21 – 0:27 | **#3 Tickets** | Floodlights flicker on and the stadium fills with fans. Tickets fly in, then a **HOUSEFULL!** stamp. Seven match dots light up: "7 HOME MATCHES EVERY SEASON". Caption: "HOME TEAM KEEPS MOST OF THE GATE MONEY" | "Number three: tickets. Seven home games, packed stadiums, and the home team keeps most of the gate money." |
| 0:27 – 0:32 | **#4 Merchandise** | Cards for jerseys, caps, flags and signed bats pop in with ₹ tags. The jersey card gets a **SOLD OUT** ribbon. "FANS **PAY** TO WEAR THEIR LOYALTY" | "Number four: merch. Fans literally pay to wear their loyalty." |
| 0:32 – 0:35 | **#5a Winning** | A trophy rises with confetti: "CHAMPIONS TAKE HOME **₹20 CRORE**" (runner-up gets ₹12.5 Cr) | "Number five: winning, worth 20 crore for the champions…" |
| 0:35 – 0:39 | **#5b Growth** | "TEAM VALUES KEEP **EXPLODING**": a line chart from 2008 to today shoots up. Card: "Gujarat Titans was bought for **₹5,625 CR in 2021**" | "…and growth. Team values keep exploding. Gujarat Titans was bought for 5,625 crore in 2021." |
| 0:39 – 0:44 | **Recap** | "WHERE THE MONEY COMES FROM" donut: Media rights ~60% · Sponsors ~25% · Tickets ~10% · Merch & more ~5% (approx.) | "Media rights, sponsors, tickets, merch. That's the money machine." |
| 0:44 – 0:47 | **Outro / CTA** | "IPL ISN'T JUST CRICKET. IT'S A **BILLION-DOLLAR** BUSINESS." Pulsing **FOLLOW FOR MORE** button | "IPL isn't just cricket. It's a billion-dollar business. Follow for more!" |

**VO word count:** ~125 words, which fits 47 s at a punchy reel pace.

---

## Suggested Instagram caption

> IPL teams spend ₹120 Cr on players every season… so how are they still minting money? 💸🏏
> 1️⃣ Media rights 2️⃣ Sponsors 3️⃣ Tickets 4️⃣ Merch 5️⃣ Winning + team value
> Which one surprised you? 👇
> #IPL #IPL2026 #CricketBusiness #BusinessOfSports #MoneyMatters #Finance #Cricket #BCCI #StartupIndia #Reels

## Facts and sources (check before you post)

- **₹120 Cr purse:** the player auction purse per franchise for the 2025 mega-auction cycle.
- **₹48,390 Cr:** IPL media rights for 2023–2027, sold by BCCI in June 2022 (TV + digital combined).
- **50% central pool to teams:** the widely reported split of BCCI's central revenue (media rights + central sponsorships such as the title sponsor).
- **~60% / 25% / 10% / 5% split:** a rough industry estimate. It varies by team and season, and the video says "approx."
- **7 home matches:** each team plays 7 home games in the 74-match format.
- **₹20 Cr winner / ₹12.5 Cr runner-up:** IPL prize money in recent seasons.
- **Gujarat Titans ₹5,625 Cr:** CVC Capital's winning bid for the Ahmedabad franchise in October 2021.

## Re-rendering

```bash
cd ipl-reel
node render.js            # frames -> out/video_noaudio.mp4 (~3.5 min)
python3 audio.py          # music + SFX -> out/audio.wav
ffmpeg -y -i out/video_noaudio.mp4 -i out/audio.wav -c:v copy \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -shortest \
  -movflags +faststart out/ipl_franchise_money_reel.mp4
node render.js preview 3.5 10 20   # stills with the Instagram safe-zone overlay
```
Open `reel.html` in a browser for a live looping preview.

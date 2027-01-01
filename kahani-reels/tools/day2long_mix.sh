#!/bin/bash
# Day 2 long video mix: voice (loudnorm -14) + the owner's war tracks (about -30 LUFS; the sad track from sunset to the end) + booms and conches.
# bash tools/day2long_mix.sh <sfx.wav> <out.wav>
set -e
M=assets/mahabharata/music; V=voiceover/day2-long/day2-long-voice.wav; D=556.2; TMP=${TMPDIR:-/tmp}/d2l-bed.wav
ffmpeg -v error -y -i $M/war1.wav -i $M/war2.wav -i $M/war1.wav -i $M/war2.wav -i $M/sad.wav -filter_complex "
[0:a]atrim=0:150,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[a];
[1:a]atrim=0:136,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[b];
[2:a]atrim=6:126,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[c];
[3:a]atrim=10:111.2,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[d];
[4:a]atrim=0:62,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[e];
[a][b]acrossfade=d=3[ab];[ab][c]acrossfade=d=3[abc];[abc][d]acrossfade=d=3[abcd];[abcd][e]acrossfade=d=4,atrim=0:$D,afade=t=out:st=$(python3 -c "print($D-3)"):d=3,loudnorm=I=-30:TP=-3:LRA=11[m]" -map "[m]" -ar 48000 $TMP
ffmpeg -v error -y -i $V -af "aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-14:TP=-1.5:LRA=9,apad=whole_dur=$D" -ar 48000 ${TMP%.wav}-v.wav
ffmpeg -v error -y -i "$1" -af "aformat=sample_rates=48000:channel_layouts=stereo,volume=0.55,apad=whole_dur=$D" -ar 48000 ${TMP%.wav}-s.wav
ffmpeg -v error -y -i ${TMP%.wav}-v.wav -i $TMP -i ${TMP%.wav}-s.wav -filter_complex "[0:a][1:a][2:a]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.95,atrim=0:$D" -ar 48000 "$2"

#!/bin/bash
# Day 1 long video mix: voice (loudnorm -14) + the owner's war tracks (about -30 LUFS) + booms.
# bash tools/day1long_mix.sh <sfx.wav> <out.wav>
set -e
M=assets/mahabharata/music; V=voiceover/day1-long/day1-long-voice.wav; D=460.3
ffmpeg -v error -y -i $M/war1.wav -i $M/war2.wav -i $M/war1.wav -i $M/sad.wav -filter_complex "
[0:a]atrim=0:150,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[a];
[1:a]atrim=0:136,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[b];
[2:a]atrim=6:126,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[c];
[3:a]atrim=0:62,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[d];
[a][b]acrossfade=d=3[ab];[ab][c]acrossfade=d=3[abc];[abc][d]acrossfade=d=4,atrim=0:$D,afade=t=out:st=$(python3 -c "print($D-3)"):d=3,loudnorm=I=-30:TP=-3:LRA=11[m]" -map "[m]" -ar 48000 /tmp/claude-0/s/126124334647/scratchpad/d1l-bed.wav
ffmpeg -v error -y -i $V -i /tmp/claude-0/s/126124334647/scratchpad/d1l-bed.wav -i "$1" -filter_complex "
[0:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-14:TP=-1.5:LRA=9,apad=whole_dur=$D[v];
[2:a]volume=0.55[s];[v][1:a][s]amix=inputs=3:normalize=0:duration=longest,alimiter=limit=0.95,atrim=0:$D[o]" -map "[o]" -ar 48000 "$2"

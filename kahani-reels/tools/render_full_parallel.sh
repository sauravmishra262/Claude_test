cd /home/user/Claude_test/kahani-reels
D=${OUT:-/tmp/gita-full}; mkdir -p $D
for a in 0 146 292 438; do b=$((a+146)); [ $a = 438 ] && b=581.7; node render.js gita-3d-full.html $D/piece-$a.mp4 --size 960x540 --from $a --to $b > $D/log-$a.txt 2>&1 & done
wait
cd $D && printf "file 'piece-0.mp4'\nfile 'piece-146.mp4'\nfile 'piece-292.mp4'\nfile 'piece-438.mp4'\n" > list.txt && ffmpeg -y -v error -f concat -safe 0 -i list.txt -c copy joined.mp4
ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 joined.mp4
O=/home/user/Claude_test/kahani-reels/out/gita-3d-full-youtube.mp4
ffmpeg -y -v error -i joined.mp4 -i ${MIX:?set MIX to the mixed voice+music wav} -vf "fade=t=out:st=580.2:d=1.5" -af "apad,afade=t=out:st=580.2:d=1.5" -map 0:v -map 1:a -t 581.7 -c:v libx264 -preset medium -threads 4 -b:v 3400k -maxrate 5000k -bufsize 8000k -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart $O
ls -la $O; ffprobe -v error -show_entries format=duration -of csv=p=0 $O

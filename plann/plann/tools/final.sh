#!/bin/bash
# tools/final.sh <short> <version dir>   full-size render with 2 tabs (4 tabs use up 16 GB of memory), then the mux from the skill -> final.mp4
D=$1; V=$2; N=$(node -p "JSON.parse(require('fs').readFileSync('$D/audio/shots.json')).length"); mkdir -p $V/shots
TABS=${TABS:-2} node tools/render.mjs $D video $V/shots 1 2>&1 | cut -c1-300
: > $V/list.txt; for i in $(seq -w 01 $N); do [ -f $V/shots/shot_$i.mp4 ] || { echo "missing shot $i"; exit 1; }; echo "file 'shots/shot_$i.mp4'" >> $V/list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i $V/list.txt -c copy $V/video.mp4 && ffmpeg -v error -y -i $V/video.mp4 -i $D/audio/mix/mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $V/final.mp4
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,duration,nb_read_packets -of compact $V/final.mp4; ls -la $V/final.mp4 | awk '{print $5/1e6 " MB"}'

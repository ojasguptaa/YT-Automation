#!/bin/bash
# tools/draft.sh <short> <version dir> <res> [shots]   renders missing shots (TABS workers), joins them with the mix
D=$1; V=$2; R=$3; N=$(node -p "JSON.parse(require('fs').readFileSync('$D/audio/shots.json')).length"); mkdir -p $V/shots
node tools/render.mjs $D video $V/shots $R $4 2>&1 | cut -c1-400 || exit 1
: > $V/list.txt; for i in $(seq -w 01 $N); do [ -f $V/shots/shot_$i.mp4 ] || { echo "missing shot $i"; exit 1; }; echo "file 'shots/shot_$i.mp4'" >> $V/list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i $V/list.txt -c copy $V/video.mp4 && ffmpeg -v error -y -i $V/video.mp4 -i $D/audio/mix/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -movflags +faststart $V/film.mp4 && ffprobe -v error -count_packets -show_entries stream=codec_type,width,height,duration,nb_read_packets -of compact $V/film.mp4

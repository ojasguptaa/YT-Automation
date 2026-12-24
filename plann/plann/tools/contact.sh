#!/bin/bash
# tools/contact.sh <video> <out dir>   one frame every 0.5 s, split over three readable pages
mkdir -p $2; for p in 0 1 2; do ffmpeg -v error -y -ss $((p*18)) -t 18 -i $1 -vf "fps=2:round=down,scale=200:-1,tile=9x4:margin=4:padding=4" -frames:v 1 $2/page_$((p+1)).png & done; wait; ls $2

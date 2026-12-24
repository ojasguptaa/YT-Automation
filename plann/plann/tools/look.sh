#!/bin/bash
# tools/look.sh <short> <out> <frames> [res] [cols] [width] [cap]   stills plus one contact image
node tools/render.mjs "$1" stills "$2" "$3" "${4:-0.5}" ${7:-nocap} 2>&1 | cut -c1-700 | grep -v '^$' | tail -12
cd "$2" && L=$(echo "$3" | tr ',' '\n' | awk -F: '{if(NF>1)printf "%s%04d.png\n",$1,$2; else printf "f%04d.png\n",$1}'); n=$(echo "$L" | wc -l); c=${5:-4}; r=$(( (n+c-1)/c )); : > list.txt; for x in $L; do echo "file '$x'" >> list.txt; echo "duration 1" >> list.txt; done
ffmpeg -v error -y -f concat -i list.txt -vf "scale=${6:-460}:-1,tile=${c}x${r}" -frames:v 1 all.png

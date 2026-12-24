#!/bin/bash
# tools/preview.sh <short>   small copy for phones, under 20 MB
ffmpeg -v error -y -i $1/final.mp4 -vf scale=720:1280:flags=lanczos -c:v h264_nvenc -preset p6 -b:v 2150k -maxrate 2700k -bufsize 5000k -c:a aac -b:a 160k -movflags +faststart $1/preview.mp4 && ls -la $1/preview.mp4 | awk '{print $5,$9,$10}'

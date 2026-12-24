# bash tools/resound.sh <short> ...   dips the effects under covered words in finished films and swaps only the sound, the picture stays as it is
for d in "$@"; do V=$d/v2; [ -f $d/audio/duck.json ] || python tools/duck.py $d | tail -1
node tools/mix.mjs $d $d/audio/mix | tail -1 | cut -c1-60
ffmpeg -v error -y -i $V/final.mp4 -i $d/audio/mix/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -movflags +faststart $V/new.mp4 && mv $V/new.mp4 $V/final.mp4 && cp $V/final.mp4 $d/final.mp4
python tools/clear.py $d > $V/clear.txt; head -1 $V/clear.txt; ffmpeg -hide_banner -i $V/final.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E " I: |Peak: " | tail -2 | tee $V/loud.txt
bash tools/preview.sh $d; echo "resound done $d"; done

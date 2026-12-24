# bash tools/thumbs.sh <short>:<frame> ...   full size cover picture without captions, saved as <short>/thumb.png
for x in "$@"; do
  s="${x%%:*}"; f="${x##*:}"
  node tools/render.mjs "$s" stills "$s/v2/thumb" "$f" 1 nocap 2>&1 | grep -v Object3D | tail -1
  p=$(ls -t "$s"/v2/thumb/*.png | head -1)
  [ -f "$p" ] && cp "$p" "$s/thumb.png" && echo "$s thumb from frame $f"
done

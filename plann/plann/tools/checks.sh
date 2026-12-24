# bash tools/checks.sh <short> ...   the measured checks of a finished film
for s in "$@"; do echo "=== $s"; ls "$s/v2"; for f in "$s"/v2/*.log "$s"/v2/*.txt; do [ -f "$f" ] && echo "-- $f" && grep -v Object3D "$f" | tail -14 | cut -c1-170; done; done

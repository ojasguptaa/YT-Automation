#!/bin/bash
# bash tools/finish.sh "<save message>" shorts/X:<cover frame> [more]   cover, list, save, schedule
msg="$1"; shift
for x in "$@"; do bash tools/thumbs.sh "$x" >/dev/null 2>&1; ls "${x%%:*}/thumb.png"; done
python tools/gallery.py | tail -n 1; bash tools/save.sh "$msg" | tail -n 1; python scripts/schedule.py --go 2>&1 | tail -n 1 | cut -c1-140

#!/bin/bash
# tools/prep.sh <short> ...   mixes sound, writes captions, finds effects that cover words. Run after sound.mjs is ready.
for d in "$@"; do node tools/shots_json.mjs $d | tail -n 1; echo '[]' > $d/audio/duck.json; node tools/mix.mjs $d $d/audio/mix | tail -n 1 | cut -c1-90; python tools/captions.py $d | tail -n 1; python tools/duck.py $d | tail -n 2 | cut -c1-260; done

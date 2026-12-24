#!/bin/bash
# tools/compile.sh <short>   quick compile check of shots.js
[ -f $1/fit.json ] || echo '{}' > $1/fit.json; P=$(pwd); (cd engine && node_modules/.bin/esbuild ../$1/shots.js --bundle --alias:@brand=../brand --alias:three=./node_modules/three --loader:.woff2=dataurl --loader:.ttf=dataurl --loader:.png=dataurl --loader:.jpg=dataurl --log-level=warning --format=esm --outfile=../$1/.b.js 2>&1 | head -30); rm -f $1/.b.js

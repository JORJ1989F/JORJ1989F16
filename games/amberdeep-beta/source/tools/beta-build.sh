#!/bin/sh
# Amberdeep Beta. Produced by Jack Orville Rose Jr. Builds the game and puts it in the folder above.
set -e; cd "$(dirname "$0")/.."

rm -rf public; npx vite build; node tools/sign.mjs; node tools/beta-post.mjs
rm -rf ../assets; cp -r dist/assets ../assets; cp dist/index.html ../index.html
cd /home/claude/jorj1989f10 && node speed/repatch.mjs ../work/amberdeep-beta   # run after each build: puts the library's three.js speed patches back

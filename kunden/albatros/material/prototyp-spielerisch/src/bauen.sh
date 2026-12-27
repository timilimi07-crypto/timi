#!/bin/sh
# Baut js/feld.js aus src/main.js. Einmalig vorher: npm i three@0.170.0 esbuild
cd "$(dirname "$0")" && NODE_PATH="${NODE_PATH:-node_modules}" "${ESBUILD:-npx esbuild}" main.js --bundle --minify --format=iife --target=es2020 --legal-comments=eof --outfile=../js/feld.js

#!/bin/sh
# Baut website/ neu: 3D-Datei aus main.js, HTML-Seiten aus seiten.py.
# Einmalig vorher in diesem Ordner: npm i three@0.170.0 esbuild
cd "$(dirname "$0")" || exit 1
NODE_PATH="${NODE_PATH:-node_modules}" ${ESBUILD:-npx esbuild} main.js --bundle --minify --format=iife --target=es2020 --legal-comments=eof --outfile=../../website/js/feld.js
python3 seiten.py

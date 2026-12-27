#!/bin/sh
# Standbilder neu rendern: sh poster.sh   (braucht playwright und Pillow)
cd "$(dirname "$0")" && T=$(mktemp -d) && node poster.js "$T" && python3 - "$T" <<'P'
import sys, os; from PIL import Image
t, z = sys.argv[1], '../../website/bilder/'
for n in ('start', 'feiern'):
    Image.open(f'{t}/{n}-quer.png').convert('RGB').save(f'{z}{n}-quer.webp', quality=66, method=6)
    Image.open(f'{t}/{n}-flach.png').convert('RGB').save(f'{z}{n}-flach.webp', quality=56, method=6)
    Image.open(f'{t}/{n}-hoch.png').convert('RGB').save(f'{z}{n}-hoch.webp', quality=52, method=6)
Image.open(f'{t}/start-og.png').convert('RGB').save(z + 'restaurant-albatros-golfplatz-warnemuende.jpg', quality=82)
Image.open(f'{t}/feiern-og.png').convert('RGB').save(z + 'feiern-golfplatz-warnemuende.jpg', quality=82)
P
ls -la ../../website/bilder

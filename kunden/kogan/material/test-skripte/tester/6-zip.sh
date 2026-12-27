#!/bin/bash
# Zip gegen website/
K=$(cd "$(dirname "$0")/../../.." && pwd); T=$(mktemp -d); python3 -I -m zipfile -e "$K/kogan-demo-netlify.zip" "$T"; find "$T" -maxdepth 2; diff -rq "$T" "$K/website" && echo gleich; rm -r "$T"

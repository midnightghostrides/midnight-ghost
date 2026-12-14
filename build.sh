#!/usr/bin/env bash
# Build Midnight Ghost Studio: pages, llms files and sitemap from site.py, then the share images.
# Run from Git Bash:  bash build.sh   then deploy:  npx vercel@latest deploy --prod --yes
set -euo pipefail
cd "$(dirname "$0")"
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
DIR="$(pwd -W 2>/dev/null || pwd)"
URL="file:///${DIR// /%20}"
python site.py
for p in og og-fr; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=6000 --window-size=1200,630 --screenshot="$DIR/$p.png" "$URL/$p.html" 2>/dev/null
done
ls -la index.html fr/index.html og.png og-fr.png llms.txt llms-full.txt fr/llms-full.txt sitemap.xml

#!/usr/bin/env bash
# Build the static site for bots and people:
#  1. render src.html in headless Chrome and save the finished DOM as index.html,
#     with the page's own script removed so every word is in plain HTML
#  2. render the share image (og.png) and the icons
# Run from Git Bash:  bash build.sh   then deploy:  npx vercel@latest deploy --prod --yes
set -euo pipefail
cd "$(dirname "$0")"
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
DIR="$(pwd -W 2>/dev/null || pwd)"
URL="file:///${DIR// /%20}"
FLAGS=(--headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=8000)

# French page: make-fr.py writes src-fr.html and og-fr.html from the English sources
python make-fr.py
mkdir -p fr
render() {  # render <source> <output>
  "$CHROME" "${FLAGS[@]}" --window-size=1280,900 --dump-dom "$URL/$1" 2>/dev/null > page.raw.html
  { echo '<!DOCTYPE html>'; perl -0pe 's{<script>\s*\{.*?</script>}{}s' page.raw.html; } > "$2"
  rm page.raw.html
}
render src.html index.html
render src-fr.html fr/index.html

"$CHROME" "${FLAGS[@]}" --window-size=1200,630 --screenshot="$DIR/og.png" "$URL/og.html" 2>/dev/null
"$CHROME" "${FLAGS[@]}" --window-size=1200,630 --screenshot="$DIR/og-fr.png" "$URL/og-fr.html" 2>/dev/null
# icons: headless Chrome won't open tiny windows, so icons.html draws the SVG on a canvas
"$CHROME" --headless=new --disable-gpu --allow-file-access-from-files --virtual-time-budget=5000 --dump-dom "$URL/icons.html" 2>/dev/null \
  | grep -oE "(180|32):data:image/png;base64,[A-Za-z0-9+/=]+" > icons.txt
grep "^180:" icons.txt | sed 's/^180:data:image\/png;base64,//' | base64 -d > apple-touch-icon.png
grep "^32:" icons.txt | sed 's/^32:data:image\/png;base64,//' | base64 -d > favicon-32.png
rm icons.txt

for f in index.html fr/index.html; do echo "$f: $(wc -c < $f) bytes, scripts left: $(grep -c '<script' $f)"; done
ls -la og.png og-fr.png apple-touch-icon.png favicon-32.png

#!/bin/sh
# Gera card.png (≈300 dpi) e card.pdf (40×20 cm) a partir de card.html
cd "$(dirname "$0")"
BROWSER="/c/Program Files/Google/Chrome/Application/chrome.exe"
PROF="$(cygpath -w "${TMPDIR:-/tmp}")\card-render-profile"
URL="file:///$(cygpath -m "$PWD")/card.html"
"$BROWSER" --headless=new --user-data-dir="$PROF" --disable-gpu --hide-scrollbars --virtual-time-budget=10000 \
  --window-size=1512,756 --force-device-scale-factor=3.125 \
  --screenshot="$(cygpath -w "$PWD")\placa-izabel-karine.png" "$URL"
"$BROWSER" --headless=new --user-data-dir="$PROF" --disable-gpu --virtual-time-budget=10000 --no-pdf-header-footer \
  --print-to-pdf="$(cygpath -w "$PWD")\placa-izabel-karine.pdf" "$URL"

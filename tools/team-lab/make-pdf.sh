#!/bin/sh
# Rebuild source/team-lab/gleb-kalinin-team-lab.pdf from the HTML deck.
# Needs the dev server running: NODE_OPTIONS="" npx hexo server -i 127.0.0.1 -p 4001
# Page size (1316x913 px, landscape) comes from @page in source/team-lab/style.css.
set -e
cd "$(dirname "$0")/../.."
PROFILE="$(mktemp -d)"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --user-data-dir="$PROFILE" --no-pdf-header-footer --virtual-time-budget=8000 \
  --window-size=1316,913 --print-to-pdf=source/team-lab/gleb-kalinin-team-lab.pdf \
  "http://127.0.0.1:4001/team-lab/"
trash "$PROFILE"

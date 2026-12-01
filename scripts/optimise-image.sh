#!/usr/bin/env bash
# Resize a source image into the two sizes the site uses (macOS `sips`, no installs needed).
#   scripts/optimise-image.sh <source.jpg> <dest-without-extension> [large-width] [small-width]
# Example: scripts/optimise-image.sh ~/Downloads/kitchen.jpg assets/img/rooms/lekki-kitchen 1600 900
set -euo pipefail
src="$1"; dest="$2"; large="${3:-1600}"; small="${4:-900}"
sips -s format jpeg -s formatOptions 78 --resampleWidth "$large" "$src" --out "$dest.jpg" >/dev/null
sips -s format jpeg -s formatOptions 74 --resampleWidth "$small" "$src" --out "$dest-sm.jpg" >/dev/null
echo "$dest.jpg ($(du -k "$dest.jpg" | cut -f1)K), $dest-sm.jpg ($(du -k "$dest-sm.jpg" | cut -f1)K)"

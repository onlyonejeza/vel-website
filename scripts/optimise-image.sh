#!/usr/bin/env bash
# Turn a source photo into the three sizes the site uses (macOS `sips`, no installs needed):
#   <dest>.jpg (full size), <dest>-md.jpg (1400px wide) and <dest>-sm.jpg (800px wide).
#   scripts/optimise-image.sh <source.jpg> <dest-without-extension>
# Example: scripts/optimise-image.sh ~/Downloads/kitchen.jpg assets/img/rooms/lekki-kitchen
# Use photos at least 1800px wide so large screens never show an enlarged (blurry) image.
set -euo pipefail
src="$1"; dest="$2"
sips -s format jpeg -s formatOptions 84 "$src" --out "$dest.jpg" >/dev/null
sips -s format jpeg -s formatOptions 84 --resampleWidth 1400 "$src" --out "$dest-md.jpg" >/dev/null
sips -s format jpeg -s formatOptions 82 --resampleWidth 800 "$src" --out "$dest-sm.jpg" >/dev/null
echo "Wrote $dest.jpg, $dest-md.jpg and $dest-sm.jpg"

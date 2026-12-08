#!/usr/bin/env bash
# Rebuilds src/assets/fonts/archivo-subset.woff2 from the @fontsource-variable/archivo Latin file:
# keeps only the weights (400–800) and widths (100–125%) the site uses, and the Latin characters.
# Needs fonttools and brotli: pip install fonttools brotli
set -euo pipefail
src=node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2
tmp=$(mktemp -d)
python3 -c "
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
f = instancer.instantiateVariableFont(TTFont('$src'), {'wght': (400, 800), 'wdth': (100, 125)})
f.flavor = None
f.save('$tmp/a.ttf')"
pyftsubset "$tmp/a.ttf" --layout-features='*' --flavor=woff2 --output-file=src/assets/fonts/archivo-subset.woff2 \
  --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
rm -rf "$tmp"

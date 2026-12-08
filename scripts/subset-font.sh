#!/usr/bin/env bash
# Rebuilds src/assets/fonts/archivo-subset.woff2 from the @fontsource-variable/archivo Latin file:
# keeps only the weights (400–800) and widths (100–125%) the site uses, and only basic Latin letters,
# digits and the punctuation the copy uses (accented letters fall back to the system font). The font
# is preloaded on every page, so every kilobyte here delays the product photo (LCP).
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
  --unicodes="U+0020-007E,U+00A0,U+00A9,U+00AB,U+00B0,U+00B7,U+00BB,U+00D7,U+2013-2014,U+2018-2019,U+201C-201D,U+2022,U+2026,U+2039-203A,U+20AC,U+2122,U+2192,U+2212"
rm -rf "$tmp"

#!/bin/sh
# builds every page. PUBLIC=1 sh tools/build.sh leaves out what is not cleared yet
cd "$(dirname "$0")/.." || exit 1
P=${PYTHON:-python3}
for t in r9 theory hyperbrand tasting cases more culture sid; do $P tools/$t.py || exit 1; done

#!/bin/bash
# usage: bash fullpass.sh <mapfile> <outfile>
# Every case of a map (name|storyId|selector|args|click): layout numbers (compare.mjs), then
# rendered pixels of each text run (inkruns.py), fill colours (flatdiff.py) and icons / shapes
# (shapediff.py). Storybook must run on :6006.
cd "$(dirname "$0")" || exit 1
export FLUTTER_REF_WORK="${FLUTTER_REF_WORK:-$PWD}"
: > "$2"
# The references are renders of the library revision setup.sh saw (components-rev.txt).
COMPONENTS="${COMPONENTS:-/d/projekti_tovarna/components}"
REV_FILE="$FLUTTER_REF_WORK/components-rev.txt"
[ -f "$REV_FILE" ] || REV_FILE="$FLUTTER_REF_WORK/../components-rev.txt"
if [ -f "$REV_FILE" ]; then
  echo "REFERENCE components $(cut -c1-7,41- "$REV_FILE")" >> "$2"
  if [ "$(cut -d' ' -f1 "$REV_FILE")" != "$(git -C "$COMPONENTS" rev-parse HEAD 2>/dev/null)" ]; then
    echo "STALE REFERENCE: components moved since setup.sh - run setup.sh and render again <<<" >> "$2"
  fi
else
  echo "UNKNOWN REFERENCE: no components-rev.txt (run setup.sh) <<<" >> "$2"
fi
while IFS='|' read -r name id sel args click; do
  [ -z "$name" ] && continue
  echo "=== $name" >> "$2"
  # a case without a Flutter render is a failure, not a silent pass
  if [ ! -f "cat/test/out/$name.json" ] && [ ! -f "sot_render/test/out/$name.json" ]; then
    echo "MISSING REFERENCE $name (render it first) <<<" >> "$2"; continue
  fi
  node compare.mjs "$name" "$id" "$sel" "$args" "$click" >> "$2" 2>&1 < /dev/null || echo "COMPARE FAILED <<<" >> "$2"
  python inkruns.py "$name" >> "$2" 2>&1 < /dev/null
  python flatdiff.py "$name" >> "$2" 2>&1 < /dev/null
  python shapediff.py "$name" >> "$2" 2>&1 < /dev/null
done < "$1"
echo DONE >> "$2"

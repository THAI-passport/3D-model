#!/bin/bash
# Export every printable part of a project in every mode, then verify the STLs.
# usage: tools/build.sh projects/<name> [part ...]      (parts default to $PARTS from build.conf)
# Needs: OpenSCAD (Manifold backend) and python3 + numpy.  Override binary with OPENSCAD=...
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; PROJ="$(cd "$1" && pwd)"; shift || true
OPENSCAD="${OPENSCAD:-/Applications/OpenSCAD.app/Contents/MacOS/OpenSCAD}"
source "$PROJ/build.conf"                       # SCAD, MODE_VAR, MODES, PARTS, BED
[ $# -gt 0 ] && PARTS="$*"
for m in $MODES; do
  mkdir -p "$PROJ/exports/$m"
  for p in $PARTS; do
    ( "$OPENSCAD" --backend=manifold -o "$PROJ/exports/$m/$p.stl" \
        -D "render_part=\"$p\"" -D "$MODE_VAR=\"$m\"" "$PROJ/$SCAD" > "$PROJ/exports/$m/$p.log" 2>&1 \
      || { echo "FAIL $m/$p (see exports/$m/$p.log)"; exit 1; } ) &
  done
  wait
  echo "== $m"; python3 "$HERE/stlcheck.py" --bed "$BED" $(for p in $PARTS; do echo "$PROJ/exports/$m/$p.stl"; done)
done

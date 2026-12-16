#!/bin/bash
# Stage 3+4 of the pipeline: export every printable part of a project in every mode, then validate the STLs.
# usage: tools/build.sh projects/<name> [part ...]      (parts default to $PARTS from build.conf)
# Needs: OpenSCAD (found by tools/scad.sh; Manifold backend used when available) and python3 + numpy.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; PROJ="$(cd "$1" && pwd)"; shift || true
source "$PROJ/build.conf"                       # SCAD, MODE_VAR, MODES, PARTS, PRINTER (or BED)
if [ -n "${PRINTER:-}" ]; then source "$HERE/../printers/$PRINTER.conf"; fi
[ $# -gt 0 ] && PARTS="$*"
echo "OpenSCAD: $("$HERE/scad.sh" --which) | printer: ${PRINTER_NAME:-custom} bed ${BED} max z ${MAX_Z:-?}"
for m in $MODES; do
  mkdir -p "$PROJ/exports/$m"
  for p in $PARTS; do
    ( "$HERE/scad.sh" -o "$PROJ/exports/$m/$p.stl" \
        -D "render_part=\"$p\"" -D "$MODE_VAR=\"$m\"" "$PROJ/$SCAD" > "$PROJ/exports/$m/$p.log" 2>&1 \
      || { echo "FAIL $m/$p (see exports/$m/$p.log)"; exit 1; } ) &
    while [ "$(jobs -rp | wc -l)" -ge "${JOBS:-4}" ]; do sleep 0.5; done
  done
  wait
  echo "== $m"; python3 "$HERE/stlcheck.py" --bed "$BED" ${MAX_Z:+--max-z $MAX_Z} --margin "${MIN_MARGIN:-0}" \
      $(for p in $PARTS; do echo "$PROJ/exports/$m/$p.stl"; done)
done

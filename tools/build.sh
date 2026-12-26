#!/bin/bash
# Stage 3+4 of the pipeline: export every printable part of a project in every mode, then validate the STLs
# (watertight, bed fit, est. hours/grams per part, and a layer scan for anything that would need supports).
# usage: tools/build.sh projects/<name> [part ...]      (parts default to $PARTS from build.conf)
# Needs: OpenSCAD (found by tools/scad.sh; Manifold backend used when available) and python3 + numpy.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; PROJ="$(cd "$1" && pwd)"; shift || true
PY="$("$HERE/python.sh")"; [ -f "$(dirname "$PY")/../pyvenv.cfg" ] && export PATH="$(dirname "$PY"):$PATH"
source "$PROJ/build.conf"                       # SCAD, MODE_VAR, MODES, PARTS, PRINTER (or BED)
if [ -n "${PRINTER:-}" ]; then source "$HERE/../printers/$PRINTER.conf"; fi
[ $# -gt 0 ] && PARTS="$*"
echo "OpenSCAD: $("$HERE/scad.sh" --which) | printer: ${PRINTER_NAME:-custom} bed ${BED} max z ${MAX_Z:-?}"
FAILMARK="$(mktemp -u "${TMPDIR:-/tmp}/build_fail.XXXXXX")"
for m in $MODES; do
  mkdir -p "$PROJ/exports/$m"
  for p in $PARTS; do
    # a failed render must not leave the previous STL behind for stlcheck to pass (Dec 21: an assert failed and the old STL read "ok")
    ( rm -f "$PROJ/exports/$m/$p.stl"; "$HERE/scad.sh" -o "$PROJ/exports/$m/$p.stl" \
        -D "render_part=\"$p\"" -D "$MODE_VAR=\"$m\"" "$PROJ/$SCAD" > "$PROJ/exports/$m/$p.log" 2>&1 \
      || { echo "FAIL $m/$p (see exports/$m/$p.log)"; touch "$FAILMARK"; exit 1; } ) &
    while [ "$(jobs -rp | wc -l)" -ge "${JOBS:-4}" ]; do sleep 0.5; done
  done
  wait
  [ -e "$FAILMARK" ] && { rm -f "$FAILMARK"; echo "build FAILED: a part did not render (see FAIL above)"; exit 1; }
  echo "== $m"; "$PY" "$HERE/stlcheck.py" --bed "$BED" ${MAX_Z:+--max-z $MAX_Z} --margin "${MIN_MARGIN:-0}" \
      ${BIG_PART_SHARE:+--big "$BIG_PART_SHARE"} --big-ok "$(echo "${BIG_PARTS_OK:-}" | awk -F';' '{for (i = 1; i <= NF; i++) {split($i, w, " "); printf "%s ", w[1]}}')" \
      ${PRINT_LAYER:+--time "$PRINT_LAYER ${PRINT_LINE:-0.42} ${PRINT_FLOW:-8} ${TIME_CALIB:-1}"} ${PRINT_PROFILE:+--profile "$PRINT_PROFILE"} \
      $(for p in $PARTS; do echo "$PROJ/exports/$m/$p.stl"; done)
  # supports gate: a part that needs supports is a design bug (AGENTS.md).  Two tiers (docs/DESIGN_RULES_A2L.md "Overhang lips"):
  #  hard:   islands and cantilevers > 2 mm FAIL; whole-part exceptions: SUPPORT_EXCEPTIONS="mode/part ..." (documented in docs/)
  #  strict: a step on the outside skin bigger than LIP_STRICT (default 0.6 mm, the size Bambu Studio flags as a "floating cantilever")
  #          FAILs unless LIP_EXCEPTIONS lists it: one line per lip, "mode/part@z reason" (mode may be *, z may be z0-z1)
  echo "-- support scan ($m, layer ${PRINT_LAYER:-0.2} mm, 45 deg, cantilever <= 2 mm, outside lips <= ${LIP_STRICT:-0.6} mm)"
  for p in $PARTS; do
    allow=""
    while read -r key reason; do
      [ -n "$key" ] || continue; [[ "$key" == \#* ]] && continue
      kp="${key%@*}"; kz="${key##*@}"
      if [ "$kp" = "$m/$p" ] || [ "$kp" = "*/$p" ]; then
        [ -n "$reason" ] || { echo "FAIL LIP_EXCEPTIONS entry '$key' has no reason"; exit 1; }
        allow+="${allow:+,}$kz"
      fi
    done <<< "${LIP_EXCEPTIONS:-}"
    if "$PY" "$HERE/overhang_scan.py" --quiet --layer "${PRINT_LAYER:-0.2}" --strict "${LIP_STRICT:-0.6}" ${allow:+--allow-z "$allow"} \
         "$PROJ/exports/$m/$p.stl"; then :
    elif [[ " ${SUPPORT_EXCEPTIONS:-} " == *" $m/$p "* ]]; then echo "   ^ allowed by SUPPORT_EXCEPTIONS in build.conf (documented in the project's docs)"
    else echo "FAIL $m/$p needs supports or has an outside lip: fix the SCAD (45 deg chamfer: lib/printlib.scad overhang_step), or list it"
         echo "     in SUPPORT_EXCEPTIONS (whole part) / LIP_EXCEPTIONS (one lip, with the reason) in build.conf"; exit 1; fi
  done
done

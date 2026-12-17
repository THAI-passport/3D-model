#!/bin/bash
# Prompt -> printable file pipeline driver.  See docs/PIPELINE.md.
# usage: tools/pipeline.sh projects/<name> [stage ...]     stages: spec build verify package  (default: all four)
#   spec     check spec.md (the prompt + requirements) and the printer profile exist; print the brief
#   build    export every part in every mode with OpenSCAD and validate the STLs (tools/build.sh)
#   verify   run the project's own checks: verify/run_all.sh if present
#   package  write the 3MF print files (build.conf AUTOPACK = nested multi-plate, PACKAGES = single parts) into exports/<mode>/
#   (the spec stage also lints the .scad against build.conf: tools/scadlint.py)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; PROJ="$(cd "$1" && pwd)"; shift || true
STAGES="${*:-spec build verify package}"
source "$PROJ/build.conf"
[ -n "${PRINTER:-}" ] && source "$HERE/../printers/$PRINTER.conf"
for st in $STAGES; do
  echo "######## $st"
  case "$st" in
    spec)
      [ -f "$PROJ/spec.md" ] || { echo "missing $PROJ/spec.md (stage 1: write the prompt and requirements)"; exit 1; }
      [ -f "$PROJ/$SCAD" ] || { echo "missing design file $SCAD (stage 2: write the parametric design)"; exit 1; }
      [ -z "${PRINTER:-}" ] || [ -f "$HERE/../printers/$PRINTER.conf" ] || { echo "unknown printer $PRINTER"; exit 1; }
      sed -n '1,/^## Requirements/p' "$PROJ/spec.md" | head -30
      python3 "$HERE/scadlint.py" "$PROJ" ;;
    build)   "$HERE/build.sh" "$PROJ" ;;
    verify)  if [ -x "$PROJ/verify/run_all.sh" ]; then "$PROJ/verify/run_all.sh"; else echo "(no verify/run_all.sh)"; fi ;;
    package)
      for m in $MODES; do
        for pk in ${PACKAGES:-}; do
          name="${pk%%=*}"; IFS=',' read -r -a parts <<< "${pk#*=}"
          files=(); for p in "${parts[@]}"; do files+=("$PROJ/exports/$m/$p.stl"); done
          if [ ${#files[@]} -eq 1 ]; then python3 "$HERE/make3mf.py" "${files[0]}" "$PROJ/exports/$m/$name.3mf" ${BED/x/ } --center
          else python3 "$HERE/make_bambu_project.py" "$PROJ/exports/$m/$name.3mf" --bed "$BED" "${files[@]}"; fi
        done
        # auto-packed multi-plate files (see build.conf AUTOPACK)
        extra_var="EXTRA_$m"; extra="${!extra_var:-}"
        while IFS='|' read -r name margin gap step items; do
          [ -n "$name" ] || continue
          # @NAME -> $NAME_ITEMS from build.conf (@EXTRA -> EXTRA_<mode>).  ">>" starts a new section: each section is packed on
          # its own plates and the plates follow in that order (print the first section first; e.g. bezel >> stand >> cover).
          exp=""; lineopts=(); for tok in $items; do
            if [[ "$tok" == --*=* ]]; then lineopts+=("${tok%%=*}" "${tok#*=}")      # --opt=value: for every section of the line
            elif [ "$tok" = "@EXTRA" ]; then exp+=" $extra"
            elif [[ "$tok" == @* ]]; then gv="${tok#@}_ITEMS"; [ -n "${!gv+x}" ] || { echo "AUTOPACK $name: no $gv in build.conf"; exit 1; }; exp+=" ${!gv}"
            else exp+=" $tok"; fi
          done
          tmp="$(mktemp -d)"; sec=0; plates=(); : > "$tmp/names.txt"
          echo "== $m/$name"
          while IFS= read -r section; do
            [ -n "${section// /}" ] || continue
            sec=$((sec + 1)); mkdir -p "$tmp/s$sec"
            # tokens --opt=value are pack_parts options (--brim=5 --tries=6); PACK_OPTS / PACK_GROUPS apply to every line;
            # the print-time model and the per-plate cap come from the printer profile (PRINT_* / TIME_CALIB / PLATE_TARGET_H)
            args=(); opts=()
            [ -n "${PRINT_LAYER:-}" ] && opts+=(--layer "$PRINT_LAYER" --line "${PRINT_LINE:-0.42}" --flow "${PRINT_FLOW:-8}" --calib "${TIME_CALIB:-1}")
            [ -n "${PLATE_TARGET_H:-}" ] && opts+=(--max-hours "$PLATE_TARGET_H")
            opts+=(${PACK_OPTS:-}); [ -n "${PACK_GROUPS:-}" ] && opts+=(--groups "$PACK_GROUPS")
            [ -n "${PRINT_PROFILE:-}" ] && opts+=(--profile "$PRINT_PROFILE")
            opts+=(${lineopts[@]+"${lineopts[@]}"})
            for it in $section; do args+=("$PROJ/exports/$m/${it%%:*}.stl${it#"${it%%:*}"}"); done
            [ $sec -gt 1 ] && echo "   -- then"
            python3 "$HERE/pack_parts.py" --out "$tmp/s$sec" --bed "$BED" --max-z "${MAX_Z:-1000}" --margin "$margin" --gap "$gap" --step "$step" "${opts[@]}" "${args[@]}"
            cat "$tmp/s$sec/plates.txt" >> "$tmp/names.txt"; plates+=("$tmp/s$sec"/plate_*.stl)
          done <<< "${exp//>>/$'\n'}"
          python3 - "$PROJ/exports/$m/$name.layout.png" "$tmp"/s*/layout.png <<'PY'
import sys, cv2, numpy as np
ims = [cv2.imread(p) for p in sys.argv[2:]]; w = max(i.shape[1] for i in ims)
cv2.imwrite(sys.argv[1], np.vstack([cv2.copyMakeBorder(i, 0, 6, 0, w - i.shape[1], cv2.BORDER_CONSTANT, value=(255, 255, 255)) for i in ims]))
PY
          python3 "$HERE/make_bambu_project.py" "$PROJ/exports/$m/$name.3mf" --bed "$BED" --names "$tmp/names.txt" ${PRINT_PROFILE:+--profile "$PRINT_PROFILE"} "${plates[@]}"
          awk -v n="$m/$name" '{ if (match($0, /~[0-9.]+ h/)) { h += substr($0, RSTART + 1, RLENGTH - 3); k++ } }
               END { printf "   %s: %d plates, ~%.1f h in all (calibrated model, longest plate <= PLATE_TARGET_H)\n", n, k, h }' "$tmp/names.txt"
          rm -rf "$tmp"
        done <<< "${AUTOPACK:-}"
      done ;;
    *) echo "unknown stage $st"; exit 1 ;;
  esac
done

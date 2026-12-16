#!/bin/bash
# Prompt -> printable file pipeline driver.  See docs/PIPELINE.md.
# usage: tools/pipeline.sh projects/<name> [stage ...]     stages: spec build verify package  (default: all four)
#   spec     check spec.md (the prompt + requirements) and the printer profile exist; print the brief
#   build    export every part in every mode with OpenSCAD and validate the STLs (tools/build.sh)
#   verify   run the project's own checks: verify/run_all.sh if present
#   package  write the 3MF print files (build.conf AUTOPACK = nested multi-plate, PACKAGES = single parts) into exports/<mode>/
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
      sed -n '1,/^## Requirements/p' "$PROJ/spec.md" | head -30 ;;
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
          items="${items//@BEZEL/${BEZEL_ITEMS:-}}"; items="${items//@STAND/${STAND_ITEMS:-}}"; items="${items//@EXTRA/$extra}"
          # tokens --opt=value are pack_parts options (--brim=5 --tries=6); PACK_OPTS / PACK_GROUPS apply to every line
          args=(); opts=(${PACK_OPTS:-}); [ -n "${PACK_GROUPS:-}" ] && opts+=(--groups "$PACK_GROUPS")
          [ -n "${PRINT_PROFILE:-}" ] && opts+=(--profile "$PRINT_PROFILE")
          for it in $items; do
            if [[ "$it" == --*=* ]]; then opts+=("${it%%=*}" "${it#*=}"); else args+=("$PROJ/exports/$m/${it%%:*}.stl${it#"${it%%:*}"}"); fi
          done
          tmp="$(mktemp -d)"
          echo "== $m/$name"
          python3 "$HERE/pack_parts.py" --out "$tmp" --bed "$BED" --max-z "${MAX_Z:-1000}" --margin "$margin" --gap "$gap" --step "$step" "${opts[@]}" "${args[@]}"
          cp "$tmp/layout.png" "$PROJ/exports/$m/$name.layout.png"
          python3 "$HERE/make_bambu_project.py" "$PROJ/exports/$m/$name.3mf" --bed "$BED" --names "$tmp/plates.txt" ${PRINT_PROFILE:+--profile "$PRINT_PROFILE"} "$tmp"/plate_*.stl
          rm -rf "$tmp"
        done <<< "${AUTOPACK:-}"
      done ;;
    *) echo "unknown stage $st"; exit 1 ;;
  esac
done

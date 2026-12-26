#!/bin/bash
# Prompt -> printable file pipeline driver.  See docs/PIPELINE.md.
# usage: tools/pipeline.sh projects/<name> [stage ...]     stages: spec build verify package  (default: all four) and viewer (opt-in)
#   spec     check spec.md (the prompt + requirements) and the printer profile exist; print the brief
#   build    export every part in every mode with OpenSCAD and validate the STLs (tools/build.sh)
#   verify   run the project's own checks: verify/run_all.sh if present
#   package  write the 3MF print files (build.conf AUTOPACK = nested multi-plate, PACKAGES = single parts) into exports/<mode>/, check each
#            written file (tools/check3mf.py: closed, oriented meshes, no collapsed triangles, part count and volume = the STLs), and beside
#            Bambu Studio's own CLI slice of it (tools/studio_slice.py; STUDIO_SLICE=0 skips), and beside each one an open build package <name>.buildpack.zip (docs/BUILDPACK_SPEC.md; tools/export_buildpack.py; BUILDPACK=0 skips it)
#   viewer   opt-in: build the web viewer data (tools/build_viewer.py) from the packaged 3MFs + viewer/viewer.json, then run its node tests; docs/VIEWER.md
#   (the spec stage also lints the .scad against build.conf: tools/scadlint.py)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; PROJ="$(cd "$1" && pwd)"; shift || true
PY="$("$HERE/python.sh")"; [ -f "$(dirname "$PY")/../pyvenv.cfg" ] && export PATH="$(dirname "$PY"):$PATH"
STAGES="${*:-spec build verify package}"
source "$PROJ/build.conf"
# USE_PRINTER=<id> swaps the printer for this run without touching build.conf (e.g. USE_PRINTER=bambu_p2s tools/pipeline.sh projects/p package):
# bed, height, time model and the 3MF project template come from printers/<id>.conf, the plates go to exports/<mode>/<suffix>/ (viewer data stays
# on the project's own printer), and AUTOPACK_<id> in build.conf, when present, replaces AUTOPACK (a different part set for a smaller bed).
OUTSUB=""
if [ -n "${USE_PRINTER:-}" ]; then
  PRINTER="$USE_PRINTER"; OUTSUB="${USE_PRINTER#bambu_}"
  apv="AUTOPACK_${PRINTER}"; [ -z "${!apv:-}" ] || AUTOPACK="${!apv}"
  ppv="PRINT_PROFILE_${PRINTER}"; [ -z "${!ppv:-}" ] || PRINT_PROFILE="${!ppv}"   # per-printer/filament walls+infill (build.conf), e.g. PLA 25 % gyroid
fi
[ -n "${PRINTER:-}" ] && source "$HERE/../printers/$PRINTER.conf"
# A 3MF that Bambu Studio saved (it has plate thumbnails, Metadata/plate_1.png; our writers never write them) is the owner's project:
# the package stage never overwrites it (Dec 21: a full package run had replaced four of them). OVERWRITE_SAVED=1 to replace anyway.
owner_saved() { [ -z "${OVERWRITE_SAVED:-}" ] && [ -f "$1" ] && "$PY" -c 'import sys,zipfile; sys.exit(0 if "Metadata/plate_1.png" in zipfile.ZipFile(sys.argv[1]).namelist() else 1)' "$1" 2>/dev/null; }
# The real slicer on every written 3MF (tools/studio_slice.py): slices, objects where the file puts them, no slicer warning unless
# verify/studio_warnings.txt accepts it.  Cached by file hash; SKIP when Bambu Studio is not installed; STUDIO_SLICE=0 turns it off.
studio_gate() { [ "${STUDIO_SLICE:-1}" = 0 ] || "$PY" "$HERE/studio_slice.py" "$1" --warnings "$PROJ/verify/studio_warnings.txt"; }
# Skip unchanged print files (Dec 22: a package run with nothing changed took 226 s, ~150 s of it rewriting and re-checking identical
# 3MFs and 76 s rebuilding identical build packages). A file whose inputs (packed sections or part STLs, plate names, settings, and the
# writer / gate tools) hash to a key seen before, and whose bytes on disk are still the ones that passed every gate under that key, is
# left alone. The stamp is written only after check3mf and the Studio slice pass; PACK_FRESH=1 rewrites everything.
stampdir="${PACK_CACHE:-$HOME/.cache/3dmodel-pack}/files"
gatetools="$({ cat "$HERE/make_bambu_project.py" "$HERE/check3mf.py" "$HERE/studio_slice.py" "$PROJ/verify/studio_warnings.txt" \
  ${BAMBU_SETTINGS:+"$HERE/bambu_templates/$BAMBU_SETTINGS"} 2>/dev/null || true; } | shasum | cut -c1-40)"
sha_of() { shasum -a 256 < "$1" | cut -c1-64; }
unchanged() { [ -z "${PACK_FRESH:-}" ] && [ "${STUDIO_SLICE:-1}" != 0 ] && [ -f "$1" ] && [ -f "$stampdir/$2" ] && [ "$(cat "$stampdir/$2")" = "$(sha_of "$1")" ]; }
stamp() { [ "${STUDIO_SLICE:-1}" = 0 ] || { mkdir -p "$stampdir"; sha_of "$1" > "$stampdir/$2"; }; }
filekey() { printf '%s\n' "$@" "$BED" "${PRINT_PROFILE:-}" "$gatetools" | shasum | cut -c1-40; }
for st in $STAGES; do
  echo "######## $st"
  case "$st" in
    spec)
      [ -f "$PROJ/spec.md" ] || { echo "missing $PROJ/spec.md (stage 1: write the prompt and requirements)"; exit 1; }
      [ -f "$PROJ/$SCAD" ] || { echo "missing design file $SCAD (stage 2: write the parametric design)"; exit 1; }
      [ -z "${PRINTER:-}" ] || [ -f "$HERE/../printers/$PRINTER.conf" ] || { echo "unknown printer $PRINTER"; exit 1; }
      sed -n '1,/^## Requirements/p' "$PROJ/spec.md" | head -30
      "$PY" "$HERE/scadlint.py" "$PROJ" ;;
    build)   "$HERE/build.sh" "$PROJ" ;;
    verify)
      vrc=0
      if [ -x "$PROJ/verify/run_all.sh" ]; then "$PROJ/verify/run_all.sh" || vrc=1; else echo "(no verify/run_all.sh)"; fi
      if [ -f "$PROJ/verify/studio_warnings.txt" ]; then "$PY" "$HERE/studio_warnings.py" "$PROJ/verify/studio_warnings.txt" || vrc=1; fi
      [ $vrc -eq 0 ] || exit 1 ;;
    package)
      # PACK_ONLY="name ..." packs just those AUTOPACK lines (no single-part PACKAGES, other files untouched); PACK_MODES="mode ..." limits the modes
      for m in ${PACK_MODES:-$MODES}; do
        OUT="$PROJ/exports/$m${OUTSUB:+/$OUTSUB}"; mkdir -p "$OUT"; bpnames=""
        for pk in $([ -n "${PACK_ONLY:-}" ] || echo ${PACKAGES:-}); do
          name="${pk%%=*}"; IFS=',' read -r -a parts <<< "${pk#*=}"
          if owner_saved "$OUT/$name.3mf"; then echo "== $m/$name: kept, saved from Bambu Studio by the owner (OVERWRITE_SAVED=1 replaces it)"; continue; fi
          bpnames+=" $name"
          files=(); for p in "${parts[@]}"; do files+=("$PROJ/exports/$m/$p.stl"); done
          fk="$(filekey "$name" $(for f in "${files[@]}"; do shasum < "$f"; done))"
          if unchanged "$OUT/$name.3mf" "$fk"; then echo "== $m/$name: unchanged (same parts, same tools; every gate passed on these bytes)"; continue; fi
          # one part or several: always a Studio project with the printer's settings (Dec 21: make3mf.py wrote one-part files with no
          # project_settings.config, so Studio took its default printer and refused the 301 mm lens cover as "not inside the plate")
          "$PY" "$HERE/make_bambu_project.py" "$OUT/$name.3mf" --bed "$BED" ${BAMBU_SETTINGS:+--settings "$HERE/bambu_templates/$BAMBU_SETTINGS"} "${files[@]}"
          "$PY" "$HERE/check3mf.py" "$OUT/$name.3mf" --stl "${files[@]}"      # the written file, as a slicer reads it
          studio_gate "$OUT/$name.3mf"
          stamp "$OUT/$name.3mf" "$fk"
        done
        # auto-packed multi-plate files (see build.conf AUTOPACK)
        secstore="${PACK_CACHE:-$HOME/.cache/3dmodel-pack}/sections"
        packer_hash="$(cat "$HERE/pack_parts.py" "$HERE/stlcheck.py" | shasum | cut -c1-40)"
        extra_var="EXTRA_$m"; extra="${!extra_var:-}"
        while IFS='|' read -r name margin gap step items; do
          [ -n "$name" ] || continue
          [ -z "${PACK_ONLY:-}" ] || [[ " $PACK_ONLY " == *" $name "* ]] || continue
          if owner_saved "$OUT/$name.3mf"; then echo "== $m/$name: kept, saved from Bambu Studio by the owner (OVERWRITE_SAVED=1 replaces it)"; continue; fi
          # @NAME -> $NAME_ITEMS from build.conf (@EXTRA -> EXTRA_<mode>).  ">>" starts a new section: each section is packed on
          # its own plates and the plates follow in that order (print the first section first; e.g. bezel >> stand >> cover).
          exp=""; lineopts=(); for tok in $items; do
            if [[ "$tok" == --*=* ]]; then lineopts+=("${tok%%=*}" "${tok#*=}")      # --opt=value: for every section of the line
            elif [ "$tok" = "@EXTRA" ]; then exp+=" $extra"
            elif [[ "$tok" == @* ]]; then gv="${tok#@}_ITEMS"; [ -n "${!gv+x}" ] || { echo "AUTOPACK $name: no $gv in build.conf"; exit 1; }; exp+=" ${!gv}"
            else exp+=" $tok"; fi
          done
          tmp="$(mktemp -d)"; sec=0; plates=(); : > "$tmp/names.txt"; pids=(); jobkeys=(); seckeys=()
          echo "== $m/$name"
          # Sections are independent: every section that is not cached is packed in its own process, all at once; the reports are
          # printed afterwards in section order.  Cache (Dec 21): a finished section is kept in $PACK_CACHE/sections/<key>, the key
          # being the bed, margin, gap, step, options, part counts, the CONTENT of every part STL and of the packer itself, so an
          # unchanged section is never packed twice (PACK_FRESH=1 ignores the cache).
          while IFS= read -r section; do
            [ -n "${section// /}" ] || continue
            sec=$((sec + 1))
            # tokens --opt=value are pack_parts options (--brim=5 --tries=6); PACK_OPTS / PACK_GROUPS apply to every line;
            # the print-time model comes from the printer profile (PRINT_* / TIME_CALIB / PLATE_SETUP_H); PLATE_TARGET_H, if set, is a hard
            # per-plate cap; empty = fewest plates (least total time) with the hours evened out (pack_parts --balance)
            args=(); opts=(); hashes=""; sstep="$step"
            [ -n "${PRINT_LAYER:-}" ] && opts+=(--layer "$PRINT_LAYER" --line "${PRINT_LINE:-0.42}" --flow "${PRINT_FLOW:-8}" --calib "${TIME_CALIB:-1}")
            [ -n "${PLATE_SETUP_H:-}" ] && opts+=(--setup "$PLATE_SETUP_H")
            [ -n "${PLATE_TARGET_H:-}" ] && opts+=(--max-hours "$PLATE_TARGET_H")
            opts+=(${PACK_OPTS:-}); [ -n "${PACK_GROUPS:-}" ] && opts+=(--groups "$PACK_GROUPS")
            [ -n "${PRINT_PROFILE:-}" ] && opts+=(--profile "$PRINT_PROFILE")
            opts+=(${lineopts[@]+"${lineopts[@]}"})
            for it in $section; do
              # rot=N in a section: that section's angle step (square parts need 90, nested arcs 1); the line's rot_step otherwise
              if [[ "$it" == rot=* ]]; then sstep="${it#rot=}"; continue; fi
              f="$PROJ/exports/$m/${it%%:*}.stl"; args+=("$f${it#"${it%%:*}"}")
              [ -f "$f" ] || { echo "AUTOPACK $name: no $f (run the build stage)"; exit 1; }
              hashes+=" $(basename "$f")${it#"${it%%:*}"}=$(shasum < "$f" | cut -c1-40)"
            done
            key="$(printf '%s\n' "$BED" "${MAX_Z:-1000}" "$margin" "$gap" "$sstep" "${opts[@]}" "$hashes" "$packer_hash" | shasum | cut -c1-20)"
            seckeys+=("$key")
            if [ -z "${PACK_FRESH:-}" ] && [ -f "$secstore/$key/done" ]; then continue; fi
            [[ " ${jobkeys[*]:-} " == *" $key "* ]] && continue                     # the same section twice in this line: pack it once
            mkdir -p "$tmp/job_$key"; jobkeys+=("$key")
            "$PY" "$HERE/pack_parts.py" --out "$tmp/job_$key" --bed "$BED" --max-z "${MAX_Z:-1000}" --margin "$margin" --gap "$gap" --step "$sstep" \
              "${opts[@]}" "${args[@]}" > "$tmp/job_$key/report.txt" 2>&1 &
            pids+=($!)
          done <<< "${exp//>>/$'\n'}"
          k=0; packfail=0
          for pid in ${pids[@]+"${pids[@]}"}; do
            jk="${jobkeys[$k]}"; k=$((k + 1))
            if wait "$pid"; then
              mkdir -p "$secstore"; rm -rf "$secstore/$jk.$$"; cp -R "$tmp/job_$jk" "$secstore/$jk.$$" && : > "$secstore/$jk.$$/done"
              rm -rf "$secstore/$jk"; mv "$secstore/$jk.$$" "$secstore/$jk"
            else packfail=1; cat "$tmp/job_$jk/report.txt"; fi
          done
          [ $packfail -eq 0 ] || { echo "AUTOPACK $name: the packer failed (above)"; exit 1; }
          sec=0
          for key in "${seckeys[@]}"; do
            sec=$((sec + 1)); mkdir -p "$tmp/s$sec"; cp "$secstore/$key"/* "$tmp/s$sec"/
            [ $sec -gt 1 ] && echo "   -- then"
            if [[ " ${jobkeys[*]:-} " == *" $key "* ]] && [[ " ${reported:-} " != *" $key "* ]]; then     # packed in this run: its report
              cat "$tmp/s$sec/report.txt"; reported+=" $key "
            else echo "   (packed before with the same parts and options: cached in ${secstore/#$HOME/~}/$key)"; sed 's/^/   /' "$tmp/s$sec/plates.txt"; fi
            cat "$tmp/s$sec/plates.txt" >> "$tmp/names.txt"; plates+=("$tmp/s$sec"/plate_*.stl)
          done
          reported=""
          "$PY" - "$OUT/$name.layout.png" "$tmp"/s*/layout.png <<'PY'
import sys, cv2, numpy as np
ims = [cv2.imread(p) for p in sys.argv[2:]]; w = max(i.shape[1] for i in ims)
cv2.imwrite(sys.argv[1], np.vstack([cv2.copyMakeBorder(i, 0, 6, 0, w - i.shape[1], cv2.BORDER_CONSTANT, value=(255, 255, 255)) for i in ims]))
PY
          bpnames+=" $name"
          fk="$(filekey "$name" "${seckeys[@]}" "$(cat "$tmp/names.txt")")"
          if unchanged "$OUT/$name.3mf" "$fk"; then echo "   3MF unchanged (same sections, same tools; every gate passed on these bytes)"
          else
          "$PY" "$HERE/make_bambu_project.py" "$OUT/$name.3mf" --bed "$BED" --names "$tmp/names.txt" ${BAMBU_SETTINGS:+--settings "$HERE/bambu_templates/$BAMBU_SETTINGS"} ${PRINT_PROFILE:+--profile "$PRINT_PROFILE"} "${plates[@]}"
          "$PY" "$HERE/check3mf.py" "$OUT/$name.3mf" --stl "${plates[@]}"
          studio_gate "$OUT/$name.3mf"
          stamp "$OUT/$name.3mf" "$fk"
          fi
          awk -v n="$m/$name" -v soft="${PLATE_SOFT_H:-0}" -v cap="${PLATE_TARGET_H:-}" '{ if (match($0, /~[0-9.]+ h/)) { x = substr($0, RSTART + 1, RLENGTH - 3); h += x; k++; if (x > mx) mx = x; if (soft > 0 && x > soft) o++ } }
               END { printf "   %s: %d plates, ~%.1f h in all, longest %.1f h (calibrated model)%s%s\n", n, k, h, mx,
                     (cap != "" ? ", cap " cap " h" : ", no per-plate cap: fewest plates"), (o ? sprintf("; %d plate(s) over the %g h soft limit", o, soft) : "") }' "$tmp/names.txt"
          # spares: SPARE_<part>=N in build.conf says N of that part's copies are spares (the report says so, the 3MF does not)
          # (no associative array: macOS ships bash 3.2, where `declare -A` fails and made the stage exit non-zero)
          sp=""
          while read -r pn n; do sv="SPARE_$pn"; [ -n "${!sv:-}" ] && sp+=" ${!sv} of $n $pn;"; done < <(
            for tok in ${exp//>>/ }; do [[ "$tok" == --* || "$tok" == *=* ]] && continue; pn="${tok%%:*}"; pc="${tok#"$pn"}"; echo "$pn ${pc#:}"; done |
            awk '{ c[$1] += ($2 == "" ? 1 : $2) } END { for (k in c) print k, c[k] }')
          [ -z "$sp" ] || echo "   spares included:${sp%;}"
          rm -rf "$tmp"
        done <<< "${AUTOPACK:-}"
        # one open build package per print file (only for the project's own printer: a USE_PRINTER run has no matching viewer data)
        if [ "${BUILDPACK:-1}" != 0 ] && [ -z "$OUTSUB" ] && [ -n "${bpnames// /}" ]; then
          # skip a package whose 3MF and viewer inputs are the ones it was last built and validated from
          bpin="$({ cat "$HERE/export_buildpack.py" "$HERE/build_viewer.py" "$HERE/buildpack_assembly.mjs" "$PROJ/build.conf" "$PROJ/$SCAD" 2>/dev/null || true; } | shasum)"
          bpin+="$({ find "$PROJ/exports/viewer" "$PROJ/viewer" "$HERE/buildpack" -type f ! -path '*__pycache__*' 2>/dev/null || true; } | sort | xargs cat | shasum)"
          todo=""; for n in $bpnames; do
            bk="$(printf '%s\n' bp "$n" "$m" "$bpin" | shasum | cut -c1-40)"
            if [ -n "${PACK_FRESH:-}" ] || ! [ -f "$OUT/$n.buildpack.zip" ] || ! [ -f "$stampdir/$bk" ] || [ "$(cat "$stampdir/$bk")" != "$(sha_of "$OUT/$n.3mf")" ]; then todo+=" $n"; fi
          done
          [ -n "${todo// /}" ] && "$PY" "$HERE/export_buildpack.py" "$PROJ" --mode "$m" --names "$todo"
          for n in $todo; do bk="$(printf '%s\n' bp "$n" "$m" "$bpin" | shasum | cut -c1-40)"
            grep -q '^VALID' "$OUT/$n.buildpack.status" 2>/dev/null && { mkdir -p "$stampdir"; sha_of "$OUT/$n.3mf" > "$stampdir/$bk"; }; done
          echo "   build packages: $(echo $todo | wc -w | tr -d ' ') rebuilt, $(( $(echo $bpnames | wc -w) - $(echo $todo | wc -w) )) unchanged"
        fi
      done ;;
    viewer)
      [ -f "$PROJ/viewer/viewer.json" ] || { echo "(no viewer/viewer.json: this project has no web viewer spec)"; continue; }
      "$PY" "$HERE/build_viewer.py" "$PROJ"
      if NODE_BIN="$("$HERE/node.sh")"; then VIEWER_DATA="$PROJ/exports/viewer" "$NODE_BIN" --test "$HERE"/viewer/test/*.test.mjs
        # the import worker in a real browser (only where a Chrome and puppeteer-core are given: CHROME_PATH, PUPPETEER)
        "$NODE_BIN" "$HERE/viewer/test/browser_import.mjs"
        "$NODE_BIN" "$HERE/viewer/test/browser_csp.mjs"      # the page under its CSP: open, My files, printer, refusals
      else echo "(node not found: viewer tests skipped)"; fi ;;
    *) echo "unknown stage $st"; exit 1 ;;
  esac
done

#!/bin/bash
# Run OpenSCAD with the fastest available backend.  Finds the binary in this order:
#   $OPENSCAD, macOS snapshot app, `openscad-nightly`, `openscad` on PATH.
# Adds --backend=manifold when the binary supports it (2024+ snapshots); older builds fall back to CGAL (slower, same result).
# usage: tools/scad.sh [openscad args...]     tools/scad.sh --which   (print the binary and backend)
set -euo pipefail
find_bin() {
  if [ -n "${OPENSCAD:-}" ]; then echo "$OPENSCAD"; return; fi
  for b in /Applications/OpenSCAD.app/Contents/MacOS/OpenSCAD "$(command -v openscad-nightly || true)" "$(command -v openscad || true)"; do
    [ -n "$b" ] && [ -x "$b" ] && { echo "$b"; return; }
  done
  echo "OpenSCAD not found: install the snapshot (macOS: brew install --cask openscad@snapshot) or set OPENSCAD=" >&2; exit 2
}
BIN="$(find_bin)"
FLAGS=()
if "$BIN" --help 2>&1 | grep -q -- '--backend'; then FLAGS=(--backend=manifold); fi
if [ "${1:-}" = "--which" ]; then echo "$BIN ${FLAGS[*]:-}"; exit 0; fi
exec "$BIN" "${FLAGS[@]}" "$@"

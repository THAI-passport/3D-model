#!/bin/bash
# Print the path of a Python 3 binary that has this repo's dependencies (numpy, ...), or exit 1.
# Mirrors tools/scad.sh and tools/node.sh: Homebrew Python lost its packages on Dec 22 (LEARNED.md),
# so the repo keeps a venv at ~/.venvs/3dmodel. Override with PYTHON=/path/to/python3.
# usage: PY="$("$HERE/python.sh")"   or   tools/python.sh script.py [args...]
set -euo pipefail
find_py() {
  for c in "${PYTHON:-}" "$HOME/.venvs/3dmodel/bin/python3" "$(command -v python3 2>/dev/null || true)" /opt/homebrew/bin/python3 /usr/local/bin/python3; do
    [ -n "$c" ] && [ -x "$c" ] || continue
    if "$c" -c 'import numpy' >/dev/null 2>&1; then echo "$c"; return 0; fi
  done
  echo "python3 with numpy not found. Rebuild the repo venv (LEARNED.md):" >&2
  echo "  python3.12 -m venv ~/.venvs/3dmodel && ~/.venvs/3dmodel/bin/pip install numpy opencv-python-headless matplotlib scipy trimesh manifold3d" >&2
  return 1
}
PY="$(find_py)"
if [ $# -eq 0 ] || [ "$1" = "--which" ]; then echo "$PY"; exit 0; fi
exec "$PY" "$@"

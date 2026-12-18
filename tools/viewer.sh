#!/bin/bash
# tools/viewer.sh <project> [port]   serve the repo root and print the viewer URL (ES modules + fetch need http, not file://).
# Build the data first:  python3 tools/build_viewer.py projects/<project>
set -e
cd "$(dirname "$0")/.."
P="${1:?usage: tools/viewer.sh <project-name> [port]}"
PORT="${2:-8765}"
[ -f "projects/$P/exports/viewer/index.json" ] || { echo "no viewer data yet: python3 tools/build_viewer.py projects/$P" >&2; exit 1; }
echo "viewer: http://127.0.0.1:$PORT/tools/viewer/index.html?project=$P"
exec python3 -m http.server "$PORT" --bind 127.0.0.1

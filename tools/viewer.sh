#!/bin/bash
# tools/viewer.sh [project] [port]   serve the repo root and print the landing page + viewer URLs (ES modules + fetch need http, not file://).
# Build the data first:  python3 tools/build_viewer.py projects/<project>
set -e
cd "$(dirname "$0")/.."
P="${1:-}"
PORT="${2:-8765}"
echo "home:   http://127.0.0.1:$PORT/tools/viewer/home.html"
if [ -n "$P" ]; then
  [ -f "projects/$P/exports/viewer/index.json" ] || { echo "no viewer data yet: python3 tools/build_viewer.py projects/$P" >&2; exit 1; }
  echo "viewer: http://127.0.0.1:$PORT/tools/viewer/index.html?project=$P"
fi
exec python3 -m http.server "$PORT" --bind 127.0.0.1

#!/bin/bash
# Project checks run by `tools/pipeline.sh <proj> verify`: fits and motion (check.py), launch and spin-down (spin.py), side by side.
set -uo pipefail
H="$(cd "$(dirname "$0")" && pwd)"; L="$(mktemp)"
python3 "$H/spin.py" > "$L" 2>&1 & pid=$!
rc=0; python3 "$H/check.py" || rc=1
wait $pid || rc=1
cat "$L"; rm -f "$L"; exit $rc

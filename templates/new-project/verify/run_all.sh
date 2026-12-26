#!/bin/bash
# Project checks run by `tools/pipeline.sh <proj> verify`.  Exit non-zero on failure.
# Uses tools/python.sh (finds the repo venv automatically) and saves exit codes before echoing (LEARNED.md Dec 26).
set -uo pipefail
H="$(cd "$(dirname "$0")" && pwd)"
TOOLS="$(cd "$H/../../../tools" && pwd)"
PY="$("$TOOLS/python.sh")" || exit 1
rc=0
"$PY" "$H/check.py" || rc=1
exit $rc

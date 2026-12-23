#!/bin/bash
# Project checks run by `tools/pipeline.sh projects/mr-condom verify`: shape, hollow, wall, length, with two positive controls.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
python3 "$HERE/check_shape.py"

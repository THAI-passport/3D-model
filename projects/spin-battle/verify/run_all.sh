#!/bin/bash
# Project checks run by `tools/pipeline.sh <proj> verify`.  Exit non-zero on failure.
set -euo pipefail
python3 "$(cd "$(dirname "$0")" && pwd)/check.py"

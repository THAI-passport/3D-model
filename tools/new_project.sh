#!/bin/bash
# Stage 1 of the pipeline: start a project from a plain-language prompt.
# usage: tools/new_project.sh <name> "<prompt>" [printer]      (printer = file name in printers/, default bambu_a2l)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(dirname "$HERE")"
name="$1"; prompt="$2"; printer="${3:-bambu_a2l}"
[[ "$name" =~ ^[a-z0-9][a-z0-9_-]*$ ]] || { echo "name: lower-case letters, digits, - and _ only"; exit 1; }
[ -e "$ROOT/projects/$name" ] && { echo "projects/$name exists"; exit 1; }
[ -f "$ROOT/printers/$printer.conf" ] || { echo "no printers/$printer.conf"; exit 1; }
cp -R "$ROOT/templates/new-project" "$ROOT/projects/$name"
mv "$ROOT/projects/$name/src/NAME.scad" "$ROOT/projects/$name/src/$name.scad"
P="$ROOT/projects/$name"
python3 - "$P" "$name" "$printer" "$prompt" <<'PY'
import sys, pathlib
p, name, printer, prompt = sys.argv[1:]
for f in pathlib.Path(p).rglob('*'):
    if f.is_file():
        t = f.read_text().replace('NAME', name).replace('PRINTER_ID', printer)
        if f.name == 'spec.md': t = t.replace('PROMPT_TEXT', prompt)
        f.write_text(t)
PY
echo "created projects/$name  ->  next: an agent fills spec.md + src/$name.scad (see AGENTS.md), then tools/pipeline.sh projects/$name"

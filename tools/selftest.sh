#!/bin/bash
# Self-test of the generic toolchain, independent of any real project. Run after touching tools/, lib/, printers/ or templates/.
#   tools/selftest.sh
# 1) a fresh project from templates/new-project runs the WHOLE pipeline (lint, build + support scan, package) in a temp copy
# 2) POSITIVE CONTROL: scadlint must reject a build.conf part that has no render_part branch
# 3) POSITIVE CONTROL: the build gate must fail a part that needs supports (a floating slab added to the template)
# 4) support-scan self-test (tools/test_overhang_scan.py) and plate-packer self-test (tools/test_pack_parts.py)
# Nothing in the repo is modified; the temp root is deleted at the end.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(dirname "$HERE")"
T="$(mktemp -d "${TMPDIR:-/tmp}/selftest.XXXXXX")"; trap 'rm -rf "$T"' EXIT
fail=0; say() { printf '%-58s %s\n' "$1" "$2"; }
cp -R "$ROOT/tools" "$ROOT/lib" "$ROOT/printers" "$ROOT/templates" "$T/"; mkdir -p "$T/projects"
"$T/tools/new_project.sh" demo "a test bracket with a cap" bambu_a2l >/dev/null || { say "new_project.sh" FAIL; exit 1; }
P="$T/projects/demo"

if "$T/tools/pipeline.sh" "$P" > "$T/run1.log" 2>&1; then say "1) template project: full pipeline" ok
else say "1) template project: full pipeline" FAIL; tail -20 "$T/run1.log"; fail=1; fi
[ -s "$P/exports/default/print.3mf" ] || { say "   print.3mf written" FAIL; fail=1; }

cp "$P/build.conf" "$T/build.conf.bak"
sed -i.x 's/^PARTS="part_a part_b"/PARTS="part_a part_b part_c"/' "$P/build.conf"
if python3 "$T/tools/scadlint.py" "$P" > "$T/lint.log" 2>&1; then say "2) control: scadlint rejects an unknown part" "FAIL (accepted)"; fail=1
else say "2) control: scadlint rejects an unknown part" ok; fi
cp "$T/build.conf.bak" "$P/build.conf"

echo 'if (render_part == "part_a") translate([0, 0, 20]) cube([60, 10, 3]);   // selftest: a slab floating 20 mm up' >> "$P/src/demo.scad"
if "$T/tools/pipeline.sh" "$P" build > "$T/run2.log" 2>&1; then say "3) control: build gate fails a part needing supports" "FAIL (passed)"; fail=1
else grep -q "part_a needs supports" "$T/run2.log" && say "3) control: build gate fails a part needing supports" ok \
     || { say "3) control: build gate fails a part needing supports" "FAIL (wrong reason)"; tail -10 "$T/run2.log"; fail=1; }; fi

python3 -I "$HERE/test_overhang_scan.py" > "$T/ovh.log" 2>&1 && say "4a) support-scan self-test" ok || { say "4a) support-scan self-test" FAIL; cat "$T/ovh.log"; fail=1; }
python3 -I "$HERE/test_pack_parts.py" > "$T/pack.log" 2>&1 && say "4b) plate-packer self-test" ok || { say "4b) plate-packer self-test" FAIL; cat "$T/pack.log"; fail=1; }

[ $fail -eq 0 ] && echo "SELFTEST PASSED" || echo "SELFTEST FAILED"
exit $fail

#!/bin/bash
# Self-test of the generic toolchain, independent of any real project. Run after touching tools/, lib/, printers/ or templates/.
#   tools/selftest.sh
# 1) a fresh project from templates/new-project runs the WHOLE pipeline (lint, build + support scan, package) in a temp copy
# 2) POSITIVE CONTROL: scadlint must reject a build.conf part that has no render_part branch
# 3) POSITIVE CONTROL: the build gate must fail a part that needs supports (a floating slab added to the template)
# 4) support-scan self-test (tools/test_overhang_scan.py, incl. the strict lip tier) and plate-packer self-test (tools/test_pack_parts.py)
# 5) printer swap: USE_PRINTER=bambu_p2s writes to exports/<mode>/p2s/ with a 256 x 256 printable_area in the 3MF; with USE_PRINTER
#    unset the default paths are written and p2s/ is left alone; POSITIVE CONTROL: a part wider than the P2S bed stops the packer
#    with a clear "does not fit" message
# 6) studio_warnings.py: an "open" line fails (positive control), a fixed line with a resolution passes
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

# 5) printer swap (Dec 20).  The template has two small parts; an AUTOPACK line is added so both package paths run.
printf '\nAUTOPACK="nest|3.5|3|2|part_a part_b"\n' >> "$P/build.conf"
p2s_area() { python3 - "$1" <<'PY'
import sys, zipfile, json
cfg = json.loads(zipfile.ZipFile(sys.argv[1]).read('Metadata/project_settings.config'))
xs = [tuple(float(v) for v in p.split('x')) for p in cfg['printable_area']]
print('%gx%g' % (max(x for x, _ in xs) - min(x for x, _ in xs), max(y for _, y in xs) - min(y for _, y in xs)))
PY
}
if USE_PRINTER=bambu_p2s "$T/tools/pipeline.sh" "$P" package > "$T/p2s.log" 2>&1 && [ -s "$P/exports/default/p2s/print.3mf" ] && [ -s "$P/exports/default/p2s/nest.3mf" ]; then
  a1="$(p2s_area "$P/exports/default/p2s/print.3mf")"; a2="$(p2s_area "$P/exports/default/p2s/nest.3mf")"
  [ "$a1" = "256x256" ] && [ "$a2" = "256x256" ] && say "5a) USE_PRINTER=bambu_p2s: p2s/ folder, 256x256 bed" ok || { say "5a) USE_PRINTER=bambu_p2s: p2s/ folder, 256x256 bed" "FAIL ($a1 / $a2)"; fail=1; }
else say "5a) USE_PRINTER=bambu_p2s: p2s/ folder, 256x256 bed" FAIL; tail -15 "$T/p2s.log"; fail=1; fi
before="$(cksum "$P/exports/default/p2s/nest.3mf" 2>/dev/null)"; rm -f "$P/exports/default/print.3mf" "$P/exports/default/nest.3mf"
if "$T/tools/pipeline.sh" "$P" package > "$T/a2l.log" 2>&1 && [ -s "$P/exports/default/print.3mf" ] && [ -s "$P/exports/default/nest.3mf" ] \
   && [ "$(cksum "$P/exports/default/p2s/nest.3mf")" = "$before" ] && [ "$(p2s_area "$P/exports/default/nest.3mf")" != "256x256" ]; then
  say "5b) USE_PRINTER unset: default paths, p2s/ untouched" ok
else say "5b) USE_PRINTER unset: default paths, p2s/ untouched" FAIL; tail -15 "$T/a2l.log"; fail=1; fi
printf 'cube([280, 280, 3]);\n' > "$T/wide.scad"; "$T/tools/scad.sh" -o "$P/exports/default/wide.stl" "$T/wide.scad" > /dev/null 2>&1
sed -i.x 's/^AUTOPACK="nest|3.5|3|2|part_a part_b"/AUTOPACK="nest|3.5|3|2|part_a part_b wide"/' "$P/build.conf"
if USE_PRINTER=bambu_p2s "$T/tools/pipeline.sh" "$P" package > "$T/wide.log" 2>&1; then say "5c) control: a 280 mm square stops the P2S packer" "FAIL (packed)"; fail=1
else grep -q "wide does not fit an empty 256x256 bed" "$T/wide.log" && say "5c) control: a 280 mm square stops the P2S packer" ok \
     || { say "5c) control: a 280 mm square stops the P2S packer" "FAIL (wrong message)"; tail -8 "$T/wide.log"; fail=1; }; fi

# 6) slicer-warning log
printf '2026-12-20 | a.3mf: part 1 | test warning | fixed | test resolution\n' > "$T/sw_ok.txt"
printf '2026-12-20 | a.3mf: part 1 | test warning | open | \n' > "$T/sw_open.txt"
if python3 -I "$HERE/studio_warnings.py" "$T/sw_ok.txt" > /dev/null && ! python3 -I "$HERE/studio_warnings.py" "$T/sw_open.txt" > /dev/null; then
  say "6) studio_warnings: open line fails, fixed line passes" ok; else say "6) studio_warnings: open line fails, fixed line passes" FAIL; fail=1; fi

# 7) big-part warning (AGENTS.md design rule 9): a 280 mm square fills the A2L bed, a 200 x 60 quarter-ring-sized part does not
printf 'cube([200, 60, 3]);\n' > "$T/small.scad"; "$T/tools/scad.sh" -o "$T/small.stl" "$T/small.scad" > /dev/null 2>&1
big=$(python3 -I "$HERE/stlcheck.py" --bed 330x320 --big 0.4 "$P/exports/default/wide.stl" "$T/small.stl")
okd=$(python3 -I "$HERE/stlcheck.py" --bed 330x320 --big 0.4 --big-ok wide "$P/exports/default/wide.stl")
if echo "$big" | grep -q "^wide.stl .*WARN big part" && ! echo "$big" | grep -q "^small.stl .*WARN big part" && ! echo "$okd" | grep -q "WARN big part"; then
  say "7) big part: 280 mm square warned, 200x60 not, BIG_PARTS_OK" ok; else say "7) big part: 280 mm square warned, 200x60 not, BIG_PARTS_OK" FAIL; echo "$big"; fail=1; fi

[ $fail -eq 0 ] && echo "SELFTEST PASSED" || echo "SELFTEST FAILED"
exit $fail

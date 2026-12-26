#!/bin/bash
# Self-test of the generic toolchain, independent of any real project. Run after touching tools/, lib/, printers/ or templates/.
#   tools/selftest.sh
# 1) a fresh project from templates/new-project runs the WHOLE pipeline (lint, build + support scan, package) in a temp copy
# 2) POSITIVE CONTROL: scadlint must reject a build.conf part that has no render_part branch
# 3) POSITIVE CONTROL: the build gate must fail a part that needs supports (a floating slab added to the template)
# 4) support-scan self-test (tools/test_overhang_scan.py, incl. the strict lip tier), plate-packer self-test (tools/test_pack_parts.py),
#    3MF mesh gate self-test with positive controls (tools/test_check3mf.py) and the gate running in the package stage; the Studio CLI
#    slice gate self-test (tools/test_studio_slice.py: a cantilever warning and a transposed rotation must fail; SKIP without Studio)
# 5) printer swap: USE_PRINTER=bambu_p2s writes to exports/<mode>/p2s/ with a 256 x 256 printable_area in the 3MF; with USE_PRINTER
#    unset the default paths are written and p2s/ is left alone; POSITIVE CONTROL: a part wider than the P2S bed stops the packer
#    with a clear "does not fit" message
# 6) studio_warnings.py: an "open" line fails (positive control), a fixed line with a resolution passes
# 7) big-part warning (stlcheck --big / BIG_PARTS_OK)
# 8) open build package (docs/BUILDPACK_SPEC.md): the template's print file comes out as a package that validates; POSITIVE CONTROLS:
#    one flipped byte makes it invalid, and without node it is written as UNVALIDATED and a release (BUILDPACK_RELEASE) is refused;
#    plus the format's own tests (tools/buildpack/test: conformance fixtures, examples, hostile zips and XML)
# Nothing in the repo is modified; the temp root is deleted at the end.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(dirname "$HERE")"
PY="$("$HERE/python.sh")" || { echo "tools/python.sh failed"; exit 1; }
[ -f "$(dirname "$PY")/../pyvenv.cfg" ] && export PATH="$(dirname "$PY"):$PATH"
T="$(mktemp -d "${TMPDIR:-/tmp}/selftest.XXXXXX")"; trap 'rm -rf "$T"' EXIT
fail=0; say() { printf '%-58s %s\n' "$1" "$2"; }
cp -R "$ROOT/tools" "$ROOT/lib" "$ROOT/printers" "$ROOT/templates" "$T/"; mkdir -p "$T/projects"
"$T/tools/new_project.sh" demo "a test bracket with a cap" bambu_a2l >/dev/null || { say "new_project.sh" FAIL; exit 1; }
P="$T/projects/demo"

if "$T/tools/pipeline.sh" "$P" > "$T/run1.log" 2>&1 && grep -q "demo checks: all passed" "$T/run1.log"; then say "1) template project: full pipeline (incl. verify_lib)" ok
else say "1) template project: full pipeline (incl. verify_lib)" FAIL; tail -25 "$T/run1.log"; fail=1; fi
[ -s "$P/exports/default/print.3mf" ] || { say "   print.3mf written" FAIL; fail=1; }

cp "$P/build.conf" "$T/build.conf.bak"
sed -i.x 's/^PARTS="part_a part_b"/PARTS="part_a part_b part_c"/' "$P/build.conf"
if "$PY" "$T/tools/scadlint.py" "$P" > "$T/lint.log" 2>&1; then say "2) control: scadlint rejects an unknown part" "FAIL (accepted)"; fail=1
else say "2) control: scadlint rejects an unknown part" ok; fi
cp "$T/build.conf.bak" "$P/build.conf"
printf '\nLIP_EXCEPTIONS="default/part_a@5.0"\n' >> "$P/build.conf"
if "$PY" "$T/tools/scadlint.py" "$P" > "$T/lint2.log" 2>&1; then say "2b) control: scadlint rejects LIP_EXCEPTIONS without reason" "FAIL (accepted)"; fail=1
else say "2b) control: scadlint rejects LIP_EXCEPTIONS without reason" ok; fi
cp "$T/build.conf.bak" "$P/build.conf"
printf '\nAUTOPACK="bad|3.5|3|90|@NO_SUCH_GROUP"\n' >> "$P/build.conf"
if "$PY" "$T/tools/scadlint.py" "$P" > "$T/lint3.log" 2>&1; then say "2c) control: scadlint rejects unknown AUTOPACK @GROUP" "FAIL (accepted)"; fail=1
else say "2c) control: scadlint rejects unknown AUTOPACK @GROUP" ok; fi
cp "$T/build.conf.bak" "$P/build.conf"

cp "$P/src/demo.scad" "$T/demo.scad.bak"
echo 'if (render_part == "part_a") translate([0, 0, 20]) cube([60, 10, 3]);   // selftest: a slab floating 20 mm up' >> "$P/src/demo.scad"
if "$T/tools/pipeline.sh" "$P" build > "$T/run2.log" 2>&1; then say "3) control: build gate fails a part needing supports" "FAIL (passed)"; fail=1
else grep -q "part_a needs supports" "$T/run2.log" && say "3) control: build gate fails a part needing supports" ok \
     || { say "3) control: build gate fails a part needing supports" "FAIL (wrong reason)"; tail -10 "$T/run2.log"; fail=1; }; fi
# restore the good part and its STLs: the floating slab used to stay in for every later check (the Studio gate caught it in check 5, Dec 21)
cp "$T/demo.scad.bak" "$P/src/demo.scad"; "$T/tools/pipeline.sh" "$P" build > "$T/run2b.log" 2>&1 || { say "3b) template rebuilds after the control" FAIL; tail -10 "$T/run2b.log"; fail=1; }

"$PY" -I "$HERE/test_overhang_scan.py" > "$T/ovh.log" 2>&1 && say "4a) support-scan self-test" ok || { say "4a) support-scan self-test" FAIL; cat "$T/ovh.log"; fail=1; }
"$PY" -I "$HERE/test_pack_parts.py" > "$T/pack.log" 2>&1 && say "4b) plate-packer self-test" ok || { say "4b) plate-packer self-test" FAIL; cat "$T/pack.log"; fail=1; }
"$PY" -I "$HERE/test_check3mf.py" > "$T/c3.log" 2>&1 && say "4c) 3MF mesh gate self-test (controls fail)" ok || { say "4c) 3MF mesh gate self-test (controls fail)" FAIL; cat "$T/c3.log"; fail=1; }
grep -q "^3MF ok print.3mf" "$T/run1.log" && say "4d) package stage runs the 3MF gate" ok || { say "4d) package stage runs the 3MF gate" FAIL; fail=1; }
"$PY" -I "$HERE/test_studio_slice.py" > "$T/ss.log" 2>&1 && say "4e) Studio CLI slice gate self-test ($(tail -1 "$T/ss.log" | sed 's/.*: //'))" ok || { say "4e) Studio CLI slice gate self-test (controls fail)" FAIL; cat "$T/ss.log"; fail=1; }
grep -q "^Studio slice ok print.3mf\|^SKIP print.3mf" "$T/run1.log" && say "4f) package stage runs the Studio slice gate" ok || { say "4f) package stage runs the Studio slice gate" FAIL; grep -i "studio\|skip" "$T/run1.log"; fail=1; }
# 4g) an unchanged print file is skipped, and a changed one is not (Dec 22; positive control: one byte added to the 3MF)
f3="$(ls "$P"/exports/*/print.3mf | head -1)"
PACK_CACHE="$T/pc" "$T/tools/pipeline.sh" "$P" package > /dev/null 2>&1; PACK_CACHE="$T/pc" "$T/tools/pipeline.sh" "$P" package > "$T/run_skip.log" 2>&1
printf x >> "$f3"; PACK_CACHE="$T/pc" "$T/tools/pipeline.sh" "$P" package > "$T/run_tamper.log" 2>&1
grep -q "print: unchanged" "$T/run_skip.log" && grep -q "^3MF ok print.3mf" "$T/run_tamper.log" && ! grep -q "print: unchanged" "$T/run_tamper.log" \
  && say "4g) package skips unchanged files, rewrites a changed one" ok || { say "4g) package skips unchanged files, rewrites a changed one" FAIL; tail -5 "$T/run_skip.log" "$T/run_tamper.log"; fail=1; }
"$PY" -I "$HERE/test_printlib.py" > "$T/pl.log" 2>&1 && say "4h) printlib, verify_lib, thin_wall_scan, diff3mf self-test" ok || { say "4h) printlib, verify_lib, thin_wall_scan, diff3mf self-test" FAIL; tail -25 "$T/pl.log"; fail=1; }

# 5) printer swap (Dec 20).  The template has two small parts; an AUTOPACK line is added so both package paths run.
printf '\nAUTOPACK="nest|3.5|3|2|part_a part_b"\n' >> "$P/build.conf"
p2s_area() { "$PY" - "$1" <<'PY'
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
if "$PY" -I "$HERE/studio_warnings.py" "$T/sw_ok.txt" > /dev/null && ! "$PY" -I "$HERE/studio_warnings.py" "$T/sw_open.txt" > /dev/null; then
  say "6) studio_warnings: open line fails, fixed line passes" ok; else say "6) studio_warnings: open line fails, fixed line passes" FAIL; fail=1; fi

# 7) big-part warning (AGENTS.md design rule 9): a 280 mm square fills the A2L bed, a 200 x 60 quarter-ring-sized part does not
printf 'cube([200, 60, 3]);\n' > "$T/small.scad"; "$T/tools/scad.sh" -o "$T/small.stl" "$T/small.scad" > /dev/null 2>&1
big=$("$PY" -I "$HERE/stlcheck.py" --bed 330x320 --big 0.4 "$P/exports/default/wide.stl" "$T/small.stl")
okd=$("$PY" -I "$HERE/stlcheck.py" --bed 330x320 --big 0.4 --big-ok wide "$P/exports/default/wide.stl")
if echo "$big" | grep -q "^wide.stl .*WARN big part" && ! echo "$big" | grep -q "^small.stl .*WARN big part" && ! echo "$okd" | grep -q "WARN big part"; then
  say "7) big part: 280 mm square warned, 200x60 not, BIG_PARTS_OK" ok; else say "7) big part: 280 mm square warned, 200x60 not, BIG_PARTS_OK" FAIL; echo "$big"; fail=1; fi

# 8) open build package
NODE_BIN="$("$HERE/node.sh" 2>/dev/null || true)"
bp="$P/exports/default/print.buildpack.zip"
if [ -z "$NODE_BIN" ]; then say "8) build package: validates, controls fail" "FAIL (node not found: tools/node.sh)"; fail=1
else
  "$PY" - "$bp" "$T/corrupt.zip" <<'PY'
import sys, zipfile
b = bytearray(open(sys.argv[1], "rb").read()); zi = zipfile.ZipFile(sys.argv[1]).getinfo("model.json")
b[zi.header_offset + 30 + len("model.json") + 2] ^= 0xFF; open(sys.argv[2], "wb").write(b)
PY
  v1=$("$NODE_BIN" "$T/tools/buildpack/validate.mjs" "$bp" 2>&1); r1=$?
  "$NODE_BIN" "$T/tools/buildpack/validate.mjs" "$T/corrupt.zip" > /dev/null 2>&1; r2=$?
  BUILDPACK_NO_NODE=1 "$PY" "$T/tools/export_buildpack.py" "$P" --mode default --names print --out "$T/nonode" > /dev/null 2>&1; r3=$?
  printf 'BUILDPACK_RELEASE="print"\n' >> "$P/build.conf"
  BUILDPACK_NO_NODE=1 "$PY" "$T/tools/export_buildpack.py" "$P" --mode default --names print --out "$T/nonode" > /dev/null 2>&1; r4=$?
  v2=$("$NODE_BIN" "$T/tools/buildpack/validate.mjs" "$T/corrupt.zip" 2>&1)   # the control must fail for the right reason, not by silence
  echo "$v1" | grep -q '^VALID ' || r1=9; echo "$v2" | grep -qE '^ERROR (ZIP_CRC|ZIP_DEFLATE|PKG_HASH) model.json' || r2=0
  if [ $r1 -eq 0 ] && grep -q '^VALID' "$P/exports/default/print.buildpack.status" && [ $r2 -ne 0 ] && [ $r3 -eq 0 ] \
     && grep -q '^UNVALIDATED' "$T/nonode/print.buildpack.status" && [ $r4 -ne 0 ]; then say "8) build package: validates, controls fail" ok
  else say "8) build package: validates, controls fail" "FAIL (valid=$r1 corrupt=$r2 nonode=$r3 release=$r4)"; echo "$v1" | tail -5; fail=1; fi
  if "$NODE_BIN" --test "$T/tools/buildpack/test/buildpack.test.mjs" "$T/tools/buildpack/test/import.test.mjs" "$T/tools/buildpack/test/models.test.mjs" "$T/tools/buildpack/test/mesh.test.mjs" > "$T/bp.log" 2>&1; then say "8b) build package format tests" ok
  else say "8b) build package format tests" FAIL; grep -E "^not ok|error:" "$T/bp.log" | head -10; fail=1; fi
fi

[ $fail -eq 0 ] && echo "SELFTEST PASSED" || echo "SELFTEST FAILED"
exit $fail

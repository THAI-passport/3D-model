#!/bin/bash
# Project checks for `tools/pipeline.sh projects/fresnel-300mm-bezel verify`.
# 1) locked-state interference, both modes (every test must print EMPTY or |vol| < 1)
# 2) positive control: a negative fit clearance must make front∩rear NON-empty
# 3) trunnion bracket slide-on path (changed in Dec 2026 by the M8 nut trap)
# 4) tabletop stand: tilt sweep, table clearance, stand parts vs each other, tipping and friction-lock margins (+ positive controls)
# 5) plate packer self-test: a normal pack plus two positive controls (forced overlap, forced margin violation)
# 6) support-scan self-test (known ok / bridge / cantilever / island shapes, incl. the de63458 bracket-pocket bug)
# 7) print-time model vs the owner's Bambu Studio slice (verify/studio_slices.txt): worst plate within 15 % after calibration
# 8) skid slot walls across layers with PRINT_PROFILE's wall count: margin >= 2.0 (+ 1-wall positive control)
# 9) lens cover latches: seated cover vs lens / rear ring / brackets / bezel OD (ribs off) EMPTY, nose control non-empty,
#    and the hold calc at 15 m/s wind (cover_latch_check.py, + thin-pad positive control)
# 10) rear cover (a 2nd lens_cover turned over on the back face, Dec 18): vs front ring / lens / brackets / front cover /
#    rail + collar / rear ring (ribs off) EMPTY; controls: nose play -0.5 and the cover turned 45 deg onto the brackets
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; fail=0
for m in toolless_twist_lock minimal_screw_hybrid; do
  "$HERE/run_interference.sh" $m 0 ff lens_front lens_rear cclr_rear cclr_front b0f b0r b90f b90r b180f b180r b270f b270r cone_b bb | tee -a /tmp/fresnel_verify.txt
  for d in 1 8 16 25; do DD=$d "$HERE/run_interference.sh" $m 0 slide_r0; done | tee -a /tmp/fresnel_verify.txt
  "$HERE/run_interference.sh" $m 0 cover_lens cover_b cover_rear cover_nose | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D cover_bump_h=0" TAG=_noribs "$HERE/run_interference.sh" $m 0 cover_front | tee -a /tmp/fresnel_verify.txt
  "$HERE/run_interference.sh" $m 0 rcover_front rcover_lens rcover_b rcover_cover rcover_rail rcover_nose | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D cover_bump_h=0" TAG=_noribs "$HERE/run_interference.sh" $m 0 rcover_rear | tee -a /tmp/fresnel_verify.txt
done
EXTRA="-D fit_clearance=-0.5" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 ff | tee -a /tmp/fresnel_verify.txt
EXTRA="-D cover_latch_play=-0.5" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 cover_nose | tee -a /tmp/fresnel_verify.txt
EXTRA="-D cover_latch_play=-0.5" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 rcover_nose | tee -a /tmp/fresnel_verify.txt
EXTRA="-D rr=45" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 rcover_b | tee -a /tmp/fresnel_verify.txt
grep -v CONTROL /tmp/fresnel_verify.txt | awk '/vol=/{v=$NF; sub("vol=","",v); if (v+0 > 1 || v+0 < -1) {print "OVERLAP:", $0; bad=1}} END{exit bad}' || fail=1
grep CONTROL /tmp/fresnel_verify.txt | awk '{v=$NF; sub("vol=","",v)} !/vol=/ || v+0 <= 1 {print "POSITIVE CONTROL FAILED (overlap not detected):", $0; bad=1} END{exit bad}' || fail=1
rm -f /tmp/fresnel_verify.txt
python3 -I "$HERE/stand_check.py" --control || fail=1
python3 -I "$HERE/layer_strength.py" --control || fail=1
python3 -I "$HERE/cover_latch_check.py" --control || fail=1
python3 -I "$HERE/../../../tools/test_pack_parts.py" || fail=1
python3 -I "$HERE/../../../tools/test_overhang_scan.py" || fail=1
python3 -I "$HERE/../../../tools/time_calib.py" "$HERE/studio_slices.txt" || fail=1
[ $fail -eq 0 ] && echo "ALL PROJECT CHECKS PASSED" || echo "PROJECT CHECKS FAILED"
exit $fail

#!/bin/bash
# Project checks for `tools/pipeline.sh projects/fresnel-300mm-bezel verify`.
# 1) locked-state interference, both modes (every test must print EMPTY or |vol| < 1)
# 2) positive control: a negative fit clearance must make front∩rear NON-empty
# 3) trunnion bracket slide-on path (changed in Dec 2026 by the M8 nut trap)
# 4) tabletop stand: tilt sweep, table clearance, stand parts vs each other, tipping and friction-lock margins (+ positive controls)
# 5) plate packer self-test: a normal pack plus two positive controls (forced overlap, forced margin violation)
# 6) support-scan self-test (known ok / bridge / cantilever / island shapes, incl. the de63458 bracket-pocket bug)
# 7) print-time model vs the owner's Bambu Studio slices (verify/studio_slices.txt), one calibration per printer: worst plate within 15 %
#    and each printer's TIME_CALIB within 0.05 of its fit; and verify/studio_warnings.txt: no warning the owner reported is still open
# 8) skid slot walls across layers with PRINT_PROFILE's wall count: margin >= 2.0 (+ 1-wall positive control)
# 9) lens cover latches: seated cover vs lens / rear ring / brackets / bezel OD (ribs off) EMPTY, nose control non-empty,
#    and the hold calc at 15 m/s wind (cover_latch_check.py, + thin-pad positive control)
# 10) rear cover (a 2nd lens_cover turned over on the back face, Dec 18): vs front ring / lens / brackets / front cover /
#    rail + collar / rear ring (ribs off) EMPTY; controls: nose play -0.5 and the cover turned 45 deg onto the brackets
# 11) Dec 19 fit kit: ring screw keep-outs vs every feature cut in either ring, heads vs brackets / covers / rail, screw tip in
#    its pilot (ring_screws = true), drill jig vs both rings, lens springs (both sizes) vs rings / covers / a lens just short of
#    contact; controls: screw angle into a tunnel / clip, screw 4 mm deeper, jig into the rail end, a lens that compresses the
#    springs, springs pushed into the wall; and the spring / screw hand calc (lens_spring_check.py, + 20 mm wave control)
set -uo pipefail
# 12) v3 (Dec 20, docs/TODO_ONE_PLATE_BEZEL_V3.md): quarters are one part turned 90 deg, seam keys in their pockets, v3 springs in their slots,
#    printed pivot (puck in its socket, knob thread vs stud, keyed washer), v3 ties + wedges in the printed skid, twist sweep, trunnion slide,
#    covers and ring screws on the v3 rings; a positive control for each new check. Tests 1-11 run on v2 (GEN=2): the rings already printed.
# Any render that stops on an assert is reported as RENDER FAILED and fails the run (an aborted render writes no file and used to read as EMPTY).
HERE="$(cd "$(dirname "$0")" && pwd)"; fail=0
export GEN=2
for m in toolless_twist_lock minimal_screw_hybrid; do
  "$HERE/run_interference.sh" $m 0 ff lens_front lens_rear cclr_rear cclr_front b0f b0r b90f b90r b180f b180r b270f b270r cone_b bb | tee -a /tmp/fresnel_verify.txt
  for d in 1 8 16 25; do DD=$d "$HERE/run_interference.sh" $m 0 slide_r0; done | tee -a /tmp/fresnel_verify.txt
  "$HERE/run_interference.sh" $m 0 cover_lens cover_b cover_rear cover_nose | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D cover_bump_h=0" TAG=_noribs "$HERE/run_interference.sh" $m 0 cover_front | tee -a /tmp/fresnel_verify.txt
  "$HERE/run_interference.sh" $m 0 rcover_front rcover_lens rcover_b rcover_cover rcover_rail rcover_nose | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D cover_bump_h=0" TAG=_noribs "$HERE/run_interference.sh" $m 0 rcover_rear | tee -a /tmp/fresnel_verify.txt
  "$HERE/run_interference.sh" $m 0 rscrew_rear rscrew_front rscrew_head jig_rear jig_front spr_front spr_rear spr_covers spr_lens | tee -a /tmp/fresnel_verify.txt
  EXTRA='-D spring_set="l"' TAG=_L "$HERE/run_interference.sh" $m 0 spr_front spr_rear spr_covers spr_lens | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D ring_screws=true" TAG=_holes "$HERE/run_interference.sh" $m 0 rscrew_core rscrew_shank rscrew_head | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D ring_screw_phase=20" TAG=_CONTROL "$HERE/run_interference.sh" $m 0 rscrew_rear | tee -a /tmp/fresnel_verify.txt
done
EXTRA="-D ring_screws=true -D core_dz=4" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 rscrew_core | tee -a /tmp/fresnel_verify.txt
EXTRA="-D jig_stop_gap=-0.5" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 jig_rear | tee -a /tmp/fresnel_verify.txt
EXTRA="-D lens_r_add=0.3" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 spr_lens | tee -a /tmp/fresnel_verify.txt
EXTRA='-D lens_r_add=0.3 -D spring_set="l"' TAG=_CONTROL_L "$HERE/run_interference.sh" toolless_twist_lock 0 spr_lens | tee -a /tmp/fresnel_verify.txt
EXTRA="-D spring_wall_gap=-0.4" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 spr_front | tee -a /tmp/fresnel_verify.txt
EXTRA="-D fit_clearance=-0.5" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 ff | tee -a /tmp/fresnel_verify.txt
EXTRA="-D cover_latch_play=-0.5" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 cover_nose | tee -a /tmp/fresnel_verify.txt
EXTRA="-D cover_latch_play=-0.5" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 rcover_nose | tee -a /tmp/fresnel_verify.txt
EXTRA="-D rr=45" TAG=_CONTROL "$HERE/run_interference.sh" toolless_twist_lock 0 rcover_b | tee -a /tmp/fresnel_verify.txt
export GEN=3
R="$HERE/run_interference.sh"; A=toolless_twist_lock
for m in toolless_twist_lock minimal_screw_hybrid; do
  $R $m 0 ff lens_front lens_rear cclr_rear cclr_front b0f b0r b90f b90r b180f b180r b270f b270r cone_b bb | tee -a /tmp/fresnel_verify.txt
  $R $m 0 qsym_front qsym_rear keys_front keys_rear keys_other spr3_front spr3_rear spr3_covers spr3_lens | tee -a /tmp/fresnel_verify.txt
  $R $m 0 pivot_trun pivot_thread pivot_washer pivot_bezel tie3_skid tie3_wedge tie4_skid tie4_key | tee -a /tmp/fresnel_verify.txt
  $R $m 0 keys4_other spr4_rear spr4_covers spr4_lens pin_other ring_other ring_lens | tee -a /tmp/fresnel_verify.txt
  # press fits: seam-key crush ribs, spring ribs, pin hex corners, spring-ring tab ribs. Intended overlap, so tagged _PRESS: each must
  # be non-empty and at most 25 mm3 (checked below); the same tests with the ribs / corners off must be EMPTY (the _body line).
  TAG=_PRESS $R $m 0 keys4_front keys4_rear spr4_front pin_rings ring_front | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D seam4_ribs=false -D spring4_ribs=false -D pin_hex_int=0.001" TAG=_body $R $m 0 keys4_front keys4_rear spr4_front pin_rings ring_front | tee -a /tmp/fresnel_verify.txt   # bodies alone: EMPTY / 0.0
  TAG=_CONTROL $R $m 0.05 pin_block | tee -a /tmp/fresnel_verify.txt   # must be NON-empty: the pins stop the ring turning back
  for d in 1 8 16 25; do DD=$d $R $m 0 slide_r0; done | tee -a /tmp/fresnel_verify.txt
  $R $m 0 cover_lens cover_b cover_rear cover_nose rcover_front rcover_lens rcover_b rcover_cover rcover_rail rcover_nose | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D cover_bump_h=0" TAG=_noribs $R $m 0 cover_front rcover_rear | tee -a /tmp/fresnel_verify.txt
  EXTRA="-D screw_holes_off=true" TAG=_noholes $R $m 0 rscrew_rear rscrew_front | tee -a /tmp/fresnel_verify.txt
  $R $m 0 rscrew_head rscrew_core rscrew_shank | tee -a /tmp/fresnel_verify.txt
done
for tw in 0.25 0.5 0.75 1; do $R $A $tw ff; done | tee -a /tmp/fresnel_verify.txt      # v3 has no detent arms: EMPTY all the way
EXTRA="-D key_clear=-0.3" TAG=_CONTROL $R $A 0 keys_front keys_rear | tee -a /tmp/fresnel_verify.txt
EXTRA="-D spring_ring=false -D spring3_slot_clear=-0.3" TAG=_CONTROL $R $A 0 spr3_front | tee -a /tmp/fresnel_verify.txt
EXTRA="-D lens_r_add=0.3" TAG=_CONTROL $R $A 0 spr3_lens | tee -a /tmp/fresnel_verify.txt
EXTRA="-D pivot_thread_clear=-0.2" TAG=_CONTROL $R $A 0 pivot_thread | tee -a /tmp/fresnel_verify.txt
EXTRA="-D washer_key_clear=-0.3" TAG=_CONTROL $R $A 0 pivot_washer | tee -a /tmp/fresnel_verify.txt
EXTRA="-D puck_clear=-0.3" TAG=_CONTROL $R $A 0 pivot_trun | tee -a /tmp/fresnel_verify.txt
EXTRA="-D tie3_relief=-0.3 -D tie3_back_relief=0.6 -D tie_wedge_t0=0.2" TAG=_CONTROL $R $A 0 tie3_skid | tee -a /tmp/fresnel_verify.txt
EXTRA="-D tie_wedge_dz=-3" TAG=_CONTROL $R $A 0 tie3_wedge | tee -a /tmp/fresnel_verify.txt
EXTRA="-D tie4_draw_dx=0.3" TAG=_CONTROL $R $A 0 tie4_skid | tee -a /tmp/fresnel_verify.txt
EXTRA="-D tie4_key_dz=-1" TAG=_CONTROL $R $A 0 tie4_key | tee -a /tmp/fresnel_verify.txt
EXTRA="-D fit_clearance=-0.5" TAG=_CONTROL $R $A 0 ff | tee -a /tmp/fresnel_verify.txt
EXTRA="-D n_lugs=6" TAG=_CONTROL $R $A 0 qsym_front | tee -a /tmp/fresnel_verify.txt
EXTRA="-D cover_bump_h=0 -D cover_clear=-0.3" TAG=_CONTROL $R $A 0 cover_front | tee -a /tmp/fresnel_verify.txt
# lens cover lock v2 (Dec 22, 4 latches per cover, front and rear latches share each bracket gap): turning the rear cover 18 deg puts
# its latches onto the front cover's (must go non-empty); the 1.6 mm catch 0.5 mm too low must hit the v3 skirt / front face.
EXTRA="-D rr=-18" TAG=_CONTROL $R $A 0 rcover_cover | tee -a /tmp/fresnel_verify.txt
EXTRA="-D cover_latch_play=-0.5" TAG=_CONTROL $R $A 0 cover_nose rcover_nose | tee -a /tmp/fresnel_verify.txt
unset GEN
grep "RENDER FAILED" /tmp/fresnel_verify.txt && fail=1
grep PRESS /tmp/fresnel_verify.txt | awk -v max=25 '{v=$NF; sub("vol=","",v)} !/vol=/ || v+0 <= 1 || v+0 > max {print "PRESS FIT OUT OF RANGE (want 1 .. " max " mm3):", $0; bad=1} END{exit bad}' || fail=1
grep -v 'CONTROL\|PRESS' /tmp/fresnel_verify.txt | awk '/vol=/{v=$NF; sub("vol=","",v); if (v+0 > 1 || v+0 < -1) {print "OVERLAP:", $0; bad=1}} END{exit bad}' || fail=1
grep CONTROL /tmp/fresnel_verify.txt | awk '{v=$NF; sub("vol=","",v)} !/vol=/ || v+0 <= 1 {print "POSITIVE CONTROL FAILED (overlap not detected):", $0; bad=1} END{exit bad}' || fail=1
rm -f /tmp/fresnel_verify.txt
python3 -I "$HERE/stand_check.py" --control || fail=1
python3 -I "$HERE/layer_strength.py" --control || fail=1
python3 -I "$HERE/cover_latch_check.py" --control || fail=1
python3 -I "$HERE/lens_spring_check.py" --control || fail=1
python3 -I "$HERE/../../../tools/test_pack_parts.py" || fail=1
python3 -I "$HERE/../../../tools/test_overhang_scan.py" || fail=1
python3 -I "$HERE/../../../tools/time_calib.py" "$HERE/studio_slices.txt" || fail=1
python3 -I "$HERE/../../../tools/studio_warnings.py" "$HERE/studio_warnings.txt" || fail=1
[ $fail -eq 0 ] && echo "ALL PROJECT CHECKS PASSED" || echo "PROJECT CHECKS FAILED"
exit $fail

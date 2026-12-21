#!/bin/bash
# Boolean interference checks on the assembled model (volume of A∩B in mm3; EMPTY = no overlap).
# usage: [GEN=2|3] [DD=deg] [EXTRA="-D k=v"] [TAG=_x] run_interference.sh <mode> <twist 0..1> <test> [test ...]
#        GEN = bezel generation (default 3 = v3 quarters; 2 = the v2 halves the owner printed: the Dec 19 fit-kit tests need GEN=2)
# tests: ff lens_front lens_rear cclr_rear cclr_front b{0,90,180,270}{f,r} bb cone_b ffin slide_{r,f}{0,90,270} cover_front cover_lens cover_b cover_rear cover_slide cover_nose rcover_{front,rear,lens,b,cover,rail,nose,slide} (ZZ=mm; rcover_* also -D rr=deg)
#        rscrew_{rear,front,head,core,shank} jig_{rear,front,align} spr_{front,rear,covers,lens} (Dec 19; -D spring_set=\"l\" -D ring_screws=true)
#        keys4_{front,rear,other} spr4_{front,rear,covers,lens} pin_{rings,other,block} ring_{front,other,lens} (Dec 21 bezel fix: ribs and hex corners overlap on purpose, see interference.scad)
# Expected for a healthy design: every test EMPTY/0, EXCEPT intentional snap interference
#   (detent bumps/hooks: ff at twist 0.1..1, slide_f* while the leg bump rides the front OD).
HERE="$(cd "$(dirname "$0")" && pwd)"; OS="$HERE/../../../tools/scad.sh"   # finds OpenSCAD, adds --backend=manifold when supported
OUT="${OUT:-${TMPDIR:-/tmp}/fresnel_interf}"; mkdir -p "$OUT"
m=$1; tw=$2; shift 2; dd=${DD:-0}
for t in "$@"; do
 ( f=$OUT/i${GEN}_${m}_${tw}_${dd}_${t}$TAG
   rm -f $f.stl; $OS -o $f.stl -D 'render_part="none"' -D "fastener_mode=\"$m\"" -D "t=\"$t\"" -D "tw=$tw" -D "dd=$dd" -D "zz=${ZZ:-0}" ${GEN:+-D bezel_gen_default=$GEN} $EXTRA "$HERE/interference.scad" > $f.log 2>&1
   # OpenSCAD snapshots from 2026.12 print "ERROR: Current top level object is empty." for an empty result (older ones: a WARNING).
   # That line IS the EMPTY answer, not a failed render: drop it before looking for real errors (Dec 21: every EMPTY read as FAILED).
   if grep -v "Current top level object is empty" $f.log | grep -q "ERROR:\|Assertion"; then v="RENDER FAILED (assert or error, see $f.log): NOT a result"
   elif [ -s $f.stl ]; then v=$(python3 "$HERE/../../../tools/stlcheck.py" $f.stl | grep -o 'vol=[^m]*'); else v="EMPTY (0)"; fi
   echo "${GEN:+v$GEN }$m tw=$tw dd=$dd${ZZ:+ zz=$ZZ} $t$TAG -> $v" ) &
done; wait

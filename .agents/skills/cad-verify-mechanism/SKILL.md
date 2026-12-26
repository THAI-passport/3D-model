---
name: cad-verify-mechanism
description: >-
  Write and run fast in-process CAD verification checks (clearances, press fits, all-pairs,
  kinematic sweeps, loose drives, functional physics/friction simulation, and strength calcs)
  with positive controls using tools/verify_lib.py. Use whenever verifying a mechanical assembly
  or adding checks in projects/<p>/verify/.
---

# Mechanical & Functional Verification (`verify/check.py`)

Checks only prove what they test. Every lesson here comes from CAD-verified assemblies that still failed in the hand or failed to work until the right check was added.

## Core Rules
1. **Verify the exported STLs (what gets printed)**, not a separate copy, and always run `s.check_fresh(...)` so stale STLs can never pass after a SCAD edit.
2. **Every gate needs a positive control that MUST fail** (`control=True`). `Suite.finish()` fails automatically if zero controls ran.
3. **Never leave a gate broken by intended overlaps**: use `check_press_fit()` (`_PRESS` overlap in `0.1..25 mm3` AND body-only `< 0.05 mm3`).
4. **Test everything vs everything**: call `s.check_all_pairs(named_solids, allowed=...)`. Moving a latch or boss to a new angle hits parts the old angle never met.
5. **Simulate the function, not only the fit** (Dec 26 `spin-battle` lesson):
   - A mechanism that clears in CAD can still brake itself, peel off, or jam in use.
   - For any moving, latching, or load-bearing mechanism, check **how it moves, how it releases, and what pushes on it**:
     - List every surface still touching after release (`s.check_contacts(...)`).
     - Check friction torque vs inertia (light parts stop fast!).
     - Check snap release / torsion (`snap_force`, `snap_torsion_ok`, `L/t <= 12`), not just straight-pull wind load.
     - Check XY vs Z layer strength separately (PETG ~45 MPa XY, ~20 MPa Z, ~12 MPa shear across layers; count only actual printed perimeters).
     - Test mass balance / tipping (`mass_props()`).
6. **Derive pass limits from physics, never by feel**: a "20 deg play" limit passed a 19 deg slipping hex. State why the limit has its value.

## Using `tools/verify_lib.py`
Template pattern for `projects/<p>/verify/check.py`:
```python
import os, sys, numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from verify_lib import Suite, parse_kv, render, solid, overlap, mass_props

s = Suite(touch=0.05)
log = s.check_fresh(PROJ, SCAD, 'main_part', mode='default')
K = parse_kv(log)
parts = s.load_exports(PROJ, ['main_part', 'lid', 'pin'], mode='default')

# 1. All-pairs check in assembled pose
s.check_all_pairs({'body': parts['main_part'], 'lid': lid_asm}, allowed=[('body', 'lid')])

# 2. Press-fit twin (ribs on vs ribs off)
render(SCAD, s.tmpdir + '/lid0.stl', 'render_part="lid"', 'ribs_on=false')
s.check_press_fit(lid_asm, place_lid(solid(s.tmpdir + '/lid0.stl')), parts['main_part'], 'lid pegs')

# 3. Kinematic sweep at BOTH ends of side play + positive control
s.check_sweep(np.linspace(0, stroke, 40), lambda d: moving_at(d), [body, lid], 'motion sweep')
s.check_overlap(moving_at(stroke / 2, dy=play + 0.3), body, 'past side play overlaps', control=True)

# 4. Loose drive play angle & bite volume (cross / square)
s.check_drive(driver, lambda g: socket.rotate([0, 0, g]), 'drive cross', max_play_deg=10, bite_deg=15, min_bite=1.5)

# 5. Post-release contacts (must be zero unintended rubbing surfaces)
s.check_contacts(released_part, {'body': body, 'lid': lid}, name='released clearance')

s.finish('project checks')
```

## Shell Safety in `verify/run_all.sh`
- Use `PY="$("$TOOLS/python.sh")"` so the repo venv is always found.
- **Never** write `echo "$(basename $t) exit $?"` — command substitution resets `$?` to 0! Always capture `rc=$?` on its own line immediately after the command.
- Always include a control on numerical simulations too (e.g. lossless energy drift < 2%, half timestep gives the same answer, broken parameter fails).

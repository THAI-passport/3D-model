#!/usr/bin/env python3
"""Project verification checks for NAME, using tools/verify_lib.py (manifold3d, in-process).
Checks run on the exported STLs (what gets printed), guard against stale exports, and include positive controls.
Replace the example bracket+cap checks with your real assembly checks, motion sweeps, press fits, and hand calcs."""
import os, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
ROOT = os.path.dirname(os.path.dirname(PROJ))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from verify_lib import Suite, parse_kv, render, solid

SCAD = os.path.join(PROJ, 'src', 'NAME.scad')
s = Suite(touch=0.05)

# 1) Guard against stale exports/ and read KV dimensions from the SCAD
log = s.check_fresh(PROJ, SCAD, 'part_a', mode='default')
K = parse_kv(log)
parts = s.load_exports(PROJ, ['part_a', 'part_b'], mode='default')

# 2) Place cap in assembled pose (matches full_assembly() in src/NAME.scad: flipped upside down over the arm top)
def place_cap(cap_solid, dz=0.0):
    # mirror([0,0,1]) translate([0,0,-cap_h]) turns z -> cap_h - z, i.e. rotate 180 deg around X then translate Y by cap_y_size and Z by cap_h
    cy = K['arm_t'] + 2 * (K['cap_clear'] + K['cap_wall'])
    return cap_solid.rotate([180, 0, 0]).translate([
        -K['cap_clear'] - K['cap_wall'],
        K['base_d'] - K['arm_t'] - K['cap_clear'] - K['cap_wall'] + cy,
        K['arm_h'] + K['cap_wall'] + dz,
    ])

bracket = parts['part_a']
cap_asm = place_cap(parts['part_b'])

# 3) Assembled fit + slide-on sweep + all-pairs check
s.check_all_pairs({'bracket': bracket, 'cap': cap_asm}, name='assembled fit')
s.check_sweep(np.linspace(0.0, K['cap_h'], 9), lambda dz: place_cap(parts['part_b'], float(dz)),
              bracket, name='cap slide-on path')

# 4) Positive controls: pushing cap 1 mm past its stop AND shrinking clearance below 0 must both overlap
s.check_overlap(place_cap(parts['part_b'], dz=-1.0), bracket, name='cap past top stop overlaps', min_vol=5.0, control=True)
tight_stl = os.path.join(s.tmpdir, 'cap_tight.stl')
render(SCAD, tight_stl, 'render_part="part_b"', 'variant="default"', 'cap_clear=-0.4')
cy_t = K['arm_t'] + 2 * (-0.4 + K['cap_wall'])
cap_tight = solid(tight_stl).rotate([180, 0, 0]).translate([
    0.4 - K['cap_wall'], K['base_d'] - K['arm_t'] + 0.4 - K['cap_wall'] + cy_t, K['arm_h'] + K['cap_wall']
])
s.check_overlap(cap_tight, bracket, name='negative cap_clear overlaps', min_vol=5.0, control=True)

s.finish('NAME checks')

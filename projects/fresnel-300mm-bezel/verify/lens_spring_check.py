#!/usr/bin/env python3
"""Hand calc for the Dec 19 fit kit (docs/TODO_RING_LOCK_AND_LENS_FIT.md): lens wave springs and the 4 ring screws.

Lens springs (6 wave strips round the lens edge, numbers from section 7 at the top of the .scad):
  each inner peak is the middle of a strip span of one wavelength between two outer peaks on the pocket wall, so it is taken as
  a simply supported beam loaded at mid span:  k = 48 E I / lambda^3,  I = h t^3 / 12.
  bending strain when the lens pushes a peak out by c: the wave's half-amplitude falls by c/2, curvature by (c/2)(2 pi/lambda)^2,
  strain = (t/2) * that.  Gate: <= 2.0 % at c_max (PETG, held for months in a warm frame: kept well under the ~4 % yield).
  sag: in any orientation the lens weight is carried by the springs' stiffness across one diameter (sum k cos^2 = n k / 2);
  gate: sag < c_min, so no spring ever lets go of the lens (no rattle) whichever way the bezel points.
  hold: friction of all contacts (mu 0.3) against the lens weight along its axis, gate >= 1.5x.
Ring screws: M3 cutting its own thread in a 2.5 mm PETG pilot; pull-out ~ thread shear area (pi x 2.5 x engagement x 0.5) x 25 MPa.
v3 springs (Dec 19, section 8B: softer, retained by end tabs, 45 deg lead-in): same beam model; gates strain <= 2 % and sag < c_min. The
axial-friction hold is shown but not gated for v3: the owner found the v2 springs too stiff, and the lens is held front to back by the
pocket anyway (0.35 mm play). Also: the push needed to press the lens past the lead-ins (all contacts at mid band, 45 deg ramp, mu 0.3).
All strengths are generic PETG assumptions, not measured.  --control re-runs with a 20 mm wavelength and must FAIL the strain gate.
usage: lens_spring_check.py [--control]
"""
import math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
E, MU, STRAIN_GATE, HOLD_GATE, TAU = 2000.0, 0.3, 0.020, 1.5, 25.0

def scad_params(names):
    code = open(os.path.join(PROJ, 'src', 'fresnel_300mm_mount_v2.scad')).read()
    out = {}
    for n in names:
        m = re.search(r'^%s\s*=\s*([-0-9.]+)\s*;' % n, code, re.M)
        if not m: sys.exit('lens_spring_check: no numeric %s at the top of the .scad' % n)
        out[n] = float(m.group(1))
    return out

def check(p, od, lam, label):
    R_pocket = p['lens_od'] / 2 + p['radial_clearance']
    t, h, n_spr, waves = p['spring_t'], p['spring_h'], int(p['spring_n']), int(p['spring_waves'])
    spr_out = R_pocket - p['spring_wall_gap']
    spr_in = od / 2 - p['spring_preload']
    a = (spr_out - spr_in - t) / 2
    c_max = min(p['spring_c_max'], 2 * a); c_min = p['spring_c_min']
    k = 48 * E * (h * t ** 3 / 12) / lam ** 3
    n = n_spr * waves                                   # lens contacts
    strain = lambda c: (t / 2) * (c / 2) * (2 * math.pi / lam) ** 2
    W = p['mass_lens_g'] / 1000 * 9.81
    sag = W / (n * k / 2)
    od_lo, od_hi = 2 * (spr_in + c_min), 2 * (spr_in + c_max)
    hold_lo = MU * n * k * c_min / W
    print('%s: set for lens OD %.1f -> fits %.1f .. %.1f mm | %d contacts, k %.2f N/mm each' % (label, od, od_lo, od_hi, n, k))
    for c in (c_min, (c_min + c_max) / 2, c_max):
        print('   lens OD %.1f: push %.2f mm, %.2f N per contact, strain %.2f %%' % (2 * (spr_in + c), c, k * c, 100 * strain(c)))
    print('   sag under the lens weight (%.0f g) %.2f mm (must stay < %.2f); axial hold at the loosest fit %.1fx (gate %.1f)'
          % (p['mass_lens_g'], sag, c_min, hold_lo, HOLD_GATE))
    return strain(c_max) <= STRAIN_GATE and sag < c_min and hold_lo >= HOLD_GATE

def check3(p, t, label, gate=True):
    R_pocket = p['lens_od'] / 2 + p['radial_clearance']
    h, lam, n_spr, waves = p['spring3_h'], p['spring3_lambda'], int(p['spring3_n']), int(p['spring3_waves'])
    spr_out = R_pocket - p['spring3_wall_gap']
    spr_in = p['lens_od'] / 2 - p['rim_contact_width'] - p['land3_extra'] + p['spring3_in_gap']
    a = (spr_out - spr_in - t) / 2
    c_min, c_max = p['spring3_c_min'], min(p['spring3_c_max'], 2 * a)
    k = 48 * E * (h * t ** 3 / 12) / lam ** 3
    n = n_spr * waves
    strain = lambda c: (t / 2) * (c / 2) * (2 * math.pi / lam) ** 2
    W = p['mass_lens_g'] / 1000 * 9.81
    sag = W / (n * k / 2)
    cm = (c_min + c_max) / 2
    push = n * k * cm * (1 + MU) / (1 - MU)
    print('%s (t %.2f): fits lens OD %.1f .. %.1f mm | %d contacts, k %.2f N/mm each (v2 springs: 1.05)' % (label, t, 2 * (spr_in + c_min), 2 * (spr_in + c_max), n, k))
    for c in (c_min, cm, c_max):
        print('   lens OD %.1f: push %.2f mm, %.2f N per contact, strain %.2f %%' % (2 * (spr_in + c), c, k * c, 100 * strain(c)))
    print('   sag under the lens weight %.2f mm (must stay < %.2f); axial friction hold %.1fx (not gated); press-in force ~%.0f N'
          % (sag, c_min, MU * n * k * c_min / W, push))
    return (strain(c_max) <= STRAIN_GATE and sag < c_min) if gate else True

def main():
    p = scad_params(['lens_od', 'radial_clearance', 'spring_t', 'spring_h', 'spring_lambda', 'spring_waves', 'spring_n', 'spring_preload',
                     'spring_wall_gap', 'spring_c_min', 'spring_c_max', 'lens_spring_od_s', 'lens_spring_od_l', 'mass_lens_g',
                     'ring_screw_len', 'ring_screw_pilot_d', 'base_thick', 'relief_step_depth'])
    p.update(scad_params(['spring3_t', 'spring3_t_soft', 'spring3_t_firm', 'spring3_h', 'spring3_lambda', 'spring3_waves', 'spring3_n',
                          'spring3_in_gap', 'spring3_wall_gap', 'spring3_c_min', 'spring3_c_max', 'land3_extra', 'rim_contact_width']))
    print('--- v2 fit kit (rings already printed) ---')
    ok = check(p, p['lens_spring_od_s'], p['spring_lambda'], 'lens_spring_s')
    ok &= check(p, p['lens_spring_od_l'], p['spring_lambda'], 'lens_spring_l')
    print('--- v3 springs (new front ring with slots) ---')
    ok &= check3(p, p['spring3_t'], 'lens_spring_v3')
    check3(p, p['spring3_t_soft'], 'lens_spring_v3_soft (test strip)', gate=False)
    check3(p, p['spring3_t_firm'], 'lens_spring_v3_firm (test strip)', gate=False)
    eng = p['ring_screw_len'] - (p['base_thick'] + p['relief_step_depth'])
    F = math.pi * p['ring_screw_pilot_d'] * eng * 0.5 * TAU
    print('ring screws: M3 x %g, %.1f mm in the front ring, pull-out ~%.0f N each (assumed), ~%.1f kN for 4' % (p['ring_screw_len'], eng, F, 4 * F / 1000))
    if '--control' in sys.argv:
        bad = not check(p, p['lens_spring_od_s'], 20.0, 'control (20 mm wave)')
        print('positive control: a 20 mm wavelength must fail ->', 'ok' if bad else 'CONTROL FAILED'); ok &= bad
    print('RESULT:', 'PASS' if ok else 'FAIL'); sys.exit(0 if ok else 1)

if __name__ == '__main__':
    main()

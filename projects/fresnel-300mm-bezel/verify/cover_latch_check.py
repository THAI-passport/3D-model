#!/usr/bin/env python3
"""Hold of the lens cover's two snap latches (the cover is the sun block: if it blows off, the lens burns things again).

Hand calc, conservative, from the numbers at the top of the .scad:
  load    wind suction lifting the whole disc: F = Cp * 0.5 * rho * v^2 * A with Cp = 1, rho = 1.2, A = disc area, shared by
          the 2 latches (the 6 friction ribs and the cover's weight are ignored).  Gate wind 15 m/s (a strong breeze plus).
  checks  1 pad: the 1.2 mm disc extension carries each latch's pull as a cantilever from the plug ring (stiff) out to the
            root column, width = root length + pad cantilever (45 deg spread to one side only).  In-plane PETG 45 MPa.
          2 arm across layers: the nose pushes the arm's top up, so the arm under the nose is in tension ACROSS the layers,
            plus bending from the nose's radial offset; section = nose length x arm thickness, solid.  PETG z 20 MPa.
          3 snap: strain 1.5*t*y/L^2 against the PETG repeated limit 2.5 % (lib/printlib.scad snap_strain), and the force
            to open one arm (E = 2000 MPa).
  strengths are assumptions (generic PETG), not measured; gate margin >= 2.0 on 1 and 2.
--control re-runs check 1 with the pad 0.4 mm thick and must FAIL (so a pass means something).
usage: cover_latch_check.py [--control]
"""
import math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
V_GATE, SIG_XY, SIG_Z, E, GATE, STRAIN_MAX = 15.0, 45.0, 20.0, 2000.0, 2.0, 0.025

def scad_params(names):
    code = open(os.path.join(PROJ, 'src', 'fresnel_300mm_mount_v2.scad')).read()
    out = {}
    for n in names:
        m = re.search(r'^%s\s*=\s*([-0-9.]+)\s*;' % n, code, re.M)
        if not m: sys.exit('cover_latch_check: no numeric %s at the top of the .scad' % n)
        out[n] = float(m.group(1))
    return out

def main():
    p = scad_params(['lens_od', 'radial_clearance', 'rim_contact_width', 'relief_zone_width', 'flange_width', 'cover_t',
                     'cover_overlap', 'cover_clear', 'cover_latch_gap', 'cover_latch_t', 'cover_latch_len', 'cover_latch_root',
                     'cover_latch_hook', 'cover_latch_nose_w', 'cover_latch_nose_flat', 'base_thick', 'relief_step_depth',
                     'lens_edge_thick', 'axial_clearance', 'cover_latch_play', 'cover_latch_n'])
    R_lens = p['lens_od'] / 2
    R_clear = R_lens - p['rim_contact_width'] - p['relief_zone_width']
    R_outer = R_lens + p['radial_clearance'] + p['flange_width']
    R_cover = R_clear + p['cover_overlap']
    R_plug = R_clear - p['cover_clear']
    R_latch = R_outer + p['cover_latch_gap']
    T = p['base_thick'] + p['relief_step_depth'] + p['lens_edge_thick'] + p['axial_clearance'] + p['base_thick'] + p['relief_step_depth']
    H = p['cover_t'] + T + p['cover_latch_play'] + p['cover_latch_nose_flat'] + p['cover_latch_gap'] + p['cover_latch_hook']
    A = math.pi * (R_cover / 1000) ** 2
    t, L_arm = p['cover_latch_t'], p['cover_latch_len'] - p['cover_latch_nose_w'] / 2
    n = int(p['cover_latch_n'])

    def per_latch(v): return 0.5 * 1.2 * v * v * A / n
    L_pad = R_latch - R_plug
    b_pad = p['cover_latch_root'] + L_pad
    def pad_stress(F, tp): return 6 * F * L_pad / (b_pad * tp * tp)
    e = (R_latch + t / 2) - (R_outer - p['cover_latch_hook'] / 2)      # nose load (mid of the overlap) to arm mid-thickness
    def arm_stress(F):
        w = p['cover_latch_nose_w']
        return F / (w * t) + 6 * F * e / (w * t * t)

    print('lens cover latches: %d arms, disc D %.0f mm (A %.4f m2), pad %.1f mm x %.1f mm wide x %.1f mm, arm %.1f x %.1f mm, nose %.1f mm'
          % (n, 2 * R_cover, A, L_pad, b_pad, p['cover_t'], t, H, p['cover_latch_hook']))
    print('  wind  per latch   pad (XY, %g MPa)   arm across layers (Z, %g MPa)' % (SIG_XY, SIG_Z))
    for v in (5, 10, 15, 20, 25):
        F = per_latch(v); sp = pad_stress(F, p['cover_t']); sa = arm_stress(F)
        print('  %2d m/s  %5.1f N    %5.1f MPa  %5.1fx      %5.2f MPa  %5.1fx%s' % (v, F, sp, SIG_XY / sp, sa, SIG_Z / sa,
              '   <- gate' if v == V_GATE else ''))
    strain = 1.5 * t * p['cover_latch_hook'] / L_arm ** 2
    force = 3 * E * (H * t ** 3 / 12) * p['cover_latch_hook'] / L_arm ** 3
    print('  snap: strain %.2f %% (limit %.1f %%), %.1f N to open one arm by %.1f mm' % (100 * strain, 100 * STRAIN_MAX, force, p['cover_latch_hook']))
    F = per_latch(V_GATE)
    ok = SIG_XY / pad_stress(F, p['cover_t']) >= GATE and SIG_Z / arm_stress(F) >= GATE and strain <= STRAIN_MAX
    if '--control' in sys.argv:
        bad = SIG_XY / pad_stress(F, 0.4) < GATE
        print('positive control: a 0.4 mm pad must fail the gate ->', 'ok' if bad else 'CONTROL FAILED'); ok &= bad
    print('RESULT:', 'PASS' if ok else 'FAIL'); sys.exit(0 if ok else 1)

if __name__ == '__main__':
    main()

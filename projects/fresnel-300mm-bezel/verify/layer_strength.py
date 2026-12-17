#!/usr/bin/env python3
"""Cross-layer strength of the stand skid's slot walls with the walls count the 3MF really prints (PRINT_PROFILE).

The skid prints standing, so the post's side load bends the two slot walls ACROSS the layer lines: the weakest place in the
stand (docs/AUDIT_AND_BOM.md section 7).  Hand calc, conservative:
  load    F = 20 N sideways at the pivot (a firm hand push; the wind table in stand_check.py is a few N at 10 m/s), so
          M = F * stand_pivot_h, taken whole by ONE slot wall as a cantilever bending at its base (the other wall, the floor
          and the lock pin are ignored)
  section wall thickness t = (skid_w - upright_t - 2*post_slot_clear) / 2, length L = 2*post_half minus the lock-pin hole;
          only the printed perimeters count (n walls x PRINT_LINE on each face), the sparse infill core is ignored
  strength PETG across layers 20 MPa (about 45 % of its ~45 MPa in-plane tensile strength; assumption, not measured)
Gate: margin >= 2.0.  --control re-runs with 1 wall and must FAIL (so a pass means something).
usage: layer_strength.py [--control]
"""
import os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
F_SIDE, SIGMA_Z, GATE = 20.0, 20.0, 2.0          # N, MPa, -

def scad_params(names):
    code = open(os.path.join(PROJ, 'src', 'fresnel_300mm_mount_v2.scad')).read()
    out = {}
    for n in names:
        m = re.search(r'^%s\s*=\s*([-0-9.]+)\s*;' % n, code, re.M)
        if not m: sys.exit('layer_strength: no numeric %s at the top of the .scad' % n)
        out[n] = float(m.group(1))
    return out

def conf(path, names):
    r = subprocess.run(['bash', '-c', 'source "$1" >/dev/null 2>&1; shift; for n in "$@"; do printf "%s\\x1f" "${!n:-}"; done', '_', path] + names,
                       capture_output=True, text=True)
    return dict(zip(names, r.stdout.split('\x1f')))

def wall_stress(p, walls, line):
    t = (p['skid_w'] - p['upright_t'] - 2 * p['post_slot_clear']) / 2
    L = 2 * p['post_half'] - (p['lockpin_s'] + 2 * p['lockpin_clear']) * 2 ** 0.5
    M = F_SIDE * p['stand_pivot_h']                               # N*mm
    core = max(t - 2 * walls * line, 0.0)
    I = (t ** 3 - core ** 3) / 12.0                               # mm^4 per mm of wall length
    Z = 2 * I / t
    return t, L, M / (L * Z), M / (L * t * t / 6)                 # thickness, length, stress (shell), stress (solid)

def main():
    p = scad_params(['skid_w', 'upright_t', 'post_slot_clear', 'post_half', 'lockpin_s', 'lockpin_clear', 'stand_pivot_h'])
    c = conf(os.path.join(PROJ, 'build.conf'), ['PRINT_PROFILE', 'PRINTER'])
    line = float(conf(os.path.join(PROJ, '..', '..', 'printers', c['PRINTER'] + '.conf'), ['PRINT_LINE'])['PRINT_LINE'] or 0.42)
    prof = {e.split(':')[0]: int(e.split(':')[1]) for e in c['PRINT_PROFILE'].split()}
    walls = prof.get('stand_skid', 3)
    print('skid slot wall, across layers (F %g N at the pivot, PETG z-strength %g MPa assumed, gate %.1fx):' % (F_SIDE, SIGMA_Z, GATE))
    for n in (1, 2, 3, 4):
        t, L, s, s0 = wall_stress(p, n, line)
        tag = '  <- PRINT_PROFILE' if n == walls else ''
        print('  %d walls: wall %.1f x %.0f mm, %.1f MPa (solid %.1f) -> %.1fx%s' % (n, t, L, s, s0, SIGMA_Z / s, tag))
    ok = SIGMA_Z / wall_stress(p, walls, line)[2] >= GATE
    if '--control' in sys.argv:
        bad = SIGMA_Z / wall_stress(p, 1, line)[2] < GATE
        print('positive control: 1 wall must fail the gate ->', 'ok' if bad else 'CONTROL FAILED'); ok &= bad
    print('RESULT:', 'PASS' if ok else 'FAIL'); sys.exit(0 if ok else 1)

if __name__ == '__main__':
    main()

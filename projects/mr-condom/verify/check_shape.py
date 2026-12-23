#!/usr/bin/env python3
"""Shape checks for mr-condom on the exported STLs (numpy only).  usage: check_shape.py [exports/default]
Reads the meshes, not the .scad: slices each STL every 0.2 mm and looks at the outer and inner radius of the ring in that layer.
  lean      no surface moves sideways faster than 45 deg from one layer to the next, inside or outside (so: no support)
  ceiling   the only flat roof inside is a bridge <= 4 mm across
  hollow    the bore is open from the bed up into the nub
  wall      >= 1.2 mm everywhere
  height    <= MAX_Z of the A2L
  joint     long version: the plug goes into the tip's bore with 0.1-0.3 mm per side and never overlaps
  sway      hand calc: how far a light sideways push moves the top of the standing print (reported, not a gate: no measured TPU data)
Positive controls, which must FAIL: the same part upside down, and a plug 1 % too big."""
import os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'tools'))
from stlcheck import load
LAYER, MAX_Z, WALL_MIN, BRIDGE_MAX = 0.2, 325.0, 1.2, 4.0
scad = open(os.path.join(HERE, '..', 'src', 'mr-condom.scad')).read()
par = {k: float(v) for k, v in re.findall(r'^(\w+)\s*=\s*([\d.]+)\s*;', scad, re.M)}


def rings(v):
    """[(z, outer radius, inner radius or 0 when the layer is solid)] at every layer's middle"""
    v = v.copy(); v[:, :, 2] -= v[:, :, 2].min()
    r = np.hypot(v[:, :, 0], v[:, :, 1]); z = v[:, :, 2]; out = []
    for h in np.arange(LAYER / 2, z.max(), LAYER):
        hit = []
        for a, b in ((0, 1), (1, 2), (2, 0)):
            za, zb = z[:, a], z[:, b]; m = (za > h) != (zb > h)
            t = (h - za[m]) / (zb[m] - za[m]); p = v[m, a, :2] + t[:, None] * (v[m, b, :2] - v[m, a, :2])
            hit.append(np.hypot(p[:, 0], p[:, 1]))
        q = np.sort(np.concatenate(hit)); gap = np.diff(q); k = int(gap.argmax())
        out.append((h, q[-1], q[k] if gap[k] > 0.3 else 0.0))   # one ring = two radii with a wall between them
    return np.array(out)


def problems(R, height):
    z, ro, ri = R.T; bad = []
    grow = np.diff(ro); shrink = -np.diff(ri); lim = LAYER * 1.0 + 0.02
    if ri[0] == 0: bad.append('not open at the bed')
    roof = np.flatnonzero((ri[:-1] > 0) & (ri[1:] == 0))
    if len(roof) != 0 and 2 * ri[roof[0]] > BRIDGE_MAX: bad.append('flat ceiling %.1f mm across at z %.1f' % (2 * ri[roof[0]], z[roof[0]]))
    s = (ri[1:] > 0) & (shrink > lim); g = grow > lim
    if s.any(): bad.append('inside leans in over 45 deg at z %.1f (%.2f mm per layer)' % (z[1:][s][0], shrink[s].max()))
    if g.any(): bad.append('outside leans out over 45 deg at z %.1f (%.2f mm per layer)' % (z[1:][g][0], grow[g].max()))
    m = ri > 0; i = m & (z > 1) & (z < z[-1] - 1)          # wall = shortest way from the inside to the outside outline (foot chamfers left out)
    mid = np.hypot(ri[i][:, None] - ro[None], z[i][:, None] - z[None]).min(1) if i.any() else np.zeros(0)
    if len(mid) and mid.min() < WALL_MIN: bad.append('wall %.2f mm' % mid.min())
    if height > MAX_Z: bad.append('%.0f mm tall' % height)
    return bad, (mid.min() if len(mid) else 0), (z[m].max() if m.any() else 0)


d = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'exports', 'default')
fail = 0; got = {}
for name in ('one_piece', 'long_base', 'long_tip'):
    v = load(os.path.join(d, name + '.stl')); H = np.ptp(v[:, :, 2]); R = got[name] = rings(v)
    bad, t, top = problems(R, H); fail += bool(bad)
    lean = np.degrees(np.arctan(max(-np.diff(R[(R[:, 2] > 0) & (R[:, 0] > 1), 2]).min(), 0) / LAYER))
    print('%-10s %.1f mm tall, thinnest wall %.2f mm, steepest inside lean %.0f deg, hollow up to z %.1f: %s' % (name, H, t, lean, top, 'FAIL ' + '; '.join(bad) if bad else 'ok'))
    # sway: cantilever tube, k = 3 E I / L^3; E of printed 95A TPU assumed 40 MPa (datasheets run about 25-70)
    r = R[len(R) // 4, 1:].mean(); k = 3 * 40 * np.pi * r ** 3 * par['wall'] / H ** 3
    print('           sway about %.1f mm at the top for a 0.2 N push (assumed, not measured)' % (0.2 / k))
B, T = got['long_base'], got['long_tip']; j = par['joint_h']
plug = B[B[:, 0] > B[-1, 0] - j + 1][:-3, 1].max(); bore = T[(T[:, 0] > 1) & (T[:, 0] < j), 2].min()
def joint(p): return 0.1 <= bore - p <= 0.3
print('joint      plug %.2f in bore %.2f mm: %.2f mm per side: %s' % (2 * plug, 2 * bore, bore - plug, 'ok' if joint(plug) else 'FAIL')); fail += not joint(plug)
print('joint      glued length %.1f mm (long_length %.0f)' % (B[-1, 0] + T[-1, 0] + LAYER - j, par['long_length']))
if abs(B[-1, 0] + T[-1, 0] + LAYER - j - par['long_length']) > 0.5: print('FAIL glued length'); fail += 1
v = load(os.path.join(d, 'one_piece.stl')); v = v * [1, 1, -1]; bad, _, _ = problems(rings(v), 310)
print('control    upside down: %s' % ('fails as it must (%s)' % '; '.join(bad[1:]) if len(bad) > 1 else 'PASSED, so this check is broken')); fail += len(bad) < 2
print('control    plug +1 %%: %s' % ('PASSED, so this check is broken' if joint(plug * 1.01) else 'fails as it must')); fail += joint(plug * 1.01)
print('check_shape: %s' % ('FAIL' if fail else 'all ok')); sys.exit(bool(fail))

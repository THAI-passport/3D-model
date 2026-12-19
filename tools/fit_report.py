#!/usr/bin/env python3
"""Which printers can print each part of a project, and roughly how many plates the whole part set needs on each.

usage: fit_report.py projects/<p> [printer ...]        (printers = ids in printers/*.conf; default: all of them)
For every part in PARTS (build.conf; plate_<n> entries are whole hand-laid plates and are skipped) and every mode in MODES: the part fits a printer when some Z rotation (1 deg steps) puts its
footprint inside the bed minus MIN_MARGIN on each side, and its height is <= MAX_Z.  Reads exports/<mode>/<part>.stl (run the build first).
Per printer: the parts that do not fit (with the reason), and a lower bound on plates for the rest = ceil(sum of footprint areas /
usable bed area / 0.75) (0.75 = packing density the nester reaches with these parts; the real count comes from tools/pack_parts.py).
Prints a suggested AUTOPACK_<printer> exclusion list, so a smaller bed fails here, early, instead of deep in the packer.
"""
import sys, os, re, glob, math, subprocess
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stlcheck import load

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DENSITY = 0.75

def conf(path, *names):
    out = subprocess.run(['bash', '-c', 'source "$1" >/dev/null 2>&1; shift; for n in "$@"; do printf "%s\\n" "${!n:-}"; done', '_', path] + list(names),
                         capture_output=True, text=True).stdout.split('\n')
    return dict(zip(names, out))

def footprint(stl):
    t = load(stl).reshape(-1, 3)
    hull = cv2.convexHull(t[:, :2].astype(np.float32)).reshape(-1, 2).astype(float)
    area = cv2.contourArea(hull.astype(np.float32))
    dims = []
    for a in range(0, 180):
        c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
        r = hull @ np.array([[c, -s], [s, c]])
        w, h = np.ptp(r[:, 0]), np.ptp(r[:, 1]); dims.append((w, h, a))
    return dims, area, float(np.ptp(t[:, 2]))

def fits(dims, height, bw, bh, margin, maxz):
    if maxz and height > maxz + 1e-6: return False, 'height %.1f > %.0f' % (height, maxz)
    uw, uh = bw - 2 * margin, bh - 2 * margin
    for w, h, a in dims:
        if (w <= uw and h <= uh) or (h <= uw and w <= uh): return True, 'rot %d' % a
    best = min(dims, key=lambda d: max(d[0] - uw, d[1] - uh))
    return False, 'footprint %.0f x %.0f > %.0f x %.0f usable' % (best[0], best[1], uw, uh)

def main():
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    proj = os.path.abspath(a[0]); want = a[1:]
    c = conf(os.path.join(proj, 'build.conf'), 'PARTS', 'MODES', 'PRINTER')
    printers = want or sorted(os.path.basename(p)[:-5] for p in glob.glob(os.path.join(ROOT, 'printers', '*.conf')))
    pinfo = {}
    for pr in printers:
        pc = conf(os.path.join(ROOT, 'printers', pr + '.conf'), 'PRINTER_NAME', 'BED', 'MAX_Z', 'MIN_MARGIN')
        bw, bh = (float(x) for x in pc['BED'].lower().split('x'))
        pinfo[pr] = (pc['PRINTER_NAME'] or pr, bw, bh, float(pc['MAX_Z'] or 0), float(pc['MIN_MARGIN'] or 3))
    rc = 0
    for m in c['MODES'].split():
        parts = [p for p in c['PARTS'].split() if not re.fullmatch(r'plate_\d+', p)]   # plate_N = whole hand-laid plates, not parts
        geo = {}
        for p in parts:
            f = os.path.join(proj, 'exports', m, p + '.stl')
            if not os.path.exists(f): print('missing %s (run tools/build.sh first)' % os.path.relpath(f)); rc = 1; continue
            geo[p] = footprint(f)
        print('== %s: %d parts%s' % (m, len(geo), '' if not c['PRINTER'] else ' (project printer: %s)' % c['PRINTER']))
        for pr, (name, bw, bh, mz, mg) in pinfo.items():
            bad = []; area = 0.0
            for p, (dims, ar, hz) in geo.items():
                ok, why = fits(dims, hz, bw, bh, mg, mz)
                if ok: area += ar
                else: bad.append((p, why))
            usable = (bw - 2 * mg) * (bh - 2 * mg)
            plates = math.ceil(area / usable / DENSITY) if area else 0
            print('  %-12s %-18s bed %gx%g z %g margin %g: %d of %d parts fit, >= %d plate(s) for one of each that fits'
                  % (pr, name, bw, bh, mz, mg, len(geo) - len(bad), len(geo), plates))
            for p, why in bad: print('      does not fit: %-24s %s' % (p, why))
            if bad: print('      suggest: leave out of AUTOPACK_%s: %s' % (pr, ' '.join(p for p, _ in bad)))
    sys.exit(rc)

if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Binary-search where on a part Bambu Studio's slicer warning originates (automates the Dec 21 20-slice bisection).

When Bambu Studio emits a warning ("floating cantilever", "floating regions", "large overhangs", ...) on a complex part
and geometric scans do not explain it, this slices clipped sub-boxes of the part with manifold3d + BambuStudio --slice 0
(bisecting Z, then X, then Y) to isolate the offending (x0..x1, y0..y1, z0..z1) region automatically.

usage:
  bisect_warning.py part.stl [--bed 330x320] [--settings project_settings.json] [--tol 3.0] [--match "regex"]
Exit 0 if located (or no warning present), 1 on error / Studio missing with --require, 2 on usage.
Needs trimesh, manifold3d, and Bambu Studio installed (SKIP with exit 0 if Studio is absent unless --require).
"""
import os, re, shutil, subprocess, sys, tempfile
import numpy as np, trimesh, manifold3d as m3
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import studio_slice


def load_solid(stl_path):
    t = trimesh.load(stl_path, force='mesh')
    t.merge_vertices()
    v = np.asarray(t.vertices, np.float64)
    lo = v.min(0)
    # shift zmin to 0 so slices sit flat on the bed (keep original x, y for coordinates matching the STL!)
    v[:, 2] -= lo[2]
    s = m3.Manifold(m3.Mesh(v.astype(np.float32), np.asarray(t.faces, np.uint32)))
    if s.status() != m3.Error.NoError or s.volume() <= 0:
        raise RuntimeError('not a valid closed solid: %s' % stl_path)
    return s, float(lo[2])


def write_stl(solid, path):
    mesh = solid.to_mesh()
    verts = np.asarray(mesh.vert_properties[:, :3], dtype=np.float64)
    faces = np.asarray(mesh.tri_verts, dtype=np.int64)
    trimesh.Trimesh(vertices=verts, faces=faces, process=False).export(path)


def clip_box(solid, x0, x1, y0, y1, z0, z1):
    if x1 <= x0 + 1e-4 or y1 <= y0 + 1e-4 or z1 <= z0 + 1e-4:
        return None
    box = m3.Manifold.cube([x1 - x0, y1 - y0, z1 - z0]).translate([x0, y0, z0])
    out = solid ^ box
    if out.status() != m3.Error.NoError or out.volume() < 1e-3:
        return None
    return out


def slice_warning(exe, solid, tmp, idx, bed, settings):
    """Wrap `solid` in a 3MF, slice with Studio CLI, return warning_message (or '')."""
    stl = os.path.join(tmp, 'clip_%02d.stl' % idx)
    out3 = os.path.join(tmp, 'clip_%02d.3mf' % idx)
    # Shift clipped sub-box down so its lowest z sits at 0 (preserving internal geometry)
    bb = solid.bounding_box()
    placed = solid.translate([0.0, 0.0, -bb[2]]) if abs(bb[2]) > 1e-5 else solid
    write_stl(placed, stl)
    cmd = [sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'make_bambu_project.py'),
           out3, '--bed', bed]
    if settings:
        cmd += ['--settings', settings]
    cmd.append(stl)
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    r, _ = studio_slice.run_slice(exe, out3, fresh=True)
    if r.get('return_code') != 0:
        return ''
    msgs = [p.get('warning_message', '').strip() for p in r.get('sliced_plates', []) if (p.get('warning_message') or '').strip()]
    return ' | '.join(msgs)


def matches(msg, pat):
    if not msg:
        return False
    return bool(re.search(pat, msg, re.I)) if pat else True


def bisect_stl(path, bed='330x320', settings=None, tol=3.0, pat=None, require=False):
    exe = studio_slice.find_studio()
    if not exe:
        print('SKIP bisect_warning: Bambu Studio not found (set BAMBU_STUDIO)')
        return (2 if require else 0), None
    solid, z_off = load_solid(path)
    bb = solid.bounding_box()     # (xmin, ymin, zmin, xmax, ymax, zmax)
    x0, y0, z0, x1, y1, z1 = [float(c) for c in bb]
    tmp = tempfile.mkdtemp(prefix='bisect_warn_')
    slices = 0
    try:
        def test(box):
            nonlocal slices
            sub = clip_box(solid, *box)
            if sub is None:
                return ''
            slices += 1
            return slice_warning(exe, sub, tmp, slices, bed, settings)

        w0 = test((x0 - 1, x1 + 1, y0 - 1, y1 + 1, z0 - 1, z1 + 1))
        if not matches(w0, pat):
            print('ok: no matching Studio warning on %s (got: %r)' % (os.path.basename(path), w0 or 'none'))
            return 0, None
        print('full part warns: %s' % w0)
        # Auto-anchor to the warning class (e.g. "floating cantilever") so cutting doesn't chase unrelated new islands
        if pat is None:
            for key in ('floating cantilever', 'floating regions', 'overhang', 'non-manifold', 'empty layer'):
                if key in w0.lower():
                    pat = re.escape(key)
                    break

        # 1) Shrink z_hi from above (keeping z0=0 preserves bed contact -> never creates artificial islands)
        lo_hi, hi_hi = z0, z1
        while hi_hi - lo_hi > tol:
            mid = 0.5 * (lo_hi + hi_hi)
            if matches(test((x0 - 1, x1 + 1, y0 - 1, y1 + 1, z0 - 1, mid)), pat):
                hi_hi = mid
            else:
                lo_hi = mid
        z_hi = hi_hi
        # Find z_lo (bottom of the feature band, keeping at least 0.6 mm base below)
        lo_lo, hi_lo = z0, max(z0, z_hi - tol)
        while hi_lo - lo_lo > tol:
            mid = 0.5 * (lo_lo + hi_lo)
            if matches(test((x0 - 1, x1 + 1, y0 - 1, y1 + 1, mid, z_hi + 0.5)), pat):
                lo_lo = mid
            else:
                hi_lo = mid
        z_lo = lo_lo

        # 2) Shrink X band on [z0..z_hi] (keeping full z0 preserves real bed support)
        bx0, bx1 = x0, x1
        while bx1 - bx0 > tol:
            mid = 0.5 * (bx0 + bx1)
            wl = matches(test((bx0 - 0.5, mid, y0 - 1, y1 + 1, z0 - 1, z_hi + 0.5)), pat)
            if wl:
                bx1 = mid
                continue
            wr = matches(test((mid, bx1 + 0.5, y0 - 1, y1 + 1, z0 - 1, z_hi + 0.5)), pat)
            if wr:
                bx0 = mid
                continue
            break

        # 3) Shrink Y band on [bx0..bx1, z0..z_hi]
        by0, by1 = y0, y1
        while by1 - by0 > tol:
            mid = 0.5 * (by0 + by1)
            wl = matches(test((bx0 - 0.5, bx1 + 0.5, by0 - 0.5, mid, z0 - 1, z_hi + 0.5)), pat)
            if wl:
                by1 = mid
                continue
            wr = matches(test((bx0 - 0.5, bx1 + 0.5, mid, by1 + 0.5, z0 - 1, z_hi + 0.5)), pat)
            if wr:
                by0 = mid
                continue
            break

        box = (round(bx0, 1), round(bx1, 1), round(by0, 1), round(by1, 1), round(z_lo + z_off, 1), round(z_hi + z_off, 1))
        print('LOCATED in %d slices: x=[%.1f..%.1f] y=[%.1f..%.1f] z=[%.1f..%.1f] (STL coords)' % ((slices,) + box))
        print('  warning: %s' % w0)
        return 0, box
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main():
    a = sys.argv[1:]
    bed = '330x320'; settings = None; tol = 3.0; pat = None; require = False; path = None
    while a:
        t = a.pop(0)
        if t == '--bed': bed = a.pop(0)
        elif t == '--settings': settings = a.pop(0)
        elif t == '--tol': tol = float(a.pop(0))
        elif t == '--match': pat = a.pop(0)
        elif t == '--require': require = True
        elif t.startswith('-'): print(__doc__.strip()); return 2
        else: path = t
    if not path or not os.path.isfile(path):
        print(__doc__.strip()); return 2
    rc, _ = bisect_stl(path, bed, settings, tol, pat, require)
    return rc


if __name__ == '__main__':
    sys.exit(main())

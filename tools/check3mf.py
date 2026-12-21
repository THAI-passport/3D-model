#!/usr/bin/env python3
"""Gate on a WRITTEN 3MF: check every mesh object the way a slicer reads it, not the STL it came from.
usage: check3mf.py file.3mf [--stl a.stl b.stl ...] [--quiet]
For every mesh object in every model part of the zip (3D/3dmodel.model and 3D/Objects/*.model):
  * no triangle names a vertex twice (a collapsed sliver; Studio: "non-manifold edge")
  * every directed edge appears exactly once and its reverse exactly once (closed, consistently oriented 2-manifold;
    a doubled triangle, a hole or a flipped face breaks this)
  * signed volume > 0 (outward normals; Studio: "reversed faces")
  * every vertex index is in range
  * all of the above again after welding the vertices by their float32 POSITION, the way Studio's mesh repair (admesh) matches
    edges: Studio stores vertices as float32, so two vertices whose coordinates round to the same float32 become one, and a sliver
    finer than that collapses even when the triangle indices are sound (complete.3mf pivot_puck, Dec 21)
With --stl: the number of objects and the total volume (build items, transforms applied) must equal the STLs'
(bodies as tools/make_bambu_project.py plate_bodies reads them: a packed plate's parts from plate_NN.place.json, else the STL's
own bodies; volume within 0.1 % + 1 mm3), so the writer neither dropped nor doubled a part.
Zero-area triangles with three distinct vertices are counted and reported (WARN), not failed.
Exit 0 = every check passed, 1 = a check failed, 2 = usage / unreadable file.
Positive controls: tools/test_check3mf.py (run by tools/selftest.sh). Added Dec 21 after Studio flagged a file every STL gate passed.
"""
import sys, os, re, zipfile
import numpy as np

V_RE = re.compile(rb'<vertex\s+x="([^"]+)"\s+y="([^"]+)"\s+z="([^"]+)"\s*/>')
T_RE = re.compile(rb'<triangle\s+v1="(\d+)"\s+v2="(\d+)"\s+v3="(\d+)"[^>]*/>')
OBJ_RE = re.compile(rb'<object\b([^>]*)>(.*?)</object>', re.S)
ATTR_RE = re.compile(rb'([\w:]+)="([^"]*)"')
COMP_RE = re.compile(rb'<component\b([^>]*)/>')
ITEM_RE = re.compile(rb'<item\b([^>]*)/>')


def attrs(b):
    return {k.decode(): v.decode() for k, v in ATTR_RE.findall(b)}


def mat(transform):
    """3MF transform 'm00 m01 m02 m10 ... m32' (row vectors) -> 4x4 for column use"""
    if not transform:
        return np.eye(4)
    a = [float(x) for x in transform.split()]
    m = np.eye(4); m[:3, :3] = np.array(a[:9]).reshape(3, 3).T; m[:3, 3] = a[9:12]
    return m


def mesh_checks(v, t):
    """-> (errors list, zero_area count, signed volume)"""
    errs = []
    n = len(v)
    if len(t) == 0:
        return ['no triangles'], 0, 0.0
    if t.min() < 0 or t.max() >= n:
        return ['vertex index out of range (%d vertices, max index %d)' % (n, t.max())], 0, 0.0
    rep = (t[:, 0] == t[:, 1]) | (t[:, 1] == t[:, 2]) | (t[:, 0] == t[:, 2])
    if rep.any():
        errs.append('%d triangle(s) name a vertex twice (collapsed sliver)' % rep.sum())
    tt = t[~rep]
    a, b = np.concatenate([tt[:, 0], tt[:, 1], tt[:, 2]]), np.concatenate([tt[:, 1], tt[:, 2], tt[:, 0]])
    d = a.astype(np.int64) * n + b; r = b.astype(np.int64) * n + a
    ud, cd = np.unique(d, return_counts=True)
    if (cd > 1).any():
        errs.append('%d directed edge(s) used more than once (doubled triangle or non-manifold edge)' % (cd > 1).sum())
    missing = np.setdiff1d(np.unique(r), ud, assume_unique=True).size
    if missing:
        errs.append('%d edge(s) with no opposite half-edge (hole, flipped face or non-manifold edge)' % missing)
    p0, p1, p2 = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]
    cr = np.cross(p1 - p0, p2 - p0)
    zero = int(((np.linalg.norm(cr, axis=1) < 1e-10) & ~rep).sum())
    vol = float(np.einsum('ij,ij->i', p0, cr).sum() / 6.0)
    if vol <= 0:
        errs.append('signed volume %.3f mm3 <= 0 (reversed faces)' % vol)
    return errs, zero, vol


def studio_checks(v, t):
    """mesh_checks on the indexed mesh, then again with vertices merged by float32 position (what Studio sees)"""
    errs, zero, vol = mesh_checks(v, t)
    if errs:
        return errs, zero, vol
    u, inv = np.unique(v.astype(np.float32), axis=0, return_inverse=True)
    if len(u) < len(v):
        e2, _, _ = mesh_checks(u.astype(float), inv.reshape(-1)[t])
        errs = ['after a float32 weld by position (as Studio reads it): ' + e for e in e2]
    return errs, zero, vol


def read_3mf(path):
    """-> (objects {(file, id): dict(mesh=(v,t) | None, comps=[(file,id,4x4)])}, items [(file,id,4x4)])"""
    z = zipfile.ZipFile(path)
    objs, items = {}, []
    for name in z.namelist():
        if not name.lower().endswith('.model'):
            continue
        data = z.read(name); fname = '/' + name
        for oa, body in OBJ_RE.findall(data):
            at = attrs(oa); key = (fname, at.get('id'))
            mesh = None
            if b'<mesh' in body:
                v = np.array(V_RE.findall(body), dtype=float).reshape(-1, 3)
                t = np.array(T_RE.findall(body), dtype=np.int64).reshape(-1, 3)
                mesh = (v, t)
            comps = []
            for ca in COMP_RE.findall(body):
                c = attrs(ca)
                comps.append((c.get('p:path', fname), c.get('objectid'), mat(c.get('transform'))))
            objs[key] = dict(mesh=mesh, comps=comps, name=at.get('name', ''))
        if name == '3D/3dmodel.model':
            for ia in ITEM_RE.findall(data):
                i = attrs(ia); items.append((fname, i.get('objectid'), mat(i.get('transform'))))
    return objs, items


def item_volume(objs, key, m, depth=0):
    o = objs.get(key)
    if o is None or depth > 8:
        raise ValueError('build item refers to missing object %s:%s' % key)
    vol = 0.0
    if o['mesh'] is not None:
        vol += o['vol'] * np.linalg.det(m[:3, :3])
    for f, i, cm in o['comps']:
        vol += item_volume(objs, (f, i), m @ cm, depth + 1)
    return vol


def check(path, stls=None, quiet=False):
    try:
        objs, items = read_3mf(path)
    except (zipfile.BadZipFile, OSError, ValueError) as e:
        print('ERROR %s: unreadable 3MF (%s)' % (path, e)); return 2
    bad = 0; zero_total = 0; nmesh = 0
    for (f, i), o in sorted(objs.items()):
        if o['mesh'] is None:
            continue
        nmesh += 1
        errs, zero, vol = studio_checks(*o['mesh'])
        o['vol'] = vol; zero_total += zero
        if errs:
            bad += 1
            print('FAIL %s %s object %s%s: %s' % (os.path.basename(path), f, i, (' (%s)' % o['name']) if o['name'] else '', '; '.join(errs)))
    try:
        total = sum(item_volume(objs, (f, i), m) for f, i, m in items)
    except ValueError as e:
        print('FAIL %s: %s' % (os.path.basename(path), e)); return 1
    msg = '%s: %d build items, %d meshes, %.0f mm3' % (os.path.basename(path), len(items), nmesh, total)
    if stls:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        from make_bambu_project import plate_bodies
        sbodies = 0; svol = 0.0
        for s in stls:
            for b in plate_bodies(s, {}):
                sbodies += 1; svol += mesh_checks(b[0], b[1])[2]
        if sbodies != len(items):
            bad += 1; print('FAIL %s: %d build items, the STLs have %d bodies' % (os.path.basename(path), len(items), sbodies))
        if abs(total - svol) > 1e-3 * svol + 1.0:
            bad += 1; print('FAIL %s: volume %.1f mm3, the STLs %.1f mm3' % (os.path.basename(path), total, svol))
        msg += ' (STLs: %d bodies, %.0f mm3)' % (sbodies, svol)
    if zero_total:
        print('WARN %s: %d zero-area triangle(s) (distinct vertices, collinear)' % (os.path.basename(path), zero_total))
    if bad:
        print('3MF CHECK FAILED ' + msg); return 1
    if not quiet:
        print('3MF ok ' + msg)
    return 0


if __name__ == '__main__':
    a = sys.argv[1:]
    quiet = '--quiet' in a; a = [x for x in a if x != '--quiet']
    stls = None
    if '--stl' in a:
        k = a.index('--stl'); stls = a[k + 1:]; a = a[:k]
    if len(a) != 1:
        print(__doc__.split('\n')[1]); sys.exit(2)
    sys.exit(check(a[0], stls, quiet))

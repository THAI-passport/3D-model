#!/usr/bin/env python3
"""Convert a plate STL into a bed-centred 3MF with one object per connected body.
usage: make3mf.py in.stl out.3mf [bed_w bed_h] [--center]   (default bed 330x320, STL assumed centred on XY origin;
--center centres the XY bounding box on the bed instead - use for single parts)
Standard 3MF (mm). Bambu Studio / OrcaSlicer open it and ask for the printer preset."""
import sys, os, zipfile, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stlcheck import load
def load_objs(stl, stats=None):
    """-> [(vertices, triangles)] one per connected body, largest first, vertices as float32 (what a slicer stores). stats (dict), if given, gets
    'dropped' += triangles that collapse at float32 (tools/check3mf.py checks the written file)"""
    v = load(stl); pts = v.reshape(-1, 3).astype(np.float32).astype(np.float64)
    # Weld at float32, in the part's OWN coordinates (Dec 21). Studio stores vertices as float32, so that is the mesh it will see;
    # OpenSCAD's ASCII STL is double precision, and slivers finer than float32 (lens_cover: 40 triangles) collapse there anyway,
    # so they are dropped here and tools/check3mf.py proves the rest is a closed 2-manifold. Never weld by rounding to a tolerance
    # (the old 1e-4 mm weld made doubled edges on pivot_puck), and never re-read a part from a plate STL written at plate
    # coordinates (float32 is coarser there: complete.3mf pivot_puck); pack_parts.py + make_bambu_project.py place it by transform.
    u, inv = np.unique(pts, axis=0, return_inverse=True); f = inv.reshape(-1, 3)
    keep = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])
    if stats is not None: stats['dropped'] = stats.get('dropped', 0) + int((~keep).sum())
    f = f[keep]
    n = len(u); r = np.concatenate([f[:, 0], f[:, 1]]); c = np.concatenate([f[:, 1], f[:, 2]])
    _, lab = connected_components(coo_matrix((np.ones(len(r)), (r, c)), shape=(n, n)), directed=False)
    objs = []
    for k in np.unique(lab[f[:, 0]]):
        tri = f[lab[f[:, 0]] == k]; used, loc = np.unique(tri, return_inverse=True)
        objs.append((u[used], loc.reshape(-1, 3)))
    objs.sort(key=lambda o: -len(o[1]))
    return objs

def build(stl, out, bw=330.0, bh=320.0, center=False):
    st = {}; objs = load_objs(stl, st)
    if st.get('dropped'): print('  %s: dropped %d degenerate triangle(s)' % (os.path.basename(stl), st['dropped']))
    zmin = min(o[0][:, 2].min() for o in objs)
    ox = oy = 0.0
    if center:
        allv = np.concatenate([o[0] for o in objs]); ox = -(allv[:, 0].min() + allv[:, 0].max()) / 2; oy = -(allv[:, 1].min() + allv[:, 1].max()) / 2
    res = []; items = []
    for i, (vv, tt) in enumerate(objs, 1):
        vs = "".join('<vertex x="%.9g" y="%.9g" z="%.9g"/>' % tuple(p) for p in vv)   # %.9g = the float32 value exactly
        ts = "".join('<triangle v1="%d" v2="%d" v3="%d"/>' % tuple(t) for t in tt)
        res.append('<object id="%d" type="model" name="body_%02d"><mesh><vertices>%s</vertices><triangles>%s</triangles></mesh></object>' % (i, i, vs, ts))
        items.append('<item objectid="%d" transform="1 0 0 0 1 0 0 0 1 %.3f %.3f %.3f"/>' % (i, bw / 2 + ox, bh / 2 + oy, -zmin))
    model = ('<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">'
             '<metadata name="Title">%s</metadata><resources>%s</resources><build>%s</build></model>' % (os.path.basename(out), "".join(res), "".join(items)))
    ct = ('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
          '<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>')
    rels = ('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for n, data in (('[Content_Types].xml', ct), ('_rels/.rels', rels), ('3D/3dmodel.model', model)):   # fixed date: same bytes every run
            z.writestr(zipfile.ZipInfo(n, (1980, 1, 1, 0, 0, 0)), data, zipfile.ZIP_DEFLATED)
    return len(objs)
if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if x != '--center']; c = '--center' in sys.argv
    print(build(a[0], a[1], *(float(x) for x in a[2:4]), center=c), 'objects ->', a[1])

#!/usr/bin/env python3
"""Combine several plate STLs into ONE multi-plate 3MF (Bambu Studio / OrcaSlicer project layout).

usage: make_bambu_project.py out.3mf [--bed 330x320] plate1.stl plate2.stl ...
Each STL's XY bounding box is centred on its plate (the same part may be listed twice). Plate i (0-based) is placed at
x offset i * bed_w * 1.2 (Bambu Studio's plate grid pitch) and listed in Metadata/model_settings.config
so the slicer assigns every object to its plate.  One object per connected body.
No printer/filament preset is embedded: choose the A2L preset after opening.
"""
import sys, os, zipfile
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make3mf import load_objs

def build(stls, out, bw=330.0, bh=320.0, names=None):
    res, items, cfg_obj, cfg_plates = [], [], [], []
    oid = 0
    for pi, stl in enumerate(stls):
        objs = load_objs(stl)
        zmin = min(o[0][:, 2].min() for o in objs)
        allv = np.concatenate([o[0] for o in objs])
        ox = -(allv[:, 0].min() + allv[:, 0].max()) / 2; oy = -(allv[:, 1].min() + allv[:, 1].max()) / 2
        ids = []
        for vv, tt in objs:
            oid += 1; ids.append(oid)
            vs = "".join('<vertex x="%.4f" y="%.4f" z="%.4f"/>' % tuple(p) for p in vv)
            ts = "".join('<triangle v1="%d" v2="%d" v3="%d"/>' % tuple(t) for t in tt)
            res.append('<object id="%d" type="model" name="p%d_body_%02d"><mesh><vertices>%s</vertices><triangles>%s</triangles></mesh></object>' % (oid, pi + 1, len(ids), vs, ts))
            items.append('<item objectid="%d" transform="1 0 0 0 1 0 0 0 1 %.3f %.3f %.3f" printable="1"/>' % (oid, bw / 2 + ox + pi * bw * 1.2, bh / 2 + oy, -zmin))
            cfg_obj.append('<object id="%d"><metadata key="name" value="p%d_body_%02d"/><metadata key="extruder" value="1"/></object>' % (oid, pi + 1, len(ids)))
        pname = names[pi] if names else "%d %s" % (pi + 1, os.path.splitext(os.path.basename(stl))[0])
        inst = "".join('<model_instance><metadata key="object_id" value="%d"/><metadata key="instance_id" value="0"/><metadata key="identify_id" value="%d"/></model_instance>' % (i, 100 + i) for i in ids)
        cfg_plates.append('<plate><metadata key="plater_id" value="%d"/><metadata key="plater_name" value="%s"/><metadata key="locked" value="false"/>%s</plate>' % (pi + 1, pname, inst))
    model = ('<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">'
             '<metadata name="Title">%s</metadata><metadata name="Application">BambuStudio-02.00.00.00</metadata><resources>%s</resources><build>%s</build></model>'
             % (os.path.basename(out), "".join(res), "".join(items)))
    cfg = '<?xml version="1.0" encoding="UTF-8"?><config>%s%s</config>' % ("".join(cfg_obj), "".join(cfg_plates))
    ct = ('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
          '<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>'
          '<Default Extension="config" ContentType="text/xml"/></Types>')
    rels = ('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('[Content_Types].xml', ct); z.writestr('_rels/.rels', rels)
        z.writestr('3D/3dmodel.model', model); z.writestr('Metadata/model_settings.config', cfg)
    return oid, len(stls)

if __name__ == '__main__':
    a = sys.argv[1:]; bw, bh = 330.0, 320.0
    if '--bed' in a:
        i = a.index('--bed'); bw, bh = (float(x) for x in a[i + 1].split('x')); del a[i:i + 2]
    n, p = build(a[1:], a[0], bw, bh)
    print('%d objects on %d plates -> %s' % (n, p, a[0]))

#!/usr/bin/env python3
"""Combine plate STLs into ONE multi-plate Bambu Studio project 3MF (each plate = many parts, pre-arranged).

usage: make_bambu_project.py out.3mf [--bed 330x320] [--settings project_settings.json] [--names plates.txt] [--profile 'name:walls:tb:infill% ...'] plate1.stl plate2.stl ...
  --names  text file, one plate name per line (pack_parts.py writes DIR/plates.txt); default = STL file names
  --profile per-part walls / top-bottom layers / infill, written as per-object settings; parts are named from the
           plate_NN.parts file pack_parts.py writes beside each plate STL (same format as pack_parts.py --profile)

* One input STL = one plate. Its connected bodies stay where they are relative to each other (the nested layout),
  and the plate's XY bounding box is centred on the bed. One 3MF object per body, so you can still move/delete single parts.
* Layout mirrors a file saved by Bambu Studio (verified against MakerWorld's forming.3mf, see docs/BAMBU_3MF.md):
  production-extension main model with per-object sub-models, Metadata/model_settings.config (objects, <plate>, <assemble>)
  and Metadata/project_settings.config (the presets; WITHOUT it Studio drops all plates and loads geometry only).
* Plate grid: Studio arranges N plates in ceil(sqrt(N)) columns, pitch bed_w*1.2 (x, to the right) and bed_h*1.2 (y, DOWN =
  negative y per row). Plate i (0-based) origin = (col*bed_w*1.2, -row*bed_h*1.2); its bed centre is origin + (bed_w/2, bed_h/2).
* No thumbnails are embedded (Studio regenerates them). Tested by Bambu Studio 2.9 CLI log (plate count, origins); see docs.
"""
import sys, os, json, math, uuid, zipfile
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make3mf import load_objs

HERE = os.path.dirname(os.path.abspath(__file__))
NS_MODEL = 'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:slic3rpe="http://schemas.slic3r.org/3mf/2017/06" xmlns:p="http://schemas.microsoft.com/3dmanufacturing/production/2015/06" requiredextensions="p"'

def plate_origin(i, n, bw, bh):
    cols = max(1, math.ceil(math.sqrt(n))); r, c = divmod(i, cols)
    return c * bw * 1.2, -r * bh * 1.2

def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('"', '&quot;')

def parse_profile(spec):
    """'name:walls:top_bottom:infill% ...' (the pack_parts.py --profile format) -> {name: (walls, tb, infill%)}"""
    prof = {}
    for tok in (spec or '').split():
        n, w, tb, fi = tok.split(':'); prof[n] = (int(w), int(tb), float(fi.rstrip('%')))
    return prof

def object_settings(base, prof):
    """per-object overrides written into model_settings.config (Bambu Studio / Orca read object options as metadata)"""
    if base not in prof: return ''
    w, tb, fi = prof[base]
    kv = [('wall_loops', '%d' % w), ('top_shell_layers', '%d' % tb), ('bottom_shell_layers', '%d' % tb),
          ('sparse_infill_density', '%g%%' % fi)]
    return ''.join('<metadata key="%s" value="%s"/>' % kv1 for kv1 in kv)

def body_names(stl, centres):
    """part name for each body centre, from the plate_NN.parts file pack_parts.py writes beside plate_NN.stl"""
    side = os.path.splitext(stl)[0] + '.parts'
    if not os.path.exists(side): return [None] * len(centres)
    rows = [l.split() for l in open(side) if l.strip()]
    pts = np.array([[float(r[1]), float(r[2])] for r in rows])
    return [rows[int(np.argmin(((pts - c) ** 2).sum(1)))][0] for c in centres]

def build(stls, out, bw=330.0, bh=320.0, settings=None, names=None, profile=None):
    prof = parse_profile(profile)
    settings = settings or os.path.join(HERE, 'bambu_templates', 'project_settings_a2l.json')
    n = len(stls); nid = 0
    main_objs, items, files, rels, cfg_obj, cfg_plates, cfg_asm, report = [], [], {}, [], [], [], [], []
    for pi, stl in enumerate(stls):
        bodies = load_objs(stl)
        allv = np.concatenate([b[0] for b in bodies])
        cx = (allv[:, 0].min() + allv[:, 0].max()) / 2; cy = (allv[:, 1].min() + allv[:, 1].max()) / 2
        zmin = allv[:, 2].min()
        ox, oy = plate_origin(pi, n, bw, bh)
        pname = names[pi] if names else os.path.splitext(os.path.basename(stl))[0]
        inst, lo, hi = [], np.array([1e9, 1e9]), np.array([-1e9, -1e9])
        cents = [((vv[:, :2].min(0) + vv[:, :2].max(0)) / 2) for vv, _ in bodies]
        bnames = body_names(stl, cents)
        for bi, (vv, tt) in enumerate(bodies, 1):
            bcx = (vv[:, 0].min() + vv[:, 0].max()) / 2; bcy = (vv[:, 1].min() + vv[:, 1].max()) / 2
            local = vv - np.array([bcx, bcy, zmin])          # body-local mesh: XY-centred, z from 0
            part_id = nid + 1; obj_id = nid + 2; nid += 2
            base = bnames[bi - 1]
            bname = ("%s %d" % (base, bi)) if base else "%s_%02d" % (pname, bi)
            vs = "".join('<vertex x="%.5f" y="%.5f" z="%.5f"/>' % tuple(p) for p in local)
            ts = "".join('<triangle v1="%d" v2="%d" v3="%d"/>' % tuple(t) for t in tt)
            path = '3D/Objects/object-%d.model' % obj_id
            files[path] = ('<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" xmlns:slic3rpe="http://schemas.slic3r.org/3mf/2017/06" '
                           'xmlns:p="http://schemas.microsoft.com/3dmanufacturing/production/2015/06" xmlns:BambuStudio="http://schemas.bambulab.com/package/2021" requiredextensions="p" >'
                           '<metadata name="BambuStudio:3mfVersion"> 1 </metadata><resources><object id="%d" type="model"><mesh><vertices>%s</vertices><triangles>%s</triangles></mesh></object></resources><build/></model>'
                           % (part_id, vs, ts))
            rels.append('<Relationship Target="/%s" Id="rel-%d" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>' % (path, obj_id))
            u = str(uuid.uuid4())
            main_objs.append('<object id="%d" p:uuid="%s" type="model"><components><component p:path="/%s" objectid="%d"/></components></object>' % (obj_id, u, path, part_id))
            wx = ox + bw / 2 + (bcx - cx); wy = oy + bh / 2 + (bcy - cy)
            items.append('<item objectid="%d" p:uuid="%s" transform="1 0 0 0 1 0 0 0 1 %.4f %.4f 0" printable="1"/>' % (obj_id, u + "2", wx, wy))
            cfg_obj.append('<object id="%d"><metadata key="name" value="%s"/><metadata key="extruder" value="1"/>%s'
                           '<part id="%d" subtype="normal_part"><metadata key="name" value="%s"/><metadata key="extruder" value="1"/>'
                           '<mesh_stat edges_fixed="0" degenerate_facets="0" facets_removed="0" facets_reversed="0" backwards_edges="0"/></part></object>'
                           % (obj_id, esc(bname), object_settings(base, prof) if base else '', part_id, esc(bname)))
            inst.append('<model_instance><metadata key="object_id" value="%d"/><metadata key="instance_id" value="0"/></model_instance>' % obj_id)
            cfg_asm.append('<assemble_item object_id="%d" instance_id="0" offset="0 0 0"/>' % obj_id)
            ext = (vv[:, :2].max(0) - vv[:, :2].min(0)) / 2
            lo = np.minimum(lo, [wx - ox - ext[0], wy - oy - ext[1]]); hi = np.maximum(hi, [wx - ox + ext[0], wy - oy + ext[1]])
        cfg_plates.append('<plate><metadata key="plater_id" value="%d"/><metadata key="plater_name" value="%s"/>%s<metadata key="filament_maps" value="1"/></plate>' % (pi + 1, esc(pname), "".join(inst)))
        report.append((pname, len(bodies), lo[0], bw - hi[0], lo[1], bh - hi[1], allv[:, 2].max() - zmin))
    model = ('<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" %s><metadata name="Application">BambuStudio-02.00.00.00</metadata>'
             '<metadata name="Title">%s</metadata><resources>%s</resources><build p:uuid="%s">%s</build></model>'
             % (NS_MODEL, esc(os.path.splitext(os.path.basename(out))[0]), "".join(main_objs), str(uuid.uuid4()), "".join(items)))
    cfg = '<?xml version="1.0" encoding="UTF-8"?>\n<config>%s%s<assemble>%s</assemble></config>' % ("".join(cfg_obj), "".join(cfg_plates), "".join(cfg_asm))
    ct = ('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
          '<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>'
          '<Default Extension="png" ContentType="image/png"/><Default Extension="gcode" ContentType="text/x.gcode"/></Types>')
    rootrels = ('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                '<Relationship Id="rel-1" Target="/3D/3dmodel.model" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
    modrels = '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">%s</Relationships>' % "".join(rels)
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('[Content_Types].xml', ct); z.writestr('_rels/.rels', rootrels)
        z.writestr('3D/3dmodel.model', model); z.writestr('3D/_rels/3dmodel.model.rels', modrels)
        for p, c in files.items(): z.writestr(p, c)
        z.writestr('Metadata/model_settings.config', cfg)
        z.writestr('Metadata/project_settings.config', open(settings).read())
    return report

if __name__ == '__main__':
    a = sys.argv[1:]; bw, bh, st = 330.0, 320.0, None
    if '--bed' in a:
        i = a.index('--bed'); bw, bh = (float(x) for x in a[i + 1].split('x')); del a[i:i + 2]
    if '--settings' in a:
        i = a.index('--settings'); st = a[i + 1]; del a[i:i + 2]
    profile = None
    if '--profile' in a:
        i = a.index('--profile'); profile = a[i + 1]; del a[i:i + 2]
    names = None
    if '--names' in a:
        i = a.index('--names'); names = [l.strip() for l in open(a[i + 1]) if l.strip()]; del a[i:i + 2]
        names = ['%d %s' % (k + 1, n) for k, n in enumerate(names)]
        if len(names) != len(a) - 1: sys.exit('--names has %d lines for %d plates' % (len(names), len(a) - 1))
    rep = build(a[1:], a[0], bw, bh, st, names, profile)
    cols = max(1, math.ceil(math.sqrt(len(rep))))
    print('%d plates (%d columns), %d parts -> %s' % (len(rep), cols, sum(r[1] for r in rep), a[0]))
    for name, nb, l, r, b, t, h in rep:
        mn = min(l, r, b, t); print('  %-22s %2d parts  margins L%.1f R%.1f B%.1f T%.1f (min %.1f mm)  height %.1f%s' % (name, nb, l, r, b, t, mn, h, '   <-- TIGHT' if mn < 5 else ''))

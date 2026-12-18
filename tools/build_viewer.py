#!/usr/bin/env python3
"""Build the data the web viewer (tools/viewer/) shows for one project.

usage: tools/build_viewer.py projects/<name> [--modes A,B] [--jobs N] [--plates-only] [--no-checks] [--cache DIR] [--bundle OUT_DIR]

Reads   projects/<name>/viewer/viewer.json       (hand-written: parts, instances, steps, checks; see docs/VIEWER.md)
        projects/<name>/viewer/export_parts.scad (places each instance in its assembled pose, one OpenSCAD run per instance)
        projects/<name>/exports/<mode>/*.3mf     (the print plates; the 3MF is the source of truth for the plates view)
Writes  projects/<name>/exports/viewer/index.json
        projects/<name>/exports/viewer/<mode>/manifest.json   instances, parts, steps, checks
        projects/<name>/exports/viewer/<mode>/plates.json     packages -> plates -> placed objects
        projects/<name>/exports/viewer/<mode>/meshes/*.vmesh  binary meshes (format in docs/VIEWER.md)

Gates (exit 1 when one fails): every instance exports and is watertight; CAD-pose instances are contained in the design's own
assembly; instances of one group do not overlap each other (sum of volumes = union volume); derived poses do not interfere with their
neighbours unless viewer.json lists the known reason; each interference check has a positive control; every step target exists and
every instance is used; every plated object sits inside the bed after removing the plate offset.
"""
import argparse, concurrent.futures as cf, hashlib, json, math, os, re, shutil, struct, subprocess, sys, tempfile, time, zipfile
import xml.etree.ElementTree as ET
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import stlcheck  # noqa: E402  (load() / info(): STL reader and volume)

SCAD_SH = os.path.join(HERE, "scad.sh")
VMESH_MAGIC = b"VMS1"


# ----------------------------------------------------------------------------------------------------------------------------------
# meshes
# ----------------------------------------------------------------------------------------------------------------------------------
def weld(tris, nd=3):
    """(n,3,3) triangles -> (verts (m,3) float32, faces (k,3) int) with identical vertices merged and degenerate faces dropped."""
    v = np.asarray(tris, dtype=np.float64).reshape(-1, 3)
    q = np.round(v, nd)
    uniq, inv = np.unique(q, axis=0, return_inverse=True)
    f = inv.reshape(-1, 3)
    keep = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])
    return uniq.astype(np.float32), f[keep].astype(np.uint32)


def volume_of(verts, faces):
    a, b, c = (verts[faces[:, i]].astype(np.float64) for i in range(3))
    return float(np.einsum("ij,ij->i", a, np.cross(b, c)).sum() / 6.0)


def write_vmesh(path, verts, faces):
    """VMS1: magic, uint32 nverts, uint32 nfaces, uint32 flags (bit0 = uint16 indices), float32 bbox[6], float32 xyz[nverts*3], indices."""
    nv, nf = len(verts), len(faces)
    idx16 = nv < 65536
    lo, hi = (verts.min(0), verts.max(0)) if nv else (np.zeros(3), np.zeros(3))
    with open(path, "wb") as fh:
        fh.write(VMESH_MAGIC + struct.pack("<III", nv, nf, 1 if idx16 else 0))
        fh.write(struct.pack("<6f", *lo, *hi))
        fh.write(np.ascontiguousarray(verts, dtype="<f4").tobytes())
        fh.write(np.ascontiguousarray(faces, dtype="<u2" if idx16 else "<u4").tobytes())
    return [round(float(x), 3) for x in (*lo, *hi)]


def read_vmesh(path):
    b = open(path, "rb").read()
    assert b[:4] == VMESH_MAGIC
    nv, nf, fl = struct.unpack_from("<III", b, 4)
    o = 4 + 12 + 24
    verts = np.frombuffer(b, "<f4", nv * 3, o).reshape(-1, 3)
    o += nv * 12
    faces = np.frombuffer(b, "<u2" if fl & 1 else "<u4", nf * 3, o).reshape(-1, 3)
    return verts, faces


# ----------------------------------------------------------------------------------------------------------------------------------
# OpenSCAD instance export
# ----------------------------------------------------------------------------------------------------------------------------------
class Exporter:
    def __init__(self, project_dir, spec, tmp, jobs):
        self.pd, self.spec, self.tmp = project_dir, spec, tmp
        self.scad = os.path.join(project_dir, spec["export_scad"])
        self.defs = spec.get("export_defs", {})
        self.pool = cf.ThreadPoolExecutor(max_workers=jobs)
        self.n = 0

    def run(self, mode_var, fmode, extra_defs, out):
        """one OpenSCAD run; returns (ok, stdout+stderr). OpenSCAD writes no file for an empty result: that is returned as ok with no file."""
        if os.path.exists(out):
            os.remove(out)
        cmd = [SCAD_SH, "-o", out, "-D", 'render_part="none"', "-D", f'{mode_var}="{fmode}"']
        for k, v in {**self.defs, **extra_defs}.items():
            cmd += ["-D", f"{k}={v}"]
        cmd.append(self.scad)
        r = subprocess.run(cmd, capture_output=True, text=True)
        return r.returncode == 0, (r.stdout or "") + (r.stderr or "")

    def instance(self, mode_var, fmode, vp, vk, extra=None):
        self.n += 1
        out = os.path.join(self.tmp, f"i{self.n}_{vp}_{vk}.stl")
        defs = {"vp": f'"{vp}"', "vk": str(vk), **(extra or {})}
        ok, log = self.run(mode_var, fmode, defs, out)
        return ok, log, out

    def check(self, mode_var, fmode, a, b, defs=None, shift=None):
        """volume (mm3) of intersection(a, b); 0 when OpenSCAD reports an empty result."""
        self.n += 1
        out = os.path.join(self.tmp, f"c{self.n}.stl")
        d = {"vp": '"chk"', "chk_a": f'"{a}"', "chk_b": f'"{b}"', **(defs or {})}
        if shift:
            d["chk_shift"] = f"[{shift[0]},{shift[1]},{shift[2]}]"
        ok, log = self.run(mode_var, fmode, d, out)
        if os.path.exists(out):
            return max(0.0, abs(stlcheck.info(out)["vol"])), log
        return 0.0, log


def parse_viewer_params(log):
    p = {}
    for m in re.finditer(r'VIEWERPARAM (\S+) (\S+)"', log):
        try:
            p[m.group(1)] = float(m.group(2))
        except ValueError:
            p[m.group(1)] = m.group(2)
    return p


# ----------------------------------------------------------------------------------------------------------------------------------
# 3MF plates
# ----------------------------------------------------------------------------------------------------------------------------------
NS = {"m": "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"}
RE_V = re.compile(r'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"')
RE_T = re.compile(r'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"')


def parse_3mf(path):
    """-> dict(objects={id: dict(name, walls, top, infill, mesh_path, verts, faces)}, items=[(objectid, [12 floats])], plates=[dict(name, ids)])"""
    z = zipfile.ZipFile(path)
    main = ET.fromstring(z.read("3D/3dmodel.model"))
    res = {}
    for o in main.iter("{%s}object" % NS["m"]):
        comp = o.find("m:components/m:component", NS)
        if comp is not None:
            pth = [v for k, v in comp.attrib.items() if k.endswith("path")][0].lstrip("/")
            res[o.get("id")] = (pth, comp.get("objectid"))
    items = []
    for it in main.iter("{%s}item" % NS["m"]):
        items.append((it.get("objectid"), [float(x) for x in it.get("transform").split()]))
    cfg = ET.fromstring(z.read("Metadata/model_settings.config"))
    info, plates = {}, []
    for o in cfg.findall("object"):
        md = {m.get("key"): m.get("value") for m in o.findall("metadata")}
        info[o.get("id")] = md
    for p in cfg.findall("plate"):
        md = {m.get("key"): m.get("value") for m in p.findall("metadata")}
        ids = [mi.find("metadata[@key='object_id']").get("value") for mi in p.findall("model_instance")]
        plates.append({"name": md.get("plater_name", ""), "ids": ids})
    objs = {}
    for oid, (pth, inner) in res.items():
        txt = z.read(pth).decode("utf8")
        v = np.array(RE_V.findall(txt), dtype=np.float64).reshape(-1, 3)
        f = np.array(RE_T.findall(txt), dtype=np.uint32).reshape(-1, 3)
        md = info.get(oid, {})
        objs[oid] = dict(name=md.get("name", oid), walls=md.get("wall_loops"), top=md.get("top_shell_layers"),
                         infill=md.get("sparse_infill_density"), verts=v, faces=f)
    return dict(objects=objs, items=items, plates=plates)


def apply_m(v, m):
    """3MF transform: 'm00 m01 m02 m10 m11 m12 m20 m21 m22 tx ty tz', row vectors: v' = v . M + t."""
    M = np.array(m[:9]).reshape(3, 3)
    return v @ M + np.array(m[9:12])


def plate_offsets(n, bed):
    cols = math.ceil(math.sqrt(n)) if n else 1
    return [((k % cols) * 1.2 * bed[0], -(k // cols) * 1.2 * bed[1]) for k in range(n)]


def build_plates(mode_dir, exp_dir, bed, spec, log):
    """parse every package 3MF of a mode -> plates.json + deduplicated meshes. returns (plates_doc, problems)"""
    problems = []
    pkgs = []
    names = sorted(f[:-4] for f in os.listdir(exp_dir) if f.endswith(".3mf"))
    want = spec.get("packages")
    for n in names:
        if want is not None and n not in want:
            continue
        if want is None and not os.path.exists(os.path.join(exp_dir, n + ".layout.png")):
            continue
        pkgs.append(n)
    mesh_dir = os.path.join(mode_dir, "meshes")
    os.makedirs(mesh_dir, exist_ok=True)
    seen = {}
    titles = spec.get("package_titles", {})
    out = []
    for pk in pkgs:
        t3 = parse_3mf(os.path.join(exp_dir, pk + ".3mf"))
        offs = plate_offsets(len(t3["plates"]), bed)
        item_by_obj = {}
        for oid, m in t3["items"]:
            item_by_obj.setdefault(oid, []).append(m)
        plates = []
        total_h = 0.0
        for pi, pl in enumerate(t3["plates"]):
            ox, oy = offs[pi]
            entries, lo_all, hi_all = [], np.full(3, 1e9), np.full(3, -1e9)
            for oid in pl["ids"]:
                ob = t3["objects"][item_by_obj and oid]
                m = item_by_obj[oid].pop(0)
                verts, faces = weld(ob["verts"][ob["faces"]])
                h = hashlib.sha1(verts.tobytes() + faces.tobytes()).hexdigest()[:12]
                fn = f"p_{h}.vmesh"
                if h not in seen:
                    seen[h] = write_vmesh(os.path.join(mesh_dir, fn), verts, faces)
                w = apply_m(ob["verts"], m)
                lo, hi = w.min(0) - np.array([ox, oy, 0]), w.max(0) - np.array([ox, oy, 0])
                lo_all, hi_all = np.minimum(lo_all, lo), np.maximum(hi_all, hi)
                if lo[0] < -0.01 or lo[1] < -0.01 or hi[0] > bed[0] + 0.01 or hi[1] > bed[1] + 0.01:
                    problems.append(f"{pk} plate {pi + 1}: '{ob['name']}' leaves the {bed[0]:g} x {bed[1]:g} bed ({lo[:2].round(1)} .. {hi[:2].round(1)})")
                if lo[2] < -0.01:
                    problems.append(f"{pk} plate {pi + 1}: '{ob['name']}' goes below the bed (z {lo[2]:.2f})")
                part = re.sub(r"\s+\d+$", "", ob["name"])
                entries.append(dict(part=part, name=ob["name"], mesh="meshes/" + fn,
                                    m=[round(x, 5) for x in m], at=[round(-ox, 3), round(-oy, 3)],
                                    walls=ob["walls"], top=ob["top"], infill=ob["infill"],
                                    vol=round(volume_of(verts, faces), 1), bbox=[round(float(x), 2) for x in (*lo, *hi)]))
            hm = re.search(r"\(~([\d.]+)\s*h\)", pl["name"])
            hours = float(hm.group(1)) if hm else None
            total_h += hours or 0.0
            margin = min(lo_all[0], lo_all[1], bed[0] - hi_all[0], bed[1] - hi_all[1]) if entries else None
            plates.append(dict(n=pi + 1, name=pl["name"], hours=hours, margin=None if margin is None else round(float(margin), 1),
                               height=round(float(hi_all[2]), 1) if entries else 0, items=entries))
        out.append(dict(id=pk, title=titles.get(pk, pk.replace("_", " ")), file=f"{pk}.3mf", plates=plates, hours=round(total_h, 1)))
        log(f"  plates: {pk}: {len(plates)} plate(s), {sum(len(p['items']) for p in plates)} objects, {total_h:.1f} h")
    return dict(bed=bed, packages=out), problems


# ----------------------------------------------------------------------------------------------------------------------------------
# spec helpers
# ----------------------------------------------------------------------------------------------------------------------------------
def read_conf(path):
    d = {}
    for line in open(path):
        m = re.match(r"\s*([A-Z_][A-Z_0-9]*)=(\"([^\"]*)\"|'([^']*)'|([^\s#]*))", line)
        if m:
            d[m.group(1)] = m.group(3) if m.group(3) is not None else (m.group(4) if m.group(4) is not None else m.group(5))
    return d


def validate_spec(spec, mode_key):
    """static consistency of viewer.json for one mode; returns list of problems"""
    pr = []
    ids = {i["id"] for i in spec["instances"] if mode_key in i.get("modes", [mode_key])}
    allids = {i["id"] for i in spec["instances"]}
    parts = spec["parts"]
    for i in spec["instances"]:
        if i["part"] not in parts:
            pr.append(f"instance {i['id']}: unknown part {i['part']}")
        if i["group"] not in spec["groups"]:
            pr.append(f"instance {i['id']}: unknown group {i['group']}")
    used = set()
    stepids = set()
    for st in spec["steps"]:
        if st["id"] in stepids:
            pr.append(f"duplicate step id {st['id']}")
        stepids.add(st["id"])
        if mode_key not in st.get("modes", [mode_key]):
            continue
        for mv in st["moves"]:
            for t in mv["to"]:
                if t.startswith("@"):
                    if t[1:] not in spec["groups"]:
                        pr.append(f"step {st['id']}: unknown group {t}")
                elif t not in allids:
                    pr.append(f"step {st['id']}: unknown instance {t}")
                elif t not in ids:
                    pr.append(f"step {st['id']}: instance {t} does not exist in mode {mode_key}")
                else:
                    used.add(t)
        for t in st.get("camera", {}).get("focus", []):
            if t not in allids:
                pr.append(f"step {st['id']}: camera focus {t} is not an instance")
    for i in sorted(ids - used):
        pr.append(f"instance {i} is never placed by a step in mode {mode_key}")
    return pr


# ----------------------------------------------------------------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--modes", default="")
    ap.add_argument("--jobs", type=int, default=os.cpu_count() or 4)
    ap.add_argument("--plates-only", action="store_true")
    ap.add_argument("--no-checks", action="store_true")
    ap.add_argument("--bundle", default="")
    a = ap.parse_args()

    pd = os.path.abspath(a.project)
    spec = json.load(open(os.path.join(pd, "viewer", "viewer.json")))
    conf = read_conf(os.path.join(pd, "build.conf"))
    printer = read_conf(os.path.join(REPO, "printers", conf.get("PRINTER", spec.get("printer", "")) + ".conf"))
    bed = [float(x) for x in printer["BED"].lower().split("x")]
    mode_var = conf["MODE_VAR"]
    out_root = os.path.join(pd, "exports", "viewer")
    keys = [k for k in (a.modes.split(",") if a.modes else spec["modes"].keys())]
    failures, warnings = [], []
    t0 = time.time()

    def log(s):
        print(s, flush=True)

    index = dict(project=spec["project"], title=spec["title"], modes={}, bed=bed, min_margin=float(printer.get("MIN_MARGIN", 0) or 0), printer=conf.get("PRINTER", ""), notes=spec.get("notes", []))
    for mk in keys:
        mode = spec["modes"][mk]
        fmode = mode["fastener_mode"]
        mdir = os.path.join(out_root, fmode)
        log(f"== mode {mk}: {fmode}")
        for p in validate_spec(spec, mk):
            failures.append(f"[{mk}] spec: {p}")
        os.makedirs(os.path.join(mdir, "meshes"), exist_ok=True)

        # ---- plates (from the 3MFs) -------------------------------------------------------------------------------------------
        exp_dir = os.path.join(pd, "exports", fmode)
        plates, prob = build_plates(mdir, exp_dir, bed, spec, log)
        failures += [f"[{mk}] plates: {p}" for p in prob]
        json.dump(plates, open(os.path.join(mdir, "plates.json"), "w"), separators=(",", ":"))
        known_parts = set(spec["parts"])
        for pk in plates["packages"]:
            for pl in pk["plates"]:
                for it in pl["items"]:
                    if it["part"] not in known_parts:
                        warnings.append(f"[{mk}] plate object '{it['name']}' has no entry in viewer.json parts (shown with its raw name)")

        manifest = None
        if not a.plates_only:
            tmp = tempfile.mkdtemp(prefix="viewer_build_")
            ex = Exporter(pd, spec, tmp, a.jobs)
            try:
                insts = [i for i in spec["instances"] if mk in i.get("modes", [mk])]
                log(f"  exporting {len(insts)} instances with {a.jobs} jobs ...")
                futs = {i["id"]: ex.pool.submit(ex.instance, mode_var, fmode, i["vp"], i["vk"]) for i in insts}
                recs, vols = {}, {}
                for i in insts:
                    ok, lg, stl = futs[i["id"]].result()
                    if not ok or not os.path.exists(stl):
                        failures.append(f"[{mk}] export of {i['id']} ({i['vp']}:{i['vk']}) failed: {lg.strip().splitlines()[-1] if lg.strip() else ''}")
                        continue
                    tris = stlcheck.load(stl)
                    verts, faces = weld(tris)
                    inf = stlcheck.info(stl)
                    if inf["open_edges"]:
                        failures.append(f"[{mk}] {i['id']}: mesh not watertight ({inf['open_edges']} open edges)")
                    vol = volume_of(verts, faces)
                    fn = f"i_{i['id']}.vmesh"
                    bb = write_vmesh(os.path.join(mdir, "meshes", fn), verts, faces)
                    vols[i["id"]] = vol
                    recs[i["id"]] = dict(id=i["id"], part=i["part"], label=i.get("label"), group=i["group"], pose=i["pose"], mesh="meshes/" + fn,
                                         vol=round(vol, 1), bbox=bb, center=[round((bb[k] + bb[k + 3]) / 2, 3) for k in range(3)],
                                         tris=int(len(faces)), source=f"{i['vp']}:{i['vk']}")
                    if i["part"] in spec["parts"] and "modes" in i:
                        recs[i["id"]]["modes"] = i["modes"]
                log(f"  exported {len(recs)} instances ({sum(r['tris'] for r in recs.values())} triangles)")

                # ---- params ---------------------------------------------------------------------------------------------------
                ok, lg, _ = ex.instance(mode_var, fmode, "params", 0)
                params = parse_viewer_params(lg)
                if "stand_pivot_h" not in params:
                    failures.append(f"[{mk}] export_parts.scad printed no VIEWERPARAM lines")

                checks = []
                if not a.no_checks:
                    # ---- containment in the design's own assembly + pairwise overlap -----------------------------------------
                    futs = {}
                    for gname, cc in spec.get("containment_checks", {}).items():
                        for iid in cc["instances"]:
                            if iid in recs:
                                src = recs[iid]["source"]
                                futs[(gname, iid)] = ex.pool.submit(ex.check, mode_var, fmode, src, cc["b"] + ":0", cc.get("defs"))
                        futs[(gname, "_union")] = ex.pool.submit(ex.instance, mode_var, fmode, cc["b"], 0, {k: v for k, v in cc.get("defs", {}).items()})
                    for gname, cc in spec.get("containment_checks", {}).items():
                        worst, bad = 0.0, []
                        for iid in cc["instances"]:
                            if iid not in recs:
                                continue
                            v, _lg = futs[(gname, iid)].result()
                            frac = v / vols[iid] if vols[iid] else 0
                            worst = max(worst, abs(1 - frac))
                            if abs(1 - frac) > 0.002:
                                bad.append(f"{iid} {frac * 100:.2f}%")
                        ok, lg, stl = futs[(gname, "_union")].result()
                        uvol = abs(stlcheck.info(stl)["vol"]) if os.path.exists(stl) else 0
                        ssum = sum(vols[i] for i in cc["instances"] if i in vols)
                        d = (ssum - uvol) / uvol if uvol else 1
                        checks.append(dict(id=f"contained_{gname}", kind="containment", pass_=not bad, text=f"{len(cc['instances'])} {gname} instances are inside the design's own assembly module ({cc['b']})",
                                           detail=f"worst deviation {worst * 100:.3f}%" + (f"; outside: {', '.join(bad)}" if bad else "")))
                        # sum of parts vs union: only overlaps (press fits, self-tapping screws) make the sum larger than the union
                        okd = bool(abs(d) < 0.005)
                        checks.append(dict(id=f"overlap_{gname}", kind="overlap", pass_=okd, text=f"{gname}: sum of part volumes equals union volume (no part overlaps another)",
                                           detail=f"sum {ssum:.0f} mm3, union {uvol:.0f} mm3, difference {d * 100:+.3f}%"))
                        if bad:
                            failures.append(f"[{mk}] containment {gname}: {', '.join(bad)}")
                        if not okd:
                            failures.append(f"[{mk}] overlap {gname}: sum {ssum:.0f} vs union {uvol:.0f} mm3 ({d * 100:+.3f}%)")
                    # ---- derived-pose checks ---------------------------------------------------------------------------------
                    dc = [c for c in spec.get("derived_checks", []) if mk in c.get("modes", [mk])]
                    futs = []
                    for c in dc:
                        f1 = ex.pool.submit(ex.check, mode_var, fmode, c["a"], c["b"])
                        ctrl = [] if c.get("inside") else [ex.pool.submit(ex.check, mode_var, fmode, c["a"], c["b"], None, sh)
                                                         for sh in ([2, 0, 0], [-2, 0, 0], [0, 2, 0], [0, -2, 0], [0, 0, -3], [0, 0, 3])]
                        futs.append((c, f1, ctrl))
                    for c, f1, ctrl in futs:
                        v, _lg = f1.result()
                        if c.get("inside"):
                            avol = vols.get(next((i for i, r in recs.items() if r["source"] == c["a"]), ""), 0)
                            okc = bool(avol > 0 and abs(v / avol - 1) < 0.005)
                            checks.append(dict(id=c["id"], kind="derived", pass_=okc, text=c["desc"], detail=f"{v:.1f} of {avol:.1f} mm3 inside"))
                            if not okc:
                                failures.append(f"[{mk}] derived check {c['id']}: {v:.1f} of {avol:.1f} mm3 inside")
                            continue
                        pos = max(r.result()[0] for r in ctrl)
                        control_ok = bool(pos > 1.0)
                        okc = bool(v <= c.get("max", 1.0))
                        known = c.get("known")
                        checks.append(dict(id=c["id"], kind="derived", pass_=okc or bool(known), text=c["desc"], known=known,
                                           detail=f"overlap {v:.1f} mm3 (limit {c.get('max', 1.0):g}); positive control (part nudged 2-3 mm): {pos:.1f} mm3 {'ok' if control_ok else 'NOT NON-EMPTY: check proves nothing'}"))
                        if not control_ok:
                            failures.append(f"[{mk}] derived check {c['id']}: positive control stayed empty")
                        if not okc and not known:
                            failures.append(f"[{mk}] derived check {c['id']}: overlap {v:.1f} mm3 > {c.get('max', 1.0):g}")
                        if not okc and known:
                            warnings.append(f"[{mk}] known: {c['id']} overlaps {v:.1f} mm3 ({known})")
                    for c in checks:
                        log(f"  {'PASS' if c['pass_'] else 'FAIL'}  {c['text']}: {c['detail']}")

                parts_used = {r["part"] for r in recs.values()}
                manifest = dict(schema=1, project=spec["project"], mode=mk, fastener_mode=fmode, label=mode["label"], short=mode["short"],
                                params=params, parts={k: v for k, v in spec["parts"].items()}, stages=spec["stages"], groups=spec["groups"],
                                cameras=spec["cameras"], instances=list(recs.values()),
                                steps=[s for s in spec["steps"] if mk in s.get("modes", [mk])], checks=[{**{k: v for k, v in c.items() if k != "pass_"}, "pass": bool(c["pass_"])} for c in checks],
                                notes=spec.get("notes", []), bed=bed, sources=dict(scad_sha1=hashlib.sha1(open(ex.scad, "rb").read()).hexdigest()[:12]))
                json.dump(manifest, open(os.path.join(mdir, "manifest.json"), "w"), indent=1)
            finally:
                ex.pool.shutdown(wait=True)
                shutil.rmtree(tmp, ignore_errors=True)
        index["modes"][mk] = dict(fastener_mode=fmode, label=mode["label"], dir=fmode, manifest=None if manifest is None else f"{fmode}/manifest.json", plates=f"{fmode}/plates.json")
    json.dump(index, open(os.path.join(out_root, "index.json"), "w"), indent=1)

    if a.bundle:
        b = os.path.abspath(a.bundle)
        marker = os.path.join(b, ".viewer-bundle")
        if os.path.exists(b):
            # only ever replace a folder this tool made itself; never delete someone's directory
            if not os.path.exists(marker):
                log(f"FAIL  --bundle {b} exists and is not a viewer bundle (no .viewer-bundle marker); choose a new folder")
                sys.exit(1)
            shutil.rmtree(b)
        shutil.copytree(os.path.join(HERE, "viewer"), b, ignore=shutil.ignore_patterns("test", "node_modules"))
        open(marker, "w").write("written by tools/build_viewer.py --bundle\n")
        shutil.copytree(out_root, os.path.join(b, "data"))
        log(f"bundle written to {b} (serve that folder with any static server; open index.html, it finds ./data by itself)")

    size = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(out_root) for f in fs)
    log(f"\nviewer data: {out_root} ({size / 1e6:.1f} MB) in {time.time() - t0:.0f} s")
    for w in warnings:
        log("WARN  " + w)
    for f in failures:
        log("FAIL  " + f)
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()

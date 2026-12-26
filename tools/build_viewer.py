#!/usr/bin/env python3
"""Build the data the web viewer (tools/viewer/) shows for one project.

usage: tools/build_viewer.py projects/<name> [--modes A,B] [--jobs N] [--plates-only] [--no-checks] [--bundle OUT_DIR]
       tools/build_viewer.py projects/<name> --init        write a starter viewer/viewer.json + viewer/export_parts.scad

Reads   projects/<name>/viewer/viewer.json       (hand-written: parts, instances, steps, checks; tools/viewer/AGENTS.md, docs/VIEWER.md)
                                                  optional: without it the viewer still shows the print plates (plates-only)
        projects/<name>/viewer/export_parts.scad (places each instance in its assembled pose, one OpenSCAD run per instance)
        projects/<name>/exports/<mode>/*.3mf     (the print plates; the 3MF is the source of truth for the plates view)
Writes  projects/<name>/exports/viewer/index.json                 modes, files, build hash
        projects/<name>/exports/viewer/ASSEMBLY.md                the assembly instructions as text, generated from the same steps
        projects/<name>/exports/viewer/<mode>/manifest.json(.gz)  instances, parts, steps, poses, controls, checks
        projects/<name>/exports/viewer/<mode>/assembly.vpk.gz     assembly meshes, in the order the steps need them (streamed)
        projects/<name>/exports/viewer/<mode>/plates.json(.gz)    packages -> plates -> placed objects
        projects/<name>/exports/viewer/<mode>/plates.vpk.gz       plate meshes (loaded when the Plates view first opens)
        The plain .json files are for people, agents and git diffs; the browser reads the .gz copies. Pack format: docs/VIEWER.md.

Gates (exit 1 when one fails): every instance exports and is watertight; CAD-pose instances are contained in the design's own
assembly; instances of one group do not overlap each other (sum of volumes = union volume); derived poses do not interfere with their
neighbours unless viewer.json lists the known reason; each interference check has a positive control; every step target exists and
every instance is used; every plated object sits inside the bed after removing the plate offset.
"""
import argparse, concurrent.futures as cf, glob, gzip, hashlib, io, json, math, os, re, shutil, struct, subprocess, sys, tempfile, time, zipfile
import xml.etree.ElementTree as ET
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import stlcheck  # noqa: E402  (load() / info(): STL reader and volume)
try:
    import manifold3d as _mf   # in-process booleans for the CAD checks (pip install manifold3d); OpenSCAD runs them otherwise
except ImportError:
    _mf = None

SCAD_SH = os.path.join(HERE, "scad.sh")
PACK_MAGIC = b"VPK1"
CREASE_DEG = 32.0          # edge lines: dihedral angle above this (same rule as three.js EdgesGeometry(geo, 32))
FORMAT = 2


# ----------------------------------------------------------------------------------------------------------------------------------
# meshes
# ----------------------------------------------------------------------------------------------------------------------------------
def weld(tris, nd=3):
    """(n,3,3) triangles -> (verts (m,3) float32, faces (k,3) int) with identical vertices merged and degenerate faces dropped."""
    v = np.asarray(tris, dtype=np.float64).reshape(-1, 3)
    q = np.round(v, nd)
    iq = np.rint(q * 10 ** nd).astype(np.int64)
    iq -= iq.min(0) if len(iq) else 0
    if len(iq) and (iq.max(0) < 1 << 21).all():
        # one int64 key per vertex (21 bits per axis = 2 m at 1 um), same sorted order as np.unique(axis=0) on the rows but ~10x faster
        _, first, inv = np.unique((iq[:, 0] << 42) | (iq[:, 1] << 21) | iq[:, 2], return_index=True, return_inverse=True)
        uniq = q[first] + 0.0      # -0.0 -> 0.0: which copy came first must not change the mesh id
    else:
        uniq, inv = np.unique(q + 0.0, axis=0, return_inverse=True)
    f = inv.reshape(-1, 3)
    keep = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])
    return uniq.astype(np.float32), f[keep].astype(np.uint32)


def volume_of(verts, faces):
    a, b, c = (verts[faces[:, i]].astype(np.float64) for i in range(3))
    return float(np.einsum("ij,ij->i", a, np.cross(b, c)).sum() / 6.0)


def mesh_mass_props(verts, faces):
    """Exact tetrahedral closed-mesh mass properties (unit density, mm units) about the centre of mass."""
    v = verts.astype(np.float64)
    v0, v1, v2 = v[faces[:, 0]], v[faces[:, 1]], v[faces[:, 2]]
    sv = np.einsum("ij,ij->i", v0, np.cross(v1, v2)) / 6.0
    vol = float(sv.sum())
    if abs(vol) < 1e-12:
        c = v.mean(0) if len(v) else np.zeros(3)
        return dict(vol=0.0, com=c, ixx=0.0, iyy=0.0, izz=0.0)
    sign = 1.0 if vol > 0 else -1.0
    sv = sv * sign
    vol = abs(vol)
    com = ((v0 + v1 + v2) * (sv[:, None] / 4.0)).sum(0) / vol
    a, b, c = v0 - com, v1 - com, v2 - com
    sv_c = np.einsum("ij,ij->i", a, np.cross(b, c)) * (sign / 6.0)
    m2 = ((a * a + b * b + c * c + (a + b + c) ** 2) * (sv_c[:, None] / 20.0)).sum(0)
    return dict(vol=vol, com=com, ixx=float(m2[1] + m2[2]), iyy=float(m2[0] + m2[2]), izz=float(m2[0] + m2[1]))


def crease_edges(verts, faces, deg=CREASE_DEG):
    """index pairs (k,2) of the edges a viewer draws as lines: boundary / non-manifold edges and edges whose two faces meet at
    more than `deg` degrees. Precomputed here so the browser does no per-mesh edge search on load."""
    if not len(faces):
        return np.zeros((0, 2), np.uint32)
    v = verts.astype(np.float64)
    n = np.cross(v[faces[:, 1]] - v[faces[:, 0]], v[faces[:, 2]] - v[faces[:, 0]])
    ln = np.linalg.norm(n, axis=1)
    good = ln > 1e-12
    f, n = faces[good], n[good] / ln[good, None]
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]])
    fi = np.tile(np.arange(len(f)), 3)
    es = np.sort(e, axis=1).astype(np.int64)
    key = es[:, 0] * (int(es.max()) + 1) + es[:, 1]
    order = np.argsort(key, kind="stable")
    _, start, counts = np.unique(key[order], return_index=True, return_counts=True)
    pick = [start[counts == 1], start[counts > 2]]
    two = start[counts == 2]
    a, b = fi[order[two]], fi[order[two + 1]]
    pick.append(two[(n[a] * n[b]).sum(1) <= math.cos(math.radians(deg)) + 1e-9])
    sel = np.sort(np.concatenate(pick))
    return es[order[sel]].astype(np.uint32)


def quantize(verts):
    """float xyz -> (uint16 xyz, bbox): 16-bit steps across the bbox; error <= extent / 131070 per axis (0.003 mm on a 400 mm part)"""
    lo, hi = (verts.min(0), verts.max(0)) if len(verts) else (np.zeros(3), np.zeros(3))
    lo, hi = lo.astype(np.float32), hi.astype(np.float32)
    ext = np.where(hi - lo > 0, hi - lo, 1).astype(np.float64)
    q = np.round((verts.astype(np.float64) - lo) / ext * 65535).clip(0, 65535).astype("<u2")
    return q, [float(x) for x in (*lo, *hi)]


def dequantize(q, bbox):
    lo, hi = np.array(bbox[:3], np.float64), np.array(bbox[3:], np.float64)
    ext = np.where(hi - lo > 0, hi - lo, 1)
    return (q.astype(np.float64) / 65535 * ext + lo).astype(np.float32)


def pack_record(rid, verts, faces):
    """one mesh record of a .vpk pack (format in docs/VIEWER.md). Returns (bytes, bbox rounded)."""
    q, bb = quantize(verts)
    edges = crease_edges(dequantize(q, bb), faces)
    nv = len(verts)
    idx16 = nv < 65536
    it = "<u2" if idx16 else "<u4"
    rid_b = rid.encode("utf8")
    body = (struct.pack("<H", len(rid_b)) + rid_b + struct.pack("<IIII", nv, len(faces), len(edges), 1 if idx16 else 0)
            + struct.pack("<6f", *bb) + q.tobytes() + np.ascontiguousarray(faces, dtype=it).tobytes()
            + np.ascontiguousarray(edges, dtype=it).tobytes())
    return struct.pack("<I", len(body)) + body, [round(x, 3) for x in bb]


def write_pack(path, records):
    """records: list of record bytes -> gzip file (mtime 0, so an unchanged build writes identical bytes and git sees no change)"""
    raw = PACK_MAGIC + struct.pack("<I", len(records)) + b"".join(records)
    write_gz(path, raw)
    return len(raw)


def write_gz(path, raw):
    buf = io.BytesIO()
    with gzip.GzipFile(filename="", mode="wb", fileobj=buf, mtime=0, compresslevel=9) as g:
        g.write(raw)
    open(path, "wb").write(buf.getvalue())


def write_json_pair(path, doc, indent=None):
    """plain .json (people, agents, git diffs) + .json.gz (what the browser fetches)"""
    txt = json.dumps(doc, indent=indent, separators=None if indent else (",", ":"))
    open(path, "w").write(txt)
    write_gz(path + ".gz", txt.encode("utf8"))


def read_pack(path):
    """-> {id: dict(verts float32 (dequantized), faces, edges, bbox)}  (used by the tests and by debugging)"""
    b = gzip.open(path).read()
    assert b[:4] == PACK_MAGIC, path
    (n,) = struct.unpack_from("<I", b, 4)
    o, out = 8, {}
    for _ in range(n):
        (ln,) = struct.unpack_from("<I", b, o)
        o += 4
        r = o
        (il,) = struct.unpack_from("<H", b, r)
        rid = b[r + 2:r + 2 + il].decode("utf8")
        r += 2 + il
        nv, nf, ne, fl = struct.unpack_from("<IIII", b, r)
        r += 16
        bb = list(struct.unpack_from("<6f", b, r))
        r += 24
        q = np.frombuffer(b, "<u2", nv * 3, r).reshape(-1, 3)
        r += nv * 6
        it, w = ("<u2", 2) if fl & 1 else ("<u4", 4)
        faces = np.frombuffer(b, it, nf * 3, r).reshape(-1, 3)
        r += nf * 3 * w
        edges = np.frombuffer(b, it, ne * 2, r).reshape(-1, 2)
        out[rid] = dict(verts=dequantize(q, bb), faces=faces, edges=edges, bbox=bb)
        o += ln
    return out


def mesh_id(prefix, verts, faces):
    return prefix + hashlib.sha1(np.ascontiguousarray(verts, "<f4").tobytes() + np.ascontiguousarray(faces, "<u4").tobytes()).hexdigest()[:12]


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


def build_plates(exp_dir, bed, spec, log):
    """parse every package 3MF of a mode -> (plates doc, problems, pack records of the distinct meshes)"""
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
    seen, records, welded = {}, [], {}
    titles = spec.get("package_titles", {})
    out = []
    # the 3MFs are parsed in parallel (regex over XML: one core each); the same object mesh in several packages is welded once
    paths = [os.path.join(exp_dir, pk + ".3mf") for pk in pkgs]
    try:
        with cf.ProcessPoolExecutor(max_workers=min(len(pkgs), os.cpu_count() or 4) or 1) as pool:
            parsed = list(pool.map(parse_3mf, paths))
    except (cf.process.BrokenProcessPool, OSError):     # no worker processes here (imported from stdin, sandbox): one at a time
        parsed = [parse_3mf(p) for p in paths]
    for pk, t3 in zip(pkgs, parsed):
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
                ob = t3["objects"][oid]
                m = item_by_obj[oid].pop(0)
                wk = hashlib.sha1(ob["verts"].tobytes() + ob["faces"].tobytes()).digest()
                if wk not in welded:
                    verts, faces = weld(ob["verts"][ob["faces"]])
                    welded[wk] = (verts, faces, mesh_id("p_", verts, faces), round(volume_of(verts, faces), 1))
                verts, faces, mid, ovol = welded[wk]
                if mid not in seen:
                    rec, seen[mid] = pack_record(mid, verts, faces)
                    records.append(rec)
                w = apply_m(ob["verts"], m)
                lo, hi = w.min(0) - np.array([ox, oy, 0]), w.max(0) - np.array([ox, oy, 0])
                lo_all, hi_all = np.minimum(lo_all, lo), np.maximum(hi_all, hi)
                if lo[0] < -0.01 or lo[1] < -0.01 or hi[0] > bed[0] + 0.01 or hi[1] > bed[1] + 0.01:
                    problems.append(f"{pk} plate {pi + 1}: '{ob['name']}' leaves the {bed[0]:g} x {bed[1]:g} bed ({lo[:2].round(1)} .. {hi[:2].round(1)})")
                if lo[2] < -0.01:
                    problems.append(f"{pk} plate {pi + 1}: '{ob['name']}' goes below the bed (z {lo[2]:.2f})")
                part = re.sub(r"\s+\d+$", "", ob["name"])
                entries.append(dict(part=part, name=ob["name"], mesh=mid,
                                    m=[round(x, 5) for x in m], at=[round(-ox, 3), round(-oy, 3)],
                                    walls=ob["walls"], top=ob["top"], infill=ob["infill"],
                                    vol=ovol, bbox=[round(float(x), 2) for x in (*lo, *hi)]))
            hm = re.search(r"\(~([\d.]+)\s*h\)", pl["name"])
            hours = float(hm.group(1)) if hm else None
            total_h += hours or 0.0
            margin = min(lo_all[0], lo_all[1], bed[0] - hi_all[0], bed[1] - hi_all[1]) if entries else None
            plates.append(dict(n=pi + 1, name=pl["name"], hours=hours, margin=None if margin is None else round(float(margin), 1),
                               height=round(float(hi_all[2]), 1) if entries else 0, items=entries))
        out.append(dict(id=pk, title=titles.get(pk, pk.replace("_", " ")), file=f"{pk}.3mf", plates=plates, hours=round(total_h, 1)))
        log(f"  plates: {pk}: {len(plates)} plate(s), {sum(len(p['items']) for p in plates)} objects, {total_h:.1f} h")
    doc = dict(bed=bed, packages=out)
    dp = spec.get("default_package")
    if dp:
        if any(o["id"] == dp for o in out): doc["default"] = dp   # the plate set the page opens on (the viewer already reads plates.default)
        else: problems.append(f"default_package {dp!r} is not a plate set of this mode")
    return doc, problems, records


# ----------------------------------------------------------------------------------------------------------------------------------
# expressions (same grammar as tools/viewer/js/core/expr.js: numbers, names, + - * / %, unary -, ( ), degree trig, pi)
# ----------------------------------------------------------------------------------------------------------------------------------
_EXPR_TOK = re.compile(r"\s*(?:(\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(\S))")
_D = math.pi / 180
_EXPR_FN = dict(sin=lambda a: math.sin(a * _D), cos=lambda a: math.cos(a * _D), tan=lambda a: math.tan(a * _D),
                asin=lambda x: math.asin(x) / _D, acos=lambda x: math.acos(x) / _D, atan=lambda x: math.atan(x) / _D,
                atan2=lambda y, x: math.atan2(y, x) / _D, sqrt=math.sqrt, abs=abs, min=min, max=max, round=round,
                floor=math.floor, ceil=math.ceil)


def expr_eval(src, scope, names=None):
    """evaluate a viewer.json number-or-expression; `names` (a set) collects the free names. Raises ValueError."""
    if isinstance(src, (int, float)) and not isinstance(src, bool):
        return float(src)
    if not isinstance(src, str):
        raise ValueError(f"expected a number or an expression, got {src!r}")
    toks, pos = [], 0
    while pos < len(src):
        m = _EXPR_TOK.match(src, pos)
        if not m or m.end() == pos:
            break
        pos = m.end()
        if m.group(1):
            toks.append(("num", float(m.group(1))))
        elif m.group(2):
            toks.append(("name", m.group(2)))
        elif m.group(3):
            if m.group(3) not in "+-*/%(),":
                raise ValueError(f'expression "{src}": unexpected "{m.group(3)}"')
            toks.append(("op", m.group(3)))
    i = [0]

    def peek():
        return toks[i[0]] if i[0] < len(toks) else (None, None)

    def take():
        t = peek()
        i[0] += 1
        return t

    def primary():
        k, v = take()
        if k == "num":
            return v
        if k == "op" and v == "(":
            r = add()
            if take()[1] != ")":
                raise ValueError(f'expression "{src}": expected ")"')
            return r
        if k == "op" and v in "+-":
            r = primary()
            return -r if v == "-" else r
        if k == "name":
            if peek()[1] == "(":
                take()
                args = []
                if peek()[1] != ")":
                    args.append(add())
                    while peek()[1] == ",":
                        take()
                        args.append(add())
                if take()[1] != ")":
                    raise ValueError(f'expression "{src}": expected ")"')
                if v not in _EXPR_FN:
                    raise ValueError(f'expression "{src}": unknown function {v}')
                return _EXPR_FN[v](*args)
            if v == "pi":
                return math.pi
            if names is not None:
                names.add(v)
            if v not in scope:
                if names is not None:
                    return 1.0          # name collection only
                raise ValueError(f'expression "{src}": unknown name {v}')
            return float(scope[v])
        raise ValueError(f'expression "{src}": unexpected {v!r}')

    def mul():
        a = primary()
        while peek()[0] == "op" and peek()[1] in "*/%":
            op = take()[1]
            b = primary()
            a = a * b if op == "*" else (a / b if b else float("nan")) if op == "/" else math.fmod(a, b)
        return a

    def add():
        a = mul()
        while peek()[0] == "op" and peek()[1] in "+-":
            op = take()[1]
            b = mul()
            a = a + b if op == "+" else a - b
        return a

    r = add()
    if i[0] < len(toks):
        raise ValueError(f'expression "{src}": unexpected {toks[i[0]][1]!r}')
    return r


def fill_text(tpl, scope):
    def rep(m):
        v = expr_eval(m.group(1).strip(), scope)
        d = int(m.group(2)) if m.group(2) else (0 if abs(v - round(v)) < 1e-9 else 1)
        return f"{v:.{d}f}"
    return re.sub(r"\{([^{}:]+)(?::(\d))?\}", rep, str(tpl))


def spec_expressions(spec):
    """every (where, expression, extra_names) in poses, controls and step ops; extra_names = names defined locally (pose vars, repeat)"""
    out = []
    for pn, pd_ in spec.get("poses", {}).items():
        local = set(pd_.get("vars", {}))
        for v, e in pd_.get("vars", {}).items():
            out.append((f"pose {pn} var {v}", e, set()))
        for k, op in enumerate(pd_.get("chain", [])):
            vals = op.get("t") or [op.get(a) for a in ("rx", "ry", "rz") if a in op] or ([*op["rot"]["axis"], op["rot"]["deg"], *op["rot"].get("pivot", [])] if "rot" in op else [])
            for e in vals:
                out.append((f"pose {pn} chain[{k}]", e, local))
    for c in spec.get("controls", []):
        for f in ("min", "max", "default"):
            if f in c:
                out.append((f"control {c.get('id')} {f}", c[f], set()))
    for st in spec.get("steps", []) + spec.get("disassembly", {}).get("steps", []):
        for op in st.get("ops", []):
            local = set(op.get("repeat", {}))
            for f in ("at", "axis", "t"):
                for e in op.get(f, []):
                    out.append((f"step {st['id']} op {f}", e, local))
            for f in ("dia", "depth", "surface", "approach"):
                if f in op:
                    out.append((f"step {st['id']} op {f}", op[f], local))
            for f in ("label", "text"):
                for m in re.finditer(r"\{([^{}:]+)(?::\d)?\}", op.get(f, "")):
                    out.append((f"step {st['id']} op {f}", m.group(1).strip(), local))
    dm = spec.get("demo")
    if isinstance(dm, dict):
        if "rho" in dm:
            out.append(("demo rho", dm["rho"], set()))
        sf = dm.get("surface") or {}
        for f in ("z", "radius", "mu"):
            if f in sf:
                out.append((f"demo surface.{f}", sf[f], set()))
        ln = dm.get("launcher") or {}
        for e in ln.get("origin", []):
            out.append(("demo launcher.origin", e, set()))
        for f in ("lift_z", "hover_r", "release_delay"):
            if f in ln:
                out.append((f"demo launcher.{f}", ln[f], set()))
        rk = ln.get("rack") or {}
        for e in rk.get("axis", []):
            out.append(("demo launcher.rack.axis", e, set()))
        for f in ("stroke", "exit", "pitch_radius"):
            if f in rk:
                out.append((f"demo launcher.rack.{f}", rk[f], set()))
        sp = ln.get("spindle") or {}
        for f in ("axis", "pivot"):
            for e in sp.get(f, []):
                out.append((f"demo launcher.spindle.{f}", e, set()))
        for f in ("fill", "rub_r"):
            if f in sp:
                out.append((f"demo launcher.spindle.{f}", sp[f], set()))
        for pl in dm.get("payloads") or []:
            pid = pl.get("id", "?")
            for e in pl.get("pivot", []):
                out.append((f"demo payload {pid} pivot", e, set()))
            for f in ("tip_r", "drag_factor"):
                if f in pl:
                    out.append((f"demo payload {pid} {f}", pl[f], set()))
            for k, v in (pl.get("fill") or {}).items():
                out.append((f"demo payload {pid} fill.{k}", v, set()))
        for c in dm.get("controls") or []:
            if isinstance(c, dict):
                for f in ("min", "max", "default"):
                    if f in c:
                        out.append((f"demo control {c.get('id')} {f}", c[f], set()))
        for pr_ in dm.get("presets") or []:
            for k, v in (pr_.get("vars") or {}).items():
                out.append((f"demo preset {pr_.get('label')} {k}", v, set()))
        for e in (dm.get("camera") or {}).get("target", []):
            out.append(("demo camera.target", e, set()))
    return out


def required_params(spec):
    """names the spec's expressions need from VIEWERPARAM lines (+ an explicit "required_params" list)"""
    need = set(spec.get("required_params", []))
    for _, e, local in spec_expressions(spec):
        if isinstance(e, str):
            names = set()
            try:
                expr_eval(e, {}, names)
            except ValueError:
                pass
            need |= names - local
    return sorted(need)


def check_expressions(spec, params):
    """evaluate every expression with the exported params: unknown names and syntax errors become problems"""
    pr = []
    for where, e, local in spec_expressions(spec):
        try:
            expr_eval(e, {**params, **{n: 0.0 for n in local}})
        except (ValueError, ZeroDivisionError, TypeError) as ex:
            pr.append(f"{where}: {ex}")
    return pr


def expand_ops(ops, params):
    """same as anim.js expandOps, for ASSEMBLY.md: [{type, label, text, dia, depth, at}]"""
    out = []
    for op in ops or []:
        rep = next(iter(op.get("repeat", {}).items()), None)
        for val in (rep[1] if rep else [None]):
            sc = {**params, **({rep[0]: val} if rep else {})}
            r = dict(type=op["type"], label=fill_text(op.get("label", ""), sc), text=fill_text(op.get("text", ""), sc))
            r["at"] = [round(expr_eval(x, sc), 2) for x in op.get("at", [0, 0, 0])]
            for f in ("dia", "depth"):
                if f in op:
                    r[f] = round(expr_eval(op[f], sc), 2)
            out.append(r)
    return out


# ----------------------------------------------------------------------------------------------------------------------------------
# spec helpers
# ----------------------------------------------------------------------------------------------------------------------------------
def design_sha1(pd, conf):
    """12 hex of SHA-1 over the design .scad and viewer/viewer.json: tools/export_buildpack.py compares it to call viewer data stale"""
    h = hashlib.sha1()
    for p in (os.path.join(pd, conf.get("SCAD", "")), os.path.join(pd, "viewer", "viewer.json")):
        if os.path.isfile(p):
            h.update(os.path.basename(p).encode() + b"\0" + open(p, "rb").read())
    return h.hexdigest()[:12]


def read_conf(path):
    d = {}
    for line in open(path):
        m = re.match(r"\s*([A-Z_][A-Z_0-9]*)=(\"([^\"]*)\"|'([^']*)'|([^\s#]*))", line)
        if m:
            d[m.group(1)] = m.group(3) if m.group(3) is not None else (m.group(4) if m.group(4) is not None else m.group(5))
    return d


def schema_problems(spec):
    """shape check against tools/viewer/schema/viewer.schema.json when the jsonschema package is installed (optional: the
    cross-reference checks in validate_spec run either way)"""
    try:
        import jsonschema
    except ImportError:
        return []
    schema = json.load(open(os.path.join(HERE, "viewer", "schema", "viewer.schema.json")))
    errs = sorted(jsonschema.Draft202012Validator(schema).iter_errors(spec), key=lambda e: list(e.absolute_path))
    return [f"schema: {'/'.join(map(str, e.absolute_path)) or '(top)'}: {e.message[:160]}" for e in errs[:20]]


def reverse_move(mv, step_id):
    """the move that takes an assembly move back: keys mirrored in time, window mirrored, targets reversed, parts vanish when it ends"""
    if mv.get("hideAfter"):
        raise ValueError(f"disassembly: step {step_id} hides parts when it ends (hideAfter), so it cannot be undone: author that step with \"moves\"")
    a, b = mv.get("t", [0, 1])
    out = {"to": list(reversed(mv["to"])), "t": [round(1 - b, 6), round(1 - a, 6)]}
    if mv.get("stagger"):
        out["stagger"] = mv["stagger"]
    if "keys" in mv:
        keys = [{**k, "t": round(1 - k.get("t", 0), 6)} for k in mv["keys"]]
    else:
        keys = [{"t": 0}, {"t": 1, **mv.get("from", {})}]
    out["keys"] = sorted(keys, key=lambda k: k["t"])
    if not all(t.startswith("@") for t in mv["to"]):
        out["hideAfter"] = True
    return out


def expand_disassembly(spec, mode_key):
    """the disassembly steps of one mode with every \"undo\" turned into moves; None when the spec has no disassembly.
    Several refs play latest-first, each in its own share of the step (shares follow the assembly durations). The camera and the
    duration default to the undone steps' (first ref's camera, summed duration). The result is plain steps."""
    dis = spec.get("disassembly")
    if not dis:
        return None
    asm = {st["id"]: st for st in spec["steps"] if mode_key in st.get("modes", [mode_key])}
    order = {st["id"]: n for n, st in enumerate(spec["steps"])}
    out = []
    for ds in dis["steps"]:
        if mode_key not in ds.get("modes", [mode_key]):
            continue
        refs = ds.get("undo")
        refs = [refs] if isinstance(refs, str) else list(refs or [])
        present = sorted((r for r in refs if r in asm), key=lambda r: order[r], reverse=True)
        if refs and not present:
            continue                                   # everything it takes back does not exist in this mode
        st = {k: v for k, v in ds.items() if k != "modes"}
        opts = {asm[r]["option"] for r in present if asm[r].get("option")}
        if "option" not in st and len(opts) == 1 and all(asm[r].get("option") for r in present):
            st["option"] = opts.pop()              # taking out what an option added plays only while that option is on
        moves = []
        total = sum(asm[r].get("dur", 3) for r in present) or 1
        done = 0.0
        for r in present:
            d = asm[r].get("dur", 3)
            lo, hi = done / total, (done + d) / total
            for mv in asm[r].get("moves", []):
                rv = reverse_move(mv, r)
                if len(present) > 1:
                    w = rv["t"]
                    rv["t"] = [round(lo + (hi - lo) * w[0], 6), round(lo + (hi - lo) * w[1], 6)]
                moves.append(rv)
            done += d
        if present:
            st.setdefault("camera", asm[present[0]]["camera"])
            st.setdefault("dur", total)
        st["moves"] = moves + list(ds.get("moves", []))
        out.append(st)
    return out


def validate_spec(spec, mode_key):
    """static consistency of viewer.json for one mode; returns list of problems"""
    pr = schema_problems(spec)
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
    opt_ids = [o.get("id") for o in spec.get("options", [])]
    for oid in opt_ids:
        if not oid or not re.match(r"^[a-z][a-z0-9_]*$", oid):
            pr.append(f"option id {oid!r}: lower-case letters, digits and _")
        elif opt_ids.count(oid) > 1:
            pr.append(f"option id {oid} is used twice")
    stages = dict(spec.get("stages", {}))
    stages.update(spec.get("disassembly", {}).get("stages", {}))

    def check_step(st, track):
        """references of one step (assembly or disassembly); `track` collects the instances an assembly step places"""
        for mv in st.get("moves", []):
            for t in mv["to"]:
                if t.startswith("@"):
                    if t[1:] not in spec["groups"]:
                        pr.append(f"step {st['id']}: unknown group {t}")
                elif t not in allids:
                    pr.append(f"step {st['id']}: unknown instance {t}")
                elif t not in ids:
                    pr.append(f"step {st['id']}: instance {t} does not exist in mode {mode_key}")
                elif track:
                    used.add(t)
        for t in st.get("camera", {}).get("focus", []):
            if t not in allids:
                pr.append(f"step {st['id']}: camera focus {t} is not an instance")
        for mv in st.get("moves", []):
            for k in mv.get("keys", []):
                if "pose" in k and k["pose"] not in spec.get("poses", {}):
                    pr.append(f"step {st['id']}: key pose '{k['pose']}' is not in \"poses\"")
        for op in st.get("ops", []):
            if op.get("type") not in ("drill", "callout"):
                pr.append(f"step {st['id']}: op type {op.get('type')!r} (drill | callout)")
            if op.get("group") and op["group"] not in spec["groups"]:
                pr.append(f"step {st['id']}: op group {op['group']} unknown")
        if st.get("stage") not in stages:
            pr.append(f"step {st['id']}: stage {st.get('stage')!r} is not in \"stages\"")
        if "option" in st:
            if st["option"].lstrip("!") not in opt_ids:
                pr.append(f"step {st['id']}: option {st['option']!r} is not in \"options\"")
            if st.get("optional"):
                pr.append(f"step {st['id']}: has both \"option\" and \"optional\" (an option already makes it optional)")

    for st in spec["steps"]:
        if st["id"] in stepids:
            pr.append(f"duplicate step id {st['id']}")
        stepids.add(st["id"])
        if mode_key not in st.get("modes", [mode_key]):
            continue
        check_step(st, True)
    asm_ids = set(stepids)
    for st in spec.get("disassembly", {}).get("steps", []):
        if st["id"] in stepids:
            pr.append(f"disassembly step id {st['id']} is already used (ids are shared with the assembly steps)")
        stepids.add(st["id"])
        refs = st.get("undo")
        for r in [refs] if isinstance(refs, str) else refs or []:
            if r not in asm_ids:
                pr.append(f"disassembly step {st['id']}: undo {r!r} is not an assembly step")
        if not st.get("undo") and not st.get("camera"):
            pr.append(f"disassembly step {st['id']}: needs a camera (only steps with \"undo\" inherit one)")
        if mode_key in st.get("modes", [mode_key]):
            check_step(st, False)
    try:
        expand_disassembly(spec, mode_key)
    except ValueError as ex:
        pr.append(str(ex))
    for i in sorted(ids - used):
        pr.append(f"instance {i} is never placed by a step in mode {mode_key}")
    for c in spec.get("controls", []):
        for f in ("show_in", "live_in"):
            for sid in c.get(f, []):
                if sid not in stepids:
                    pr.append(f"control {c.get('id')}: {f} step {sid} unknown")
        if c.get("seek") and c["seek"] not in stepids:
            pr.append(f"control {c.get('id')}: seek step {c['seek']} unknown")
        if not any(c.get("var") in p_.get("vars", {}) for p_ in spec.get("poses", {}).values()):
            pr.append(f"control {c.get('id')}: var {c.get('var')!r} is not a variable of any pose")
    for g, gd in spec["groups"].items():
        if gd.get("pose") not in (None, "world") and gd["pose"] not in spec.get("poses", {}):
            pr.append(f"group {g}: rest pose {gd['pose']!r} is not in \"poses\" (use \"world\" for none)")
    dm = spec.get("demo")
    if dm is not None:
        kind = dm.get("kind")
        if kind not in ("spin_launcher", "mechanism"):
            pr.append(f"demo: kind {kind!r} must be 'spin_launcher' or 'mechanism'")
        if not str(dm.get("caveat", "")).strip():
            pr.append("demo: caveat must state what is assumed and that it is not physically tested")
        if kind == "spin_launcher":
            ln = dm.get("launcher") or {}
            if ln.get("group") not in spec["groups"]:
                pr.append(f"demo launcher: unknown group {ln.get('group')!r}")
            if ln.get("pose") not in spec.get("poses", {}):
                pr.append(f"demo launcher: unknown pose {ln.get('pose')!r}")
            if ln.get("standby_pose") and ln["standby_pose"] not in spec.get("poses", {}):
                pr.append(f"demo launcher: unknown standby_pose {ln['standby_pose']!r}")
            for rk_k in ("rack", "spindle"):
                iid = (ln.get(rk_k) or {}).get("instance")
                if iid not in ids:
                    pr.append(f"demo launcher.{rk_k}: instance {iid!r} does not exist in mode {mode_key}")
            pids = set()
            for pl in dm.get("payloads") or []:
                pid = pl.get("id")
                if pid in pids:
                    pr.append(f"demo payload: duplicate id {pid!r}")
                pids.add(pid)
                for iid in pl.get("instances") or []:
                    if iid not in ids:
                        pr.append(f"demo payload {pid}: instance {iid!r} does not exist in mode {mode_key}")
            cids = set()
            for c in dm.get("controls") or []:
                cid = c.get("id")
                if cid in cids:
                    pr.append(f"demo control: duplicate id {cid!r}")
                cids.add(cid)
        elif kind == "mechanism":
            if dm.get("step") and dm["step"] not in asm_ids:
                pr.append(f"demo: unknown assembly step {dm['step']!r}")
            known_c = {c.get("id"): c for c in spec.get("controls", [])}
            known_v = {c.get("var") for c in spec.get("controls", [])}
            for cid in dm.get("controls") or []:
                if cid not in known_c:
                    pr.append(f"demo: unknown control {cid!r}")
            for pre in dm.get("presets") or []:
                for v in (pre.get("vars") or {}):
                    if v not in known_v:
                        pr.append(f"demo preset {pre.get('label')!r}: var {v!r} has no control")
            sw = dm.get("sweep")
            if sw and sw.get("var") not in known_v:
                pr.append(f"demo sweep: var {sw.get('var')!r} has no control")
    return pr


def resolve_demo(spec, params, recs, mesh_geom):
    """Resolve every expression in spec['demo'] to plain finite numbers and attach exact CAD mesh mass properties."""
    dm = spec.get("demo")
    if not dm:
        return None
    ev = lambda x, d=0.0: float(expr_eval(x, params)) if x is not None else float(d)
    ev3 = lambda v: [round(ev(x), 4) for x in v]
    kind = dm["kind"]
    out = dict(kind=kind, title=dm["title"], tab_label=dm.get("tab_label") or "Demo",
               text=dm.get("text", ""), caveat=dm["caveat"])
    if dm.get("camera"):
        cam = dm["camera"]
        out["camera"] = {k: (ev3(v) if k == "target" else float(v)) for k, v in cam.items()}
    if kind == "mechanism":
        if dm.get("step"):
            out["step"] = dm["step"]
        out["controls"] = list(dm["controls"])
        if dm.get("presets"):
            out["presets"] = [dict(label=p["label"], vars={k: round(ev(v), 4) for k, v in p["vars"].items()}) for p in dm["presets"]]
        if dm.get("sweep"):
            out["sweep"] = dict(var=dm["sweep"]["var"], period=float(dm["sweep"].get("period", 6.0)))
        return out
    # spin_launcher: compute exact SI mass & inertia properties from the exported watertight CAD meshes
    rho = ev(dm.get("rho"), 1270.0)
    sf = dm["surface"]
    surf_z = ev(sf["z"], 0.0)
    out["rho"] = round(rho, 2)
    out["surface"] = dict(z=round(surf_z, 4), radius=round(ev(sf["radius"], 180.0), 3),
                          mu=round(ev(sf.get("mu"), 0.30), 4), label=sf.get("label", ""))
    ln = dm["launcher"]
    rk = ln["rack"]
    sp = ln["spindle"]
    sp_iid = sp["instance"]
    sp_fill = ev(sp.get("fill"), 1.0)
    sp_v, sp_f = mesh_geom[sp_iid]
    sp_mp = mesh_mass_props(sp_v, sp_f)
    sp_mass = rho * sp_fill * sp_mp["vol"] * 1e-9
    sp_ia = rho * sp_fill * sp_mp["izz"] * 1e-15
    out["launcher"] = dict(
        group=ln["group"], pose=ln["pose"], standby_pose=ln.get("standby_pose") or ln["pose"],
        origin=ev3(ln["origin"]), lift_z=round(ev(ln.get("lift_z"), 70.0), 3),
        hover_r=round(ev(ln.get("hover_r"), 28.0), 3),
        release_delay=round(ev(ln.get("release_delay"), 0.35), 4),
        spin_sign=int(ln.get("spin_sign", 1)),
        rack=dict(instance=rk["instance"], axis=ev3(rk["axis"]), stroke=round(ev(rk["stroke"]), 4),
                  exit=round(ev(rk["exit"]), 4), pitch_radius=round(ev(rk["pitch_radius"]), 4)),
        spindle=dict(instance=sp_iid, axis=ev3(sp["axis"]), pivot=ev3(sp.get("pivot", [0, 0, 0])),
                     sign=int(sp.get("sign", -1)), fill=round(sp_fill, 4), rub_r=round(ev(sp.get("rub_r"), 7.3), 4),
                     mass_kg=float(f"{sp_mass:.6g}"), Ia=float(f"{sp_ia:.6g}")),
    )
    payloads = []
    for pl in dm["payloads"]:
        piv = ev3(pl["pivot"])
        tip_r = ev(pl["tip_r"], 1.2)
        fills = pl.get("fill") or {}
        parts_mp = []
        all_verts = []
        for iid in pl["instances"]:
            v, f = mesh_geom[iid]
            all_verts.append(v.astype(np.float64))
            mp = mesh_mass_props(v, f)
            part_name = recs[iid]["part"]
            fl = ev(fills.get(iid, fills.get(part_name, 1.0)), 1.0)
            m_k = rho * fl * mp["vol"] * 1e-9
            parts_mp.append((m_k, fl, mp))
        mass = sum(p[0] for p in parts_mp)
        com = sum(p[0] * p[2]["com"] for p in parts_mp) / mass if mass > 0 else np.array(piv, dtype=np.float64)
        Ia = 0.0
        It = 0.0
        for m_k, fl, mp in parts_mp:
            d = (mp["com"] - com) * 1e-3
            Ia += rho * fl * mp["izz"] * 1e-15 + m_k * (d[0] ** 2 + d[1] ** 2)
            It += rho * fl * 0.5 * (mp["ixx"] + mp["iyy"]) * 1e-15 + m_k * (d[2] ** 2 + 0.5 * (d[0] ** 2 + d[1] ** 2))
        av = np.vstack(all_verts)
        rad = np.hypot(av[:, 0] - piv[0], av[:, 1] - piv[1])
        r_max = float(rad.max())
        outer = av[rad >= 0.85 * r_max]
        rim_z = float(outer[:, 2].min() - surf_z) if len(outer) else float(av[:, 2].max() - surf_z)
        limit_deg = math.degrees(math.atan2(max(0.1, rim_z), max(0.1, r_max)))
        l_m = max(1e-4, (float(com[2]) - (surf_z + tip_r)) * 1e-3)
        payloads.append(dict(
            id=pl["id"], label=pl["label"], note=pl.get("note", ""), default=bool(pl.get("default")),
            instances=list(pl["instances"]), pivot=piv, tip_r=round(tip_r, 4),
            drag_factor=round(ev(pl.get("drag_factor"), 2.0), 4),
            physics=dict(mass_kg=float(f"{mass:.6g}"), Ia=float(f"{Ia:.6g}"), It=float(f"{It:.6g}"),
                         l_m=float(f"{l_m:.6g}"), rim_r_m=float(f"{r_max * 1e-3:.6g}"),
                         rim_z_mm=round(rim_z, 3), limit_deg=round(limit_deg, 2),
                         com_mm=[round(float(x), 3) for x in com]),
        ))
    out["payloads"] = payloads
    out["controls"] = [dict(
        id=c["id"], label=c["label"], unit=c.get("unit", ""),
        min=round(ev(c["min"]), 4), max=round(ev(c["max"]), 4), default=round(ev(c["default"]), 4),
        step=float(c.get("step", 1)), digits=int(c.get("digits", 0)), help=c.get("help", ""),
    ) for c in dm["controls"]]
    return out


def stage_title(spec, sid):
    v = spec.get("stages", {}).get(sid, sid)
    return v.get("title", sid) if isinstance(v, dict) else v


def auto_spec(pd, conf):
    """plates-only spec for a project without viewer/viewer.json: title, modes and parts from build.conf"""
    modes = conf.get("MODES", "default").split()
    name = os.path.basename(pd)
    keys = [chr(ord("A") + k) for k in range(len(modes))]
    return dict(schema=2, auto=True, title=name.replace("-", " "), project=name, printer=conf.get("PRINTER", ""),
                notes=["No assembly spec yet (viewer/viewer.json): only the print plates are shown. tools/viewer/AGENTS.md says how to add one."],
                modes={k: dict(fastener_mode=m, label=m.replace("_", " "), short=m.replace("_", " ")) for k, m in zip(keys, modes)},
                groups={}, stages={}, parts={}, instances=[], cameras={}, steps=[])


INIT_SCAD = """// Web-viewer part exporter for {name}. NOT a design file: it places the design's own modules in their ASSEMBLED pose, one instance
// per OpenSCAD run (vp = instance kind, vk = repeat index), so tools/build_viewer.py can mesh each one. Never change a dimension here.
// Guide: tools/viewer/AGENTS.md.   Test one:  tools/scad.sh -o /tmp/x.stl -D 'render_part="none"' -D 'vp="{first}"' -D vk=0 {rel}
include <../{scad}>

vp = "params";
vk = 0;

module inst(p, k) {{
if (p == "params") {{
    // one line per number viewer.json uses in an expression (poses, controls, ops):  echo(str("VIEWERPARAM name ", value));
    echo(str("VIEWERPARAM example_param ", 0));
}}
{parts}
}}
inst(vp, vk);
"""


def init_project(pd, conf):
    """write viewer/viewer.json + viewer/export_parts.scad starters (never overwrites)"""
    vd = os.path.join(pd, "viewer")
    os.makedirs(vd, exist_ok=True)
    js, sc = os.path.join(vd, "viewer.json"), os.path.join(vd, "export_parts.scad")
    if os.path.exists(js) or os.path.exists(sc):
        print(f"FAIL  {vd} already has viewer.json or export_parts.scad: --init never overwrites")
        sys.exit(1)
    parts = [p for p in conf.get("PARTS", "").split() if not p.startswith("plate")] or ["part_a"]
    palette = ["#d8d4c8", "#8fb4d6", "#c9a66b", "#9fc49a", "#d49a9a", "#b7a6d6", "#e0c070", "#88c0c0"]
    spec = auto_spec(pd, conf)
    del spec["auto"]
    spec["notes"] = ["CAD only. Nothing here has been printed or test-fitted."]
    spec["$schema"] = "../../../tools/viewer/schema/viewer.schema.json"
    spec.update(export_scad="viewer/export_parts.scad", export_defs={},
                groups={"main": {"title": "The assembly", "pose": "bench"}},
                poses={"bench": {"title": "On the bench", "chain": []}},
                stages={"build": "Build"},
                parts={p: dict(title=p.replace("_", " ").capitalize(), kind="printed", color=palette[k % len(palette)], role="TODO: one line on what it does")
                       for k, p in enumerate(parts)},
                instances=[dict(id=f"{p}_0", part=p, vp=p, vk=0, group="main", pose="CAD") for p in parts],
                cameras={"iso": {"az": 38, "el": 34}},
                steps=[dict(id=f"add_{p}", stage="build", title=f"TODO: place the {p.replace('_', ' ')}", dur=3,
                            text="TODO: one or two sentences a person can follow.",
                            camera={"focus": [f"{q}_0" for q in parts[:k + 1]], "az": 38, "el": 34},
                            moves=[{"to": [f"{p}_0"], "from": {"dp": [0, 0, 60]}, "t": [0, 1]}]) for k, p in enumerate(parts)],
                derived_checks=[], containment_checks={}, options=[])
    order = ["$schema", "schema", "title", "project", "printer", "export_scad", "export_defs", "notes", "modes", "options", "groups", "poses", "stages",
             "parts", "instances", "cameras", "steps", "derived_checks", "containment_checks"]
    json.dump({k: spec[k] for k in order}, open(js, "w"), indent=2, ensure_ascii=False)
    body = "\n".join(f'if (p == "{p}") {{\n    // TODO: {p} in its ASSEMBLED position, e.g. translate([...]) rotate([...]) {p}_module();\n    render_part_stub("{p}");\n}}' for p in parts)
    body = body.replace(f'render_part_stub("', '// render_part_stub("')
    open(sc, "w").write(INIT_SCAD.format(name=os.path.basename(pd), first=parts[0], rel=os.path.relpath(sc, REPO), scad=conf.get("SCAD", "src/NAME.scad"), parts=body))
    print(f"wrote {os.path.relpath(js, REPO)} and {os.path.relpath(sc, REPO)}: fill in the TODOs (tools/viewer/AGENTS.md), then\n"
          f"  python3 tools/build_viewer.py {os.path.relpath(pd, REPO)}")


def write_assembly_md(path, spec, manifests):
    """exports/viewer/ASSEMBLY.md: the same steps the viewer plays, as text (so docs and demo come from one source)"""
    L = [f"# {spec['title']}: assembly", "", "Generated by `tools/build_viewer.py` from `viewer/viewer.json`; do not edit by hand. "
         "The interactive version is `tools/viewer.sh " + spec["project"] + "`.", ""]
    for n in spec.get("notes", []):
        L.append(f"> {n}")
    if spec.get("options"):
        L.extend(["", "Build options (one set of printed parts; each option adds or leaves out steps marked with it):", ""])
        for o in spec["options"]:
            L.append(f"- **{o['label']}** ({'on' if o['default'] else 'off'} by default)" + (f": {o['help']}" if o.get("help") else "")
                     + (f" Needs: {o['hardware']}." if o.get("hardware") else ""))
    def emit(man, steps, stages):
        prev, n = None, 0
        for st in steps:
            if st["stage"] != prev:
                prev = st["stage"]
                sv = stages.get(prev, prev)
                kind = sv.get("kind") if isinstance(sv, dict) else None
                L.extend(["", f"### {sv.get('title', prev) if isinstance(sv, dict) else sv}" + (" (after printing)" if kind == "post_print" else ""), ""])
            n += 1
            tags = [t for t, on in (("optional", st.get("optional")), ("design finding", st.get("warn"))) if on]
            if st.get("option"):
                oid = st["option"].lstrip("!")
                lab = next((o["label"] for o in spec.get("options", []) if o["id"] == oid), oid)
                tags.insert(0, f"without option: {lab}" if st["option"].startswith("!") else f"option: {lab}")
            L.append(f"{n}. **{st['title']}**" + (f" _({', '.join(tags)})_" if tags else "") + f"  \n   {st.get('text', '')}")
            ids = [t for mv in st["moves"] for t in mv["to"] if not t.startswith("@")]
            byp = {}
            for i in ids:
                part = next((x["part"] for x in man["instances"] if x["id"] == i), None)
                if part:
                    byp[part] = byp.get(part, 0) + 1
            if byp:
                L.append("   Parts: " + ", ".join(f"{c} × {man['parts'].get(p, {}).get('title', p)}" if c > 1 else man["parts"].get(p, {}).get("title", p) for p, c in byp.items()))
            ops = expand_ops(st.get("ops"), man["params"])
            for kind in ("drill", "callout"):
                these = [o for o in ops if o["type"] == kind]
                if these:
                    labels = sorted({o["label"] or o.get("text", "") for o in these})
                    L.append(f"   {'Drill' if kind == 'drill' else 'Note'}: " + "; ".join(f"{len([o for o in these if (o['label'] or o.get('text', '')) == lb])} × {lb}" for lb in labels))
            for f, title in (("verified", "Verified in CAD"), ("warn", "Design finding"), ("notVerified", "Not verified")):
                if st.get(f):
                    L.append(f"   {title}: {st[f]}")

    for mk, man in manifests.items():
        L.extend(["", f"## {man['label']}", ""])
        emit(man, man["steps"], man["stages"])
        if man.get("disassembly"):
            dis = man["disassembly"]
            L.extend(["", f"## {man['label']}: {dis['title']}", "", "Starts from the finished assembly above; every step is the reverse of an assembly step or written out by hand."])
            emit(man, dis["steps"], dis["stages"])
        if man.get("demo"):
            dm = man["demo"]
            L.extend(["", f"## {man['label']}: {dm['title']} (interactive demo)", "", dm.get("text", ""), ""])
            if dm.get("payloads"):
                L.append("Simulated configurations (mass and inertia computed from the CAD meshes):")
                for pl in dm["payloads"]:
                    ph = pl["physics"]
                    L.append(f"- **{pl['label']}**: {ph['mass_kg'] * 1000:.1f} g, rim radius {ph['rim_r_m'] * 1000:.1f} mm, rim touchdown at {ph['limit_deg']:.1f} deg" + (f" ({pl['note']})" if pl.get("note") else ""))
            if dm.get("controls"):
                L.append("")
                L.append("Interactive controls: " + ", ".join((c["label"] if isinstance(c, dict) else str(c)) for c in dm["controls"]) + ".")
            L.extend(["", f"> {dm['caveat']}"])
    open(path, "w").write("\n".join(L).rstrip() + "\n")



INCLUDE_RE = re.compile(r'(?:\binclude|\buse)\s*<([^>]+)>|\bimport\s*\(\s*(?:file\s*=\s*)?"([^"]+)"')
# bump when the check logic changes in a way the code hash below would miss (it hashes the check functions' own source)
CHECKS_VERSION = 2


def scad_closure(path, seen=None):
    """every file an OpenSCAD file pulls in: itself, include<> / use<> (recursively) and import("...") meshes"""
    seen = {} if seen is None else seen
    path = os.path.normpath(path)
    if path in seen or not os.path.isfile(path):
        return seen
    data = open(path, "rb").read()
    seen[path] = data
    if path.endswith(".scad"):
        for inc, imp in INCLUDE_RE.findall(re.sub(r"//[^\n]*", "", data.decode("utf8", "replace"))):
            scad_closure(os.path.join(os.path.dirname(path), inc or imp), seen)
    return seen


def checks_key(ex, spec, mk, fmode, recs, vols):
    """what the CAD checks depend on, so an unchanged design reuses the last results and anything else runs them again:
    every file the export .scad pulls in (the design, lib/printlib.scad, imported meshes), the project's own src/*.scad, the check
    definitions, every exported part's exact mesh, the check code itself and the OpenSCAD version. Step text, cameras and other
    viewer.json edits do not change it. (Dec 21: the first key hashed only src/*.scad and part volumes to 0.1 mm3, so a change in
    lib/ or in this file's check code reused stale results.)"""
    import inspect
    h = hashlib.sha1()
    files = scad_closure(ex.scad)
    for p in sorted(glob.glob(os.path.join(os.path.dirname(os.path.dirname(ex.scad)), "src", "*.scad"))):
        scad_closure(p, files)
    for p in sorted(files):
        h.update(os.path.relpath(p, REPO).encode() + b"\0" + files[p] + b"\0")
    code = "".join(inspect.getsource(f) for f in (run_checks, MeshBool, Exporter.check, Exporter.run, weld))
    defs = dict(cc=spec.get("containment_checks", {}), dc=[c for c in spec.get("derived_checks", []) if mk in c.get("modes", [mk])], mode=fmode,
                defs=spec.get("export_defs", {}), parts=sorted((i, recs[i].get("source"), recs[i].get("mesh")) for i in recs),
                version=CHECKS_VERSION, code=hashlib.sha1(code.encode()).hexdigest(), scad=scad_version(),
                manifold=getattr(_mf, "__version__", "") if _mf else "none")
    h.update(json.dumps(defs, sort_keys=True, default=str).encode())
    return h.hexdigest()[:16]


_SCAD_VERSION = None


def scad_version():
    global _SCAD_VERSION
    if _SCAD_VERSION is None:
        r = subprocess.run([SCAD_SH, "--version"], capture_output=True, text=True)
        _SCAD_VERSION = ((r.stdout or "") + (r.stderr or "")).strip().splitlines()[-1:] or [""]
        _SCAD_VERSION = _SCAD_VERSION[0]
    return _SCAD_VERSION


def read_prev_checks(path, key):
    """the last run's checks when its key matches, as run_checks returns them; otherwise None"""
    try:
        m = json.load(open(path))
    except (OSError, ValueError):
        return None
    if m.get("checks_key") != key or not m.get("checks"):
        return None
    return [{**{k: v for k, v in c.items() if k != "pass"}, "pass_": bool(c.get("pass"))} for c in m["checks"]]


class MeshBool:
    """intersection volumes in this process with Manifold, the boolean library OpenSCAD's --backend=manifold uses, on the meshes the
    export already wrote: ~15 ms a check instead of a ~1.3 s OpenSCAD run that re-evaluates the whole design (Dec 21: same volume as
    OpenSCAD to 0.1 mm3 on the Fresnel parts). Each mesh is loaded once. get() raises when a mesh is not a closed 2-manifold; the
    caller then falls back to OpenSCAD for that check."""

    def __init__(self, tris=None):
        self.cache, self.tris = {}, tris or {}

    def get(self, stl):
        if stl not in self.cache:
            t = np.asarray(self.tris[stl] if stl in self.tris else stlcheck.load(stl), dtype=np.float64).reshape(-1, 3)
            v, inv = np.unique(t, axis=0, return_inverse=True)
            f = inv.reshape(-1, 3)
            f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
            self.cache[stl] = _mf.Manifold(_mf.Mesh64(vert_properties=v, tri_verts=f.astype(np.uint64)))
        return self.cache[stl]

    def isect(self, a, b, shift=None):
        if a is None or b is None:          # OpenSCAD wrote no file: an empty solid
            return 0.0
        ma = self.get(a)
        if shift:
            ma = ma.translate(list(map(float, shift)))
        return max(0.0, float((ma ^ self.get(b)).volume()))


def run_checks(ex, spec, mk, mode_var, fmode, recs, vols, failures, warnings, log, stls=None, tri_cache=None):
    """containment (each instance inside the design's own assembly), pairwise overlap (sum of volumes == union) and derived-pose
    checks with positive controls. Appends to failures/warnings; returns the check list for the manifest.
    stls: instance id -> its exported STL; with manifold3d installed the booleans run in this process on those meshes (falls back to
    one OpenSCAD run per check when a mesh will not load)."""
    stls = stls or {}
    mb = MeshBool(tri_cache) if _mf is not None else None
    how = "in-process (Manifold)" if mb else "OpenSCAD"

    def isect(a_src, a_stl, b_src, b_stl, defs=None, shift=None):
        if mb is not None:
            try:
                return mb.isect(a_stl, b_stl, shift)
            except Exception as e:   # noqa: BLE001  (ManifoldError, unreadable file)
                warnings.append(f"[{mk}] in-process check {a_src} x {b_src} fell back to OpenSCAD: {e}")
        return ex.check(mode_var, fmode, a_src, b_src, defs, shift)[0]

    checks = []
    unions = {g: ex.pool.submit(ex.instance, mode_var, fmode, cc["b"], 0, dict(cc.get("defs", {})))
              for g, cc in spec.get("containment_checks", {}).items()}
    for gname, cc in spec.get("containment_checks", {}).items():
        ok, lg, ustl = unions[gname].result()
        ustl = ustl if os.path.exists(ustl) else None
        inst = [i for i in cc["instances"] if i in recs]
        if mb is None:
            futs = {i: ex.pool.submit(ex.check, mode_var, fmode, recs[i]["source"], cc["b"] + ":0", cc.get("defs")) for i in inst}
            got = {i: futs[i].result()[0] for i in inst}
        else:
            got = {i: isect(recs[i]["source"], stls.get(i), cc["b"] + ":0", ustl, cc.get("defs")) for i in inst}
        worst, bad = 0.0, []
        for iid in inst:
            frac = got[iid] / vols[iid] if vols[iid] else 0
            worst = max(worst, abs(1 - frac))
            if abs(1 - frac) > 0.002:
                bad.append(f"{iid} {frac * 100:.2f}%")
        # positive control: the biggest instance moved 5 mm must come out as NOT contained, or the check proves nothing
        ctl, ctl_txt = True, ""
        if inst and ustl:
            big = max(inst, key=lambda i: vols[i])
            cv = isect(recs[big]["source"], stls.get(big), cc["b"] + ":0", ustl, cc.get("defs"), [5, 0, 0])
            cf_ = cv / vols[big] if vols[big] else 1
            ctl = abs(1 - cf_) > 0.002
            ctl_txt = f"; control ({big} moved 5 mm): {cf_ * 100:.1f}% inside{'' if ctl else ' NOT DETECTED: check proves nothing'}"
        uvol = 0
        if ustl:
            try:
                uvol = float(mb.get(ustl).volume()) if mb is not None else None
            except Exception:  # noqa: BLE001
                uvol = None
            uvol = abs(stlcheck.info(ustl, strict_check=False)["vol"]) if uvol is None else uvol
        ssum = sum(vols[i] for i in cc["instances"] if i in vols)
        d = (ssum - uvol) / uvol if uvol else 1
        checks.append(dict(id=f"contained_{gname}", kind="containment", pass_=not bad and ctl, text=f"{len(cc['instances'])} {gname} instances are inside the design's own assembly module ({cc['b']})",
                           detail=f"worst deviation {worst * 100:.3f}%" + (f"; outside: {', '.join(bad)}" if bad else "") + ctl_txt))
        # sum of parts vs union: only overlaps (press fits, self-tapping screws) make the sum larger than the union
        okd = bool(abs(d) < 0.005)
        checks.append(dict(id=f"overlap_{gname}", kind="overlap", pass_=okd, text=f"{gname}: sum of part volumes equals union volume (no part overlaps another)",
                           detail=f"sum {ssum:.0f} mm3, union {uvol:.0f} mm3, difference {d * 100:+.3f}%"))
        if bad:
            failures.append(f"[{mk}] containment {gname}: {', '.join(bad)}")
        if not ctl:
            failures.append(f"[{mk}] containment {gname}: positive control not detected")
        if not okd:
            failures.append(f"[{mk}] overlap {gname}: sum {ssum:.0f} vs union {uvol:.0f} mm3 ({d * 100:+.3f}%)")
    dc = [c for c in spec.get("derived_checks", []) if mk in c.get("modes", [mk])]
    # meshes for derived-check sources that are not exported instances (neighbour solids "nbr_*:0" ...), each exported once
    by_src = {r["source"]: stls.get(i) for i, r in recs.items()}
    if mb is not None:
        need = {s for c in dc for s in (c["a"], c["b"]) if s not in by_src}
        futs = {s: ex.pool.submit(ex.instance, mode_var, fmode, s.split(":")[0], int(s.split(":")[1] or 0)) for s in need}
        for s, f in futs.items():
            _ok, _lg, stl = f.result()
            by_src[s] = stl if os.path.exists(stl) else None
    shifts = ([2, 0, 0], [-2, 0, 0], [0, 2, 0], [0, -2, 0], [0, 0, -3], [0, 0, 3])
    for c in dc:
        A, B = by_src.get(c["a"]), by_src.get(c["b"])
        if mb is not None:
            v = isect(c["a"], A, c["b"], B)
            ctrl = [] if c.get("inside") else [isect(c["a"], A, c["b"], B, None, sh) for sh in shifts]
        else:
            v = ex.check(mode_var, fmode, c["a"], c["b"])[0]
            ctrl = [] if c.get("inside") else [ex.check(mode_var, fmode, c["a"], c["b"], None, sh)[0] for sh in shifts]
        if c.get("inside"):
            avol = vols.get(next((i for i, r in recs.items() if r["source"] == c["a"]), ""), 0)
            okc = bool(avol > 0 and abs(v / avol - 1) < 0.005)
            checks.append(dict(id=c["id"], kind="derived", pass_=okc, text=c["desc"], detail=f"{v:.1f} of {avol:.1f} mm3 inside"))
            if not okc:
                failures.append(f"[{mk}] derived check {c['id']}: {v:.1f} of {avol:.1f} mm3 inside")
            continue
        pos = max(ctrl)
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
    log(f"  checks run {how}")
    for c in checks:
        log(f"  {'PASS' if c['pass_'] else 'FAIL'}  {c['text']}: {c['detail']}")
    return checks


def record_order(man):
    """instance ids in the order the steps first move them (the pack is streamed: step 1's parts arrive first)"""
    seen, order = set(), []
    for st in man["steps"]:
        for mv in st["moves"]:
            for t in mv["to"]:
                if not t.startswith("@") and t not in seen:
                    seen.add(t)
                    order.append(t)
    return order + [i["id"] for i in man["instances"] if i["id"] not in seen]


# ----------------------------------------------------------------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("project")
    ap.add_argument("--modes", default="", help="comma list of mode keys (default: all)")
    ap.add_argument("--jobs", type=int, default=os.cpu_count() or 4)
    ap.add_argument("--plates-only", action="store_true", help="skip the assembly export (plates need no spec)")
    ap.add_argument("--no-checks", action="store_true")
    ap.add_argument("--recheck", action="store_true", help="run the CAD checks even when the last run's results still apply")
    ap.add_argument("--bundle", default="", help="also copy viewer + data into this NEW folder (a static site)")
    ap.add_argument("--init", action="store_true", help="write starter viewer/viewer.json + viewer/export_parts.scad and stop")
    a = ap.parse_args()

    pd = os.path.abspath(a.project)
    conf = read_conf(os.path.join(pd, "build.conf"))
    if a.init:
        init_project(pd, conf)
        return
    spec_path = os.path.join(pd, "viewer", "viewer.json")
    spec = json.load(open(spec_path)) if os.path.exists(spec_path) else auto_spec(pd, conf)
    plates_only = a.plates_only or spec.get("auto", False)
    printer = read_conf(os.path.join(REPO, "printers", conf.get("PRINTER", spec.get("printer", "")) + ".conf"))
    bed = [float(x) for x in printer["BED"].lower().split("x")]
    mode_var = conf.get("MODE_VAR", "")
    out_root = os.path.join(pd, "exports", "viewer")
    keys = [k for k in (a.modes.split(",") if a.modes else spec["modes"].keys())]
    failures, warnings = [], []
    t0 = time.time()

    def log(s):
        print(s, flush=True)

    if spec.get("auto"):
        warnings.append("no viewer/viewer.json: plates only (run with --init to start an assembly spec)")
    if spec.get("schema", 1) < 2 and not spec.get("auto"):
        failures.append("viewer.json schema < 2: add \"schema\": 2 and \"poses\" (tools/viewer/AGENTS.md)")
    os.makedirs(out_root, exist_ok=True)
    for mk in keys:  # the old per-file mesh folders are replaced by packs
        shutil.rmtree(os.path.join(out_root, spec["modes"][mk]["fastener_mode"], "meshes"), ignore_errors=True)

    index = dict(format=FORMAT, project=spec["project"], title=spec["title"], modes={}, bed=bed,
                 min_margin=float(printer.get("MIN_MARGIN", 0) or 0), printer=conf.get("PRINTER", ""), notes=spec.get("notes", []),
                 auto=bool(spec.get("auto")))
    manifests = {}
    for mk in keys:
        mode = spec["modes"][mk]
        fmode = mode["fastener_mode"]
        mdir = os.path.join(out_root, fmode)
        os.makedirs(mdir, exist_ok=True)
        log(f"== mode {mk}: {fmode}")
        if not spec.get("auto"):
            for p in validate_spec(spec, mk):
                failures.append(f"[{mk}] spec: {p}")

        # ---- plates (from the 3MFs) -------------------------------------------------------------------------------------------
        exp_dir = os.path.join(pd, "exports", fmode)
        plates, prob, precs = build_plates(exp_dir, bed, spec, log)
        failures += [f"[{mk}] plates: {p}" for p in prob]
        write_pack(os.path.join(mdir, "plates.vpk.gz"), precs)
        plates["pack"] = "plates.vpk.gz"
        write_json_pair(os.path.join(mdir, "plates.json"), plates)
        known_parts = set(spec["parts"])
        for pk in plates["packages"]:
            for pl in pk["plates"]:
                for it in pl["items"]:
                    if known_parts and it["part"] not in known_parts:
                        warnings.append(f"[{mk}] plate object '{it['name']}' has no entry in viewer.json parts (shown with its raw name)")

        manifest = None
        if not plates_only:
            tmp = tempfile.mkdtemp(prefix="viewer_build_")
            ex = Exporter(pd, spec, tmp, a.jobs)
            try:
                insts = [i for i in spec["instances"] if mk in i.get("modes", [mk])]
                log(f"  exporting {len(insts)} instances with {a.jobs} jobs ...")
                futs = {i["id"]: ex.pool.submit(ex.instance, mode_var, fmode, i["vp"], i["vk"]) for i in insts}
                recs, vols, meshrec, stls, tri_cache, mesh_geom = {}, {}, {}, {}, {}, {}
                for i in insts:
                    ok, lg, stl = futs[i["id"]].result()
                    if not ok or not os.path.exists(stl):
                        failures.append(f"[{mk}] export of {i['id']} ({i['vp']}:{i['vk']}) failed: {lg.strip().splitlines()[-1] if lg.strip() else ''}")
                        continue
                    tris = stlcheck.load(stl)
                    verts, faces = weld(tris)
                    inf = stlcheck.info(stl, tris, strict_check=False)
                    tri_cache[stl] = tris
                    mesh_geom[i["id"]] = (verts, faces)
                    if inf["open_edges"]:
                        failures.append(f"[{mk}] {i['id']}: mesh not watertight ({inf['open_edges']} open edges)")
                    vol = volume_of(verts, faces)
                    mid = mesh_id("h_", verts, faces)
                    if mid not in meshrec:
                        meshrec[mid] = pack_record(mid, verts, faces)
                    bb = meshrec[mid][1]
                    vols[i["id"]] = vol
                    stls[i["id"]] = stl
                    recs[i["id"]] = dict(id=i["id"], part=i["part"], label=i.get("label"), group=i["group"], pose=i["pose"], mesh=mid,
                                         vol=round(vol, 1), bbox=bb, center=[round((bb[k] + bb[k + 3]) / 2, 3) for k in range(3)],
                                         tris=int(len(faces)), source=f"{i['vp']}:{i['vk']}")
                    if "modes" in i:
                        recs[i["id"]]["modes"] = i["modes"]
                log(f"  exported {len(recs)} instances, {len(meshrec)} distinct meshes ({sum(r['tris'] for r in recs.values())} triangles)")

                # ---- params ---------------------------------------------------------------------------------------------------
                ok, lg, _ = ex.instance(mode_var, fmode, "params", 0)
                params = parse_viewer_params(lg)
                missing = [n for n in required_params(spec) if n not in params]
                if missing:
                    failures.append(f"[{mk}] export_parts.scad printed no VIEWERPARAM for: {', '.join(missing)}")
                else:
                    failures += [f"[{mk}] expression: {p}" for p in check_expressions(spec, params)]

                checks = []
                ckey = checks_key(ex, spec, mk, fmode, recs, vols)
                prev = read_prev_checks(os.path.join(mdir, "manifest.json"), ckey) if not a.recheck else None
                if prev is not None:
                    checks = prev
                    for c in checks:
                        if not c["pass_"]:
                            failures.append(f"[{mk}] check {c['id']} (kept from the last run): {c['text']}: {c.get('detail', '')}")
                    log(f"  checks: {len(checks)} kept from the last run (same design, check list and part meshes; --recheck runs them again)")
                elif not a.no_checks:
                    checks = run_checks(ex, spec, mk, mode_var, fmode, recs, vols, failures, warnings, log, stls, tri_cache)

                manifest = dict(schema=2, project=spec["project"], mode=mk, fastener_mode=fmode, label=mode["label"], short=mode["short"],
                                checks_key=ckey if checks else None, params=params, parts=spec["parts"], stages=spec["stages"], groups=spec["groups"], poses=spec.get("poses", {}),
                                controls=spec.get("controls", []), options=spec.get("options", []), cameras=spec["cameras"], instances=list(recs.values()),
                                steps=[s for s in spec["steps"] if mk in s.get("modes", [mk])],
                                checks=[{**{k: v for k, v in c.items() if k != "pass_"}, "pass": bool(c["pass_"])} for c in checks],
                                notes=spec.get("notes", []), bed=bed, pack="assembly.vpk.gz",
                                sources=dict(scad_sha1=hashlib.sha1(open(ex.scad, "rb").read()).hexdigest()[:12],
                                             design_sha1=design_sha1(pd, conf)))
                dsteps = expand_disassembly(spec, mk)
                if dsteps:
                    manifest["disassembly"] = dict(title=spec["disassembly"].get("title", "Disassembly"),
                                                   stages={**spec["stages"], **spec["disassembly"].get("stages", {})}, steps=dsteps)
                if spec.get("demo") and not failures:
                    manifest["demo"] = resolve_demo(spec, params, recs, mesh_geom)
                # pack in first-use order so step 1 can draw before the rest has arrived
                order, done, packed = record_order(manifest), set(), []
                byid = {r["id"]: r for r in recs.values()}
                for iid in order:
                    mid = byid[iid]["mesh"] if iid in byid else None
                    if mid and mid not in done:
                        done.add(mid)
                        packed.append(meshrec[mid][0])
                write_pack(os.path.join(mdir, "assembly.vpk.gz"), packed)
                write_json_pair(os.path.join(mdir, "manifest.json"), manifest, indent=1)
                manifests[mk] = manifest
            finally:
                ex.pool.shutdown(wait=True)
                shutil.rmtree(tmp, ignore_errors=True)
        for stale in ("manifest.json", "manifest.json.gz", "assembly.vpk.gz"):
            if manifest is None and os.path.exists(os.path.join(mdir, stale)) and plates_only and spec.get("auto"):
                os.remove(os.path.join(mdir, stale))
        index["modes"][mk] = dict(fastener_mode=fmode, label=mode["label"], short=mode.get("short", mode["label"]), dir=fmode,
                                  manifest=None if manifest is None and spec.get("auto") else f"{fmode}/manifest.json",
                                  plates=f"{fmode}/plates.json")
    # build id: changes whenever any data file changes, so the browser cache can key on it
    hsh = hashlib.sha1()
    for dp, _, fs in sorted(os.walk(out_root)):
        for f in sorted(fs):
            if f.endswith((".gz", ".json")) and f not in ("index.json", "index.json.gz"):
                hsh.update(f.encode()); hsh.update(open(os.path.join(dp, f), "rb").read())
    index["build"] = hsh.hexdigest()[:12]
    write_json_pair(os.path.join(out_root, "index.json"), index, indent=1)
    if manifests:
        write_assembly_md(os.path.join(out_root, "ASSEMBLY.md"), spec, manifests)

    if a.bundle:
        b = os.path.abspath(a.bundle)
        marker = os.path.join(b, ".viewer-bundle")
        if os.path.exists(b):
            # only ever replace a folder this tool made itself; never delete someone's directory
            if not os.path.exists(marker):
                log(f"FAIL  --bundle {b} exists and is not a viewer bundle (no .viewer-bundle marker); choose a new folder")
                sys.exit(1)
            shutil.rmtree(b)
        shutil.copytree(os.path.join(HERE, "viewer"), b, ignore=shutil.ignore_patterns("test", "node_modules", "src_build"))
        open(marker, "w").write("written by tools/build_viewer.py --bundle\n")
        shutil.copytree(out_root, os.path.join(b, "data"))
        log(f"bundle written to {b} (serve that folder with any static server; open index.html, it finds ./data by itself)")

    size = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(out_root) for f in fs)
    log(f"\nviewer data: {out_root} ({size / 1e6:.1f} MB on disk incl. plain copies) in {time.time() - t0:.0f} s")
    for w in warnings:
        log("WARN  " + w)
    for f in failures:
        log("FAIL  " + f)
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""write.py - a tiny, standalone writer for build packages (docs/BUILDPACK_SPEC.md, format 0.1.x).

Used by the repo exporter (tools/export_buildpack.py) and by examples/make_examples.py. Imports nothing from this repo.
It writes; it never extracts (no extractall), never runs anything from a package and accepts only safe entry names.

    from write import Package, write_3mf
    pk = Package(title="Toy", generator={"name": "me"})
    pk.add_json("model.json", {...}); pk.add("parts/parts.3mf", write_3mf([...]))
    pk.save("toy.buildpack.zip", capabilities=["model"], claims={"records": [], "not_verified": []})
"""
import datetime, hashlib, io, json, re, zipfile

SPEC_VERSION = "0.1.0"
MEDIA = {"json": "application/json", "3mf": "model/3mf", "md": "text/markdown", "txt": "text/plain"}
SAFE = re.compile(r"^[A-Za-z0-9_][A-Za-z0-9_.-]*(/[A-Za-z0-9_][A-Za-z0-9_.-]*)*$")
FIXED_TIME = (2026, 1, 1, 0, 0, 0)        # entry timestamps are fixed so the same inputs give the same bytes


def safe_name(name):
    ext = name.rsplit(".", 1)[-1].lower() if "." in name else ""
    if not SAFE.match(name) or ".." in name.split("/") or len(name) > 255 or ext not in MEDIA:
        raise ValueError(f"unsafe or disallowed package entry name: {name!r}")
    return name


def zip_bytes(entries, compress=True):
    """entries: [(name, bytes)] in order -> deterministic zip bytes (store for tiny entries, deflate otherwise)"""
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as z:
        for name, data in entries:
            zi = zipfile.ZipInfo(name, FIXED_TIME)
            zi.compress_type = zipfile.ZIP_DEFLATED if compress and len(data) > 64 else zipfile.ZIP_STORED
            zi.external_attr = 0o100644 << 16
            zi.create_system = 3
            z.writestr(zi, data)
    return buf.getvalue()


def write_3mf(objects, items=None, title=None):
    """objects: [dict(id=int, name=str, verts=[(x,y,z)...], tris=[(a,b,c)...])]; items: [(id, [12 floats])] (default: one each, identity)
    -> bytes of a core-spec 3MF (millimetres, no extensions)"""
    f = lambda v: f"{v:.4f}".rstrip("0").rstrip(".") if v != int(v) else str(int(v))
    out = ['<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">']
    if title:
        out.append(f'<metadata name="Title">{esc(title)}</metadata>')
    out.append("<resources>")
    for o in objects:
        out.append(f'<object id="{int(o["id"])}" name="{esc(o["name"])}" type="model"><mesh><vertices>')
        out.extend(f'<vertex x="{f(x)}" y="{f(y)}" z="{f(z)}"/>' for x, y, z in o["verts"])
        out.append("</vertices><triangles>")
        out.extend(f'<triangle v1="{a}" v2="{b}" v3="{c}"/>' for a, b, c in o["tris"])
        out.append("</triangles></mesh></object>")
    out.append("</resources><build>")
    for oid, m in (items if items is not None else [(o["id"], None) for o in objects]):
        out.append(f'<item objectid="{int(oid)}"' + (f' transform="{" ".join(f(x) for x in m)}"' if m else "") + "/>")
    out.append("</build></model>\n")
    model = "".join(out).encode("utf8")
    ct = ('<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
          '<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>\n').encode()
    rels = ('<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>'
            '</Relationships>\n').encode()
    return zip_bytes([("[Content_Types].xml", ct), ("_rels/.rels", rels), ("3D/3dmodel.model", model)])


def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def box(x0, y0, z0, x1, y1, z1):
    """an axis-aligned box mesh: (verts, tris), outward facing"""
    v = [(x, y, z) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    t = [(0, 2, 1), (1, 2, 3), (4, 5, 6), (5, 7, 6), (0, 1, 4), (1, 5, 4), (2, 6, 3), (3, 6, 7), (0, 4, 2), (2, 4, 6), (1, 3, 5), (3, 7, 5)]
    return v, t


class Package:
    def __init__(self, title, generator, created=None, licence=None, printer=None, notes=None, description=None):
        self.meta = dict(format="buildpack", version=SPEC_VERSION, title=title, generator=generator,
                         created=created or datetime.date.today().isoformat())
        if description: self.meta["description"] = description
        if licence: self.meta["licence"] = licence
        if printer: self.meta["printer"] = printer
        if notes: self.meta["notes"] = notes
        self.entries = []

    def add(self, name, data):
        if any(n == safe_name(name) for n, _ in self.entries):
            raise ValueError(f"duplicate entry {name}")
        self.entries.append((name, bytes(data)))

    def add_json(self, name, doc):
        self.add(name, (json.dumps(doc, indent=1, ensure_ascii=False) + "\n").encode("utf8"))

    def manifest(self, capabilities, claims):
        files = [dict(path=n, media_type=MEDIA[n.rsplit(".", 1)[-1].lower()], sha256=hashlib.sha256(d).hexdigest(), size=len(d)) for n, d in self.entries]
        return dict(self.meta, capabilities=list(capabilities), files=files, claims=claims)

    def to_bytes(self, capabilities, claims):
        m = (json.dumps(self.manifest(capabilities, claims), indent=1, ensure_ascii=False) + "\n").encode("utf8")
        return zip_bytes([("buildpack.json", m)] + self.entries)

    def save(self, path, capabilities, claims):
        b = self.to_bytes(capabilities, claims)
        with open(path, "wb") as fh:
            fh.write(b)
        return len(b)

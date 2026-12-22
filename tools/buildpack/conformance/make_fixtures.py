#!/usr/bin/env python3
"""Writes the conformance fixtures: good/*.zip must validate; bad/*.zip must fail with the code in expected.json.
Each bad fixture breaks exactly one rule of a valid toy package. Run: python3 make_fixtures.py  (then node ../test/run.mjs)
The raw zip writer here can write things write.py refuses (bad names, descriptors, overlaps): it exists only to make bad files."""
import hashlib, io, json, os, struct, sys, zlib
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
from write import write_3mf, box

def crc(b): return zlib.crc32(b) & 0xffffffff
def deflate(b):
    c = zlib.compressobj(9, zlib.DEFLATED, -15); return c.compress(b) + c.flush()

def rawzip(entries, comment=b"", eocd_extra=None, prefix=b""):
    """entries: dicts name(bytes|str), data, method(0|8), flags, desc(bool), desc_sig(bool), ext(int), made(int),
    crc/usize/csize overrides (central), lname (local name), lmethod, comp (precomputed compressed bytes), overlap_of (index)"""
    out, central = bytearray(prefix), []
    offs = []
    for i, e in enumerate(entries):
        name = e["name"].encode() if isinstance(e["name"], str) else e["name"]
        data = e.get("data", b""); method = e.get("method", 8 if len(data) > 64 else 0)
        comp = e.get("comp", deflate(data) if method == 8 else data)
        flags = e.get("flags", 0) | (8 if e.get("desc") else 0) | 0x800
        c, us, cs = e.get("crc", crc(data)), e.get("usize", len(data)), e.get("csize", len(comp))
        if "overlap_of" in e:
            i0, delta = e["overlap_of"]; off = offs[i0] + delta; offs.append(off)
            central.append((name, flags, method, c, cs, us, off, e)); continue
        off = len(out); offs.append(off)
        lname = e.get("lname", name)
        lc, lcs, lus = (0, 0, 0) if e.get("desc") else (c, cs, us)
        out += struct.pack("<IHHHHHIIIHH", 0x04034b50, 20, flags, e.get("lmethod", method), 0, 0x21, e.get("lcrc", lc), lcs, lus, len(lname), 0) + lname + comp
        if e.get("desc"):
            out += (struct.pack("<I", 0x08074b50) if e.get("desc_sig", True) else b"") + struct.pack("<III", c, cs, us)
        central.append((name, flags, method, c, cs, us, off, e))
    cd = len(out)
    for name, flags, method, c, cs, us, off, e in central:
        out += struct.pack("<IHHHHHHIIIHHHHHII", 0x02014b50, e.get("made", 0x031e), 20, flags, method, 0, 0x21, c, cs, us, len(name), 0, 0, 0, 0,
                           e.get("ext", 0o100644 << 16), off) + name
    n = len(central)
    eo = struct.pack("<IHHHHIIH", 0x06054b50, 0, 0, n, n, len(out) - cd, cd, len(comment)) + comment
    if eocd_extra: eo = eocd_extra(eo, n, len(out) - cd, cd)
    return bytes(out + eo)

# ---------------------------------------------------------------------------------------------------------------- the toy package
v, t = box(0, 0, 0, 20, 10, 5)
def parts3(objs=None, raw_model=None):
    if raw_model is None:
        return write_3mf(objs or [dict(id=1, name="block", verts=v, tris=t)])
    ct = b'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>'
    rels = b'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="r" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'
    ents = [dict(name="[Content_Types].xml", data=ct), dict(name="_rels/.rels", data=rels)]
    for nm, d in (raw_model.items() if isinstance(raw_model, dict) else [("3D/3dmodel.model", raw_model)]):
        ents.append(dict(name=nm, data=d))
    return rawzip(ents)

MODEL = {"parts": [{"id": "block", "title": "Block", "kind": "printed"}], "meshes": {"file": "parts/parts.3mf", "objects": [{"object": "block", "part": "block"}]}}
ASM = {"units": "mm", "instances": [{"id": "b1", "part": "block", "mesh": "block", "provenance": "designed"}],
       "stages": [{"id": "s", "title": "Build", "phase": "assembly"}],
       "steps": [{"id": "put", "stage": "s", "title": "Put the block down", "duration": 2,
                  "motions": [{"target": "b1", "window": [0, 1], "keys": [{"u": 0, "offset": [0, 0, 20]}, {"u": 1, "offset": [0, 0, 0]}]}]}]}
CLAIMS = {"records": [], "not_verified": ["Nothing printed."]}

def files_for(model=MODEL, asm=ASM, p3=None, extra=()):
    f = [("model.json", json.dumps(model).encode()), ("parts/parts.3mf", p3 if p3 is not None else parts3())]
    if asm is not None: f.append(("assembly.json", json.dumps(asm).encode()))
    return f + list(extra)

def manifest(files, caps=("model", "assembly"), **over):
    m = {"format": "buildpack", "version": "0.1.0", "title": "Fixture", "generator": {"name": "fixtures"}, "created": "2026-12-21",
         "capabilities": list(caps), "files": [{"path": n, "media_type": {"json": "application/json", "3mf": "model/3mf", "md": "text/markdown", "txt": "text/plain"}.get(n.rsplit(".", 1)[-1], "text/plain"),
         "sha256": hashlib.sha256(d).hexdigest(), "size": len(d)} for n, d in files], "claims": CLAIMS}
    m.update(over)
    for k in [k for k, x in m.items() if x is None]: del m[k]
    return json.dumps(m).encode()

def package(files=None, man=None, entry_over=None, **kw):
    files = files if files is not None else files_for()
    ents = [dict(name="buildpack.json", data=man if man is not None else manifest(files))] + [dict(name=n, data=d) for n, d in files]
    if entry_over: entry_over(ents)
    return rawzip(ents, **kw)

EXPECT = {}
def bad(name, code, data):
    open(os.path.join(HERE, "bad", name + ".zip"), "wb").write(data); EXPECT[name] = code
def good(name, data):
    open(os.path.join(HERE, "good", name + ".zip"), "wb").write(data); EXPECT[name] = "VALID"

def main():
    for d in ("good", "bad"):
        os.makedirs(os.path.join(HERE, d), exist_ok=True)
        for f in os.listdir(os.path.join(HERE, d)): os.remove(os.path.join(HERE, d, f))
    good("minimal", package())
    def descs(e):
        for x in e: x["desc"] = True
        e[1]["desc_sig"] = False
        e.insert(1, dict(name="parts/", data=b"", ext=(0o040755 << 16) | 0x10))
    good("data_descriptors_and_dirs", package(entry_over=descs))     # what Bambu Studio writes: bit 3 on every entry, plus a directory entry
    good("dos_attributes", package(entry_over=lambda e: [x.update(ext=0, made=0x0014) for x in e]))
    # --- the ticket A acceptance list
    bad("path_traversal", "NAME_TRAVERSAL", package(entry_over=lambda e: e.append(dict(name="../evil.txt", data=b"x"))))
    bad("duplicate_entry", "NAME_DUPLICATE", package(entry_over=lambda e: e.append(dict(name="model.json", data=b"{}"))))
    bad("duplicate_case", "NAME_DUPLICATE", package(entry_over=lambda e: e.append(dict(name="BUILDPACK.JSON", data=b"{}"))))
    f = files_for(); f2 = [(n, d.replace(b"Block", b"Brick") if n == "model.json" else d) for n, d in f]
    bad("bad_hash", "PKG_HASH", package(files=f2, man=manifest(f)))
    m = json.loads(json.dumps(MODEL)); m["parts"][0]["__proto__"] = {"polluted": True}
    bad("proto_key", "JSON_PROTO", package(files=files_for(model=m)))
    for k in ("constructor", "prototype"):
        a = json.loads(json.dumps(ASM)); a["instances"][0][k] = {}
        bad(f"{k}_key", "JSON_PROTO", package(files=files_for(asm=a)))
    bad("unknown_major", "PKG_VERSION", package(man=manifest(files_for(), version="1.0.0")))
    bad("unknown_minor", "PKG_VERSION", package(man=manifest(files_for(), version="0.2.0")))
    bad("claims_missing", "CLAIMS_MISSING", package(man=manifest(files_for(), claims=None)))
    bad("claims_unstructured", "CLAIMS_MISSING", package(man=manifest(files_for(), claims="CAD only")))
    for ext in ("html", "js", "svg", "wasm", "scad", "vpk", "png", "mjs"):
        bad(f"entry_{ext}", "PKG_ENTRY_TYPE", package(entry_over=lambda e, ext=ext: e.append(dict(name=f"extra.{ext}", data=b"<script>x</script>"))))
    a = json.loads(json.dumps(ASM)); a["steps"][0]["motions"][0]["keys"][0]["offset"] = [0, 0, "h + 2"]
    bad("expression_string", "EXPR_STRING", package(files=files_for(asm=a)))
    a = json.loads(json.dumps(ASM)); a["steps"][0]["duration"] = "3 * dur"
    bad("expression_duration", "EXPR_STRING", package(files=files_for(asm=a)))
    # --- names
    for nm, n in (("backslash", "a\\b.txt"), ("drive_letter", "C:/x.txt"), ("leading_slash", "/x.txt"), ("nul", "a\x00.txt"),
                  ("bidi", "a\u202etxt.json"), ("empty_segment", "a//b.txt"), ("dot_segment", "./a.txt")):
        bad("name_" + nm, "NAME_INVALID", package(entry_over=lambda e, n=n: e.append(dict(name=n, data=b"x"))))
    bad("name_not_utf8", "NAME_INVALID", package(entry_over=lambda e: e.append(dict(name=b"a\xff.txt", data=b"x"))))
    # --- container
    bad("encrypted", "ZIP_ENCRYPTED", package(entry_over=lambda e: e[1].update(flags=1)))
    bad("method_bzip2", "ZIP_METHOD", package(entry_over=lambda e: e[1].update(method=12, comp=e[1]["data"])))
    bad("symlink", "ZIP_ENTRY_TYPE", package(entry_over=lambda e: e.append(dict(name="link.txt", data=b"/etc/passwd", ext=0o120777 << 16))))
    bad("nonempty_dir", "ZIP_ENTRY_TYPE", package(entry_over=lambda e: e.append(dict(name="dir/", data=b"xx", ext=(0o040755 << 16) | 0x10))))
    bad("bad_crc", "ZIP_CRC", package(entry_over=lambda e: e[1].update(crc=12345, lcrc=12345)))
    bad("local_central_name", "ZIP_LOCAL", package(entry_over=lambda e: e[1].update(lname=b"modex.json")))
    bad("local_central_method", "ZIP_LOCAL", package(entry_over=lambda e: e[2].update(lmethod=0)))
    whole = package()
    bad("truncated", "ZIP_EOCD", whole[: len(whole) - 30])
    bad("two_end_records", "ZIP_AMBIGUOUS", package(comment=b"PK\x05\x06" + b"\x00" * 18))
    bad("zip64", "ZIP_ZIP64", package(eocd_extra=lambda eo, n, s, o: eo[:8] + struct.pack("<HH", 0xffff, 0xffff) + eo[12:]))
    bad("prefix_gap", "ZIP_GAP", package(prefix=b"MZ" + b"\x00" * 30))
    # the overlap bomb: entry a.txt stores, as its data, the complete local record of b.txt; b.txt's central entry points inside a.txt
    hello = b"hello"
    brec = struct.pack("<IHHHHHIIIHH", 0x04034b50, 20, 0x800, 0, 0, 0x21, crc(hello), 5, 5, 5, 0) + b"b.txt" + hello
    fo = files_for(extra=[("a.txt", brec), ("b.txt", hello)])
    def ov(e):
        e[-1].update(overlap_of=(len(e) - 2, 30 + 5))   # 30-byte local header + "a.txt"
        e[-2].update(method=0)
    bad("overlap", "ZIP_OVERLAP", package(files=fo, entry_over=ov))
    zeros = b"\x00" * (10 * 1024 * 1024)
    fz = files_for(extra=[("notes.txt", zeros)])
    bad("lying_size", "ZIP_SIZE", package(files=fz, entry_over=lambda e: e[-1].update(usize=1024)))
    bad("deflate_trailing", "ZIP_DEFLATE", package(entry_over=lambda e: e[2].update(comp=deflate(e[2]["data"]) + b"HIDDEN", method=8)))
    # --- manifest and references
    bad("unlisted_entry", "PKG_UNLISTED", package(man=manifest(files_for()), files=files_for(extra=[("secret.txt", b"x")])))
    bad("missing_listed", "PKG_MISSING_FILE", package(man=manifest(files_for(extra=[("gone.txt", b"x")])), files=files_for()))
    bad("capability_no_assembly", "PKG_CAPABILITY", package(files=files_for(asm=None), man=manifest(files_for(asm=None), caps=("model", "assembly"))))
    a = json.loads(json.dumps(ASM)); a["instances"][0]["part"] = "nope"
    bad("ref_part", "REF_PART", package(files=files_for(asm=a)))
    a = json.loads(json.dumps(ASM)); a["instances"][0]["mesh"] = "nope"
    bad("ref_mesh", "REF_MESH", package(files=files_for(asm=a)))
    a = json.loads(json.dumps(ASM)); a["steps"][0]["motions"][0]["target"] = "ghost"
    bad("ref_instance", "REF_INSTANCE", package(files=files_for(asm=a)))
    a = json.loads(json.dumps(ASM)); a["poses"] = [{"id": "p", "position": [0, 0, 0], "quaternion": [0, 0, 0, 0.5]}]
    bad("quaternion_not_unit", "QUAT_NORM", package(files=files_for(asm=a)))
    # --- JSON limits
    bad("json_keys", "JSON_KEYS", package(files=files_for(model=dict(MODEL, **{"x-k%d" % i: 0 for i in range(250001)}))))
    deep = b"[" * 70 + b"]" * 70
    bad("json_depth", "JSON_DEPTH", package(files=[(n, deep if n == "model.json" else d) for n, d in files_for()]))
    # --- 3MF inside the package (nesting level 2)
    def mf(name, code, raw):
        bad("3mf_" + name, code, package(files=files_for(p3=parts3(raw_model=raw))))
    hdr = b'<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:p="http://schemas.microsoft.com/3dmanufacturing/production/2015/06">'
    mesh = b'<mesh><vertices><vertex x="0" y="0" z="0"/><vertex x="1" y="0" z="0"/><vertex x="0" y="1" z="0"/></vertices><triangles><triangle v1="0" v2="1" v3="2"/></triangles></mesh>'
    mf("doctype", "XML_DOCTYPE", b'<?xml version="1.0"?><!DOCTYPE m [<!ENTITY a "aaaa"><!ENTITY b "&a;&a;&a;">]><model>&b;</model>')
    mf("cdata", "XML_CDATA", hdr + b'<![CDATA[x]]></model>')
    mf("pi", "XML_PI", hdr + b'<?evil x?></model>')
    mf("dup_attr", "XML_DUP_ATTR", hdr + b'<resources><object id="1" id="2"/></resources></model>')
    mf("charref_zero", "XML_CHARREF", hdr + b'<metadata name="a">&#0;</metadata></model>')
    mf("charref_huge", "XML_CHARREF", hdr + b'<metadata name="a">&#999999999;</metadata></model>')
    mf("unclosed_comment", "XML_COMMENT", hdr + b'<!-- never closed </model>')
    mf("deep", "XML_DEPTH", hdr + b"<a>" * 100 + b"</a>" * 100 + b"</model>")
    mf("index_range", "MF_INDEX", hdr + b'<resources><object id="1" name="block"><mesh><vertices><vertex x="0" y="0" z="0"/></vertices><triangles><triangle v1="0" v2="1" v3="5"/></triangles></mesh></object></resources><build><item objectid="1"/></build></model>')
    mf("nan_vertex", "NUM_NONFINITE", hdr + b'<resources><object id="1" name="block"><mesh><vertices><vertex x="NaN" y="0" z="0"/></vertices><triangles/></mesh></object></resources><build/></model>')
    mf("huge_transform", "NUM_RANGE", hdr + b'<resources><object id="1" name="block">' + mesh + b'</object></resources><build><item objectid="1" transform="1e308 0 0 0 1 0 0 0 1 0 0 0"/></build></model>')
    mf("cycle", "MF_CYCLE", hdr + b'<resources><object id="1" name="block"><components><component objectid="2"/></components></object><object id="2"><components><component objectid="1"/></components></object></resources><build><item objectid="1"/></build></model>')
    dag = b"".join(b'<object id="%d"><components><component objectid="%d"/><component objectid="%d"/></components></object>' % (i, i + 1, i + 1) for i in range(1, 21))
    mf("dag_fanout", "MF_INSTANCES", hdr + b'<resources>' + dag + b'<object id="21" name="block">' + mesh + b'</object></resources><build><item objectid="1"/></build></model>')
    chain = b"".join(b'<object id="%d"><components><component objectid="%d"/></components></object>' % (i, i + 1) for i in range(1, 21))
    mf("deep_components", "MF_DEPTH", hdr + b'<resources>' + chain + b'<object id="21" name="block">' + mesh + b'</object></resources><build><item objectid="1"/></build></model>')
    mf("ppath_traversal", "MF_PATH", hdr + b'<resources><object id="1" name="block"><components><component p:path="/3D/%2e%2e/x.model" objectid="1"/></components></object></resources><build><item objectid="1"/></build></model>')
    mf("ppath_cycle", "MF_CYCLE", {"3D/3dmodel.model": hdr + b'<resources><object id="1" name="block"><components><component p:path="/3D/b.model" objectid="1"/></components></object></resources><build><item objectid="1"/></build></model>',
                                   "3D/b.model": hdr + b'<resources><object id="1"><components><component p:path="/3D/3dmodel.model" objectid="1"/></components></object></resources></model>'})
    big = 100000
    verts = b"".join(b'<vertex x="%d" y="%d" z="0"/>' % (i % 1000, i // 1000) for i in range(big // 2 + 2))
    tris = b"".join(b'<triangle v1="%d" v2="%d" v3="%d"/>' % (i // 2, i // 2 + 1, i // 2 + 2) for i in range(big))
    items = b"".join(b'<item objectid="1"/>' for _ in range(60))
    mf("rendered_triangles", "MF_RENDERED", hdr + b'<resources><object id="1" name="block"><mesh><vertices>' + verts + b'</vertices><triangles>' + tris + b'</triangles></mesh></object></resources><build>' + items + b'</build></model>')
    # a nested lying-header entry inside the 3MF: 10 MB declared as 1 KB
    nested = rawzip([dict(name="_rels/.rels", data=b'<?xml version="1.0"?><Relationships xmlns="x"><Relationship Target="/3D/3dmodel.model" Id="r" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),
                     dict(name="3D/3dmodel.model", data=b" " * (10 * 1024 * 1024), usize=1024)])
    bad("3mf_nested_lying_size", "ZIP_SIZE", package(files=files_for(p3=nested)))
    json.dump(EXPECT, open(os.path.join(HERE, "expected.json"), "w"), indent=1, sort_keys=True)
    imports(hdr, mesh)
    print(len(EXPECT), "package fixtures,", len(IMPORT), "import fixtures")

def zip64zip(files, full, desc=False, lie=None):
    """a small zip written the way ZIP64 writers do. full: sentinels + extra fields everywhere and a ZIP64 end record (lib3mf);
    not full: only the local header is ZIP64 (streaming writers), optionally with 64-bit data descriptors. lie: one broken rule."""
    out, cen, S = bytearray(), b"", 0xffffffff
    for name, data in files:
        nm, comp, off = name.encode(), deflate(data), len(out)
        lx = struct.pack("<HHQQ", 1, 16, 0 if desc else len(data), 0 if desc else len(comp))
        out += struct.pack("<IHHHHHIIIHH", 0x04034b50, 45, 8 if desc else 0, 8, 0, 0x21, 0 if desc else crc(data), S, S, len(nm), len(lx)) + nm + lx + comp
        if desc: out += struct.pack("<IIQQ", 0x08074b50, crc(data), len(comp), len(data))
        cx = struct.pack("<HHQQQ", 1, 24, len(data) + ((1 << 32) if lie == "4gb" else 0), len(comp), off) if full and lie != "noextra" else b""
        cs, us, o = (S, S, S) if full else (len(comp), len(data), off)
        cen += struct.pack("<IHHHHHHIIIHHHHHII", 0x02014b50, 0x031e, 45, 8 if desc else 0, 8, 0, 0x21, crc(data), cs, us, len(nm), len(cx), 0, 0, 0, 0o100644 << 16, o) + nm + cx
    cd, n = len(out), len(files)
    out += cen
    if not full: return bytes(out + struct.pack("<IHHHHIIH", 0x06054b50, 0, 0, n, n, len(cen), cd, 0))
    z = len(out)
    out += struct.pack("<IQHHIIQQQQ", 0x06064b50, 44, 45, 45, 0, 0, n, n, len(cen), cd) + struct.pack("<IIQI", 0x07064b50, 0, z, 1)
    m = n + 1 if lie == "end" else 0xffff
    return bytes(out + struct.pack("<IHHHHIIH", 0x06054b50, 0, 0, m, m, S, S, 0))

IMPORT = {}
def imp(name, code, data):
    open(os.path.join(HERE, "import", name), "wb").write(data); IMPORT[name] = code

def imports(hdr, mesh):
    """files a person might open that are NOT packages (bare 3MF, STL, plain zip): what the viewer's import worker must do with them"""
    d = os.path.join(HERE, "import"); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    tri = struct.pack("<12fH", 0, 0, 1, 0, 0, 0, 10, 0, 0, 0, 10, 0, 0)
    imp("binary_ok.stl", "OK", b"\0" * 80 + struct.pack("<I", 2) + tri + struct.pack("<12fH", 0, 0, 1, 10, 0, 0, 10, 10, 0, 0, 10, 0, 0))
    imp("ascii_ok.stl", "OK", b"solid t\n facet normal 0 0 1\n  outer loop\n   vertex 0 0 0\n   vertex 10 0 0\n   vertex 0 10 0\n  endloop\n endfacet\nendsolid t\n")
    imp("header_50m_triangles.stl", "STL_SIZE", b"\0" * 80 + struct.pack("<I", 50_000_000) + tri)
    imp("nan_vertex.stl", "NUM_NONFINITE", b"\0" * 80 + struct.pack("<I", 1) + struct.pack("<3f", 0, 0, 1) + struct.pack("<f", float("nan")) + struct.pack("<8fH", 0, 0, 10, 0, 0, 0, 10, 0, 0))
    imp("huge_vertex.stl", "NUM_RANGE", b"solid t\nvertex 1e308 0 0\nvertex 0 0 0\nvertex 0 1 0\nendsolid\n")
    # real exporters' quirks: stray bytes after the triangles, capitals, a part name that contains a keyword, a wrong triangle count
    good = b"\0" * 80 + struct.pack("<I", 1) + tri
    imp("binary_trailing.stl", "OK", good + b"\0\0")
    imp("binary_solid_header_trailing.stl", "OK", b"solid x".ljust(80) + good[80:] + b"\0\0")
    imp("binary_count_too_low.stl", "STL_SIZE", good + tri * 40)
    imp("binary_no_triangles.stl", "STL_MALFORMED", b"\0" * 84)
    one = b"facet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 10 0 0\nvertex 0 10 0\nendloop\nendfacet\n"
    imp("ascii_uppercase.stl", "OK", (b"solid t\n" + one + b"endsolid t\n").upper())
    imp("ascii_name_vertex.stl", "OK", b"solid my vertex guard\n" + one + b"endsolid my vertex guard\nsolid second vertex part\n" + one + b"endsolid\n")
    imp("ascii_one_line.stl", "OK", (b"solid t " + one * 12 + b"endsolid t").replace(b"\n", b" ") + b"\n")
    imp("ok.3mf", "OK", write_3mf([dict(id=1, name="block", verts=v, tris=t)]))
    ok3 = parts3(raw_model=hdr + b'<resources><object id="1" name="block">' + mesh + b'</object></resources><build><item objectid="1"/></build></model>')
    def descs(e):
        for x in e: x["desc"] = True
        e.insert(0, dict(name="3D/", data=b"", ext=(0o040755 << 16) | 0x10))
    ct = b'<?xml version="1.0"?><Types xmlns="x"/>'
    rels = b'<?xml version="1.0"?><Relationships xmlns="x"><Relationship Target="/3D/3dmodel.model" Id="r" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'
    model = hdr + b'<resources><object id="1" name="block">' + mesh + b'</object></resources><build><item objectid="1"/></build></model>'
    ents = [dict(name="[Content_Types].xml", data=ct), dict(name="_rels/.rels", data=rels), dict(name="3D/3dmodel.model", data=model)]
    descs(ents)
    imp("studio_style_descriptors.3mf", "OK", rawzip(ents))
    def quirk(name, code, m, **kw):
        imp(name, code, zip64zip([("[Content_Types].xml", ct), ("_rels/.rels", rels), ("3D/3dmodel.model", m)], **kw) if kw else parts3(raw_model=m))
    inch = model.replace(b'unit="millimeter"', b'unit="inch"'); assert inch != model
    quirk("unit_inch.3mf", "OK", inch.replace(b'<item objectid="1"/>', b'<item objectid="1" transform="1 0 0 0 1 0 0 0 1 2 0 0"/>'))
    quirk("unit_unknown.3mf", "MF_UNIT", model.replace(b'unit="millimeter"', b'unit="furlong"'))
    quirk("zip64_full.3mf", "OK", model, full=True)
    quirk("zip64_local_only.3mf", "OK", model, full=False)
    quirk("zip64_descriptors.3mf", "OK", model, full=False, desc=True)
    quirk("zip64_end_disagrees.3mf", "ZIP_AMBIGUOUS", model, full=True, lie="end")
    quirk("zip64_over_4gb.3mf", "ZIP_ZIP64", model, full=True, lie="4gb")
    quirk("zip64_no_extra.3mf", "ZIP_ZIP64", model, full=True, lie="noextra")
    imp("two_plates_one_object.3mf", "OK", rawzip([dict(name="_rels/.rels", data=rels),
        dict(name="3D/3dmodel.model", data=model.replace(b'<item objectid="1"/>', b"".join(b'<item objectid="1" transform="1 0 0 0 1 0 0 0 1 %d 50 0"/>' % x for x in (50, 350)))),
        dict(name="Metadata/model_settings.config", data=b'<config>' + b"".join(b'<plate><metadata key="plater_name" value="P%d"/><model_instance><metadata key="object_id" value="1"/><metadata key="instance_id" value="%d"/></model_instance></plate>' % (i, i) for i in (0, 1)) + b'</config>'),
        dict(name="Metadata/project_settings.config", data=b'{"printable_area":["0x0","256x0","256x256","0x256"],"printable_height":"256"}')]))
    verts = b"".join(b'<vertex x="%d" y="%d" z="0"/>' % (i % 1000, i // 1000) for i in range(50002))
    tris = b"".join(b'<triangle v1="%d" v2="%d" v3="%d"/>' % (i // 2, i // 2 + 1, i // 2 + 2) for i in range(100000))
    comps = b"".join(b'<component objectid="1"/>' for _ in range(2000))
    imp("instanced_2000x100k.3mf", "MF_RENDERED", parts3(raw_model=hdr + b'<resources><object id="1" name="m"><mesh><vertices>' + verts + b'</vertices><triangles>' + tris
        + b'</triangles></mesh></object><object id="2"><components>' + comps + b'</components></object></resources><build><item objectid="2"/></build></model>'))
    imp("doctype.3mf", "XML_DOCTYPE", parts3(raw_model=b'<?xml version="1.0"?><!DOCTYPE m [<!ENTITY a "aaaa">]><model>&a;</model>'))
    imp("ppath_escape.3mf", "MF_PATH", parts3(raw_model=hdr + b'<resources><object id="1"><components><component p:path="/3D/%2e%2e/x.model" objectid="1"/></components></object></resources><build><item objectid="1"/></build></model>'))
    lying = rawzip([dict(name="_rels/.rels", data=rels), dict(name="3D/3dmodel.model", data=b" " * (10 * 1024 * 1024), usize=1024)])
    imp("zip_with_lying_3mf.zip", "ZIP_SIZE", rawzip([dict(name="inside.3mf", data=lying, method=0)]))
    third = rawzip([dict(name="inner.zip", data=rawzip([dict(name="deep.3mf", data=ok3, method=0)]), method=0), dict(name="part.3mf", data=ok3, method=0)])
    imp("third_level_ignored.zip", "OK", third)
    gzbomb = bytes(__import__("gzip").compress(b"\0" * (8 * 1024 * 1024)))
    png = b"\x89PNG\r\n\x1a\n" + struct.pack(">I", 13) + b"IHDR" + struct.pack(">II", 65535, 65535) + b"\x08\x06\x00\x00\x00" + b"\0" * 4
    f = files_for(extra=[("data.vpk", gzbomb), ("thumb.png", png)])
    imp("package_with_vpk_and_png.zip", "PKG_ENTRY_TYPE", package(files=f, entry_over=lambda e: [x.update(method=0) for x in e if x["name"] in ("data.vpk", "thumb.png")]))
    xss = '<img src=x onerror=alert(1)> javascript:alert(1) </script><script>alert(1)</script>'
    m = json.loads(json.dumps(MODEL)); m["parts"][0]["title"] = xss; m["parts"][0]["description"] = xss
    a = json.loads(json.dumps(ASM)); a["steps"][0]["title"] = xss; a["steps"][0]["text"] = xss; a["stages"][0]["title"] = xss
    imp("package_xss_strings.zip", "OK", package(files=files_for(model=m, asm=a)))
    json.dump(IMPORT, open(os.path.join(HERE, "expected_import.json"), "w"), indent=1, sort_keys=True)

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""export_buildpack.py - REPO-SPECIFIC exporter: one project's packaged 3MF(s) + viewer data -> one open build package per print file.

    python3 tools/export_buildpack.py projects/<p> --mode <fastener_mode> [--names "a b c"] [--release-only]

Writes exports/<mode>/<name>.buildpack.zip next to <name>.3mf, then validates it with tools/buildpack/validate.mjs (through
tools/node.sh) and writes <name>.buildpack.status: VALID | INVALID | UNVALIDATED (no node), plus STALE when the viewer data is older
than the design. Exit 1 on INVALID, and for a name in build.conf BUILDPACK_RELEASE also on UNVALIDATED or STALE.
Package zips are git-ignored; a released one is committed with `git add -f` (state its size in the commit message). Format: docs/BUILDPACK_SPEC.md. The package holds:
  plates/<name>.3mf      the print file, byte-identical            plates.json   normalised plates (no slicer metadata needed)
  parts/parts.3mf        one mesh per assembly instance (or per part without viewer data)              model.json    parts
  assembly.json          compiled from the viewer manifest by tools/buildpack_assembly.mjs (needs node)
  ASSEMBLY.md            the steps as text                          source/viewer.json   the authoring spec, inert data
One package = one resolved build variant (one mode, one print file). Nothing from a package is ever run, included or extracted here.
"""
import argparse, datetime, gzip, hashlib, json, os, re, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "buildpack"))
import build_viewer as bv          # parse_3mf, read_pack, weld, volume_of, read_conf, plate_offsets
from write import Package, write_3mf

GEN_NAME = "3d-model repo exporter (tools/export_buildpack.py)"


def node_bin():
    if os.environ.get("BUILDPACK_NO_NODE"):      # tools/selftest.sh: prove that a package without node is marked UNVALIDATED
        return None
    try:
        return subprocess.run([os.path.join(HERE, "node.sh")], capture_output=True, text=True, check=True).stdout.strip() or None
    except subprocess.CalledProcessError:
        return None


def git_commit(pd):
    try:
        return subprocess.run(["git", "-C", pd, "rev-parse", "HEAD"], capture_output=True, text=True, check=True).stdout.strip()
    except Exception:
        return None


def load_stl(p):
    b = open(p, "rb").read()
    if b[:5] == b"solid" and b"facet" in b[:400]:
        v = np.array(re.findall(rb"vertex\s+(\S+)\s+(\S+)\s+(\S+)", b), dtype=float)
        return v.reshape(-1, 3, 3)
    n = int.from_bytes(b[80:84], "little")
    return np.frombuffer(b, dtype=np.dtype([("n", "<f4", 3), ("v", "<f4", (3, 3)), ("a", "<u2")]), count=n, offset=84)["v"].astype(float)


def plates_doc(path3mf, bed, file_in_pkg):
    """the normalised plates of one print 3MF: plate-local transforms (the slicer's plate grid removed), bbox, volume"""
    import zipfile
    z = zipfile.ZipFile(path3mf)
    bambu = "Metadata/model_settings.config" in z.namelist()
    if bambu:
        t3 = bv.parse_3mf(path3mf)
    else:   # a plain core 3MF (tools/make3mf.py): one plate, every build item on it
        import xml.etree.ElementTree as ET
        root = ET.fromstring(z.read("3D/3dmodel.model"))
        ns = {"m": "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"}
        objs, items = {}, []
        for o in root.iter("{%s}object" % ns["m"]):
            v = np.array([[float(x.get(k)) for k in "xyz"] for x in o.iter("{%s}vertex" % ns["m"])])
            f = np.array([[int(x.get(k)) for k in ("v1", "v2", "v3")] for x in o.iter("{%s}triangle" % ns["m"])], dtype=np.uint32)
            objs[o.get("id")] = dict(name=o.get("name") or os.path.basename(path3mf)[:-4], verts=v, faces=f)
        for it in root.iter("{%s}item" % ns["m"]):
            tr = it.get("transform")
            items.append((it.get("objectid"), [float(x) for x in tr.split()] if tr else [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]))
        t3 = dict(objects=objs, items=items, plates=[dict(name=os.path.basename(path3mf)[:-4], ids=[i for i, _ in items])])
    offs = bv.plate_offsets(len(t3["plates"]), bed) if bambu else [(0.0, 0.0)]
    by_obj = {}
    for oid, m in t3["items"]:
        by_obj.setdefault(oid, []).append(m)
    plates, problems = [], []
    for k, pl in enumerate(t3["plates"]):
        ox, oy = offs[k]
        items = []
        for oid in pl["ids"]:
            ob = t3["objects"][oid]
            m = list(by_obj[oid].pop(0))
            m[9] -= ox; m[10] -= oy
            w = bv.apply_m(ob["verts"], m)
            lo, hi = w.min(0), w.max(0)
            if lo[0] < -0.01 or lo[1] < -0.01 or hi[0] > bed[0] + 0.01 or hi[1] > bed[1] + 0.01 or lo[2] < -0.01:
                problems.append(f"plate {k + 1}: {ob['name']} is outside the bed")
            vv, ff = bv.weld(ob["verts"][ob["faces"]])
            items.append(dict(object=str(oid), part=re.sub(r"\s+\d+$", "", ob["name"]), name=ob["name"], transform=[round(x, 5) for x in m],
                              bbox=[round(float(x), 3) for x in (*lo, *hi)], volume=round(float(bv.volume_of(vv, ff)), 1)))
        hm = re.search(r"\(~([\d.]+)\s*h\)", pl.get("name", ""))
        p = dict(index=k + 1, file=file_in_pkg, title=pl.get("name") or f"plate {k + 1}", items=items)
        if hm:
            p["hours"] = float(hm.group(1))
        plates.append(p)
    return dict(bed=list(bed), plates=plates), problems


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("project")
    ap.add_argument("--mode", required=True)
    ap.add_argument("--names", default="", help="print-file names (exports/<mode>/<name>.3mf); default: BUILDPACK_RELEASE from build.conf")
    ap.add_argument("--out", default="", help="output folder (default exports/<mode>)")
    a = ap.parse_args()
    pd = os.path.abspath(a.project)
    conf = bv.read_conf(os.path.join(pd, "build.conf"))
    pconf = bv.read_conf(os.path.join(HERE, "..", "printers", conf["PRINTER"] + ".conf")) if conf.get("PRINTER") and conf["PRINTER"] != "PRINTER_ID" else {}
    bed = [float(x) for x in (pconf.get("BED") or conf.get("BED") or "0x0").split("x")]
    names = a.names.split() or conf.get("BUILDPACK_RELEASE", "").split()
    exp = os.path.join(pd, "exports", a.mode)
    out = a.out or exp
    spec_path = os.path.join(pd, "viewer", "viewer.json")
    spec = json.load(open(spec_path)) if os.path.exists(spec_path) else {}
    # viewer data for this mode, if any
    vdir = os.path.join(pd, "exports", "viewer")
    man = mdir = index = None
    if os.path.exists(os.path.join(vdir, "index.json")):
        index = json.load(open(os.path.join(vdir, "index.json")))
        for mk in index.get("modes", {}).values():
            if mk.get("fastener_mode") == a.mode or mk.get("dir") == a.mode:
                mdir = os.path.join(vdir, mk["dir"])
                man = json.load(open(os.path.join(vdir, mk["manifest"])))
    node = node_bin()
    asm, asm_err = None, None
    if man and node:
        r = subprocess.run([node, os.path.join(HERE, "buildpack_assembly.mjs"), os.path.join(mdir, "manifest.json")], capture_output=True, text=True)
        if r.returncode == 0:
            asm = json.loads(r.stdout)
        else:
            asm_err = r.stderr.strip()
    elif man:
        asm_err = "node not found: the assembly needs node to compile (tools/node.sh)"
    # staleness: the design and spec the viewer data was built from vs the files now
    design_hash = bv.design_sha1(pd, conf)
    stale = False
    if man:
        src = man.get("sources", {})
        if src.get("design_sha1"):
            stale = src["design_sha1"] != design_hash
        elif spec.get("export_scad"):
            stale = src.get("scad_sha1") != hashlib.sha1(open(os.path.join(pd, spec["export_scad"]), "rb").read()).hexdigest()[:12]
    # parts: assembly meshes when there is an assembly, else one mesh per printed part (its STL)
    parts_meta = (man or {}).get("parts") or spec.get("parts") or {}
    mesh_objects, objs = [], []
    if asm:
        recs = bv.read_pack(os.path.join(mdir, man.get("pack", "assembly.vpk.gz")))
        used = []
        for i in man["instances"]:
            if i["mesh"] not in used:
                used.append(i["mesh"]); mesh_objects.append(dict(object=i["mesh"], part=i["part"]))
        for k, mid in enumerate(used):
            r = recs[mid]
            objs.append(dict(id=k + 1, name=mid, verts=[tuple(round(float(c), 4) for c in v) for v in r["verts"]], tris=[tuple(int(x) for x in f) for f in r["faces"]]))
    release = set(conf.get("BUILDPACK_RELEASE", "").split())
    summary = []
    for name in names:
        src3 = os.path.join(exp, name + ".3mf")
        if not os.path.exists(src3):
            print(f"  buildpack {name}: no {name}.3mf in exports/{a.mode}: skipped"); continue
        pfile = f"plates/{name}.3mf"
        plates, problems = plates_doc(src3, bed, pfile)
        part_ids = sorted({it["part"] for p in plates["plates"] for it in p["items"]})
        if not asm:
            mesh_objects, objs = [], []
            for k, pid in enumerate(part_ids):
                stl = os.path.join(exp, pid + ".stl")
                if not os.path.exists(stl):
                    continue
                vv, ff = bv.weld(load_stl(stl))
                objs.append(dict(id=k + 1, name=pid, verts=[tuple(round(float(c), 4) for c in v) for v in vv], tris=[tuple(int(x) for x in f) for f in ff]))
                mesh_objects.append(dict(object=pid, part=pid))
        all_parts = list(dict.fromkeys(part_ids + [i["part"] for i in (asm or {}).get("instances", [])]))
        model = {"parts": [], "meshes": {"file": "parts/parts.3mf", "objects": mesh_objects}}
        for pid in all_parts:
            pm = parts_meta.get(pid, {}) if isinstance(parts_meta, dict) else {}
            p = {"id": pid, "title": pm.get("title") or pid.replace("_", " "), "kind": pm.get("kind", "printed")}
            if re.match(r"^#[0-9a-fA-F]{6}$", pm.get("color", "")): p["color"] = pm["color"]
            if pm.get("role"): p["description"] = pm["role"]
            if p["kind"] == "hardware":
                p["hardware"] = {"spec": pm.get("hardware") or pm.get("title") or pid}
            model["parts"].append(p)
        title = (spec.get("title") or os.path.basename(pd)) + ": " + (spec.get("package_titles", {}).get(name) or name.replace("_", " "))
        printer = None
        if pconf.get("PRINTER_NAME"):
            printer = {"id": conf["PRINTER"], "name": pconf["PRINTER_NAME"], "bed": bed + ([float(pconf["MAX_Z"])] if pconf.get("MAX_Z") else []),
                       "bed_shape": "rectangular", "origin": "corner", "source": "chosen"}
            if pconf.get("MIN_MARGIN"): printer["margin_mm"] = float(pconf["MIN_MARGIN"])
            if pconf.get("NOZZLE"): printer["nozzle_mm"] = float(pconf["NOZZLE"])
        gen = {"name": GEN_NAME, "version": "0.1.0", "design_hash": design_hash, "stale": bool(stale)}
        c = git_commit(pd)
        if c: gen["source_commit"] = c
        if index: gen["data_build"] = index.get("build", "")
        notes = list((man or {}).get("notes", []))
        if asm_err: notes.append("No assembly in this package: " + asm_err[:300])
        if stale: notes.append("STALE: the viewer data is older than the design; rebuild it (tools/pipeline.sh <project> viewer) before a release.")
        pk = Package(title, gen, created=datetime.date.today().isoformat(), licence="UNDECIDED", printer=printer, notes=notes or None)
        pk.add_json("model.json", model)
        pk.add("parts/parts.3mf", write_3mf(objs, title="parts"))
        pk.add(pfile, open(src3, "rb").read())
        pk.add_json("plates.json", plates)
        caps = ["model", "print"]
        if asm:
            pk.add_json("assembly.json", asm); caps.append("assembly")
        md = os.path.join(vdir, "ASSEMBLY.md")
        if asm and os.path.exists(md): pk.add("ASSEMBLY.md", open(md, "rb").read())
        if spec: pk.add("source/viewer.json", open(spec_path, "rb").read())
        records = []
        for ch in (man or {}).get("checks", []):
            records.append({"id": ch["id"], "scope": ch.get("kind", "check"), "method": "automated_gate", "tool": "tools/build_viewer.py",
                            "status": "pass" if ch.get("pass") else ("known" if ch.get("known") else "fail"),
                            "summary": (ch.get("text", "") + (": " + ch["detail"] if ch.get("detail") else ""))[:4000]})
        records.append({"id": "bed_fit", "scope": f"every object on every plate of {name}.3mf", "method": "automated_gate", "tool": "tools/export_buildpack.py",
                        "status": "fail" if problems else "pass", "summary": "; ".join(problems)[:4000] or f"inside the {bed[0]:g} x {bed[1]:g} mm bed"})
        claims = {"records": records, "not_verified": [
            "No physical print test of any part in this package (CAD only).",
            "The exporter does not slice: open the plate file in the slicer and read its warnings before printing.",
            "Press, snap and slide fits are CAD clearance numbers only, not measured on printed parts."]}
        caps.append("evidence")
        os.makedirs(out, exist_ok=True)
        dst = os.path.join(out, name + ".buildpack.zip")
        size = pk.save(dst, caps, claims)
        status = "UNVALIDATED"
        detail = "node not found (tools/node.sh): the package was written but NOT validated"
        if node:
            r = subprocess.run([node, os.path.join(HERE, "buildpack", "validate.mjs"), dst], capture_output=True, text=True)
            # VALID needs exit 0 AND the validator's own "VALID <file>" line: an exit 0 with no output is how the validator failed
            # silently before Dec 21 (its main-script check missed a symlinked temp dir), so silence counts as INVALID
            said_valid = any(l.startswith("VALID ") for l in r.stdout.splitlines())
            status = "VALID" if r.returncode == 0 and said_valid else "INVALID"
            detail = r.stdout.strip().splitlines()[-1] if r.stdout.strip() else (r.stderr.strip()[:300] or "validator printed nothing")
            if status != "VALID":
                print(r.stdout[-3000:])
        open(os.path.join(out, name + ".buildpack.status"), "w").write(f"{status}{' STALE' if stale else ''}\n{detail}\n")
        flag = "" if status == "VALID" else f"  <<< {status}"
        print(f"  buildpack {a.mode}/{name}: {size / 1e6:.2f} MB, {', '.join(caps)}{' (STALE viewer data)' if stale else ''}: {status}{flag}")
        summary.append(status)
        if name in release and (status != "VALID" or stale):
            print(f"  RELEASE BLOCKED: {name} is in BUILDPACK_RELEASE but its package is {status}{' and STALE' if stale else ''}")
            summary.append("INVALID")
    return 1 if "INVALID" in summary else 0


if __name__ == "__main__":
    sys.exit(main())

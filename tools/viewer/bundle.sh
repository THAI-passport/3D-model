#!/bin/bash
# tools/viewer/bundle.sh   rebuild tools/viewer/dist/ (app.js, app.js.gz, BUILD.json) from js/ and vendor/three.
# Run it after ANY change under tools/viewer/js/: the test suite fails while dist/ is older than the sources.
# Needs esbuild 0.25.x: set ESBUILD=/path/to/esbuild, or it runs `npx --yes esbuild@0.25.12` (downloads it once).
# The page loads dist/app.js.gz; open index.html?dev to run the source modules directly while editing.
set -euo pipefail
cd "$(dirname "$0")"
ESB=(${ESBUILD:-npx --yes esbuild@0.25.12})
mkdir -p dist
"${ESB[@]}" js/main.js --bundle --format=esm --minify --target=es2020,safari16 --legal-comments=none \
  --alias:three=./vendor/three/three.module.js --outfile=dist/app.js --log-level=warning
# the landing page controller (home.html)
"${ESB[@]}" js/home.js --bundle --format=esm --minify --target=es2020,safari16 --legal-comments=none \
  --outfile=dist/home.js --log-level=warning
# the site's own pages (site/): live shape, open from the home page, install; and its service worker
"${ESB[@]}" js/site.js --bundle --format=esm --minify --target=es2020,safari16 --legal-comments=none \
  --outfile=dist/site.js --log-level=warning
"${ESB[@]}" js/workers/sw.js --bundle --format=iife --minify --target=es2020,safari16 --legal-comments=none \
  --outfile=dist/sw.js --log-level=warning
# the import worker: every byte of a file the person opens is parsed here (js/workers/import.worker.js, tools/buildpack)
"${ESB[@]}" js/workers/import.worker.js --bundle --format=esm --minify --target=es2020,safari16 --legal-comments=none \
  --outfile=dist/import.worker.js --log-level=warning
gzip -9 -n -c dist/app.js > dist/app.js.gz
python3 - <<'PY'
import hashlib, json, os, re, subprocess
h = hashlib.sha1()
for top in ("js", "../buildpack"):
    for root, _, files in sorted(os.walk(top)):
        for f in sorted(files):
            if f.endswith(".js") or (top != "js" and f.endswith(".mjs")):
                p = os.path.join(root, f).replace(os.sep, "/")
                h.update(p.encode() + b"\0" + open(p, "rb").read() + b"\0")
src = h.hexdigest()[:12]
json.dump({"source_sha1": src, "bytes": os.path.getsize("dist/app.js"), "gzip_bytes": os.path.getsize("dist/app.js.gz"),
           "home_bytes": os.path.getsize("dist/home.js"),
           "worker_bytes": os.path.getsize("dist/import.worker.js"),
           "rebuild": "tools/viewer/bundle.sh"}, open("dist/BUILD.json", "w"), indent=1)
# cache-busting query hash on the bundled script tags in index.html and home.html
for html_path, js_name in (("index.html", "app.js"), ("home.html", "home.js")):
    if os.path.exists(html_path):
        txt = open(html_path).read()
        nxt = re.sub(r'(\./dist/' + re.escape(js_name) + r')(\?v=[0-9a-f]+)?', r'\1?v=' + src, txt)
        if nxt != txt:
            open(html_path, "w").write(nxt)
# projects.json: every built project under projects/*/exports/viewer/index.json (drives home.html and avoids 404 probing)
def git_tracked(rel_from_viewer):
    """True when a file exists AND is tracked by git (or not inside a git repo), so committed projects.json never links a gitignored zip."""
    if not os.path.isfile(rel_from_viewer):
        return False
    if not os.path.isdir("../../.git"):
        return True
    p = os.path.relpath(os.path.abspath(rel_from_viewer), os.path.abspath("../.."))
    return subprocess.run(["git", "-C", "../..", "ls-files", "--error-unmatch", p], capture_output=True).returncode == 0

projs = []
pdir = "../../projects"
if os.path.isdir(pdir):
    for name in sorted(os.listdir(pdir)):
        vdir = os.path.join(pdir, name, "exports", "viewer")
        idx_p = os.path.join(vdir, "index.json")
        if not os.path.isfile(idx_p):
            continue
        idx = json.load(open(idx_p))
        modes = idx.get("modes", {})
        first_mode = next(iter(modes.values()), {})
        man_steps = dis_steps = pkgs = part_count = plate_count = 0
        print_hours = None
        has_demo = False
        demo_title = demo_kind = None
        def_pkg = None
        bp_rel = None
        if first_mode.get("manifest"):
            mp = os.path.join(vdir, first_mode["manifest"])
            if os.path.isfile(mp):
                man = json.load(open(mp))
                man_steps = len(man.get("steps", []))
                dis_steps = len((man.get("disassembly") or {}).get("steps", []))
                part_count = sum(1 for p in (man.get("parts") or {}).values() if not p.get("plate_only"))
                dm = man.get("demo")
                if dm:
                    has_demo = True
                    demo_title = dm.get("title") or dm.get("tab_label") or "Demo"
                    demo_kind = dm.get("kind")
        if first_mode.get("plates"):
            pp = os.path.join(vdir, first_mode["plates"])
            if os.path.isfile(pp):
                pl = json.load(open(pp))
                all_pkgs = pl.get("packages", [])
                pkgs = len(all_pkgs)
                def_pkg = pl.get("default")
                main_pkg = next((x for x in all_pkgs if x.get("id") == def_pkg), all_pkgs[0] if all_pkgs else None)
                if main_pkg:
                    plate_count = len(main_pkg.get("plates", []))
                    print_hours = main_pkg.get("hours")
                if def_pkg:
                    cand = os.path.join(pdir, name, "exports", first_mode.get("dir", ""), def_pkg + ".buildpack.zip")
                    if git_tracked(cand):
                        bp_rel = f"../../projects/{name}/exports/{first_mode.get('dir', '')}/{def_pkg}.buildpack.zip"
        projs.append({
            "id": name,
            "title": idx.get("title") or name,
            "printer": idx.get("printer") or "",
            "base": f"../../projects/{name}/exports/viewer",
            "modes_label": f"{len(modes)} version" if len(modes) == 1 else f"{len(modes)} versions",
            "assembly_steps": man_steps,
            "disassembly_steps": dis_steps,
            "part_count": part_count,
            "packages": pkgs,
            "plate_count": plate_count,
            "print_hours": print_hours,
            "has_demo": has_demo,
            "demo_title": demo_title,
            "demo_kind": demo_kind,
            "default_package": def_pkg,
            "buildpack": bp_rel,
        })
json.dump({"generated_from": "projects/*/exports/viewer/index.json by tools/viewer/bundle.sh", "projects": projs}, open("projects.json", "w"), indent=1)
# the printer picker's list for opened files: generated from printers/*.conf (filament variants, named "(...)", left out)
pr = []
for f in sorted(os.listdir("../../printers")):
    if not f.endswith(".conf"):
        continue
    t = open(os.path.join("../../printers", f)).read()
    g = lambda k: (re.search(r'^\s*%s=("?)([^"\n#]*)\1' % k, t, re.M) or [None, None, None])[2]
    name, bed, z = (g("PRINTER_NAME") or "").strip(), (g("BED") or "").strip(), (g("MAX_Z") or "").strip()
    if not name or "(" in name or "x" not in bed:
        continue
    w, d = (float(x) for x in bed.split("x"))
    pr.append({"id": f[:-5], "name": name, "bed": [w, d] + ([float(z)] if z else []), "bed_shape": "rectangular", "origin": "corner",
               "margin_mm": float(g("MIN_MARGIN")) if (g("MIN_MARGIN") or "").strip() else None})
# every other machine comes from printers_known.json (slicer profiles); a printer with its own .conf keeps the .conf's numbers
own = {p["name"]: p for p in pr}
for p in pr:
    p["brand"] = "Bambu Lab" if p["name"].startswith("Bambu Lab") else p["name"].split()[0]
known = json.load(open("printers_known.json"))["printers"]
pr = [{**p, **own.pop(p["name"], {})} for p in known] + list(own.values())
with open("printers.json", "w") as f:
    f.write('{"generated_from": "printers/*.conf and printers_known.json by tools/viewer/bundle.sh", "printers": [\n' + ",\n".join(json.dumps(p) for p in pr) + "\n]}\n")
print(f"dist/app.js {os.path.getsize('dist/app.js')} B, dist/home.js {os.path.getsize('dist/home.js')} B, app.js.gz {os.path.getsize('dist/app.js.gz')} B, sources {src}, projects {len(projs)}")
PY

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
# the import worker: every byte of a file the person opens is parsed here (js/workers/import.worker.js, tools/buildpack)
"${ESB[@]}" js/workers/import.worker.js --bundle --format=esm --minify --target=es2020,safari16 --legal-comments=none \
  --outfile=dist/import.worker.js --log-level=warning
gzip -9 -n -c dist/app.js > dist/app.js.gz
python3 - <<'PY'
import hashlib, json, os
h = hashlib.sha1()
for top in ("js", "../buildpack"):
    for root, _, files in sorted(os.walk(top)):
        for f in sorted(files):
            if f.endswith(".js") or (top != "js" and f.endswith(".mjs")):
                p = os.path.join(root, f).replace(os.sep, "/")
                h.update(p.encode() + b"\0" + open(p, "rb").read() + b"\0")
src = h.hexdigest()[:12]
json.dump({"source_sha1": src, "bytes": os.path.getsize("dist/app.js"), "gzip_bytes": os.path.getsize("dist/app.js.gz"),
           "worker_bytes": os.path.getsize("dist/import.worker.js"),
           "rebuild": "tools/viewer/bundle.sh"}, open("dist/BUILD.json", "w"), indent=1)
print(f"dist/app.js {os.path.getsize('dist/app.js')} B, app.js.gz {os.path.getsize('dist/app.js.gz')} B, sources {src}")
PY

# 3Dmodel — prompt → printable file pipeline (OpenSCAD)

A request in words becomes a checked, slicer-ready 3MF in five stages: **spec → parametric design → mesh → validate →
package**. Details: `docs/PIPELINE.md`.

```
projects/fresnel-300mm-bezel   300 mm Fresnel bezel + focal rail + tilt stand for a Bambu Lab A2L
printers/                      printer profiles (bed, height, materials); bambu_a2l.conf
tools/                         pipeline.sh, new_project.sh, build.sh, scad.sh, stlcheck.py, make3mf.py, make_bambu_project.py
templates/new-project/         starting point (spec.md, build.conf, src/, verify/)
AGENTS.md                      rules and workflow for AI agents (CLAUDE.md points to it)
```

Quick start
```bash
tools/new_project.sh phone-stand "a phone stand for a Pixel 9, 60 deg, cable slot" bambu_a2l
#   -> edit projects/phone-stand/spec.md, then src/phone-stand.scad
tools/pipeline.sh projects/phone-stand                # spec -> build -> verify -> package
tools/pipeline.sh projects/fresnel-300mm-bezel build  # one stage
```
Print files land in `projects/<name>/exports/<mode>/*.3mf` (open in Bambu Studio). OpenSCAD is found by
`tools/scad.sh` (`$OPENSCAD`, the macOS snapshot app, `openscad-nightly`, then `openscad`).

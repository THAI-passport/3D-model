# 3Dmodel — prompt → printable file pipeline (OpenSCAD)

A request in words becomes a checked, slicer-ready 3MF in five stages: **spec → parametric design → mesh → validate →
package**. Details: `docs/PIPELINE.md`.

```
projects/fresnel-300mm-bezel   300 mm Fresnel bezel + tilt stand for a Bambu Lab A2L (PETG; focal rail is an optional add-on)
projects/spin-battle           ripcord launcher + 4 snap-together battle tops, one 1.7 h plate, no hardware (not test-printed)
printers/                      printer profiles (bed, height, materials, print-time setup); bambu_a2l.conf
lib/printlib.scad              shared print helpers: fits, hardware, teardrops, bridged counterbores, cone roofs, crush pegs, cross drives, printed threads, flower knobs, rack/pinion, sector masks, fit coupon
.agents/skills/                reusable workspace skills (cad-oneshot-design, cad-verify-mechanism, cad-debug-slicer, cad-pack-and-time, vywr-viewer-web)
tools/                         pipeline.sh, new_project.sh, build.sh, scad.sh, python.sh, scadlint.py, stlcheck.py, overhang_scan.py,
                               thin_wall_scan.py, verify_lib.py, bisect_warning.py, studio_time.py, diff3mf.py, pack_parts.py,
                               time_calib.py, make3mf.py, make_bambu_project.py, check3mf.py, studio_slice.py, selftest.sh
templates/new-project/         starting point (spec.md, build.conf, a working example src/, verify/)
docs/                          PIPELINE.md, ONESHOT.md (how to prompt), DESIGN_RULES_A2L.md (the numbers), PLATE_PACKING.md, BAMBU_3MF.md
AGENTS.md                      rules and workflow for AI agents (CLAUDE.md points to it)
```

The web viewer (`tools/viewer/`) and its site (`site/`) live at **vywr.app** (deployed Dec 21; logo and tagline in `docs/BRAND.md`). Site design plan:
`docs/VYWR_SITE_DESIGN_PLAN.md`.


Quick start
```bash
tools/new_project.sh phone-stand "a phone stand for a Pixel 9, 60 deg, cable slot" bambu_a2l
#   -> edit projects/phone-stand/spec.md, then src/phone-stand.scad
tools/pipeline.sh projects/phone-stand                # spec -> build -> verify -> package
tools/pipeline.sh projects/fresnel-300mm-bezel build  # one stage
```
Every build checks each part is watertight, fits the A2L bed and **prints without supports** (`overhang_scan.py`), and every
3MF is packed for the **least total print time** (owner rule): fewest plates, hours evened out, parts square and centred on each plate;
7 h per plate is a soft limit (reported). Hours are calibrated against a real Studio slice. `tools/selftest.sh` checks the toolchain.

Print files land in `projects/<name>/exports/<mode>/*.3mf` (open in Bambu Studio). OpenSCAD is found by
`tools/scad.sh` (`$OPENSCAD`, the macOS snapshot app, `openscad-nightly`, then `openscad`), and Python + venv by `tools/python.sh`.

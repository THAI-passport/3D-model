# 3Dmodel — parametric printable parts (OpenSCAD)

```
projects/fresnel-300mm-bezel   300 mm f/1.2 Fresnel bezel + focal rail for a Bambu Lab A2L (twist-lock or 4-screw)
tools/                         build.sh (export + verify all parts/modes), stlcheck.py
templates/new-project/         starting point for the next design
AGENTS.md                      rules and workflow for AI agents (CLAUDE.md points to it)
```

Quick start
```bash
tools/build.sh projects/fresnel-300mm-bezel          # exports STLs to exports/<mode>/ and checks them
```
Open `projects/<name>/src/*.scad` in OpenSCAD (snapshot build), set `render_part` and `fastener_mode` at the top.
Start a new project: `cp -R templates/new-project projects/<name>` and edit `build.conf`.

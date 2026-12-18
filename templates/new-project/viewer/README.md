# viewer/ (optional): this project in the web viewer

Plates show up with no work: `python3 tools/build_viewer.py projects/<p> --plates-only`.

For the animated assembly and its instructions, generate the starter files (never overwrites):

```bash
python3 tools/build_viewer.py projects/<p> --init     # writes viewer/viewer.json + viewer/export_parts.scad
```

Fill in the TODOs following `tools/viewer/AGENTS.md` section 2, then build and open it:

```bash
python3 tools/build_viewer.py projects/<p>
tools/viewer.sh <p>
```

The same steps are written to `exports/viewer/ASSEMBLY.md`, so the printed instructions and the demo never disagree.
Steps for work on printed parts (drilling, adding parts) go in a stage with `"kind": "post_print"`.

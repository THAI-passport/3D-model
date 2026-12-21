#!/usr/bin/env python3
"""Writes the three example packages in this folder (run from anywhere: python3 make_examples.py).

  model_only.buildpack.zip   one part, no plates, no steps                      capabilities: model
  print_only.buildpack.zip   two parts on one plate                             capabilities: model, print
  toy_assembly.buildpack.zip a base, a post, a swinging lid, a bought screw; an option (the screw), a control (the lid angle),
                             a turn about a pivot, a drill operation after printing, and the disassembly   model, print, assembly, evidence
Every number is made up for the example. Nothing here was printed.
"""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from write import Package, write_3mf, box

HERE = os.path.dirname(os.path.abspath(__file__))
GEN = {"name": "buildpack examples", "version": "0.1.0"}
CREATED = "2026-12-21"
NONE = {"records": [], "not_verified": ["Nothing in this example was printed or fitted."]}
PRINTER = {"name": "Any printer with a 200 x 200 mm bed", "bed": [200, 200, 200], "bed_shape": "rectangular", "origin": "corner", "source": "chosen"}


def model_only():
    pk = Package("Example: one bracket, model only", GEN, CREATED, licence="UNDECIDED")
    v, t = box(0, 0, 0, 40, 20, 5)
    pk.add_json("model.json", {"parts": [{"id": "bracket", "title": "Bracket", "kind": "printed", "color": "#8fb4d6"}],
                               "meshes": {"file": "parts/parts.3mf", "objects": [{"object": "bracket", "part": "bracket"}]}})
    pk.add("parts/parts.3mf", write_3mf([dict(id=1, name="bracket", verts=v, tris=t)]))
    pk.add("README.md", b"# One bracket\n\nA model-only package: one part, no plates, no steps.\n")
    return pk.save(os.path.join(HERE, "model_only.buildpack.zip"), ["model"], NONE)


def print_only():
    pk = Package("Example: two parts on one plate", GEN, CREATED, licence="UNDECIDED", printer=PRINTER)
    a, b = box(0, 0, 0, 40, 20, 5), box(0, 0, 0, 10, 10, 30)
    pk.add_json("model.json", {"parts": [{"id": "plate_a", "title": "Flat plate", "kind": "printed"}, {"id": "peg", "title": "Peg", "kind": "printed"}],
                               "meshes": {"file": "parts/parts.3mf", "objects": [{"object": "plate_a", "part": "plate_a"}, {"object": "peg", "part": "peg"}]}})
    pk.add("parts/parts.3mf", write_3mf([dict(id=1, name="plate_a", verts=a[0], tris=a[1]), dict(id=2, name="peg", verts=b[0], tris=b[1])]))
    ta, tb = [1, 0, 0, 0, 1, 0, 0, 0, 1, 20, 20, 0], [1, 0, 0, 0, 1, 0, 0, 0, 1, 80, 20, 0]
    pk.add("plates/print.3mf", write_3mf([dict(id=1, name="plate_a", verts=a[0], tris=a[1]), dict(id=2, name="peg", verts=b[0], tris=b[1])], [(1, ta), (2, tb)]))
    pk.add_json("plates.json", {"bed": [200, 200], "plates": [{"index": 1, "file": "plates/print.3mf", "title": "Both parts", "items": [
        {"object": "1", "part": "plate_a", "name": "Flat plate", "transform": ta, "bbox": [20, 20, 0, 60, 40, 5], "volume": 4000},
        {"object": "2", "part": "peg", "name": "Peg", "transform": tb, "bbox": [80, 20, 0, 90, 30, 30], "volume": 3000}]}]})
    return pk.save(os.path.join(HERE, "print_only.buildpack.zip"), ["model", "print"], NONE)


def quat_x(deg):
    return [math.sin(math.radians(deg) / 2), 0, 0, math.cos(math.radians(deg) / 2)]


def toy():
    pk = Package("Example: a box with a hinged lid", GEN, CREATED, licence="UNDECIDED", printer=PRINTER,
                 notes=["A toy that shows every part of the format. Made-up numbers; nothing was printed."])
    base, post, lid, screw = box(0, 0, 0, 60, 40, 5), box(25, 15, 5, 35, 25, 40), box(0, 0, 0, 60, 40, 3), box(29, 19, -8, 31, 21, 5)
    objs = [dict(id=1, name="base", verts=base[0], tris=base[1]), dict(id=2, name="post", verts=post[0], tris=post[1]),
            dict(id=3, name="lid", verts=lid[0], tris=lid[1]), dict(id=4, name="screw", verts=screw[0], tris=screw[1])]
    pk.add("parts/parts.3mf", write_3mf(objs))
    pk.add_json("model.json", {"parts": [
        {"id": "base", "title": "Base", "kind": "printed", "color": "#d8d4c8"},
        {"id": "post", "title": "Post", "kind": "printed", "color": "#8fb4d6"},
        {"id": "lid", "title": "Lid", "kind": "printed", "color": "#c9a27a"},
        {"id": "screw", "title": "Screw", "kind": "hardware", "color": "#9aa0a6", "hardware": {"spec": "M2 x 12 pan-head screw", "qty": 1}}],
        "meshes": {"file": "parts/parts.3mf", "objects": [{"object": o["name"], "part": o["name"]} for o in objs]}})
    t1 = [1, 0, 0, 0, 1, 0, 0, 0, 1, 10, 10, 0]
    pk.add("plates/print.3mf", write_3mf(objs[:3], [(1, t1), (2, [1, 0, 0, 0, 1, 0, 0, 0, 1, 80, 10, -5]), (3, [1, 0, 0, 0, 1, 0, 0, 0, 1, 10, 80, 0])]))
    pk.add_json("plates.json", {"bed": [200, 200], "plates": [{"index": 1, "file": "plates/print.3mf", "title": "All printed parts", "hours": 1.5, "items": [
        {"object": "1", "part": "base", "name": "Base", "transform": t1},
        {"object": "2", "part": "post", "name": "Post", "transform": [1, 0, 0, 0, 1, 0, 0, 0, 1, 80, 10, -5]},
        {"object": "3", "part": "lid", "name": "Lid", "transform": [1, 0, 0, 0, 1, 0, 0, 0, 1, 10, 80, 0]}]}]})
    samples = []
    for a in range(0, 91, 1):      # the lid group opened by `a` degrees about its back edge (x axis through y = 40 in lid coordinates), 1 degree apart
        th = math.radians(a)        # a turn of -a about +x lifts the front edge (y = 0)
        q = quat_x(-a)
        p = [0, 40 - 40 * math.cos(th), 40 * math.sin(th) + 40]    # c - R(c) + (0, 0, 40) with c = (0, 40, 0)
        samples.append([a, [0, round(p[1], 6), round(p[2], 6)], [round(x, 9) for x in q]])
    ident = {"position": [0, 0, 0], "quaternion": [0, 0, 0, 1]}
    asm = {
        "units": "mm",
        "groups": [{"id": "lidset", "title": "The lid", "rest": "closed"}],
        "poses": [{"id": "closed", "title": "Lid closed, on the post", "position": [0, 0, 40], "quaternion": [0, 0, 0, 1]},
                  {"id": "hinged", "title": "Lid on its hinge", "control": "lid_angle", "samples": samples}],
        "controls": [{"id": "lid_angle", "label": "Lid angle", "unit": "deg", "min": 0, "max": 90, "default": 0, "step": 1, "steps": ["open"]}],
        "options": [{"id": "screw", "label": "Screw the post down", "default": True, "help": "The post also holds by friction.", "hardware": "1 x M2 x 12 pan-head screw"}],
        "instances": [
            {"id": "base", "part": "base", "mesh": "base", "provenance": "designed"},
            {"id": "post", "part": "post", "mesh": "post", "provenance": "designed"},
            {"id": "screw", "part": "screw", "mesh": "screw", "provenance": "hardware"},
            {"id": "lid", "part": "lid", "mesh": "lid", "group": "lidset", "provenance": "illustrative", "rest": ident}],
        "cameras": {"iso": {"az": 38, "el": 30}},
        "stages": [{"id": "build", "title": "Build", "phase": "assembly"}, {"id": "after", "title": "After printing", "phase": "post_print"}],
        "steps": [
            {"id": "drill", "stage": "after", "title": "Drill the screw hole in the base", "duration": 3, "text": "Drill a 2 mm hole through the middle of the base.",
             "needs": {"tools": ["2 mm drill bit"]}, "motions": [{"target": "base", "window": [0, 0.3], "keys": [{"u": 0, "offset": [0, 0, 30]}, {"u": 1, "offset": [0, 0, 0]}]}],
             "operations": [{"type": "drill", "window": [0.3, 1], "at": [30, 20, 5], "axis": [0, 0, -1], "diameter": 2, "depth": 5, "label": "Screw hole"}]},
            {"id": "post", "stage": "build", "title": "Stand the post on the base", "duration": 3,
             "motions": [{"target": "post", "window": [0, 1], "keys": [{"u": 0, "offset": [0, 0, 40]}, {"u": 1, "offset": [0, 0, 0]}]}]},
            {"id": "screw", "stage": "build", "title": "Drive the screw up through the base", "duration": 3, "when": {"option": "screw", "is": True},
             "needs": {"tools": ["small screwdriver"], "hardware": ["1 x M2 x 12 pan-head screw"], "minutes": 1},
             "motions": [{"target": "screw", "window": [0, 1], "keys": [{"u": 0, "offset": [0, 0, -30]}, {"u": 1, "offset": [0, 0, 0]}]}]},
            {"id": "lid", "stage": "build", "title": "Swing the lid on", "duration": 4, "text": "Hook the lid's back edge on the post and swing it down.",
             "evidence": {"not_verified": "The hinge is illustrative: the model has no hinge pin."}, "camera": {"focus": ["lid"], "az": 60, "el": 25},
             "motions": [{"target": "@lidset", "window": [0, 1], "keys": [{"u": 0, "pose": "hinged", "value": 90, "offset": [0, 0, 20]}, {"u": 0.5, "pose": "hinged", "value": 90}, {"u": 1, "pose": "hinged", "value": 0}]},
                         {"target": "lid", "window": [0, 0.4], "keys": [{"u": 0, "offset": [0, 0, 0]}, {"u": 1, "offset": [0, 0, 0]}]}]},
            {"id": "open", "stage": "build", "title": "Open and close the lid", "duration": 4,
             "motions": [{"target": "@lidset", "window": [0, 1], "keys": [{"u": 0, "pose": "hinged", "value": 0}, {"u": 0.5, "pose": "hinged", "value": 90}, {"u": 1, "pose": "hinged", "value": 0}]}]},
            {"id": "turn", "stage": "build", "title": "Turn the post a quarter turn to lock", "duration": 3,
             "motions": [{"target": "post", "window": [0, 1], "axis": [0, 0, 1], "pivot": [30, 20, 0], "keys": [{"u": 0, "offset": [0, 0, 0], "degrees": 90}, {"u": 1, "offset": [0, 0, 0], "degrees": 0}]}]}],
        "disassembly": {"title": "Taking it apart", "stages": [{"id": "apart", "title": "Apart", "phase": "assembly"}], "steps": [
            {"id": "d_lid", "stage": "apart", "title": "Lift the lid off", "duration": 3, "undo": ["lid"],
             "motions": [{"target": "lid", "window": [0, 1], "hide_after": True, "keys": [{"u": 0, "offset": [0, 0, 0]}, {"u": 1, "offset": [0, 0, 40]}]}]},
            {"id": "d_screw", "stage": "apart", "title": "Take the screw out", "duration": 3, "undo": ["screw"],
             "motions": [{"target": "screw", "window": [0, 1], "hide_after": True, "keys": [{"u": 0, "offset": [0, 0, 0]}, {"u": 1, "offset": [0, 0, -30]}]}]},
            {"id": "d_post", "stage": "apart", "title": "Turn the post back and lift it off", "duration": 3, "undo": ["turn", "post"],
             "motions": [{"target": "post", "window": [0, 1], "hide_after": True, "axis": [0, 0, 1], "pivot": [30, 20, 0],
                          "keys": [{"u": 0, "offset": [0, 0, 0], "degrees": 0}, {"u": 0.5, "offset": [0, 0, 0], "degrees": 90}, {"u": 1, "offset": [0, 0, 40], "degrees": 90}]}]}]},
    }
    pk.add_json("assembly.json", asm)
    pk.add("ASSEMBLY.md", b"# A box with a hinged lid\n\n1. Drill the screw hole in the base (after printing).\n2. Stand the post on the base.\n"
           b"3. Drive the screw up through the base (option: screw).\n4. Swing the lid on.\n5. Open and close the lid.\n6. Turn the post a quarter turn to lock.\n")
    claims = {"records": [{"id": "watertight", "scope": "every mesh in parts/parts.3mf", "method": "automated_gate", "tool": "example generator",
                           "status": "pass", "summary": "Boxes are closed by construction."}],
              "not_verified": ["Nothing in this example was printed or fitted.", "The hinge is illustrative."]}
    return pk.save(os.path.join(HERE, "toy_assembly.buildpack.zip"), ["model", "print", "assembly", "evidence"], claims)


if __name__ == "__main__":
    for f in (model_only, print_only, toy):
        print(f.__name__, f(), "bytes")

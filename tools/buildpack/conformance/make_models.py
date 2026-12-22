#!/usr/bin/env python3
"""make_models.py - small model files of every kind the viewer opens (conformance/models/) and what each must give (expected_models.json).
The triangle formats are written here by hand. The CAD ones come from Open CASCADE itself, with its own volume as the answer:
    python3 -m venv v && v/bin/pip install cadquery-ocp && v/bin/python make_models.py
Without cadquery-ocp only the triangle formats are rewritten."""
import base64, gzip, io, json, math, os, struct, zipfile

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "models"); os.makedirs(OUT, exist_ok=True)
EXP_F = os.path.join(HERE, "expected_models.json"); EXP = json.load(open(EXP_F)) if os.path.exists(EXP_F) else {}

def put(name, data, **want):
    with open(os.path.join(OUT, name), "wb") as f: f.write(data if isinstance(data, bytes) else data.encode())
    EXP[name] = want
def good(name, data, kind, size, volume, parts=1, **more): put(name, data, kind=kind, size=size, volume=volume, parts=parts, **more)
def bad(name, data, code): put(name, data, code=code)
def zipped(files):
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w", zipfile.ZIP_DEFLATED) as z:
        for n, d in files: z.writestr(zipfile.ZipInfo(n, (2020, 1, 1, 0, 0, 0)), d)
    return b.getvalue()

# a 40 x 30 x 10 block, as 8 points and 6 square faces turned outwards; and an L (bent-in outline) 20 x 20 x 5, volume 1500
P = [(x, y, z) for z in (0, 10) for y in (0, 30) for x in (0, 40)]
Q = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
T = [t for a, b, c, d in Q for t in ((a, b, c), (a, c, d))]
L2 = [(0, 0), (20, 0), (20, 10), (10, 10), (10, 20), (0, 20)]
LP = [(x, y, z) for z in (0, 5) for x, y in L2]
LF = [tuple(range(5, -1, -1)), tuple(range(6, 12))] + [(i, (i + 1) % 6, (i + 1) % 6 + 6, i + 6) for i in range(6)]
obj = lambda p, f, k=0: "".join("v %g %g %g\n" % v for v in p) + "".join("f " + " ".join(str(i + 1 + k) for i in q) + "\n" for q in f)

good("block.obj", "# a comment\nmtllib none.mtl\n" + obj(P, Q), "obj", [40, 30, 10], 12000)
good("bent_outline.obj", obj(LP, LF), "obj", [20, 20, 5], 1500)
good("two_objects_slashes.obj", "o Lid\n" + "".join("v %g %g %g 0.5 0.5 0.5\nvt 0 0\nvn 0 0 1\n" % v for v in P) + "".join("f " + " ".join("%d/%d/%d" % (i + 1, i + 1, i + 1) for i in q) + "\r\n" for q in Q)
     + "o Base\n" + "".join("v %.17g %.17g %.17g\n" % (x + 50.1, y, z) for x, y, z in P) + "".join("f " + " ".join("%d//%d" % (i - 8, i - 8) for i in q[:2]) + " \\\n " + " ".join(str(i - 8) for i in q[2:]) + "\n" for q in Q),
     "obj", [90.1, 30, 10], 24000, parts=2, names=["Lid", "Base"])
good("no_extension_hint", obj(P, Q), "obj", [40, 30, 10], 12000)
bad("points_only.obj", obj(P, []), "MESH_EMPTY")
bad("index_past_end.obj", obj(P, Q) + "f 1 2 99\n", "MESH_INDEX")
bad("index_zero.obj", obj(P, Q) + "f 0 1 2\n", "MESH_INDEX")
bad("not_a_number.obj", "v 0 0 nan\nv 1 0 0\nv 0 1 0\nf 1 2 3\n", "NUM_NONFINITE")
bad("huge_number.obj", "v 0 0 1e30\nv 1 0 0\nv 0 1 0\nf 1 2 3\n", "NUM_RANGE")

ph = lambda fmt, nv, nf, extra="": f"ply\nformat {fmt} 1.0\ncomment made by hand\nelement vertex {nv}\nproperty float x\nproperty float y\nproperty float z\n{extra}element face {nf}\nproperty list uchar int vertex_indices\nend_header\n"
good("block_ascii.ply", ph("ascii", 8, 6) + "".join("%g %g %g\n" % v for v in P) + "".join("4 %d %d %d %d\n" % q for q in Q), "ply", [40, 30, 10], 12000)
for e, n in (("<", "little"), (">", "big")):
    good(f"block_{n}.ply", ph(f"binary_{n}_endian", 8, 6, "property uchar red\nproperty uchar green\nproperty uchar blue\n").encode() + b"".join(struct.pack(e + "3f3B", *v, 10, 13, 200) for v in P)
         + b"".join(struct.pack(e + "B4i", 4, *q) for q in Q), "ply", [40, 30, 10], 12000)
bad("cloud.ply", ph("ascii", 8, 0) + "".join("%g %g %g\n" % v for v in P), "MESH_EMPTY")
bad("says_two_billion.ply", ph("binary_little_endian", 2000000000, 6), "MESH_POINTS")
bad("cut_short.ply", ph("binary_little_endian", 8, 6).encode() + b"\0" * 50, "MESH_SHORT")
bad("huge_list.ply", ph("binary_little_endian", 8, 1).replace("list uchar int", "list uint int").encode() + b"\0" * 96 + struct.pack("<I", 4000000000), "PLY_LIST")

off = lambda head, tail="": head + "".join("%g %g %g%s\n" % (*v, tail) for v in P) + "".join("4 %d %d %d %d\n" % q for q in Q)
good("block.off", off("OFF\n# note\n8 6 0\n"), "off", [40, 30, 10], 12000)
good("block_colours.off", off("COFF 8 6 0\n", " 255 0 0 255"), "off", [40, 30, 10], 12000)
bad("short.off", "OFF\n8 6 0\n0 0 0\n", "MESH_SHORT")

amf_mesh = lambda p, t: "<mesh><vertices>" + "".join("<vertex><coordinates><x>%g</x><y>%g</y><z>%g</z></coordinates></vertex>" % v for v in p) + "</vertices><volume>" + "".join("<triangle><v1>%d</v1><v2>%d</v2><v3>%d</v3></triangle>" % q for q in t) + "</volume></mesh>"
amf = lambda body, unit="millimeter": f'<?xml version="1.0" encoding="utf-8"?>\n<amf unit="{unit}" version="1.1">{body}</amf>'
one = '<object id="1"><metadata type="name">Block</metadata>' + amf_mesh(P, T) + "</object>"
good("block.amf", amf(one), "amf", [40, 30, 10], 12000, names=["Block"])
good("block_inch.amf", amf(one, "inch"), "amf", [1016, 762, 254], 12000 * 25.4 ** 3)
good("copies_turned.amf", amf(one + '<constellation id="9"><instance objectid="1"><deltax>0</deltax></instance><instance objectid="1"><deltax>100</deltax><rz>90</rz></instance></constellation>'), "amf", [100, 40, 10], 24000, parts=2)
good("zipped.amf", zipped([("block.amf", amf(one))]), "zip", [40, 30, 10], 12000)
bad("loop.amf", amf(one + '<constellation id="8"><instance objectid="8"/><instance objectid="1"/></constellation><constellation id="7"><instance objectid="8"/></constellation>'), "MF_DEPTH")
bad("entity.amf", '<?xml version="1.0"?><!DOCTYPE amf [<!ENTITY a "aaaa">]><amf>&a;</amf>', "XML_DOCTYPE")

# glTF counts in metres with y up: the same block written so that it stands as above
def gltf(uri=None, blob=False, **more):
    gp = b"".join(struct.pack("<3f", x / 1000, z / 1000, -y / 1000) for x, y, z in P); ix = b"".join(struct.pack("<3H", *t) for t in T); data = gp + ix
    g = {"asset": {"version": "2.0"}, "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"children": [1, 2]}, {"mesh": 0, "name": "Left"}, {"mesh": 0, "name": "Right", "translation": [0.1, 0, 0], "scale": [2, 1, 1]}],
         "materials": [{"pbrMetallicRoughness": {"baseColorFactor": [1, 0, 0, 1]}}], "meshes": [{"primitives": [{"attributes": {"POSITION": 0}, "indices": 1, "material": 0}]}],
         "accessors": [{"bufferView": 0, "componentType": 5126, "count": 8, "type": "VEC3"}, {"bufferView": 1, "componentType": 5123, "count": 36, "type": "SCALAR"}],
         "bufferViews": [{"buffer": 0, "byteOffset": 0, "byteLength": 96}, {"buffer": 0, "byteOffset": 96, "byteLength": 72}], "buffers": [{"byteLength": len(data)}], **more}
    if uri: g["buffers"][0]["uri"] = uri
    if not blob: return json.dumps(g).encode(), data
    j = json.dumps(g).encode(); j += b" " * (-len(j) % 4)
    return struct.pack("<4sII", b"glTF", 2, 12 + 8 + len(j) + 8 + len(data)) + struct.pack("<II", len(j), 0x4E4F534A) + j + struct.pack("<II", len(data), 0x004E4942) + data
data = gltf()[1]
good("blocks.glb", gltf(blob=True), "gltf", [180, 30, 10], 36000, parts=2, names=["Left", "Right"])
good("blocks_inside.gltf", gltf("data:application/octet-stream;base64," + base64.b64encode(data).decode())[0], "gltf", [180, 30, 10], 36000, parts=2)
good("blocks_with_bin.zip", zipped([("m/scene.gltf", gltf("scene.bin")[0]), ("m/scene.bin", data), ("m/wood.png", b"x")]), "zip", [180, 30, 10], 36000, parts=2, ignored=["m/wood.png"])
bad("bin_missing.gltf", gltf("scene.bin")[0], "GLTF_PARTS")
bad("web_address.gltf", gltf("https://example.com/scene.bin")[0], "GLTF_PARTS")
bad("draco.glb", gltf(blob=True, extensionsRequired=["KHR_draco_mesh_compression"]), "GLTF_PACKED")
bad("nodes_loop.glb", gltf(blob=True, nodes=[{"children": [1]}, {"children": [0], "mesh": 0}]), "GLTF_DEPTH")
bad("past_the_end.glb", gltf(blob=True, accessors=[{"bufferView": 0, "componentType": 5126, "count": 9000, "type": "VEC3"}, {"bufferView": 1, "componentType": 5123, "count": 36, "type": "SCALAR"}]), "MESH_SHORT")

good("mixed.zip", zipped([("a/block.obj", obj(P, Q)), ("b/block.off", off("OFF\n8 6 0\n")), ("readme.txt", "hello"), ("__MACOSX/a/._block.obj", "x")]), "zip", [40, 30, 10], 24000, parts=2)
bad("fusion.f3d", zipped([("x", "y")]), "FORMAT_OTHER"); bad("part.sldprt", b"\xd0\xcf\x11\xe0" + b"\0" * 600, "FORMAT_OTHER"); bad("path.gcode", "G28\nG1 X1\n", "FORMAT_OTHER")
bad("holiday.jpg", b"\xff\xd8\xff\xe0" + bytes(range(200)), "FORMAT_UNKNOWN")
bad("not_step.step", "hello there\n", "CAD_READ"); bad("header_only.step", "ISO-10303-21;\nHEADER;\nENDSEC;\n", "CAD_READ"); bad("not_brep.brep", "hello\n", "CAD_READ"); bad("not_iges.igs", "hello\n", "CAD_READ")

try: import OCP
except ImportError: OCP = None; print("no cadquery-ocp: the CAD files stay as they are")
if OCP:
    from OCP.BRepPrimAPI import BRepPrimAPI_MakeBox, BRepPrimAPI_MakeCylinder
    from OCP.BRepAlgoAPI import BRepAlgoAPI_Cut
    from OCP.BRepBuilderAPI import BRepBuilderAPI_MakeEdge
    from OCP.BRepFilletAPI import BRepFilletAPI_MakeFillet
    from OCP.BRepGProp import BRepGProp
    from OCP.BRepTools import BRepTools
    from OCP.GProp import GProp_GProps
    from OCP.gp import gp_Ax2, gp_Pnt, gp_Dir, gp_Trsf, gp_Vec, gp_Ax1
    from OCP.IFSelect import IFSelect_RetDone
    from OCP.IGESControl import IGESControl_Writer
    from OCP.Interface import Interface_Static
    from OCP.Quantity import Quantity_Color, Quantity_TOC_RGB
    from OCP.STEPCAFControl import STEPCAFControl_Writer
    from OCP.STEPControl import STEPControl_Writer, STEPControl_AsIs
    from OCP.TCollection import TCollection_ExtendedString
    from OCP.TDataStd import TDataStd_Name
    from OCP.TDocStd import TDocStd_Document
    from OCP.TopAbs import TopAbs_EDGE
    from OCP.TopExp import TopExp_Explorer
    from OCP.TopLoc import TopLoc_Location
    from OCP.TopoDS import TopoDS
    from OCP.XCAFDoc import XCAFDoc_DocumentTool, XCAFDoc_ColorSurf
    import re, tempfile
    tmp = tempfile.mkdtemp()
    # the block with a 12 mm hole through it and its four upright edges rounded 4 mm
    box = BRepPrimAPI_MakeBox(40.0, 30.0, 10.0).Shape(); f = BRepFilletAPI_MakeFillet(box); ex = TopExp_Explorer(box, TopAbs_EDGE); done = set()
    while ex.More():
        e = TopoDS.Edge(ex.Current()); g = GProp_GProps(); BRepGProp.LinearProperties_s(e, g); c = g.CentreOfMass(); k = (round(c.X()), round(c.Y()), round(c.Z()))
        if k[2] == 5 and k not in done: done.add(k); f.Add(4.0, e)
        ex.Next()
    part = BRepAlgoAPI_Cut(f.Shape(), BRepPrimAPI_MakeCylinder(gp_Ax2(gp_Pnt(20, 15, -1), gp_Dir(0, 0, 1)), 6.0, 12.0).Shape()).Shape()
    g = GProp_GProps(); BRepGProp.VolumeProperties_s(part, g); vol = g.Mass(); assert abs(vol - (12000 - (64 - 16 * math.pi) * 10 - 360 * math.pi)) < 1e-3
    clean = lambda b: re.sub(rb"'\d{4}-\d\d-\d\dT[\d:]+'", b"'2020-01-01T00:00:00'", b)
    def step(shape, unit):
        Interface_Static.SetCVal_s("write.step.unit", unit); w = STEPControl_Writer(); w.Transfer(shape, STEPControl_AsIs); p = os.path.join(tmp, "a.step"); assert w.Write(p) == IFSelect_RetDone; return clean(open(p, "rb").read())
    mm = step(part, "MM")
    good("plate.step", mm, "step", [40, 30, 10], vol)
    good("plate_inch.stp", step(part, "INCH"), "step", [40, 30, 10], vol)
    good("plate.stpz", gzip.compress(mm, mtime=0), "step", [40, 30, 10], vol)
    good("plate_in_a.zip", zipped([("cad/plate.STEP", mm)]), "zip", [40, 30, 10], vol)
    w = IGESControl_Writer("MM", 1); w.AddShape(part); w.ComputeModel(); p = os.path.join(tmp, "a.igs"); w.Write(p)
    igs = re.sub(rb"15H\d{8}\.\d{6}", b"15H20200101.000000", open(p, "rb").read())      # no date, and not the name of whoever ran this
    import getpass; u = getpass.getuser().encode(); igs = igs.replace(b"%dH%s" % (len(u), u), b"%dH%s" % (len(u), b"x" * len(u))); assert u not in igs
    good("plate.igs", igs, "iges", [40, 30, 10], vol)
    p = os.path.join(tmp, "a.brep"); BRepTools.Write_s(part, p); brep = open(p, "rb").read()
    good("plate.brep", brep, "brep", [40, 30, 10], vol)
    line = BRepBuilderAPI_MakeEdge(gp_Pnt(0, 0, 0), gp_Pnt(10, 0, 0)).Edge(); bad("one_line.step", step(line, "MM"), "CAD_EMPTY")
    bad("cut_short.step", mm[: len(mm) // 2], "CAD_READ")
    # an assembly: a red plate and two blue pins, one of them moved and turned
    doc = TDocStd_Document(TCollection_ExtendedString("XmlOcaf")); st = XCAFDoc_DocumentTool.ShapeTool_s(doc.Main()); ct = XCAFDoc_DocumentTool.ColorTool_s(doc.Main())
    name = lambda l, s: TDataStd_Name.Set_s(l, TCollection_ExtendedString(s))
    pin = BRepPrimAPI_MakeCylinder(5.0, 20.0).Shape(); a, b = st.AddShape(part, False), st.AddShape(pin, False); name(a, "Plate"); name(b, "Pin")
    ct.SetColor(a, Quantity_Color(1, 0, 0, Quantity_TOC_RGB), XCAFDoc_ColorSurf); ct.SetColor(b, Quantity_Color(0, 0, 1, Quantity_TOC_RGB), XCAFDoc_ColorSurf)
    asm = st.NewShape(); name(asm, "Assembly"); at = gp_Trsf(); at.SetTranslation(gp_Vec(20, 15, 10)); lay = gp_Trsf(); lay.SetRotation(gp_Ax1(gp_Pnt(0, 0, 0), gp_Dir(0, 1, 0)), math.pi / 2); up = gp_Trsf(); up.SetTranslation(gp_Vec(50, 15, 5)); up.Multiply(lay)
    for l, t in ((a, gp_Trsf()), (b, at), (b, up)): st.AddComponent(asm, l, TopLoc_Location(t))
    st.UpdateAssemblies(); Interface_Static.SetCVal_s("write.step.unit", "MM"); w = STEPCAFControl_Writer(); w.Transfer(doc); p = os.path.join(tmp, "b.step"); w.Write(p)
    good("assembly.step", clean(open(p, "rb").read()), "step", [70, 30, 30], vol + 2 * math.pi * 25 * 20, parts=3, names=["Plate", "Pin", "Pin"], colors=["#ff0000", "#0000ff", "#0000ff"])
    # a FreeCAD file: a hidden original, a container that moves what is in it, a link, and a hidden object
    place = lambda x, y, z, q=(0, 0, 0, 1): '<PropertyPlacement Px="%g" Py="%g" Pz="%g" Q0="%g" Q1="%g" Q2="%g" Q3="%g"/>' % (x, y, z, *q)
    prop = lambda n, v: f'<Property name="{n}" type="x">{v}</Property>'
    objs = [("Part", "App::Part", prop("Placement", place(100, 0, 0)) + prop("Group", '<LinkList count="1"><Link value="Plate"/></LinkList>'), True),
            ("Plate", "Part::Feature", prop("Label", '<String value="Plate"/>') + prop("Placement", place(0, 0, 0)) + prop("Shape", '<Part file="PartShape.brp"/>'), True),
            ("Copy", "App::Link", prop("Label", '<String value="Copy"/>') + prop("LinkPlacement", place(0, 0, 0, (0, 0, math.sqrt(.5), math.sqrt(.5)))) + prop("LinkedObject", '<XLink file="" stamp="" name="Plate"/>') + prop("LinkTransform", '<Bool value="false"/>'), True),
            ("Secret", "Part::Feature", prop("Shape", '<Part file="PartShape.brp"/>'), False)]
    dx = "<?xml version='1.0' encoding='utf-8'?>\n<Document SchemaVersion=\"4\"><Objects Count=\"4\">" + "".join(f'<Object type="{t}" name="{n}" id="{i}"/>' for i, (n, t, _, _) in enumerate(objs)) + '</Objects><ObjectData Count="4">' + "".join(f'<Object name="{n}"><Properties Count="1">{p}</Properties></Object>' for n, _, p, _ in objs) + "</ObjectData></Document>"
    gx = '<Document><ViewProviderData Count="4">' + "".join(f'<ViewProvider name="{n}"><Properties Count="1">' + prop("Visibility", f'<Bool value="{str(v).lower()}"/>') + "</Properties></ViewProvider>" for n, _, _, v in objs) + "</ViewProviderData></Document>"
    good("plate_and_link.FCStd", zipped([("Document.xml", dx), ("PartShape.brp", brep), ("GuiDocument.xml", gx)]), "fcstd", [170, 40, 10], 2 * vol, parts=2, names=["Plate", "Copy"])
    bad("all_hidden.FCStd", zipped([("Document.xml", dx), ("PartShape.brp", brep), ("GuiDocument.xml", gx.replace('"true"', '"false"'))]), "CAD_EMPTY")

have = set(os.listdir(OUT)); EXP = {k: v for k, v in EXP.items() if k in have}
json.dump(EXP, open(EXP_F, "w"), indent=1, sort_keys=True); print(len(EXP), "files,", sum(os.path.getsize(os.path.join(OUT, f)) for f in have) // 1024, "KB")

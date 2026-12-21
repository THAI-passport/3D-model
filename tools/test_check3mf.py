#!/usr/bin/env python3
"""Self-test of tools/check3mf.py with positive controls (run by tools/selftest.sh).
A closed cube written by make3mf.py and by make_bambu_project.py must pass; each broken copy must fail for its own reason:
doubled triangle, collapsed sliver (a vertex named twice), flipped face, missing face, all faces reversed, a dropped part (--stl count),
and two touching cubes whose shared vertices differ only below float32 (sound by index, doubled edges once Studio welds by position).
End to end (Dec 21, complete.3mf): a 200 mm bar with a 2e-6 mm sliver at one end goes through pack_parts.py and make_bambu_project.py;
the 3MF must keep the sliver (each part written from its own STL, placed by transform) and pass; the control writes the same plate
from the float32 plate STL, where the sliver collapses, and must lose it.
Build gate: tools/stlcheck.py must fail two cubes that share one edge (NOT MANIFOLD; the old open-edge count passed it).
Exit 0 = all as expected."""
import os, re, shutil, subprocess, sys, struct, tempfile, zipfile
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import check3mf, make3mf, make_bambu_project

CUBE_V = np.array([[0, 0, 0], [10, 0, 0], [10, 10, 0], [0, 10, 0], [0, 0, 10], [10, 0, 10], [10, 10, 10], [0, 10, 10]], float)
CUBE_T = np.array([[0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7], [0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]])


def write_stl(path, bodies):
    tris = [v[t] for v, t in bodies for t in t]
    with open(path, 'wb') as f:
        f.write(b'\0' * 80 + struct.pack('<I', len(tris)))
        for tri in tris:
            f.write(struct.pack('<12fH', 0, 0, 0, *tri.reshape(-1), 0))


def rewrite(src, dst, fn):
    """copy a 3MF, passing the first .model part that holds a mesh through fn(bytes) -> bytes"""
    zi = zipfile.ZipFile(src); done = False
    with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zo:
        for n in zi.namelist():
            b = zi.read(n)
            if not done and n.endswith('.model') and b'<triangles>' in b:
                b = fn(b); done = True
            zo.writestr(n, b)


def tris_edit(fn):
    def f(b):
        m = re.search(rb'<triangles>(.*?)</triangles>', b, re.S)
        tl = re.findall(rb'<triangle [^>]*/>', m.group(1))
        return b[:m.start(1)] + b''.join(fn(tl)) + b[m.end(1):]
    return f


def flip(t):
    v = re.findall(rb'v\d="(\d+)"', t)
    return b'<triangle v1="%s" v2="%s" v3="%s"/>' % (v[0], v[2], v[1])


def packed_sliver(d):
    """pack a bar with a 2e-6 mm sliver near its own origin: at plate coordinates (x ~ -100) float32 cannot hold it"""
    v = CUBE_V * [20, 1, 1]; v = np.vstack([v, [2e-6, 0, 0]])
    t = [x for x in CUBE_T.tolist() if x not in ([0, 2, 1], [0, 1, 5])] + [[0, 2, 8], [8, 2, 1], [0, 8, 5], [8, 1, 5]]
    bar = os.path.join(d, 'bar.stl'); write_stl(bar, [(v, np.array(t))])
    pk = os.path.join(d, 'pack'); env = dict(os.environ, PACK_CACHE=os.path.join(d, 'cache'))
    r = subprocess.run([sys.executable, os.path.join(HERE, 'pack_parts.py'), '--out', pk, bar], capture_output=True, text=True, env=env)
    if r.returncode:
        print('packed sliver: pack_parts failed\n' + r.stdout + r.stderr); return True
    plates = [os.path.join(pk, 'plate_01.stl')]
    import io, contextlib
    def write(out):
        st = {}; buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            make_bambu_project.build(plates, out); rc = check3mf.check(out, plates)
        nv = sum(len(o['mesh'][0]) for o in check3mf.read_3mf(out)[0].values() if o['mesh'] is not None)
        return rc, nv, buf.getvalue()
    rc, nv, txt = write(os.path.join(d, 'packed.3mf'))
    ok1 = rc == 0 and nv == 9
    print('%-58s %s' % ('packed part keeps its sub-float32 sliver and passes', 'ok' if ok1 else 'FAIL (exit %d, %d vertices)\n%s' % (rc, nv, txt)))
    os.rename(os.path.join(pk, 'plate_01.place.json'), os.path.join(pk, 'off.json'))
    rc, nv, txt = write(os.path.join(d, 'plate_stl.3mf'))
    ok2 = nv < 9 and 'dropped' in txt
    print('%-58s %s' % ('control: from the float32 plate STL the sliver collapses', 'ok' if ok2 else 'FAIL (exit %d, %d vertices)\n%s' % (rc, nv, txt)))
    return not (ok1 and ok2)


def main():
    d = tempfile.mkdtemp(prefix='check3mf_')
    stl = os.path.join(d, 'cube.stl'); write_stl(stl, [(CUBE_V, CUBE_T), (CUBE_V + [20, 0, 0], CUBE_T)])
    one = os.path.join(d, 'one.stl'); write_stl(one, [(CUBE_V, CUBE_T)])
    a = os.path.join(d, 'plain.3mf'); make3mf.build(stl, a)
    b = os.path.join(d, 'bambu.3mf'); make_bambu_project.build([stl], b)
    cases = [  # (name, file, stls, expect exit, text that must appear)
        ('make3mf cube pair passes', a, [stl], 0, '3MF ok'),
        ('bambu project cube pair passes', b, [stl], 0, '3MF ok'),
    ]
    ctl = [
        ('doubled triangle', lambda tl: tl + tl[:1], 'used more than once'),
        ('collapsed sliver', lambda tl: tl + [b'<triangle v1="0" v2="0" v3="1"/>'], 'name a vertex twice'),
        ('flipped face', lambda tl: [flip(tl[0])] + tl[1:], 'more than once'),
        ('missing face', lambda tl: tl[1:], 'no opposite half-edge'),
        ('all faces reversed', lambda tl: [flip(t) for t in tl], 'reversed faces'),
    ]
    for src, tag in ((a, 'make3mf'), (b, 'bambu')):
        for name, fn, msg in ctl:
            out = os.path.join(d, '%s_%s.3mf' % (tag, name.replace(' ', '_'))); rewrite(src, out, tris_edit(fn))
            cases.append(('control (%s): %s fails' % (tag, name), out, None, 1, msg))
    cases.append(('control: a dropped part fails the --stl count', a, [stl, one], 1, 'bodies'))
    # two closed cubes touching at x=10; the second one's x=10 vertices are 10 + 1e-7 (distinct as text, one float32)
    tw = os.path.join(d, 'touch.3mf'); make3mf.build(stl, tw)
    def touch(b):
        v = CUBE_V + [10, 0, 0]; t = CUBE_T + 8
        vs = b''.join(b'<vertex x="%s" y="%g" z="%g"/>' % ((b'10.0000001' if p[0] == 10 else b'%g' % p[0]), p[1], p[2]) for p in v)
        ts = b''.join(b'<triangle v1="%d" v2="%d" v3="%d"/>' % tuple(x) for x in t)
        b = re.sub(rb'(<vertices>.*?)(</vertices>)', lambda m: m.group(1) + vs + m.group(2), b, count=1, flags=re.S)
        return re.sub(rb'(<triangles>.*?)(</triangles>)', lambda m: m.group(1) + ts + m.group(2), b, count=1, flags=re.S)
    tw2 = os.path.join(d, 'touch2.3mf'); rewrite(tw, tw2, touch)
    cases.append(('control: shared vertices one float32 apart fail', tw2, None, 1, 'float32 weld'))
    fail = 0
    import io, contextlib
    for name, f, stls, want, text in cases:
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            rc = check3mf.check(f, stls)
        ok = rc == want and text in buf.getvalue()
        print('%-58s %s' % (name, 'ok' if ok else 'FAIL (exit %d)\n%s' % (rc, buf.getvalue())))
        fail |= not ok
    fail |= packed_sliver(d)
    # build gate (stlcheck.py): two cubes sharing one edge pass the old count-based watertight test but are not a 2-manifold
    bow = os.path.join(d, 'bowtie.stl'); write_stl(bow, [(CUBE_V, CUBE_T), (CUBE_V + [10, 10, 0], CUBE_T)])
    for name, f, want in (('stlcheck: a sound cube pair passes', stl, 0), ('control: stlcheck fails two cubes sharing an edge', bow, 1)):
        r = subprocess.run([sys.executable, os.path.join(HERE, 'stlcheck.py'), f], capture_output=True, text=True)
        ok = r.returncode == want and (want == 0 or 'NOT MANIFOLD' in r.stdout)
        print('%-58s %s' % (name, 'ok' if ok else 'FAIL (exit %d)\n%s' % (r.returncode, r.stdout + r.stderr))); fail |= not ok
    shutil.rmtree(d, ignore_errors=True)
    print('CHECK3MF SELFTEST', 'FAILED' if fail else 'PASSED')
    return fail


if __name__ == '__main__':
    sys.exit(main())

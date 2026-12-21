#!/usr/bin/env python3
"""Self-test of tools/studio_slice.py with positive controls (run by tools/selftest.sh; SKIP when Bambu Studio is not installed).
  good     a plain block written by make_bambu_project.py must slice with no warning and every object where the 3MF put it;
  cantil   a block with a 20 mm arm hanging off its top (Studio: "floating cantilever") must FAIL on the warning, and pass once
           --warnings accepts that object;
  rotated  an L-shaped plate turned 30 deg by its build-item transform must match Studio's bounding box (the row-vector
           convention the writer uses), and the control that reads the same transform transposed (turned the other way) must FAIL:
           so a matching box means the rotation was read, not that the check is blind to it.
Exit 0 = all as expected (or skipped)."""
import os, re, sys, subprocess, tempfile, zipfile, math
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import studio_slice

SHAPES = {
    'good': 'cube([20, 20, 10]);',
    'cantil': 'union() { cube([10, 10, 10]); translate([0, 0, 8]) cube([30, 10, 2]); }',
    'lplate': 'linear_extrude(5) polygon([[0, 0], [40, 0], [40, 8], [8, 8], [8, 30], [0, 30]]);',
}


def project(tmp, name):
    scad = os.path.join(tmp, name + '.scad'); stl = os.path.join(tmp, name + '.stl'); out = os.path.join(tmp, name + '.3mf')
    open(scad, 'w').write(SHAPES[name] + '\n')
    subprocess.run([os.path.join(HERE, 'scad.sh'), '-o', stl, scad], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.run([sys.executable, os.path.join(HERE, 'make_bambu_project.py'), out, '--bed', '330x320', stl],
                   check=True, stdout=subprocess.DEVNULL)
    return out


def rotate_item(src, dst, deg):
    c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    zi = zipfile.ZipFile(src)
    with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zo:
        for n in zi.namelist():
            b = zi.read(n)
            if n == '3D/3dmodel.model':
                b = re.sub(rb'(<item\b[^>]*transform=")[^"]*"',
                           lambda m: m.group(1) + ('%.9g %.9g 0 %.9g %.9g 0 0 0 1 150 150 0"' % (c, s, -s, c)).encode(), b)
            zo.writestr(n, b)


def main():
    exe = studio_slice.find_studio()
    if not exe:
        print('studio_slice self-test: SKIP (Bambu Studio not installed)'); return 0
    os.environ['STUDIO_SLICE_CACHE'] = tempfile.mkdtemp(prefix='studio_cache_')
    tmp = tempfile.mkdtemp(prefix='studio_test_'); bad = 0

    def expect(label, rc, want):
        nonlocal bad
        ok = (rc == 0) == want
        print('  %-58s %s' % (label, 'ok' if ok else 'UNEXPECTED (rc %d)' % rc)); bad += not ok

    good = project(tmp, 'good')
    expect('good: plain block passes', studio_slice.check(good, quiet=True), True)
    cant = project(tmp, 'cantil')
    expect('cantil: "floating cantilever" fails', studio_slice.check(cant), False)
    acc = os.path.join(tmp, 'w.txt')
    open(acc, 'w').write('2026-12-21 | test.3mf: cantil 1 | has floating cantilever | accepted | test\n')
    expect('cantil: passes when --warnings accepts the object', studio_slice.check(cant, acc, quiet=True), True)
    lp = project(tmp, 'lplate'); rot = os.path.join(tmp, 'lrot.3mf'); rotate_item(lp, rot, 30)
    expect('rotated: L plate at 30 deg matches Studio', studio_slice.check(rot, quiet=True), True)
    real = studio_slice.read_3mf

    def transposed(path):
        objs, items = real(path)
        out = []
        for f, i, m in items:
            m = m.copy(); m[:3, :3] = m[:3, :3].T; out.append((f, i, m))
        return objs, out
    studio_slice.read_3mf = transposed
    try:
        expect('rotated CONTROL: transform read transposed must fail', studio_slice.check(rot), False)
    finally:
        studio_slice.read_3mf = real
    print('studio_slice self-test: %s' % ('PASSED' if not bad else 'FAILED'))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())

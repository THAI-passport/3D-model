#!/usr/bin/env python3
"""Self-test for overhang_scan.py and the print helpers in lib/printlib.scad (exits non-zero on any wrong verdict).
Each case is a small OpenSCAD shape with a known answer. The FAIL/WARN cases are the positive controls: if the scan
stops flagging them, an `ok` from the build gate means nothing.
  ok    : 45-deg chamfer, 8 mm bridge, horizontal round hole, teardrop hole, bridged counterbore and hex pocket (printlib)
  WARN  : 20 mm bridge, 20 mm closed roof
  FAIL  : 10 mm cantilever, mushroom cap, floating island, plain counterbore printed from the bed side,
          a 40 mm wide side pocket with a flat roof 5 mm deep (the kind of 'floating cantilever' Studio reported in de63458)
Strict tier (--strict 0.6, the build default; Dec 20, Studio flagged a 0.9 mm step):
  FAIL  : 0.8 mm square step on the outside; the same step with a 3 mm cantilever above it listed in --allow-z (an exception
          must never hide a real cantilever)
  ok    : the 0.8 mm step listed in --allow-z; the same step with a 45 deg underside (overhang_step); a 0.5 mm step;
          bridged counterbore and hex pocket (lips facing an enclosed hole stay with the hard tier); teardrop hole
Needs OpenSCAD (via tools/scad.sh), numpy and opencv-python."""
import os, re, sys, subprocess, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIB = os.path.join(ROOT, 'lib', 'printlib.scad')

CASES = {   # name: (expected verdict, scad body)
    'chamfer':    ('ok',   'hull(){ cube([10,10,0.01]); translate([-10,-10,10]) cube([30,30,0.01]); }'),
    'bridge8':    ('ok',   'cube([5,10,20]); translate([13,0,0]) cube([5,10,20]); translate([0,0,20]) cube([18,10,3]);'),
    'round_hole': ('ok',   'difference(){ cube([20,20,20]); translate([-1,10,10]) rotate([0,90,0]) cylinder(d=8,h=22,$fn=48); }'),
    'teardrop':   ('ok',   'difference(){ cube([20,20,20]); translate([10,10,10]) teardrop_hole_y(8, 22); }'),
    'bridged_cb': ('ok',   'difference(){ cube([20,20,8]); translate([10,10,0]) bridged_counterbore(3.4, 6.5, 3.2, 8); }'),
    'bridged_hex':('ok',   'difference(){ cube([20,20,8]); translate([10,10,0]) bridged_counterbore(3.4, nut_af(3)+0.3, nut_h(3)+0.2, 8, pocket="hex"); }'),
    'foot':       ('ok',   'foot_chamfer_extrude(5) square([20,10]);'),
    'bridge20':   ('WARN', 'cube([5,10,20]); translate([25,0,0]) cube([5,10,20]); translate([0,0,20]) cube([30,10,3]);'),
    'roof':       ('WARN', 'difference(){ cube([30,30,10]); translate([5,5,-1]) cube([20,20,8]); }'),
    'cantilever': ('FAIL', 'cube([5,10,20]); translate([0,0,15]) cube([15,10,3]);'),
    'mushroom':   ('FAIL', 'cylinder(d=4,h=10,$fn=32); translate([0,0,10]) cylinder(d=20,h=2,$fn=64);'),
    'island':     ('FAIL', 'cube(5); translate([10,0,5]) cube(5);'),
    'plain_cb':   ('FAIL', 'difference(){ cube([20,20,8]); translate([10,10,-1]) cylinder(d=3.4,h=10,$fn=32); '
                           'translate([10,10,-1]) cylinder(d=10,h=4,$fn=48); }'),
    'flat_pocket':('FAIL', 'difference(){ cube([20,50,30]); translate([-1,5,10]) cube([6,40,6]); }'),
    # strict tier: (verdict, body, extra args)
    'lip08':       ('FAIL', 'cube([10,20,10.1]); translate([0,0,10.1]) cube([10.8,20,5]);', ['--strict', '0.6']),
    'lip08_listed':('ok',   'cube([10,20,10.1]); translate([0,0,10.1]) cube([10.8,20,5]);', ['--strict', '0.6', '--allow-z', '10.1']),
    'lip08_ramp':  ('ok',   'cube([10,20,15.1]); translate([10,10,10.1]) overhang_step(0.8, 20, 5);', ['--strict', '0.6']),
    'lip05':       ('ok',   'cube([10,20,10.1]); translate([0,0,10.1]) cube([10.5,20,5]);', ['--strict', '0.6']),
    'cant3_listed':('FAIL', 'cube([10,20,10.1]); translate([0,0,10.1]) cube([10.8,20,5]); translate([0,0,15.1]) cube([13.8,20,2]);',
                            ['--strict', '0.6', '--allow-z', '10.1-15.1']),
    'strict_cb':   ('ok',   'difference(){ cube([20,20,8]); translate([10,10,0]) bridged_counterbore(3.4, 6.5, 3.2, 8); }', ['--strict', '0.6']),
    'strict_hex':  ('ok',   'difference(){ cube([20,20,8]); translate([10,10,0]) bridged_counterbore(3.4, nut_af(3)+0.3, nut_h(3)+0.2, 8, pocket="hex"); }',
                            ['--strict', '0.6']),
    'strict_tear': ('ok',   'difference(){ cube([20,20,20]); translate([10,10,10]) teardrop_hole_y(8, 22); }', ['--strict', '0.6']),
}


def main():
    d = tempfile.mkdtemp(prefix='ovhtest_')
    bad = 0
    for name, case in CASES.items():
        want, body = case[0], case[1]; extra = case[2] if len(case) > 2 else []
        scad = os.path.join(d, name + '.scad'); stl = os.path.join(d, name + '.stl')
        with open(scad, 'w') as f:
            f.write('include <%s>\n$fn = 48;\n%s\n' % (LIB, body))
        r = subprocess.run([os.path.join(HERE, 'scad.sh'), '-o', stl, scad], capture_output=True, text=True)
        if r.returncode or not os.path.exists(stl):
            print('%-12s COMPILE ERROR\n%s' % (name, r.stderr[-600:])); bad += 1; continue
        r = subprocess.run([sys.executable, os.path.join(HERE, 'overhang_scan.py'), '--quiet'] + extra + [stl], capture_output=True, text=True)
        out = r.stdout
        m = re.search(r'(\d+) long bridges', out)
        got = 'FAIL' if r.returncode else ('WARN' if m and int(m.group(1)) else 'ok')
        mark = 'ok' if got == want else 'WRONG'
        bad += got != want
        print('%-12s expect %-4s got %-4s %s' % (name, want, got, mark))
        if got != want:
            print('   ' + out.strip().replace('\n', '\n   '))
    print('RESULT:', 'PASS' if not bad else 'FAIL (%d wrong)' % bad)
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()

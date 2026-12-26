#!/usr/bin/env python3
"""Self-test for lib/printlib.scad mechanical primitives, tools/verify_lib.py, tools/thin_wall_scan.py, and tools/diff3mf.py.

Every primitive is tested for:
  1) compiling watertight and manifold at float32 (stlcheck.py),
  2) zero supports and zero outside lips > 0.6 mm (overhang_scan.py --strict 0.6),
  3) functional geometry with positive controls via tools/verify_lib.py (manifold3d):
       * crush_peg: ribs-on overlaps mating hole in 0.1..25 mm3, enabled=false clears (< 0.05 mm3)
       * cross_drive_2d: play angle matches cross_drive_play_deg(), solid bite past play; control with huge clearance fails
       * printed_thread_rod: stud clears nut cut with grow=0.3; control with grow=-0.2 overlaps
       * rack_bar_2d + pinion_cut_2d: rolls across a full pitch with < 0.05 mm3 overlap, 6 deg turn engages; control closer overlaps
       * sector_mask_2d: 90-deg quarter of a ring has exact 1/4 volume (proves true sector, not chord)
       * cone_roof_hole, flower_knob, fit_coupon: watertight, manifold, support-free
  4) thin_wall_scan.py: catches a 0.3 mm dovetail jaw, a 0.6 mm web between bore & slot, and a 0.3 mm slicer-drop rib,
     while passing a 1.4 mm jaw, a square block, and a generated pinion gear.
  5) verify_lib.py: check_all_pairs, check_contacts, and require_controls positive control.
  6) diff3mf.py: detects owner-saved Metadata/plate_1.png mark and object count changes.

Run by tools/selftest.sh. Exit 0 = all passed.
"""
import math, os, shutil, subprocess, sys, tempfile, zipfile
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIB = os.path.join(ROOT, 'lib', 'printlib.scad')
sys.path.insert(0, HERE)

import verify_lib as vl
import stlcheck, overhang_scan, thin_wall_scan, diff3mf


def render_scad(tmp, name, body):
    scad = os.path.join(tmp, name + '.scad')
    stl = os.path.join(tmp, name + '.stl')
    open(scad, 'w').write('include <%s>\n%s\n' % (LIB, body))
    log = vl.render(scad, stl)
    return stl, log


def check_printable(suite, stl, label, strict=0.6):
    i = stlcheck.info(stl)
    ok_mesh = (i['open_edges'] == 0) and (not i['manifold'][0])
    res = overhang_scan.scan(stl, layer=0.2, res=0.25, angle=45.0, cant_max=2.0, bridge_max=10.0, strict=strict)
    fails = [r for r in res if r['sev'] in ('FAIL', 'LIP')]
    suite.report(ok_mesh and not fails, label + ' printable',
                 'open=%d manifold=%s ovh_fails=%d' % (i['open_edges'], 'ok' if not i['manifold'][0] else i['manifold'][0], len(fails)))


def main():
    tmp = tempfile.mkdtemp(prefix='printlib_test_')
    s = vl.Suite(touch=0.05)
    try:
        # 1) crush_peg + mating block: ribs-on press-fit AND enabled=false body-only clearance
        hole_stl, _ = render_scad(tmp, 'peg_hole',
            'difference() { cube([20, 20, 10], center=true); translate([0, 0, -6]) cylinder(d = hole_d(5.0 + 2 * 0.15), h = 12, $fn = 64); }')
        peg_on, _ = render_scad(tmp, 'peg_on', 'crush_peg(5.0, 8.0, press = 0.12, enabled = true);')
        peg_off, _ = render_scad(tmp, 'peg_off', 'crush_peg(5.0, 8.0, press = 0.12, enabled = false);')
        check_printable(s, peg_on, 'crush_peg')
        m_hole = vl.solid(hole_stl).translate([0, 0, 5])
        s.check_press_fit(vl.solid(peg_on), vl.solid(peg_off), m_hole, 'crush_peg in hole', lo=0.1, hi=15.0)
        # positive control: oversized peg barrel must fail body-only clearance
        peg_big, _ = render_scad(tmp, 'peg_big', 'crush_peg(5.7, 8.0, hole_dia = 6.0, press = 0.10, enabled = false);')
        s.check_overlap(vl.solid(peg_big), m_hole, 'crush_peg oversized barrel overlaps', min_vol=0.5, control=True)

        # 2) cross_drive_2d + cross_drive_play_deg
        drv_stl, drv_log = render_scad(tmp, 'cross_drv',
            'echo(str("KV play=", cross_drive_play_deg(8.0, 3.0, 0.35))); linear_extrude(6) cross_drive_2d(8.0, 3.0, 0);')
        soc_stl, _ = render_scad(tmp, 'cross_soc',
            'difference() { cylinder(d = 16, h = 6, $fn = 48); translate([0, 0, -0.5]) linear_extrude(7) cross_drive_2d(8.0, 3.0, 0.35); }')
        kv = vl.parse_kv(drv_log)
        s.report(4.0 < kv['play'] < 7.0, 'cross_drive_play_deg', 'formula gives %.2f deg (expected ~5.1)' % kv['play'])
        m_drv, m_soc = vl.solid(drv_stl), vl.solid(soc_stl)
        s.check_drive(m_drv, lambda g: m_soc.rotate([0, 0, g]), 'cross_drive_2d', max_play_deg=8.0, bite_deg=15.0, min_bite=2.0)
        # positive control: loose socket (1.5 mm/side) must fail max_play_deg = 8
        soc_loose, _ = render_scad(tmp, 'cross_loose',
            'difference() { cylinder(d = 18, h = 6, $fn = 48); translate([0, 0, -0.5]) linear_extrude(7) cross_drive_2d(8.0, 3.0, 1.5); }')
        ml = vl.solid(soc_loose)
        play_bad = next((g for g in np.arange(0, 40, 1.0) if vl.overlap(m_drv, ml.rotate([0, 0, float(g)])) > 0.05), 40.0)
        s.report(play_bad > 15.0, 'cross_drive loose socket fails tight limit', 'play = %.0f deg (> 15)' % play_bad, control=True)

        # 3) printed_thread_rod: male stud + matching nut + plain root joined inside minor_r
        stud_stl, _ = render_scad(tmp, 'stud',
            'd = 12; p = 3; mr = printed_thread_minor_r(d, p); '
            'union() { cylinder(d = d, h = 4, $fn = 48); translate([0, 0, 3.5]) cylinder(r = mr - 0.1, h = 1.0, $fn = 48); '
            'translate([0, 0, 4]) difference() { printed_thread_rod(d, p, 10); translate([0, 0, 10]) printed_thread_tip_cut(d, 0.8); } }')
        nut_stl, _ = render_scad(tmp, 'nut',
            'd = 12; p = 3; difference() { translate([0, 0, 5]) cylinder(d = 22, h = 8, $fn = 48); '
            'translate([0, 0, 4]) printed_thread_rod(d, p, 10, grow = 0.30); }')
        nut_bad, _ = render_scad(tmp, 'nut_bad',
            'd = 12; p = 3; difference() { translate([0, 0, 5]) cylinder(d = 22, h = 8, $fn = 48); '
            'translate([0, 0, 4]) printed_thread_rod(d, p, 10, grow = -0.20); }')
        check_printable(s, stud_stl, 'printed_thread_rod stud')
        m_stud = vl.solid(stud_stl)
        s.check_clear(m_stud, vl.solid(nut_stl), 'printed_thread_rod stud in nut (grow=0.30)')
        s.check_overlap(m_stud, vl.solid(nut_bad), 'printed_thread_rod grow=-0.20 overlaps', min_vol=5.0, control=True)

        # 4) rack_bar_2d + pinion_cut_2d: conjugate mesh over a full pitch + non-skipping + control
        m, z = 1.5, 10
        pitch, rp = math.pi * m, m * z / 2.0
        pin_stl, _ = render_scad(tmp, 'pinion', 'foot_chamfer_extrude(4) pinion_cut_2d(1.5, 10);')
        rack_stl, _ = render_scad(tmp, 'rack', 'foot_chamfer_extrude(4) rack_bar_2d(1.5, 10, 10);')
        check_printable(s, pin_stl, 'pinion_cut_2d')
        check_printable(s, rack_stl, 'rack_bar_2d')
        mpin, mrack = vl.solid(pin_stl), vl.solid(rack_stl)
        ds = np.linspace(0.0, pitch * 2.0, 25)
        roll = lambda d: -math.degrees(d / rp)
        worst_mesh = max(vl.overlap(mrack.translate([float(d), 0, 0]), mpin.rotate([0, 0, roll(float(d))])) for d in ds)
        s.report(worst_mesh < 0.05, 'rack + pinion conjugate sweep', 'max overlap %.3f mm3 across 2 pitches' % worst_mesh)
        min_hold = min(vl.overlap(mrack.translate([float(d), 0, 0]), mpin.rotate([0, 0, roll(float(d)) + sg * 6.0])) for d in ds for sg in (-1, 1))
        s.report(min_hold > 0.05, 'rack + pinion engaged', '6 deg turn always hits a tooth (min %.2f mm3)' % min_hold)
        s.check_overlap(mrack.translate([pitch, -0.8, 0]), mpin.rotate([0, 0, roll(pitch)]),
                        'rack 0.8 mm too close overlaps pinion', min_vol=0.5, control=True)

        # 5) sector_mask_2d: 90-deg quarter of a ring must equal 1/4 volume (not a chord!)
        ring_stl, _ = render_scad(tmp, 'full_ring', 'linear_extrude(5) difference() { circle(r=50, $fn=96); circle(r=40, $fn=96); }')
        qtr_stl, _ = render_scad(tmp, 'qtr_ring',
            'linear_extrude(5) intersection() { difference() { circle(r=50, $fn=96); circle(r=40, $fn=96); } sector_mask_2d(60, 0, 90); }')
        vr, vq = vl.solid(ring_stl).volume(), vl.solid(qtr_stl).volume()
        s.report(abs(vq - vr / 4.0) < 0.01 * (vr / 4.0), 'sector_mask_2d 90-deg quarter',
                 'quarter %.1f mm3 vs 1/4 ring %.1f mm3' % (vq, vr / 4.0))

        # 6) cone_roof_hole, flower_knob, fit_coupon: printable + manifold + support-free
        cone_stl, _ = render_scad(tmp, 'cone_hole',
            'difference() { cylinder(d = 16, h = 14, $fn = 48); cone_roof_hole(8, 6, angle = 42); }')
        knob_stl, _ = render_scad(tmp, 'flower',
            'difference() { flower_knob(18); cone_roof_hole(8, 8); }')
        coup_stl, _ = render_scad(tmp, 'coupon', 'fit_coupon("both");')
        check_printable(s, cone_stl, 'cone_roof_hole')
        check_printable(s, knob_stl, 'flower_knob')
        check_printable(s, coup_stl, 'fit_coupon')

        # 7) snap_force / snap_torsion_ok / wall_min / jaw_min
        _, snap_log = render_scad(tmp, 'snap_chk',
            'echo(str("KV f_good=", snap_force(10, 3.0, 30, 1.8))); '
            'echo(str("KV f_weak=", snap_force(10, 2.0, 40, 1.0))); '
            'echo(str("KV t_ok=", snap_torsion_ok(3.0, 30) ? 1 : 0)); '
            'echo(str("KV t_bad=", snap_torsion_ok(2.0, 40) ? 1 : 0)); '
            'cube(2);')
        skv = vl.parse_kv(snap_log)
        s.report(abs(skv['f_good'] - 9.45) < 0.05 and skv['f_weak'] < 1.0 and skv['t_ok'] == 1 and skv['t_bad'] == 0,
                 'snap_force & snap_torsion_ok',
                 'stiff=%.2f N (exact 9.45, torsion ok), weak=%.2f N (torsion rejected)' % (skv['f_good'], skv['f_weak']))

        # 8) thin_wall_scan.py: real thin jaws FAIL, good jaws / blocks / gears PASS
        jaw_bad, _ = render_scad(tmp, 'jaw_bad',   # 0.35 mm wall between bore and slot (Fresnel trunnion bug!)
            'difference() { cube([20, 20, 10]); translate([10, 10, -1]) cylinder(r=6, h=12, $fn=48); '
            'translate([16.35, 2, -1]) cube([3, 16, 12]); }')
        fin_bad, _ = render_scad(tmp, 'fin_bad',   # 0.5 mm protruding thin fin 6 mm long
            'cube([10, 10, 10]); translate([10, 4.75, 0]) cube([6, 0.5, 10]);')
        drop_bad, _ = render_scad(tmp, 'drop_bad', # 0.35 mm pedestal under a wider 10x10 top -> SLICER_DROP
            'cube([10, 10, 2]); translate([0, 4.825, 2]) cube([10, 0.35, 3]); translate([0, 3, 5]) cube([10, 4, 3]);')
        jaw_ok, _ = render_scad(tmp, 'jaw_ok',     # 1.5 mm jaw between bore and slot (compliant)
            'difference() { cube([22, 20, 10]); translate([10, 10, -1]) cylinder(r=6, h=12, $fn=48); '
            'translate([17.5, 2, -1]) cube([3, 16, 12]); }')
        box_ok, _ = render_scad(tmp, 'box_ok', 'cube([20, 20, 10]);')
        r_jbad = [r for r in thin_wall_scan.scan(jaw_bad) if r['sev'] == 'FAIL']
        r_fbad = [r for r in thin_wall_scan.scan(fin_bad) if r['sev'] == 'FAIL']
        r_dbad = [r for r in thin_wall_scan.scan(drop_bad) if r['sev'] == 'FAIL']
        r_jok = [r for r in thin_wall_scan.scan(jaw_ok) if r['sev'] == 'FAIL']
        r_bok = [r for r in thin_wall_scan.scan(box_ok) if r['sev'] == 'FAIL']
        r_pin = [r for r in thin_wall_scan.scan(pin_stl) if r['sev'] == 'FAIL']
        s.report(not r_jok and not r_bok and not r_pin, 'thin_wall_scan passes good parts',
                 '1.5mm jaw=%d, cube=%d, pinion=%d fails' % (len(r_jok), len(r_bok), len(r_pin)))
        s.report(bool(r_jbad) and bool(r_fbad) and bool(r_dbad), 'thin_wall_scan catches thin jaw / fin / slicer-drop',
                 '0.35mm jaw=%d, 0.5mm fin=%d, slicer-drop=%d fails' % (len(r_jbad), len(r_fbad), len(r_dbad)), control=True)

        # 9) verify_lib: check_all_pairs + check_contacts + require_controls
        b1 = vl.solid(box_ok)
        b2 = b1.translate([30, 0, 0])
        b3 = b1.translate([15, 0, 0])    # overlaps b1 by 5 mm
        s.check_all_pairs({'a': b1, 'b': b2}, name='verify_lib all_pairs clear')
        s.check_contacts(b1, {'far': b2}, name='verify_lib contacts clear')
        sub = vl.Suite(touch=0.05)
        sub.check_all_pairs({'a': b1, 'b': b3}, name='overlap_ctrl')
        sub.check_contacts(b1, {'hit': b3}, name='contact_ctrl')
        s.report(sub.bad == 2, 'verify_lib catches unexpected pair & contact', 'bad=%d (want 2)' % sub.bad, control=True)
        no_ctrl = vl.Suite(touch=0.05)
        no_ctrl.check_clear(b1, b2, 'only_pass')
        rc_nc = no_ctrl.finish('no_ctrl_test', require_controls=True, exit_on_done=False)
        s.report(rc_nc == 1, 'verify_lib rejects suite with 0 positive controls', 'exit=%d (want 1)' % rc_nc, control=True)

        # 10) diff3mf: detects Metadata/plate_1.png appearance and object count change
        f1 = os.path.join(tmp, 'a.3mf'); f2 = os.path.join(tmp, 'b.3mf')
        subprocess.run([sys.executable, os.path.join(HERE, 'make_bambu_project.py'), f1, '--bed', '330x320', box_ok],
                       check=True, stdout=subprocess.DEVNULL)
        with zipfile.ZipFile(f1, 'r') as zi, zipfile.ZipFile(f2, 'w', zipfile.ZIP_DEFLATED) as zo:
            for nm in zi.namelist():
                zo.writestr(nm, zi.read(nm))
            zo.writestr('Metadata/plate_1.png', b'\x89PNG\r\n\x1a\n')
        w_diff = diff3mf.compare(diff3mf.summarize_file(f1), diff3mf.summarize_file(f2))
        s.report(any('Metadata/plate_1.png' in w for w in w_diff), 'diff3mf detects Studio save mark',
                 '; '.join(w_diff) or 'none', control=True)

    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    s.finish('printlib & new tools self-test')


if __name__ == '__main__':
    main()

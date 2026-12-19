// printlib.scad — FDM print helpers for this repo (0.4 mm nozzle, 0.20 mm layers, PETG/PLA on the Bambu Lab A2L).
// include <../../../lib/printlib.scad>   (from projects/<p>/src/)      Numbers and reasons: docs/DESIGN_RULES_A2L.md
// Every helper keeps parts printable flat on z = 0 with NO supports: tools/overhang_scan.py checks that in the build.
// Nothing here has been test-printed on the owner's A2L yet; the fits are common 0.4 mm-nozzle starting values.

// ---- process (match printers/bambu_a2l.conf) ----
pl_layer = 0.20;     // mm layer height
pl_line  = 0.42;     // mm extrusion width
pl_fn    = 64;       // facets for round holes

// ---- fits: clearance PER SIDE (radial) between printed parts; diametral = 2x ----
fit_press = 0.10;    // pressed in, stays (pins in printed holes)
fit_snug  = 0.20;    // assembles by hand, no play (lids, keys)
fit_slide = 0.30;    // slides / rotates freely (dovetails, hinges)
fit_loose = 0.50;    // drops in, visible play
// printed holes come out ~0.1-0.2 mm small on diameter: hole_d() adds that back
hole_comp = 0.20;    // mm on diameter
function hole_d(d) = d + hole_comp;

// ---- metric hardware (ISO, mm).  [clearance hole, head dia, head h (socket cap), nut across-flats, nut h, heat-set insert hole d, insert len]
function hw(m) =
    m == 2   ? [2.4, 3.8, 2.0, 4.0, 1.6, 3.2, 3.0] :
    m == 2.5 ? [2.9, 4.5, 2.5, 5.0, 2.0, 3.6, 4.0] :
    m == 3   ? [3.4, 5.5, 3.0, 5.5, 2.4, 4.0, 5.7] :
    m == 4   ? [4.5, 7.0, 4.0, 7.0, 3.2, 5.6, 8.1] :
    m == 5   ? [5.5, 8.5, 5.0, 8.0, 4.7, 6.4, 9.5] :
    m == 6   ? [6.6, 10.0, 6.0, 10.0, 5.2, 8.0, 12.7] :
    m == 8   ? [9.0, 13.0, 8.0, 13.0, 6.8, undef, undef] :
    assert(false, str("printlib: no hardware table for M", m));
function screw_clear_d(m) = hw(m)[0];
function nut_af(m)        = hw(m)[3];
function nut_h(m)         = hw(m)[4];
function insert_d(m)      = hw(m)[5];   // typical brass heat-set insert (check the datasheet of yours)
function insert_len(m)    = hw(m)[6];

// ---- material limits for hand calcs (room temperature, printed, along layers; across layers take ~50 %) ----
// strain a snap/flexure may see repeatedly: PLA 1.5 %, PETG 2.5 % (one-off assembly: PLA 2.5 %, PETG 4 %)
function snap_strain(t, L, y) = 1.5 * t * y / (L * L);       // rectangular cantilever: thickness t (bending direction), length L, deflection y
function snap_ok(t, L, y, material = "PETG", repeated = true) =
    snap_strain(t, L, y) <= (material == "PLA" ? (repeated ? 0.015 : 0.025) : (repeated ? 0.025 : 0.04));

// ---- holes and pockets ----
// Horizontal round hole along Y through the origin, with a 45 deg teardrop roof (prints without support).
// trunc = true flattens the tip at the circle's top (a short bridge of ~0.4 d instead of a point).
module teardrop_hole_y(d, len, trunc = false, center = true) {
    r = d / 2;
    translate([0, center ? len / 2 : len, 0]) rotate([90, 0, 0])
        linear_extrude(len) teardrop_2d(d, trunc);
}
module teardrop_hole_x(d, len, trunc = false, center = true) { rotate([0, 0, -90]) teardrop_hole_y(d, len, trunc, center); }
module teardrop_2d(d, trunc = false) {           // in XY with the tip toward +Y (= up once rotated as above)
    r = d / 2;
    intersection() {
        union() { circle(r = r, $fn = pl_fn); rotate(45) square(r); }
        if (trunc) translate([-r, -r]) square([2 * r, 2 * r]); else translate([-r, -r]) square([2 * r, 2 * r * 1.5]);
    }
}
// Vertical hole from the bed up, whose counterbore / nut pocket opens on the BED side and the narrow hole continues up:
// the pocket's flat roof would be a 360 deg overhang, so two sacrificial bridge layers (one each way) turn it into bridges.
// pocket = "round" (dia pocket_d) or "hex" (across-flats pocket_d).  Cut this from a solid that starts at z = 0.
module bridged_counterbore(hole_d, pocket_d, pocket_depth, total_h, pocket = "round") {
    module pk(h) { if (pocket == "hex") cylinder(d = pocket_d / cos(30), h = h, $fn = 6); else cylinder(d = pocket_d, h = h, $fn = pl_fn); }
    translate([0, 0, -0.01]) pk(pocket_depth + 0.01);
    // layer 1 above the pocket: a slot as wide as the hole, spanning the pocket (bridges onto the pocket's sides)
    intersection() { translate([0, 0, pocket_depth - 0.01]) pk(pl_layer + 0.02);
                     translate([-pocket_d, -hole_d / 2, pocket_depth - 0.01]) cube([2 * pocket_d, hole_d, pl_layer + 0.02]); }
    // layer 2: a square hole_d x hole_d (bridges across layer 1's slot); then the round hole
    translate([-hole_d / 2, -hole_d / 2, pocket_depth + pl_layer - 0.01]) cube([hole_d, hole_d, pl_layer + 0.02]);
    translate([0, 0, pocket_depth + 2 * pl_layer - 0.01]) cylinder(d = hole_d, h = total_h - pocket_depth - 2 * pl_layer + 0.1, $fn = pl_fn);
}
// Hex nut trap entered from the top (slot pocket for a nut dropped in from above), screw hole down through z = 0.
module nut_trap_top(m, z_top, depth = undef, extra = 0.3) {
    d = is_undef(depth) ? nut_h(m) + 0.4 : depth;
    translate([0, 0, z_top - d]) cylinder(d = (nut_af(m) + extra) / cos(30), h = d + 0.01, $fn = 6);
    translate([0, 0, -0.01]) cylinder(d = screw_clear_d(m), h = z_top + 0.02, $fn = pl_fn);
}
// Heat-set insert hole from the top face at z_top (insert pressed in from above; hole a little deeper than the insert).
module insert_hole_top(m, z_top) {
    translate([0, 0, z_top - insert_len(m) - 0.5]) cylinder(d = insert_d(m), h = insert_len(m) + 0.51, $fn = pl_fn);
    translate([0, 0, z_top - 0.4]) cylinder(d1 = insert_d(m), d2 = insert_d(m) + 0.8, h = 0.41, $fn = pl_fn);   // lead-in
}

// ---- outer shapes ----
// 2-D child extruded to h, with the bottom `c` mm inset by c (a 45 deg chamfer in layer-high steps, works for any outline):
// kills elephant's foot on mating edges.
module foot_chamfer_extrude(h, c = 0.4) {
    n = max(1, ceil(c / pl_layer - 1e-6)); s = c / n;
    for (i = [0 : n - 1]) translate([0, 0, i * s]) linear_extrude(s + 0.001) offset(delta = -(c - i * s)) children();
    translate([0, 0, c]) linear_extrude(h - c) children();
}
// Box with vertical-edge radius r (prints flat; no rounded bottom edges, which would overhang).
module rounded_box(size, r = 2) {
    linear_extrude(size[2]) offset(r = r) offset(delta = -r) square([size[0], size[1]]);
}
// 45 deg chamfer under an overhanging lip instead of a flat ledge.  Any step on the OUTSIDE skin that sticks out more than
// ~0.6 mm needs one (tools/build.sh strict lip tier; Bambu Studio flagged a 0.9 mm square step as a "floating cantilever").
module support_chamfer(width, len) { rotate([90, 0, 0]) linear_extrude(len, center = true) polygon([[0, 0], [width, width], [0, width]]); }
// A ledge (bump, rib, latch, step) sticking out `depth` from a wall at x = 0 toward +x, `len` long in y (centred), from z = 0 to h,
// with a 45 deg underside so it starts at zero width: a step that prints without a lip.  top = true ramps the top too (for a part
// that may be printed either way up).  h must be >= depth (2 x depth with top = true).
module overhang_step(depth, len, h, top = false) {
    assert(h >= depth * (top ? 2 : 1) - 1e-9, "overhang_step: h too small for the 45 deg ramp(s)");
    rotate([90, 0, 0]) linear_extrude(len, center = true)
        polygon(top ? [[0, 0], [depth, depth], [depth, h - depth], [0, h]] : [[0, 0], [depth, depth], [depth, h], [0, h]]);
}

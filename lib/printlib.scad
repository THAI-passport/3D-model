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

// ---- walls, jaws and strength rules (docs/DESIGN_RULES_A2L.md, Dec 21-22) ----
// 2 lines (0.84 mm) = non-structural minimum; 3 lines (~1.3 mm) = dovetail jaw / wall next to a slot or bore (owner Dec 21); 4 lines = structural.
function wall_min(lines = 3) = lines * pl_line;
jaw_min = 1.3;   // assert every dovetail jaw / thin wall next to a bore >= jaw_min (Studio drops sub-line walls as "floating cantilevers")

// ---- material limits for hand calcs (room temperature, printed, along layers; across layers take ~50 %) ----
// strain a snap/flexure may see repeatedly: PLA 1.5 %, PETG 2.5 % (one-off assembly: PLA 2.5 %, PETG 4 %)
function snap_strain(t, L, y) = 1.5 * t * y / (L * L);       // rectangular cantilever: thickness t (bending direction), length L, deflection y
function snap_ok(t, L, y, material = "PETG", repeated = true) =
    snap_strain(t, L, y) <= (material == "PLA" ? (repeated ? 0.015 : 0.025) : (repeated ? 0.025 : 0.04));
// Opening force (N) of a rectangular cantilever snap arm: width b (along Z), thickness t (bending dir), length L, deflection y, modulus E (MPa).
// Aim for 15-20 N per arm for a firm lock (4 N is only a dust cap); use >= 4 latches on a disc (2 opposite latches act as a hinge, Dec 22).
function snap_force(b, t, L, y, E = 2100) = E * b * t * t * t * y / (4 * L * L * L);
// Torsion stiffness check (Dec 22): long skinny arms twist until the catch slides off; keep L / t <= ~12.
function snap_torsion_ok(t, L, max_ratio = 12) = (L / t <= max_ratio);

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

// ---- blind vertical holes & closed tubes (Dec 23 / Dec 26) ----
// Height of a conical roof from diameter `d` to flat apex `tip_d` at `angle` deg from vertical (45 deg bores, 42 deg hollow tubes).
function cone_roof_h(d, tip_d = 0.4, angle = 45) = max(0, (d - tip_d) / (2 * tan(angle)));
// Blind vertical hole cut from z = 0 upward, with optional bed-side lead-in and a support-free conical roof (one revolve: zero slivers).
module cone_roof_hole(d, h, tip_d = 0.4, angle = 45, lead = 0.4) {
    assert(d > tip_d && h > lead && lead >= 0, "cone_roof_hole: need d > tip_d and h > lead >= 0");
    r = d / 2; rt = tip_d / 2; ch = cone_roof_h(d, tip_d, angle);
    pts = lead > 0
        ? [[0, -0.02], [r + lead, -0.02], [r + lead, 0], [r, lead], [r, h], [rt, h + ch], [0, h + ch]]
        : [[0, -0.02], [r, -0.02], [r, h], [rt, h + ch], [0, h + ch]];
    rotate_extrude($fn = pl_fn) polygon(pts);
}

// ---- hexes, loose cross drives, and crush-rib press fits (Dec 21 / Dec 26) ----
module hex_2d(af) { circle(d = af / cos(30), $fn = 6); }
module hex_cone(af1, af2, h) { cylinder(d1 = af1 / cos(30), d2 = af2 / cos(30), h = h, $fn = 6); }

// Loose rotational drive cross (>= 0.3 mm/side, must drop out by itself): NEVER use a small hex (19 deg play on 0.1 mm of corner, Dec 26).
// Male: clear = 0; female socket: clear = +drive_clear.
module cross_drive_2d(d, w, clear = 0) {
    assert(d > w && w > 0, "cross_drive_2d: need tip-to-tip d > arm width w > 0");
    for (a = [0, 90]) rotate(a) square([d + 2 * clear, w + 2 * clear], center = true);
}
// Exact geometric play angle (deg) before a male cross (d, w) bites a female socket grown by `clear` per side.
function cross_drive_play_deg(d, w, clear) =
    let(R = d / 2, a = w / 2, M = sqrt(R * R + a * a), phi = atan2(a, R))
    asin(min(1, (a + clear) / M)) - phi;

// Crush ribs on a clear body (Dec 21/26): "clearance so it goes in" wobbles; crush ribs take up tolerance without seizing the whole wall.
// `hole_r` is the mating hole's CAD radius (including hole_comp if the hole used it); rib crests sit at `hole_r + press` (0.10-0.15 mm).
// Pass `enabled = false` in checks to verify the body alone clears (EMPTY) while ribs-on overlaps in 0.1-25 mm3.
module crush_ribs_2d(hole_r, press = 0.10, rib_r = 0.5, n = 3, angle0 = 0, enabled = true) {
    assert(rib_r > 0 && n >= 0, "crush_ribs_2d: bad rib_r or n");
    if (enabled && n > 0 && press > -rib_r)
        for (i = [0 : n - 1]) rotate(angle0 + i * 360 / n)
            translate([hole_r + press - rib_r, 0]) circle(r = rib_r, $fn = 16);
}
// Printable press-fit peg on z = 0..h for a mating hole of diameter `hole_dia` (default hole_d(d + 2 * 0.15)).
// Built as one revolve (no same-radius step slivers) plus `n` crush ribs; pass `enabled = false` for the body-only check twin.
module crush_peg(d, h, hole_dia = undef, press = 0.10, rib_r = 0.5, n = 3, lead = 0.6, angle0 = 0, enabled = true) {
    hd = is_undef(hole_dia) ? hole_d(d + 2 * 0.15) : hole_dia;
    assert(hd > d, "crush_peg: hole_dia must exceed peg barrel d");
    assert(h > lead + 0.4, "crush_peg: h too small for lead-in");
    assert(d / 2 > hd / 2 + press - 1.8 * rib_r, "crush_peg: ribs would detach from barrel (increase rib_r or d)");
    r = d / 2; rt = max(0.4, r - lead);
    rotate_extrude($fn = pl_fn) polygon([[0, 0], [r, 0], [r, h - lead], [rt, h], [0, h]]);
    if (enabled && n > 0 && press > -rib_r)
        linear_extrude(h - lead) crush_ribs_2d(hd / 2, press, rib_r, n, angle0, true);
}

// ---- support-free printed 90 deg trapezoid thread (45 deg flanks; Dec 19/21) ----
// Join a plain shaft only INSIDE printed_thread_minor_r() (never overlap 0.01 mm at d / 2: float32 doubled-edge slivers, Dec 21).
function printed_thread_depth(pitch, depth = undef) = is_undef(depth) ? pitch * 0.35 : depth;
function printed_thread_minor_r(d, pitch, depth = undef) = d / 2 - printed_thread_depth(pitch, depth);
function _pl_thr_rise(u, pitch, H) =
    let(w = pitch - 2 * H, wr = w * 0.55, wc = w - wr)
    u < wr ? 0 : u < wr + H ? u - wr : u < wr + H + wc ? H : max(0, H - (u - wr - H - wc));
module _pl_thr_sec(d, pitch, H, grow, n) {
    mr = d / 2 - H;
    polygon([for (i = [0 : n - 1])
        let(th = 360 * i / n, u = (pitch - pitch * i / n) % pitch, r = mr + _pl_thr_rise(u, pitch, H) + grow)
        [r * cos(th), r * sin(th)]]);
}
// Right-hand thread solid on z = 0..len. Cut the mating nut with the SAME call using `grow = clear` (0.25-0.35 mm) in the same frame.
module printed_thread_rod(d, pitch, len, depth = undef, grow = 0, n = 72) {
    H = printed_thread_depth(pitch, depth);
    assert(H > 0 && 2 * H < pitch * 0.95 && d / 2 - H + grow > 0.5, "printed_thread_rod: bad d / pitch / depth");
    linear_extrude(height = len, twist = -360 * len / pitch, slices = max(12, ceil(len / pitch * 24)), convexity = 6)
        _pl_thr_sec(d, pitch, H, grow, n);
}
// Conical tip chamfer ring to subtract from the top of a male thread at z = len.
module printed_thread_tip_cut(d, h = 0.8) {
    r = d / 2;
    translate([0, 0, -h]) difference() {
        cylinder(r = r + 2, h = h + 0.5, $fn = 48);
        translate([0, 0, -0.01]) cylinder(r1 = r, r2 = max(0.2, r - h), h = h + 0.02, $fn = 48);
    }
}

// ---- ergonomic flower knob (Dec 21: deep valleys + >= 16 mm height give real finger grip; shallow-scallop knobs slip) ----
module flower_knob_2d(petals = 5, petal_r = 8.5, petal_at = 18, hub_r = 12, valley_r = 3, inset = 0) {
    assert(petals >= 3 && petal_r > 0 && hub_r > 0, "flower_knob_2d: bad dimensions");
    offset(r = -inset, $fn = 24) offset(r = -valley_r, $fn = 24) offset(r = valley_r, $fn = 24) union() {
        circle(r = hub_r, $fn = 48);
        for (i = [0 : petals - 1]) rotate(i * 360 / petals) translate([petal_at, 0]) circle(r = petal_r, $fn = 36);
    }
}
module flower_knob(h = 19, petals = 5, petal_r = 8.5, petal_at = 18, hub_r = 12, valley_r = 3, bevel = 2.0, foot = 0.4) {
    assert(h > bevel + foot + 1, "flower_knob: h too small for foot + bevel");
    foot_chamfer_extrude(h - bevel, c = foot) flower_knob_2d(petals, petal_r, petal_at, hub_r, valley_r);
    n = max(1, ceil(bevel / pl_layer - 1e-6)); s = bevel / n;
    for (i = [0 : n - 1]) translate([0, 0, h - bevel + i * s - 0.001])
        linear_extrude(s + 0.002) flower_knob_2d(petals, petal_r, petal_at, hub_r, valley_r, inset = (i + 1) * s);
}

// ---- modular sector splitting (Dec 19/20: split bed-filling rings into nesting quarters/sectors) ----
// True circular sector [a0..a1] deg of radius r: ALWAYS includes [0, 0] (a chord-only mask cuts ~4 deg off quarters!).
module sector_mask_2d(r, a0, a1, n = 32) {
    assert(a1 > a0 && r > 0 && n >= 2, "sector_mask_2d: need a1 > a0, r > 0");
    polygon(concat([[0, 0]], [for (i = [0 : n]) let(a = a0 + (a1 - a0) * i / n) [r * cos(a), r * sin(a)]]));
}

// ---- generated rack-and-pinion (Dec 26: pinion cut by its own rack rolling round it -> conjugate by construction) ----
// Pitch radius rp = m * z / 2.  Rack sits above the pinion with pitch line at y = rp and teeth pointing -Y.
// Meshing motion: as rack translates +dx, pinion rotates by -dx / rp * 180 / PI degrees (at dx = 0 a rack tooth sits in a space).
module _pl_rack_tooth(rp, pa, hw, tip, root) {
    polygon([[-hw - (root - rp) * tan(pa), root], [-hw + (rp - tip) * tan(pa), tip],
             [ hw - (rp - tip) * tan(pa), tip],   [ hw + (root - rp) * tan(pa), root]]);
}
module pinion_cut_2d(m, z, pa = 25, add = 0.9, ded = 1.1, step_deg = 2) {
    assert(z >= 6 && m > 0 && step_deg > 0, "pinion_cut_2d: need z >= 6 and m > 0");
    pitch = PI * m; rp = m * z / 2; ra = rp + add * m; rf = rp - ded * m;
    difference() {
        circle(r = ra, $fn = max(96, z * 18));
        for (a = [0 : step_deg : 360 - step_deg]) let(s = rp * a * PI / 180, s0 = s - round(s / pitch) * pitch)
            rotate(a) for (k = [-2 : 2]) translate([s0 + k * pitch, 0])
                _pl_rack_tooth(rp, pa, pitch / 4, rf, ra + 1);
    }
}
module rack_bar_2d(m, z, teeth, back_h = 3.4, pa = 25, add = 0.9, ded = 1.1, back = 0.15) {
    assert(teeth >= 1 && m > 0 && back_h > 0, "rack_bar_2d: bad teeth / m / back_h");
    pitch = PI * m; rp = m * z / 2; tip = rp - add * m; root = rp + (ded + 0.1) * m;
    for (k = [0 : teeth - 1]) translate([-k * pitch, 0])
        _pl_rack_tooth(rp, pa, pitch / 4 - back, tip, root + 0.05);
    translate([-(teeth - 1) * pitch - pitch / 2, root]) square([teeth * pitch, back_h]);
}

// ---- fit calibration coupon (docs/DESIGN_RULES_A2L.md "Calibrating the fits") ----
// Prints flat in ~15 min: 4 square pockets around a 10 mm test pin at fit_press / fit_snug / fit_slide / fit_loose,
// plus 3 mm and 6 mm round holes (with hole_comp). Print once on a new printer/filament, then update fit_* / hole_comp above.
module fit_coupon(part = "both") {
    pin = 10; h = 6; clears = [fit_press, fit_snug, fit_slide, fit_loose];
    if (part == "both" || part == "block") {
        difference() {
            foot_chamfer_extrude(h) offset(r = 2, $fn = 24) offset(delta = -2) square([82, 24]);
            for (i = [0 : len(clears) - 1]) {
                s = pin + 2 * clears[i];
                translate([10 + i * 16 - s / 2, 12 - s / 2, -0.05]) cube([s, s, h + 0.1]);
            }
            translate([73, 7.0, -0.05])  cylinder(d = hole_d(3), h = h + 0.1, $fn = pl_fn);
            translate([73, 16.5, -0.05]) cylinder(d = hole_d(6), h = h + 0.1, $fn = pl_fn);
        }
    }
    if (part == "both" || part == "pin") {
        translate(part == "both" ? [0, 28, 0] : [0, 0, 0])
            foot_chamfer_extrude(h + 6) square([pin, pin]);
    }
}

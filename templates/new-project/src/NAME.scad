// NAME — one-line purpose.  Printer: see build.conf PRINTER.  Rules: ../../../AGENTS.md, numbers: ../../../docs/DESIGN_RULES_A2L.md
// Brief: ../spec.md.  The two parts below are a WORKING EXAMPLE (a wall bracket + its cap) that passes every gate of the pipeline:
// replace them, keep the structure: parameters -> derived + asserts + echo -> modules -> render_part selector.
include <../../../lib/printlib.scad>

render_part = "assembly";        // "assembly" | each printable part (build.conf PARTS)
variant     = "default";         // build.conf MODE_VAR / MODES

// ---- critical dimensions (mm) ----
base_w      = 40;     // bracket width (X)
base_d      = 30;     // bracket depth (Y)
base_t      = 5;      // base plate thickness: >= 4 perimeters' worth is stiff enough for a hand load
arm_h       = 35;     // upright arm height
arm_t       = 6;      // upright arm thickness
screw_m     = 3;      // M3 screws come up through the panel into captive hex nuts pressed into the base's underside
pin_d       = 6;      // horizontal pin through the arm (teardrop hole)
cap_clear   = fit_snug;   // cap slides over the arm top with this clearance per side
cap_h       = 8;
cap_wall    = 2;

// ---- derived + asserts ----
hole_x = base_w / 2 - 8;
assert(base_t >= nut_h(screw_m) + 0.2 + 2 * pl_layer + 1.2, "base too thin for the nut pocket + 2 bridge layers + 1.2 mm");
assert(arm_t >= jaw_min && cap_wall >= wall_min(4), "structural wall under minimum");
assert(pin_d + 2 * 2.0 <= arm_t + 10, "pin hole leaves < 2 mm of wall");
assert(arm_h > cap_h + pin_d + 4, "cap would cover the pin hole");
echo(str("NAME: base ", base_w, " x ", base_d, " x ", base_t, " mm, arm ", arm_h, " mm, cap clearance ", cap_clear, " mm/side"));
// key dimensions for verify/check.py (tools/verify_lib.py parse_kv)
echo(str("KV base_w=", base_w)); echo(str("KV base_d=", base_d)); echo(str("KV arm_h=", arm_h));
echo(str("KV arm_t=", arm_t));   echo(str("KV cap_clear=", cap_clear)); echo(str("KV cap_h=", cap_h)); echo(str("KV cap_wall=", cap_wall));

module bracket() {                                   // print orientation: base flat on z = 0, no supports
    difference() {
        union() {
            foot_chamfer_extrude(base_t) offset(r = 3) offset(delta = -3) square([base_w, base_d]);
            translate([0, base_d - arm_t, 0]) foot_chamfer_extrude(arm_h) square([base_w, arm_t]);
        }
        for (sx = [-1, 1]) translate([base_w / 2 + sx * hole_x, (base_d - arm_t) / 2, 0])
            bridged_counterbore(hole_d(screw_clear_d(screw_m)), nut_af(screw_m) + 0.3, nut_h(screw_m) + 0.2, base_t, pocket = "hex");
        translate([base_w / 2, base_d - arm_t / 2, arm_h - cap_h - pin_d])
            teardrop_hole_y(hole_d(pin_d), arm_t + 2);
    }
}
module cap() {                                       // print orientation: open side up, flat roof on the bed
    w = cap_wall;
    difference() {
        rounded_box([base_w + 2 * (cap_clear + w), arm_t + 2 * (cap_clear + w), cap_h], r = 1.5);
        translate([w, w, w]) cube([base_w + 2 * cap_clear, arm_t + 2 * cap_clear, cap_h]);
    }
}
module full_assembly() {
    bracket();
    color("orange") translate([-cap_clear - cap_wall, base_d - arm_t - cap_clear - cap_wall, arm_h - cap_h + cap_wall])
        mirror([0, 0, 1]) translate([0, 0, -cap_h]) cap();
}

if (render_part == "assembly") full_assembly();
else if (render_part == "part_a") bracket();
else if (render_part == "part_b") cap();

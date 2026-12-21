// Web-viewer part exporter. NOT a design file: it only places the design's own modules in their ASSEMBLED pose, one instance per
// OpenSCAD run, so tools/build_viewer.py can turn each into a mesh for the browser. Never change a dimension here; every number
// comes from ../src/fresnel_300mm_mount_v2.scad.
//
//   tools/scad.sh -o x.stl -D 'render_part="none"' -D 'fastener_mode="toolless_twist_lock"' -D 'vp="spring"' -D vk=2 export_parts.scad
//
// vp = instance kind, vk = index of the instance (repeats). The list of (vp, vk) pairs that make up the viewer is in viewer.json.
// Poses:
//   "CAD"     = taken from the design's own assembly modules (full_assembly, stand_static, ring_screws_world, lens_cover_*_world ...)
//   "DERIVED" = the design never places these parts in the assembly (rail wedge, safety pin, Mode B key / bolt / nut), so the pose is
//               worked out here from the pockets and holes they go into. tools/build_viewer.py checks each against the rings and
//               brackets (derived_checks in viewer.json) and the viewer marks them "derived pose".
//   "HARDWARE"= bought parts drawn as plain solids (lens, 2020 rail, M3 / M8 bolts, nuts).
include <../src/fresnel_300mm_mount_v2.scad>

vp = "params";
vk = 0;

// ---- helpers (same compositions as full_assembly / interference.scad `br`) --------------------------------------------
module bracket_world(a) {
    place_bracket(a) {
        if (a == 270) tripod_boss_local();
        else if (a == 90) focal_rail_bracket_local();
        else if (gen3) tilt_trunnion_v3_local();
        else tilt_trunnion_local();
    }
}
function ring_a(k) = bracket_angles[k];

// rail wedge: flat face on the rail, thin tip first, driven down the +x clamp pocket until the taper fills it (wedge_thick > pocket => jams)
wedge_rail_face = (focal_rail_type == "2020") ? 10.0 : focal_rod_d / 2;      // rail face (the 20 mm bar drawn in full_assembly)
wedge_x_out     = rail_core_size / 2 - 0.01 + wedge_pocket_w;                 // far wall of the pocket (rail_clamp_cut)
wedge_y_jam     = (wedge_x_out - wedge_rail_face - wedge_thin) / (wedge_thick - wedge_thin) * wedge_len;   // tip depth where it jams
module wedge_at(z_open) {       // z_open = z of the pocket's open end
    translate([wedge_rail_face, R_rail + wedge_width / 2, z_open - wedge_y_jam]) rotate([90, 0, 0]) rail_wedge();
}

// hardware solids
module m3_bolt_solid() {        // M3 x 12 socket head, head top at z = 0, shank below
    translate([0, 0, -ring_screw_head_h]) cylinder(d = ring_screw_head_d, h = ring_screw_head_h, $fn = 24);
    translate([0, 0, -ring_screw_head_h - ring_screw_len]) cylinder(d = 3.0, h = ring_screw_len, $fn = 24);
}
key_rear_dz = 0.1;
nut_rot = 30;     // hex orientation in the printed pocket (chosen so the nut clears the ring: see build_viewer.py derived_checks)
nut_dz  = 0.1;    // nut sits this far above the mating face
module m3_nut_solid() { translate([0, 0, nut_dz]) rotate([0, 0, nut_rot]) cylinder(d = m3_nut_af / cos(30), h = m3_nut_depth - 0.2, $fn = 6); }
module m8_bolt_solid(len = 45) { cylinder(d = 8, h = len, $fn = 24); }

module inst(p, k) {
// ---- instances ---------------------------------------------------------------------------------------------------------
if (p == "params") {
    // one ECHO line per number the viewer needs; the builder parses "VIEWERPARAM name value"
    echo(str("VIEWERPARAM twist_angle ", twist_angle));
    echo(str("VIEWERPARAM asm_total_thick ", asm_total_thick));
    echo(str("VIEWERPARAM front_mate_z ", front_mate_z));
    echo(str("VIEWERPARAM front_contact_z ", front_contact_z));
    echo(str("VIEWERPARAM bracket_z_top ", bracket_z_top));
    echo(str("VIEWERPARAM R_pin ", R_pin));
    echo(str("VIEWERPARAM R_rail ", R_rail));
    echo(str("VIEWERPARAM R_lens ", R_lens));
    echo(str("VIEWERPARAM R_outer ", R_outer));
    echo(str("VIEWERPARAM z_focus ", z_focus));
    echo(str("VIEWERPARAM z_lens_bot ", z_lens_bot));
    echo(str("VIEWERPARAM lens_edge_thick ", lens_edge_thick));
    echo(str("VIEWERPARAM stand_pivot_h ", stand_pivot_h));
    echo(str("VIEWERPARAM z_pivot_ring ", z_pivot_ring));
    echo(str("VIEWERPARAM stand_tilt ", stand_tilt));
    echo(str("VIEWERPARAM stand_tilt_min ", stand_tilt_min));
    echo(str("VIEWERPARAM stand_tilt_max ", stand_tilt_max));
    echo(str("VIEWERPARAM stand_x_out ", stand_x_out));
    echo(str("VIEWERPARAM skid_xc ", skid_xc));
    echo(str("VIEWERPARAM tie_u ", tie_u));
    echo(str("VIEWERPARAM ring_screw_phase ", ring_screw_phase));
    echo(str("VIEWERPARAM ring_screw_r ", ring_screw_r));
    echo(str("VIEWERPARAM ring_screw_pilot_d ", ring_screw_pilot_d));
    echo(str("VIEWERPARAM rear_thick ", rear_thick));
    echo(str("VIEWERPARAM jig_h ", jig_h));
    echo(str("VIEWERPARAM jig_drill_depth ", jig_drill_depth));
    echo(str("VIEWERPARAM m3_hole_d ", m3_hole_d));
    echo(str("VIEWERPARAM cover_t ", cover_t));
    echo(str("VIEWERPARAM bowtie_z_front ", front_mate_z - 7.5 + (7.6 - 7.2) / 2));
    echo(str("VIEWERPARAM lens_spring_od ", lens_spring_od));
    echo(str("VIEWERPARAM wedge_y_jam ", wedge_y_jam));
    echo(str("VIEWERPARAM ear_angle_0 ", ear_angle(0)));
    echo(str("VIEWERPARAM mode_A ", mode_A ? 1 : 0));
    echo(str("VIEWERPARAM bezel_gen ", bezel_gen));
    echo(str("VIEWERPARAM seam_key_h ", seam_key_h));
    echo(str("VIEWERPARAM spr3_lens_min ", spr3_lens_min));
    echo(str("VIEWERPARAM spr3_lens_max ", spr3_lens_max));
    echo(str("VIEWERPARAM washer_t ", washer_t));
    echo(str("VIEWERPARAM tie_wedge_z ", tie_wedge_z));
}
// ---- bezel group, ring coordinates (z = optical axis, sun face z = 0) -- CAD -------------------------------------------------
else if (p == "front")  front_segment(k);                                              // full_assembly
else if (p == "rear")   rear_segment(k);                                               // twist 0 = locked
else if (p == "bracket") bracket_world(ring_a(k));                                      // 0,180 trunnion | 90 rail bracket | 270 tripod boss
else if (p == "collar") translate([0, R_rail, z_focus - 12]) focal_target_collar();      // full_assembly
else if (p == "spring") {
        if (gen3) rotate([0, 0, spring3_centres[k] - spr3_deg / 2]) translate([0, 0, front_contact_z]) lens_spring3();   // lens_springs3_world
        else rotate([0, 0, k * 360 / spring_n]) translate([0, 0, front_contact_z]) lens_spring();                       // lens_springs_world
    }
else if (p == "key3_front") rotate([0, 0, front_seam_angles[k]]) translate([R_pin, 0, front_mate_z - seam_key_pocket + 0.1]) rotate([0, 0, 90]) seam_key();   // seam_keys_world
else if (p == "key3_rear")  rotate([0, 0, rear_seam_angles[k]])  translate([R_pin, 0, asm_total_thick - seam_key_pocket + 0.1]) rotate([0, 0, 90]) seam_key();
else if (p == "key4_front") rotate([0, 0, front_seam_angles[k]]) translate([R_pin, 0, front_mate_z - seam_key_pocket + 0.1]) rotate([0, 0, 90]) seam_key_v4();   // seam_keys_v4_world
else if (p == "key4_rear")  rotate([0, 0, rear_seam_angles[k]])  translate([R_pin, 0, asm_total_thick - seam_key_pocket + 0.1]) rotate([0, 0, 90]) seam_key_v4();
else if (p == "spring4") rotate([0, 0, spring3_centres[k] - spr3_deg / 2]) translate([0, 0, front_contact_z]) lens_spring4();   // lens_springs4_world
else if (p == "spring_ring") lens_spring_ring_world();                                 // the one-piece spring ring (spring_ring = true)
else if (p == "pin")    rotate([0, 0, ring_screw_angles[k]]) translate([ring_screw_r, 0, asm_total_thick + pin_head_h]) mirror([0, 0, 1]) ring_pin();   // ring_pins_world (one of 4)
else if (p == "flower") pivot_at([0, 180][k]) flower_knob_local();    // pivot_hw_world with bezel_fix_gen = 4
else if (p == "puck")   pivot_at([0, 180][k]) pivot_puck_local();      // pivot_hw_world (stand_assembly), ring coordinates
else if (p == "washer") pivot_at([0, 180][k]) pivot_washer_local();
else if (p == "knob3")  pivot_at([0, 180][k]) pivot_knob_local();
else if (p == "pivot_all") pivot_hw_world();                           // group check only
else if (p == "screw")  rotate([0, 0, ring_screw_angles[k]]) translate([ring_screw_r, 0, 0]) {   // ring_screws_world (one of 4)
        translate([0, 0, asm_total_thick - ring_screw_len]) cylinder(d = 3.0, h = ring_screw_len, $fn = 24);
        translate([0, 0, asm_total_thick]) cylinder(d = ring_screw_head_d, h = ring_screw_head_h, $fn = 24);
    }
else if (p == "screws_all") ring_screws_world();                                         // group check only
else if (p == "jig")    ring_drill_jig_world(0);                                          // at the rail whose screw is at ring_screw_phase; rotate by 90 k for the others
else if (p == "cover_front") lens_cover_front_world();
else if (p == "cover_rear")  lens_cover_rear_world();
// ---- hardware, ring coordinates -----------------------------------------------------------------------------------------------
else if (p == "rail") translate([0, R_rail, rail_box_bot_z + 2]) {                       // full_assembly: the % ghost
        if (focal_rail_type == "2020") translate([-10, -10, 0]) cube([20, 20, z_focus + 30 - rail_box_bot_z]);
        else cylinder(d = focal_rod_d, h = z_focus + 30 - rail_box_bot_z, $fn = 32);
    }
else if (p == "lens") translate([0, 0, z_lens_bot]) {                                     // full_assembly: the % ghost (dome is a preview shape)
        cylinder(r = R_lens, h = lens_edge_thick, $fn = fn_ring);
        translate([0, 0, lens_edge_thick]) scale([1, 1, lens_dome_preview_h / 45])
            difference() { sphere(r = 45, $fn = 48); translate([-50, -50, -50]) cube([100, 100, 50]); }
    }
// ---- DERIVED poses -----------------------------------------------------------------------------------------------------------------
else if (p == "wedge_bracket") wedge_at(bracket_z_top + 0.1);                               // pocket open end = top of the rail bracket
else if (p == "wedge_collar")  wedge_at(z_focus - 12 + 24 + 0.1);                           // pocket open end = top of the collar (h = 24)
else if (p == "pin") rotate([0, 0, ear_angle(ring_a(k))]) translate([R_pin - pin_d / 2, 0, bracket_z_top]) rotate([0, 90, 0]) safety_pin();   // Mode A, head on the flange top
else if (p == "key_front") rotate([0, 0, [0, 180][k]]) translate([R_pin, 0, front_mate_z - 7.5 + (7.6 - 7.2) / 2]) rotate([0, 0, 90]) bowtie_key();   // Mode B, front seams
else if (p == "key_rear")  rotate([0, 0, [90, 270][k]]) translate([R_pin, 0, front_mate_z - 0.05 + 0.1]) rotate([0, 0, 90]) bowtie_key();          // Mode B, rear seams
else if (p == "bolt_m3") rotate([0, 0, ear_angle(ring_a(k))]) translate([R_pin, 0, bracket_z_top - (m3_cbore_depth - ring_screw_head_h)]) m3_bolt_solid();                        // Mode B, head flush
else if (p == "nut_m3")  rotate([0, 0, ear_angle(ring_a(k))]) translate([R_pin, 0, front_mate_z]) m3_nut_solid();                    // Mode B, in the rear-ring pocket
// ---- stand, world coordinates (z up from the table) -- CAD ----------------------------------------------------------------------------
else if (p == "post")    stand_upright_world([1, -1][k]);                                                    // stand_static
else if (p == "skid")    rotate([0, 0, 180 * k]) stand_skid();
else if (p == "lockpin") translate([[1, -1][k] * skid_xc, 0, pin_z]) rotate([45, 0, 0]) translate([0, 0, -lockpin_s / 2]) stand_pin();
else if (p == "tie_half") translate([0, [-tie_u, tie_u][floor(k / 2)], 0]) rotate([0, 0, 180 * (k % 2)]) { if (gen3 && tie_gen == 4) translate([-tie4_seat, 0, 0]) stand_half_tie_v4(); else if (gen3) stand_half_tie_v3(); else stand_half_tie(); }   // k 0..3; v4 drawn in
else if (p == "tie_wedge") tie_wedge_world([-tie_u, -tie_u, tie_u, tie_u][k], [1, -1, 1, -1][k]);                   // tie_wedges_world
else if (p == "tie_key")  translate([0, [-tie_u, tie_u][k], 0]) { if (gen3 && tie_gen == 4) tie4_key_world(); else stand_tie_key(); }
else if (p == "knob")     translate([[1, -1][k] * stand_x_out, 0, stand_pivot_h]) rotate([0, [90, -90][k], 0]) stand_knob();
else if (p == "stand_all") stand_static();                                                                    // group check only
// M8 pivot bolt: the % ghost in stand_assembly (head in the knob, shank through post and trunnion into the captive nut)
else if (p == "bolt_m8")  translate([[1, -1][k] * (stand_x_out + knob_h), 0, stand_pivot_h]) rotate([0, [-90, 90][k], 0]) m8_bolt_solid(45);
// ---- group check: what the design itself calls "the assembly" (lens, rail ghosts are % so they are not exported).
// Run with -D show_light_cone=false (an assignment here would only be local to this block).
else if (p == "assembly_group") full_assembly();

// ---- derived-pose checks: neighbour solids a derived part must NOT overlap (see build_viewer.py, derived_checks) ----------------------
// p = "nbr_<what>" renders the solids around the derived part, the builder intersects them with the part itself.
else if (p == "pocket_key_front") key_pocket_at([0, 180][k], front_mate_z - 7.5, 7.6);    // the voids the keys go into (checks only)
else if (p == "pocket_key_rear")  key_pocket_at([90, 270][k], front_mate_z - 0.05, 5.0);
else if (p == "key_rear_low")     rotate([0, 0, [90, 270][k]]) translate([R_pin, 0, front_mate_z - 0.05 + key_rear_dz]) rotate([0, 0, 90]) bowtie_key();   // variants for the check
else if (p == "nbr_rings")    { for (i = [0 : num_segments - 1]) { front_segment(i); rear_segment(i); } }
else if (p == "nbr_bracket")  { for (a = bracket_angles) bracket_world(a); for (i = [0 : num_segments - 1]) { front_segment(i); rear_segment(i); } }
else if (p == "nbr_rail_bkt") { bracket_world(90); translate([0, R_rail, rail_box_bot_z + 2]) translate([-10, -10, 0]) cube([20, 20, z_focus + 30 - rail_box_bot_z]); }
else if (p == "nbr_collar")   { translate([0, R_rail, z_focus - 12]) focal_target_collar(); translate([0, R_rail, rail_box_bot_z + 2]) translate([-10, -10, 0]) cube([20, 20, z_focus + 30 - rail_box_bot_z]); }
}

// ---- selector --------------------------------------------------------------------------------------------------------------------
// vp="<kind>", vk=n          one instance
// vp="chk", chk_a="<kind>:<n>", chk_b="<kind>:<n>"   intersection of two (the builder reads its volume: 0 / no file = no overlap)
chk_a = "";
chk_b = "";
chk_shift = [0, 0, 0];        // positive controls: nudge part a by this much and the overlap must become non-empty
function _kind(s) = let(i = search(":", s)[0]) s[0] == undef ? "" : substr(s, 0, i);
function substr(s, a, b) = b <= a ? "" : chr([for (j = [a : b - 1]) ord(s[j])]);   // guard: [a : a-1] counts backwards
function _idx(s) = let(i = search(":", s)[0]) parse_int(substr(s, i + 1, len(s)));
function parse_int(s) = len(s) == 0 ? 0 : (ord(s[0]) - 48) * pow(10, len(s) - 1) + parse_int(substr(s, 1, len(s)));
if (vp == "chk") intersection() { translate(chk_shift) inst(_kind(chk_a), _idx(chk_a)); inst(_kind(chk_b), _idx(chk_b)); }
else inst(vp, vk);

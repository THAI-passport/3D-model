// =============================================================================
// 300 mm f/1.2 (360 mm FL) Fresnel Lens Mounting Bezel & Focal-Rail System
// Optimized for Bambu Lab A2L (330 x 320 mm bed) — 100% Support-Free
// =============================================================================

// -------------------- RENDER SELECTOR --------------------
// Options:
//   "assembly"           - Full color-coded assembly + lens & light-cone preview
//   "front_segment"      - Printable front ring arc (print num_segments x)
//   "rear_segment"       - Printable rear ring arc  (print num_segments x)
//   "tripod_boss"        - Bottom 1/4"-20 & 2020 base block (print 1x)
//   "tilt_trunnion"      - Side U-yoke pivot boss (print 2x)
//   "focal_rail_bracket" - Out-of-cone 2020 / rod focal arm mount (print 1x)
//   "focal_target_collar"- Sliding 2020 collar for 360 mm focal target (print 1x)
render_part = "assembly";

// Assembly preview visual options (ignored for individual STL exports)
show_lens            = true;
show_light_cone      = true;   // Shows converging cone to verify zero shadowing
show_brackets        = true;
show_focal_rail      = true;   // Shows virtual 2020 extrusion / rod to 360 mm focus
explode_z            = 0.0;    // Set e.g. 20 to inspect internal pocket & rabbet

// -------------------- 1. LENS PARAMETERS --------------------
lens_od              = 300.0;  // Outer diameter of Fresnel lens (mm)
focal_length         = 360.0;  // Focal length (mm) -> f/1.2
lens_edge_thick      = 2.8;    // Measured thickness at smooth outer rim (2.5 - 3.0 mm)
lens_dome_preview_h  = 8.0;    // Visual preview bump height only (frame is open-center)

radial_clearance     = 0.9;    // Per-side PMMA thermal expansion gap (0.8 - 1.0 mm)
axial_clearance      = 0.35;   // Axial play in pocket (0.3 - 0.4 mm)
rim_contact_width    = 3.0;    // Smooth outer rim width contacted by frame (3 - 4 mm)
relief_zone_width    = 1.5;    // Inboard stepped relief width (clears outer grooves)
relief_step_depth    = 1.0;    // Axial step-back away from optical surfaces (mm)

// -------------------- 2. FRAME & SPLIT-RING PARAMETERS --------------------
// num_segments = 2 -> 180 deg halves, 90 deg staggered seams (~282x282 mm @ 45 deg, best for A2L)
// num_segments = 4 -> 90 deg quadrants, 45 deg staggered seams (fits 220/256 mm beds)
// num_segments = 1 -> monolithic ring (requires >=332 mm bed or flange_width <= 7.5 mm)
num_segments         = 2;
flange_width         = 14.5;   // Radial wall outside lens pocket (mm)
base_thick           = 6.0;    // Solid backing thickness of front & rear rings (mm)
rabbet_width         = 2.2;    // Interlocking perimeter registration lip width (mm)
rabbet_height        = 1.5;    // Registration lip axial engagement (mm)
rabbet_clearance     = 0.2;    // Clearance on interlocking rabbet (mm)
seam_gap             = 0.25;   // Cut gap between adjacent ring segments (mm)

// -------------------- 3. HARDWARE & PRINTABILITY --------------------
num_bolts            = 16;     // Must be a multiple of 8 for cardinal-axis symmetry
m3_hole_d            = 3.4;    // M3 clearance hole (mm)
m3_cbore_d           = 6.2;    // M3 SHCS head counterbore (5.5 mm nominal head)
m3_cbore_depth       = 3.4;    // Recessed depth for 3.0 mm tall SHCS head
m3_nut_af            = 5.8;    // M3 hex nut across-flats (5.5 mm nominal)
m3_nut_depth         = 2.8;    // Recessed depth for 2.4 mm tall M3 nut

add_print_bridges    = true;   // Adds 2-layer sequential bridges inside counterbores/nuts
bridge_layer_h       = 0.2;    // Match your slicer layer height (mm)

// -------------------- 4. MOUNTING & FOCAL RAIL PARAMETERS --------------------
bracket_flange_t     = 10.0;   // Thickness of rear bolt-on bracket flanges (mm)
bracket_width        = 78.0;   // Tangential width spanning two adjacent M3 bolts (mm)

// 1/4"-20 & M5 heat-set inserts (adjust for your specific brass inserts)
insert_q20_d         = 8.3;    // Bore for standard 1/4"-20 brass heat-set insert (mm)
insert_q20_depth     = 12.0;   // Bore depth (mm)
insert_m5_d          = 6.6;    // Bore for M5 heat-set insert (or 5.2 mm for through-bolt)
insert_m5_depth      = 10.0;

// Side tilt trunnions (for U-yoke)
trunnion_hole_d      = 8.3;    // 8.3 mm for M6 or 1/4"-20 brass insert (6.4 mm for bare M6)
trunnion_hole_depth  = 18.0;

// Focal-point alignment rail (positioned outside the ~22.6 deg light cone)
focal_rail_type      = "2020"; // "2020" for 2020 aluminum extrusion, or "rod" for round tube
rail_2020_clear      = 20.4;   // Clearance socket size for 20x20 mm extrusion (mm)
focal_rod_d          = 16.0;   // Outer diameter if focal_rail_type == "rod" (mm)
rail_wall            = 5.0;    // Wall thickness around focal rail socket (mm)
rail_socket_len      = 36.0;   // Axial engagement length of rail bracket (mm)

// Resolution
fn_ring              = 180;    // High facet count for smooth 300 mm circle
fn_hole              = 32;

// =============================================================================
// DERIVED GEOMETRY (DO NOT EDIT DIRECTLY)
// =============================================================================
R_lens               = lens_od / 2;
R_pocket             = R_lens + radial_clearance;
R_contact_in         = R_lens - rim_contact_width;
R_clear              = R_contact_in - relief_zone_width;
R_outer              = R_pocket + flange_width;

R_rabbet_front_in    = R_outer - rabbet_width;
R_rabbet_rear_out    = R_rabbet_front_in - rabbet_clearance;
R_bolt               = (R_pocket + R_rabbet_rear_out) / 2;

pocket_depth         = lens_edge_thick + axial_clearance;
front_contact_z      = base_thick + relief_step_depth;
front_mate_z         = front_contact_z + pocket_depth;
front_total_h        = front_mate_z + rabbet_height;

rear_mate_z          = base_thick + relief_step_depth;
rear_rabbet_z        = rear_mate_z - (rabbet_height + rabbet_clearance);

asm_total_thick      = front_mate_z + rear_mate_z;
bolt_step_ang        = 360 / num_bolts;
bolt_start_ang       = bolt_step_ang / 2;   // 11.25 deg -> straddles 0, 90, 180, 270 deg
rear_seam_offset     = (num_segments > 1) ? (180 / num_segments) : 0;

rail_core_size       = (focal_rail_type == "2020") ? rail_2020_clear : (focal_rod_d + 0.3);
rail_box_size        = rail_core_size + 2 * rail_wall;
R_rail               = R_outer + rail_wall + rail_core_size / 2;

cone_half_angle      = atan2(R_lens, focal_length);
rear_face_to_focus   = focal_length - (asm_total_thick - (front_contact_z + lens_edge_thick));

echo("=== FRESNEL BEZEL ENGINEERING SUMMARY ===");
echo(str("Bezel Outer Diameter: ", R_outer * 2, " mm | Clear Aperture: ", R_clear * 2, " mm"));
echo(str("Pocket ID: ", R_pocket * 2, " mm | Pocket Height: ", pocket_depth, " mm (axial play: ", axial_clearance, " mm)"));
echo(str("Assembled Thickness: ", asm_total_thick, " mm | Converging Half-Angle: ", round(cone_half_angle*100)/100, " deg"));
echo(str("Focal Rail Center Radius: ", R_rail, " mm (clearance outside lens edge: ", R_rail - rail_core_size/2 - R_lens, " mm)"));
echo(str("Approx. Distance from Rear Bezel Face to 360 mm Focus: ", round(rear_face_to_focus*10)/10, " mm"));

module hollow_cyl(r_in, r_out, h) {
    difference() {
        cylinder(r = r_out, h = h, $fn = fn_ring);
        translate([0, 0, -0.05])
            cylinder(r = r_in, h = h + 0.1, $fn = fn_ring);
    }
}

module bridged_pocket_hole(hole_d, pocket_d, pocket_depth, total_h, is_hex=false, hex_rot=0) {
    translate([0, 0, -0.05])
        if (is_hex)
            rotate([0, 0, hex_rot])
                cylinder(d = pocket_d / cos(30), h = pocket_depth + 0.05, $fn = 6);
        else
            cylinder(d = pocket_d, h = pocket_depth + 0.05, $fn = fn_hole);

    if (add_print_bridges) {
        intersection() {
            translate([0, 0, pocket_depth - 0.01])
                if (is_hex)
                    rotate([0, 0, hex_rot])
                        cylinder(d = pocket_d / cos(30), h = bridge_layer_h + 0.02, $fn = 6);
                else
                    cylinder(d = pocket_d, h = bridge_layer_h + 0.02, $fn = fn_hole);
            translate([0, 0, pocket_depth - 0.02])
                linear_extrude(height = bridge_layer_h + 0.04)
                    rotate([0, 0, hex_rot])
                        square([pocket_d * 1.5, hole_d], center = true);
        }
        translate([0, 0, pocket_depth + bridge_layer_h - 0.01])
            linear_extrude(height = bridge_layer_h + 0.02)
                rotate([0, 0, hex_rot])
                    square([hole_d, hole_d], center = true);
        translate([0, 0, pocket_depth + 2 * bridge_layer_h - 0.01])
            cylinder(d = hole_d, h = total_h - pocket_depth - 2 * bridge_layer_h + 0.15, $fn = fn_hole);
    } else {
        translate([0, 0, pocket_depth - 0.01])
            cylinder(d = hole_d, h = total_h - pocket_depth + 0.15, $fn = fn_hole);
    }
}

module arc_mask(seg_idx, num_segs, start_angle, gap) {
    if (num_segs <= 1) {
        cylinder(r = R_outer + 5, h = 50, center = true, $fn = fn_ring);
    } else {
        seg_ang = 360 / num_segs;
        a0 = start_angle + seg_idx * seg_ang;
        a1 = a0 + seg_ang;
        steps = 64;
        arc_pts = [for (i = [0 : steps])
            let(a = a0 + (a1 - a0) * i / steps)
            [(R_outer + 10) * cos(a), (R_outer + 10) * sin(a)]
        ];
        poly_pts = (seg_ang == 180) ? arc_pts : concat([[0, 0]], arc_pts);

        difference() {
            linear_extrude(height = 50, center = true)
                polygon(poly_pts);
            rotate([0, 0, a0])
                translate([0, -gap / 2, -30])
                    cube([R_outer + 15, gap, 60]);
            rotate([0, 0, a1])
                translate([0, -gap / 2, -30])
                    cube([R_outer + 15, gap, 60]);
        }
    }
}

module center_segment_for_print(start_ang) {
    if (num_segments <= 1) {
        children();
    } else if (num_segments == 2) {
        offset_xy = 0.14645 * R_outer;
        translate([-offset_xy, -offset_xy, 0])
            rotate([0, 0, -45 - start_ang])
                children();
    } else {
        seg_ang = 360 / num_segments;
        mid_y = (R_outer + R_clear * cos(seg_ang / 2)) / 2;
        translate([0, -mid_y, 0])
            rotate([0, 0, 90 - seg_ang / 2 - start_ang])
                children();
    }
}

module front_ring_full() {
    difference() {
        union() {
            hollow_cyl(R_clear, R_contact_in + 0.1, base_thick);
            hollow_cyl(R_contact_in, R_pocket + 0.1, front_contact_z);
            hollow_cyl(R_pocket, R_rabbet_front_in + 0.1, front_mate_z);
            hollow_cyl(R_rabbet_front_in, R_outer, front_total_h);
        }
        for (k = [0 : num_bolts - 1]) {
            ang = bolt_start_ang + k * bolt_step_ang;
            rotate([0, 0, ang])
                translate([R_bolt, 0, 0])
                    bridged_pocket_hole(m3_hole_d, m3_cbore_d, m3_cbore_depth, front_mate_z, is_hex=false);
        }
    }
}

module rear_ring_full() {
    difference() {
        union() {
            hollow_cyl(R_clear, R_contact_in + 0.1, base_thick);
            hollow_cyl(R_contact_in, R_rabbet_rear_out, rear_mate_z);
            hollow_cyl(R_rabbet_rear_out - 0.1, R_outer, rear_rabbet_z);
        }
        for (k = [0 : num_bolts - 1]) {
            ang = bolt_start_ang + k * bolt_step_ang;
            rotate([0, 0, ang])
                translate([R_bolt, 0, 0])
                    bridged_pocket_hole(m3_hole_d, m3_nut_af, m3_nut_depth, rear_mate_z, is_hex=true, hex_rot=90);
        }
    }
}

module front_segment(seg_idx = 0) {
    intersection() {
        front_ring_full();
        arc_mask(seg_idx, num_segments, 0, seam_gap);
    }
}

module rear_segment(seg_idx = 0) {
    intersection() {
        rear_ring_full();
        arc_mask(seg_idx, num_segments, rear_seam_offset, seam_gap);
    }
}

module bracket_bolt_holes_local() {
    for (s = [-1, 1]) {
        bx = s * R_bolt * sin(bolt_start_ang);
        by = R_bolt * cos(bolt_start_ang);
        translate([bx, by, asm_total_thick - 0.5])
            cylinder(d = m3_hole_d, h = bracket_flange_t + 1.0, $fn = fn_hole);
        translate([bx, by, asm_total_thick + bracket_flange_t - m3_nut_depth])
            cylinder(d = m3_nut_af / cos(30), h = m3_nut_depth + 0.2, $fn = 6);
    }
}

module tripod_boss_local() {
    outer_y = R_outer + 18.0;
    total_z = asm_total_thick + bracket_flange_t;

    difference() {
        union() {
            translate([-bracket_width / 2, R_outer - 6.0, 0])
                cube([bracket_width, outer_y - (R_outer - 6.0), total_z]);
            translate([-bracket_width / 2, R_pocket - 2.0, asm_total_thick])
                cube([bracket_width, outer_y - (R_pocket - 2.0), bracket_flange_t]);
        }
        translate([0, 0, -0.05])
            cylinder(r = R_outer + 0.25, h = asm_total_thick + 0.06, $fn = fn_ring);
        translate([0, 0, asm_total_thick - 0.1])
            cylinder(r = R_pocket + 0.4, h = bracket_flange_t + 0.2, $fn = fn_ring);
        bracket_bolt_holes_local();
        translate([0, outer_y + 0.1, asm_total_thick / 2])
            rotate([90, 0, 0])
                cylinder(d = insert_q20_d, h = insert_q20_depth + 0.1, $fn = fn_hole);
        for (sx = [-20, 20])
            translate([sx, outer_y + 0.1, asm_total_thick / 2])
                rotate([90, 0, 0])
                    cylinder(d = insert_m5_d, h = insert_m5_depth + 0.1, $fn = fn_hole);
    }
}

module tilt_trunnion_local() {
    flare_start_y = R_outer + 4.0;
    outer_y       = R_outer + 25.0;
    pivot_face_w  = 36.0;
    total_z       = asm_total_thick + bracket_flange_t;

    difference() {
        union() {
            hull() {
                translate([-pivot_face_w / 2, outer_y - 0.5, 0])
                    cube([pivot_face_w, 0.5, total_z]);
                translate([-bracket_width / 2, flare_start_y, 0])
                    cube([bracket_width, 0.5, total_z]);
            }
            translate([-bracket_width / 2, R_outer - 6.0, 0])
                cube([bracket_width, flare_start_y - (R_outer - 6.0) + 0.1, total_z]);
            translate([-bracket_width / 2, R_pocket - 2.0, asm_total_thick])
                cube([bracket_width, flare_start_y - (R_pocket - 2.0) + 0.1, bracket_flange_t]);
        }
        translate([0, 0, -0.05])
            cylinder(r = R_outer + 0.25, h = asm_total_thick + 0.06, $fn = fn_ring);
        translate([0, 0, asm_total_thick - 0.1])
            cylinder(r = R_pocket + 0.4, h = bracket_flange_t + 0.2, $fn = fn_ring);
        bracket_bolt_holes_local();
        translate([0, outer_y + 0.1, asm_total_thick / 2])
            rotate([90, 0, 0])
                cylinder(d = trunnion_hole_d, h = trunnion_hole_depth + 0.1, $fn = fn_hole);
    }
}

module focal_rail_socket_cutout(z0, len) {
    if (focal_rail_type == "2020") {
        translate([0, R_rail, z0]) {
            translate([-rail_2020_clear / 2, -rail_2020_clear / 2, 0])
                cube([rail_2020_clear, rail_2020_clear, len]);
            for (sx = [-1, 1], sy = [-1, 1])
                translate([sx * (rail_2020_clear / 2 - 0.2), sy * (rail_2020_clear / 2 - 0.2), 0])
                    cylinder(d = 2.4, h = len, $fn = 16);
        }
    } else {
        translate([0, R_rail, z0])
            cylinder(d = rail_core_size, h = len, $fn = 48);
    }
}

module focal_rail_bracket_local() {
    outer_y = R_rail + rail_box_size / 2;

    difference() {
        union() {
            translate([-bracket_width / 2, R_pocket - 2.0, asm_total_thick])
                cube([bracket_width, (R_outer + 2.0) - (R_pocket - 2.0), bracket_flange_t]);
            translate([-rail_box_size / 2, R_outer, asm_total_thick])
                cube([rail_box_size, outer_y - R_outer, rail_socket_len]);
            for (s = [-1, 1])
                hull() {
                    translate([s * (rail_box_size / 2 - 1), R_outer, asm_total_thick])
                        cube([1, rail_box_size * 0.75, rail_socket_len - 4]);
                    translate([s * (bracket_width / 2 - 4), R_outer - 2, asm_total_thick])
                        cube([4, 6, bracket_flange_t]);
                }
        }
        translate([0, 0, asm_total_thick - 0.1])
            cylinder(r = R_pocket + 0.4, h = bracket_flange_t + 0.2, $fn = fn_ring);
        bracket_bolt_holes_local();
        focal_rail_socket_cutout(asm_total_thick - 0.2, rail_socket_len + 0.4);
        for (dz = [12, rail_socket_len - 10])
            translate([0, outer_y + 0.1, asm_total_thick + dz])
                rotate([90, 0, 0])
                    cylinder(d = insert_m5_d, h = rail_wall + 2.0, $fn = fn_hole);
    }
}

module focal_target_collar(h = 22.0) {
    difference() {
        union() {
            translate([-rail_box_size / 2, -rail_box_size / 2, 0])
                cube([rail_box_size, rail_box_size, h]);
            translate([-rail_box_size / 2, -rail_box_size / 2 - 8.0, 0])
                cube([rail_box_size, 8.1, h]);
        }
        translate([0, -R_rail, 0])
            focal_rail_socket_cutout(-0.2, h + 0.4);
        translate([0, rail_box_size / 2 + 0.1, h / 2])
            rotate([90, 0, 0])
                cylinder(d = insert_m5_d, h = rail_wall + 2.0, $fn = fn_hole);
        translate([0, -rail_box_size / 2 - 8.1, h / 2])
            rotate([-90, 0, 0])
                cylinder(d = insert_m5_d, h = 10.0, $fn = fn_hole);
    }
}

module full_assembly() {
    for (i = [0 : num_segments - 1])
        color(i % 2 == 0 ? [0.85, 0.87, 0.90] : [0.72, 0.76, 0.82])
            translate([0, 0, -explode_z])
                front_segment(i);

    for (i = [0 : num_segments - 1])
        color(i % 2 == 0 ? [0.22, 0.48, 0.72] : [0.16, 0.38, 0.60])
            translate([0, 0, asm_total_thick + explode_z])
                rotate([180, 0, 0])
                    rear_segment(i);

    if (show_brackets) {
        color([0.90, 0.45, 0.15])
            translate([0, 0, explode_z * 1.5])
                rotate([0, 0, 180])
                    tripod_boss_local();
        color([0.90, 0.45, 0.15])
            translate([0, 0, explode_z * 1.5]) {
                rotate([0, 0, -90]) tilt_trunnion_local();
                rotate([0, 0,  90]) tilt_trunnion_local();
            }
        color([0.20, 0.65, 0.40])
            translate([0, 0, explode_z * 1.5])
                focal_rail_bracket_local();
    }

    if (show_focal_rail) {
        rail_len = focal_length + 30;
        %translate([0, R_rail, asm_total_thick]) {
            if (focal_rail_type == "2020")
                translate([-10, -10, 0]) cube([20, 20, rail_len]);
            else
                cylinder(d = focal_rod_d, h = rail_len, $fn = 32);
        }
        color([0.20, 0.65, 0.40])
            translate([0, R_rail, front_contact_z + focal_length - 11])
                focal_target_collar();
    }

    if (show_lens) {
        %translate([0, 0, front_contact_z + axial_clearance / 2]) {
            cylinder(r = R_lens, h = lens_edge_thick, $fn = fn_ring);
            translate([0, 0, lens_edge_thick])
                scale([1, 1, lens_dome_preview_h / 45])
                    difference() {
                        sphere(r = 45, $fn = 48);
                        translate([-50, -50, -50]) cube([100, 100, 50]);
                    }
        }
    }

    if (show_light_cone) {
        color([1.0, 0.85, 0.1, 0.18])
            translate([0, 0, front_contact_z + lens_edge_thick])
                cylinder(r1 = R_lens, r2 = 2.0, h = focal_length, $fn = 72);
    }
}

if (render_part == "assembly") {
    full_assembly();
} else if (render_part == "front_segment") {
    center_segment_for_print(0)
        front_segment(0);
} else if (render_part == "rear_segment") {
    center_segment_for_print(rear_seam_offset)
        rear_segment(0);
} else if (render_part == "tripod_boss") {
    translate([0, -(asm_total_thick + bracket_flange_t) / 2, R_outer + 18.0])
        rotate([-90, 0, 0])
            tripod_boss_local();
} else if (render_part == "tilt_trunnion") {
    translate([0, -(asm_total_thick + bracket_flange_t) / 2, R_outer + 25.0])
        rotate([-90, 0, 0])
            tilt_trunnion_local();
} else if (render_part == "focal_rail_bracket") {
    translate([0, -(R_pocket + R_rail) / 2, -asm_total_thick])
        focal_rail_bracket_local();
} else if (render_part == "focal_target_collar") {
    focal_target_collar();
}

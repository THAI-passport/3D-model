// =============================================================================
// 300 mm f/1.2 (360 mm FL) Fresnel Lens Bezel & Focal-Rail System  --  v2
// TOOL-LESS TWIST-LOCK  /  MINIMAL-SCREW HYBRID          (Bambu Lab A2L, 330x320)
// -----------------------------------------------------------------------------
// fastener_mode = "toolless_twist_lock"   0 screws on bezel + brackets
//                 "minimal_screw_hybrid"  4x M3 bolt+nut (one per bracket) total
//
// ARCHITECTURE (both modes)
//   FRONT ring (sun side) : lens land + pocket + a 2.8 mm SKIRT that wraps the
//                           REAR ring.  Printed front-face down.
//   REAR ring  (focus side): printed mating-face down (same orientation as in the
//                           assembly), carries the 4 dovetail rails on its back.
//   Hard stop              : the rear ring's mating face lands on the front ring's
//                           mating face at z = front_mate_z.  Nothing else can
//                           close the gap, so the lens (pocket_depth > lens
//                           thickness) can never be pinched.
//   Seams                  : front seams at 0/180, rear seams at 90/270 (90 deg
//                           stagger).  Every seam is bridged by the other ring.
//
// MODE A  twist-lock
//   n_lugs T-head lugs on the FRONT ring drop into keyhole entry windows in the
//   REAR ring (one window per lug), then the rear ring is twisted twist_angle deg.
//   Each lug rides in a tangential T-slot "tunnel" (45 deg flanks, no supports).
//   n_detents in-plane (XY) flexure arms, cut out of the rear ring wall, click
//   their bump into a notch in the front skirt at the end of the twist.
//
// MODE B  hybrid
//   Bowtie (double-dovetail) keys lock each ring's own two halves at the seams;
//   n_clips in-plane flexure arms with a hook snap the rear ring axially into a
//   groove in the front skirt (push to close, pry the arms to open).
//   One M3 bolt + nut per bracket pins the bracket to the rear ring.
//
// BRACKETS (both modes)  slide on tangentially along a tapered, self-wedging
//   dovetail rail on the rear back face (rotation about the lens axis), hug the
//   bezel OD with a leg, and are retained by an in-plane flexure arm that clicks
//   into a notch in the front ring OD (Mode A) or by the M3 bolt (Mode B).
//   Optional printed safety pin through each bracket ear.
//
// PRINT RULES USED THROUGHOUT
//   * every snap / detent / flexure arm is a 2D XY profile extruded along Z, so it
//     flexes IN the print plane (layer lines run along the arm, never across it)
//   * every overhang is <= 45 deg or a bridge <= ~7 mm  ->  zero supports
// =============================================================================

// -------------------- RENDER SELECTOR --------------------
//   "assembly"            full colour-coded assembly (+ lens / cone preview)
//   "plate_1"             front ring pair nested on ONE plate + small parts
//   "plate_2"             rear  ring pair nested on ONE plate + brackets + collar
//   single printable parts (each flat on the bed, no supports):
//   "front_segment"  "rear_segment"  "tripod_boss"  "tilt_trunnion"
//   "focal_rail_bracket"  "focal_target_collar"  "rail_wedge"
//   "safety_pin"  "bowtie_key"
//   tabletop stand: "stand_assembly" (preview at stand_tilt), "plate_3" (ties, keys, knobs),
//   "stand_upright" (print 2x), "stand_half_tie" (4x), "stand_tie_key" (2x), "stand_knob" (2x)
//   "lens_cover" (sun cover, 1x)
render_part      = "assembly";
fastener_mode    = "toolless_twist_lock";   // or "minimal_screw_hybrid"

// assembly preview options (ignored for STL parts)
show_lens        = true;
show_light_cone  = true;
show_brackets    = true;
show_focal_rail  = true;
show_safety_pins = true;
explode_z        = 0.0;
assembly_twist   = 0.0;   // Mode A only: 0 = locked, 1 = open (entry) position

// -------------------- 1. LENS --------------------
lens_od              = 300.0;
focal_length         = 360.0;
lens_edge_thick      = 2.8;
lens_dome_preview_h  = 8.0;
radial_clearance     = 0.9;    // per side
axial_clearance      = 0.35;   // total axial play in pocket
rim_contact_width    = 3.0;
relief_zone_width    = 1.5;
relief_step_depth    = 1.0;

// -------------------- 2. RINGS --------------------
num_segments         = 2;      // v2 is designed for 2 (180 deg halves, 90 deg stagger)
flange_width         = 14.5;
base_thick           = 6.0;
seam_gap             = 0.25;
skirt_wall           = 2.8;    // front-ring skirt thickness (radial)
fit_clearance        = 0.30;   // radial fit rear-OD <-> skirt-ID, and bracket leg <-> OD
snap_clearance       = 0.25;   // sliding clearance for lugs / bumps / keys (per side)

// -------------------- 3A. TWIST-LOCK (Mode A) --------------------
n_lugs               = 8;      // 4 per half, must divide 360; 8 gives seam bridging
lug_phase            = 22.5;   // angle of first lug (deg)
twist_angle          = 12.0;   // closing rotation of rear ring (deg), 10..15
lug_len              = 10.0;   // lug length along the arc
neck_w               = 3.0;    // lug neck (radial)
head_w               = 6.2;    // lug head (radial); flare = (head_w-neck_w)/2 at 45 deg
head_h               = 0.6;    // straight part of head above flare
ledge_t              = 2.0;    // retaining ledge thickness in rear ring
lug_axial_play       = 0.2;    // free axial play of locked lugs (no preload)
chamber_h            = 3.4;    // tunnel height above ledge top
ceil_chamfer         = 0.8;
entry_slop           = 2.0;    // extra window length so alignment is forgiving (mm)
lug_wall_in          = 2.6;    // wall between lens pocket and tunnel

n_detents            = 4;      // rear flexure arms / front skirt notches
det_phase            = 18.0;   // arm centre offset from nearest lug (deg)
arm_len              = 26.0;
arm_t                = 2.5;
slit_w               = 1.0;
bump_h               = 0.9;
bump_w               = 6.2;
bump_z0              = 11.6;   // bump z range (assembly coords)
bump_z1              = 16.2;

// -------------------- 3B. HYBRID (Mode B) --------------------
n_clips              = 8;      // axial snap-fit arms on the rear ring
clip_phase           = 20.0;   // keeps clip arms clear of rails (+-13.2 deg) and bracket pins (-17.2 deg)
hook_h               = 0.9;
hook_w               = 12.0;
hook_z0              = 12.6;
hook_z1              = 15.4;
hook_retain_slope    = 30;     // deg; ceiling slope. 0 = flat/permanent, bigger = easier to release
key_len              = 26.0;   // bowtie key
key_wing             = 9.0;
key_neck             = 4.6;
key_neck_len         = 4.0;
key_clear            = 0.20;
m3_hole_d            = 3.4;
m3_cbore_d           = 6.2;
m3_cbore_depth       = 3.4;
m3_nut_af            = 5.8;
m3_nut_depth         = 2.8;
add_print_bridges    = true;
bridge_layer_h       = 0.2;

// -------------------- 4. BRACKETS & FOCAL RAIL --------------------
bracket_flange_t     = 10.0;   // flange top above back face
bracket_gap          = 0.30;   // flange underside clearance above back face
bracket_width        = 78.0;
ear_w                = 32.0;   // trailing ear (arm / safety pin / M3 bolt)
x_pin                = 47.0;   // safety pin / M3 bolt tangential offset from bracket centre
rail_len             = 72.0;   // dovetail rail arc length
rail_top_w           = 9.0;
rail_h               = 3.0;    // 45 deg flanks -> neck = top - 2*h
dovetail_clearance   = 0.20;   // total horizontal clearance at the fully-seated position (tune with a test print)
dovetail_taper       = 0.60;   // rail widens by this over its length (self-wedging)
leg_arm_t            = 1.8;
leg_arm_len          = 22.0;
ret_bump_z0          = 3.0;
ret_bump_z1          = 9.0;
pin_d                = 3.0;
pin_clear            = 0.2;
pin_hole_depth       = 4.0;

insert_q20_d         = 8.3;
insert_q20_depth     = 12.0;
insert_m5_d          = 6.6;
insert_m5_depth      = 10.0;
trunnion_hole_d      = 8.3;
trunnion_hole_depth  = 20.0;   // was 18; 20 leaves room for an M8 x 45 bolt tip

focal_rail_type      = "2020";
rail_2020_clear      = 20.4;
focal_rod_d          = 16.0;
rail_wall            = 5.0;
rail_socket_len      = 36.0;
rail_clamp_mode      = "wedge";   // "wedge" (printable, no screw)  or "m5_insert"
wedge_pocket_w       = 5.2;       // pocket depth measured from extrusion face
wedge_len            = 26.0;
wedge_thin           = 3.8;       // wedge thickness at tip
wedge_thick          = 6.6;       // wedge thickness at head (> pocket => jams)
wedge_width          = 14.0;
ramp_slope          = 1.06;      // bracket wedge-pocket ceiling ramp: rise per mm of pocket depth (1.0 = 45 deg; >1 steeper = safer; see rail_clamp_cut)

// -------------------- 5. PLATE LAYOUT (A2L 330 x 320) --------------------
pair_rot             = 12.0;   // rotation of the nested pair (deg)
pair_d               = 114.0;  // offset of 2nd half into 1st half's cavity
pair_s               = -24.0;  // sideways slide of 2nd half
gap_print            = 2.0;
single_part_rot      = 45.0;   // a lone half-ring is 330.8 wide unrotated (> 330 bed); at 45 deg it is ~282 x 282

// -------------------- 6. TABLETOP TILT STAND (added Dec 2026) --------------------
// Two identical A-frame uprights (one STL, print 2x) + two tie bars (4 identical half
// ties joined at the centre by bowtie keys) + 2 printed knobs.  Pivot: one M8 x 45
// bolt per side through the knob, upright and trunnion into a captive M8 nut in the
// trunnion.  Tightening the knob clamps the upright boss on the trunnion outer face:
// friction lock at any angle.  All load goes bracket -> trunnion -> bolt -> upright;
// nothing touches the lens pocket.
// World frame for the stand: table z = 0, pivot axis = X, pivot at (0, 0, stand_pivot_h).
// Elevation e = 0: lens vertical, sun side (front face) facing +Y, rail on top running
// toward -Y.  e > 0 tips the front face up toward the sun.
stand_tilt_min       = -30;    // deg, verified range
stand_tilt_max       = 60;     // deg, verified range (rail tip clears the table up to here)
stand_pivot_h        = 280.0;  // pivot axis height above the table
// Each side = a narrow POST (prints flat) standing in a SKID (the long foot, prints standing) and locked by a
// square PIN; two TIES join the skids into a flat base.  Narrow parts nest with the bezel on the plates.
upright_t            = 14.0;   // post plate thickness (X)
upright_foot_half    = 150.0;  // skid runs -150..+150 in Y (300 long): sets the tipping margin
upright_foot_h       = 45.0;   // top of the solid band at the post foot (world z)
upright_top_r        = 22.0;   // material radius around the pivot bore
upright_wall         = 12.0;   // leg width left around the post's lightening window (was 16; Dec 16 time cut)
post_half            = 60.0;   // post foot runs -60..+60 in Y
skid_w               = 36.0;   // skid width (X), centred on the post
skid_h               = 30.0;   // skid height round the post slot
skid_end_h           = 15.0;   // skid height outside the post band (was 30 all along; Dec 16 time cut). Ties stand in this part
skid_end_w           = 24.0;   // skid width outside the post band, from the inner face out (was skid_w = 36; Dec 17 time cut, -0.4 h)
skid_band_half       = 72.0;   // full-height band runs -72..+72 in Y (post foot is +-60)
skid_floor           = 6.0;    // material under the post slot
post_slot_clear      = 0.20;   // per side, post in the skid slot
lockpin_s            = 7.0;    // square lock pin, inserted along X as a diamond
lockpin_clear        = 0.20;   // per side
brake_boss_d         = 17.0;   // friction boss on the upright inner face (trunnion face is 36 x 27)
brake_boss_h         = 3.0;
pivot_bolt_d         = 8.5;    // M8 clearance
m8_nut_af            = 13.0;
m8_nut_t             = 6.5;
m8_head_af           = 13.0;
m8_head_h            = 5.3;
nut_slot_clear       = 0.25;   // per side
nut_slot_depth0      = 7.0;    // nut slot starts this far in from the trunnion outer face
trunnion_nut_trap    = true;   // false = plain blind pivot hole (original v2 behaviour)
knob_d               = 46.0;
knob_h               = 16.0;
knob_lobes           = 6;
tie_u                = 100.0;  // ties at Y = +-tie_u (outside the post slot)
tie_w                = 22.0;   // tie width (Y)
tie_h                = 15.0;   // tie height (Z), rests on the table (was 30; Dec 16 time cut)
tie_dt_neck          = 10.0;   // tie-end dovetail (top view), 45 deg flanks
tie_dt_depth         = 5.0;
tie_dt_clear         = 0.20;   // per side, dovetail channel vs tie end
tie_center_gap       = 0.30;   // gap between the two half ties at x = 0
tie_key_len          = 40.0;
tie_key_wing         = 14.0;
tie_key_neck         = 7.0;
tie_key_clear        = 0.20;
// stability inputs (grams) -- change to your real numbers
mass_lens_g          = 235;    // 300 mm PMMA Fresnel, ~2.8 mm thick (assumed)
mass_rail_g          = 205;    // 2020 extrusion ~0.5 kg/m x 410 mm
mass_target_g        = 50;     // whatever sits in the collar at the focus
infill_factor        = 0.6;    // printed mass ~= solid volume x 1.27 g/cm3 x this

// -------------------- LENS COVER (sun cover; lens not in use) --------------------
// One printed disc that plugs into the front ring's opening. Light PETG: it blocks and scatters the sun so the lens
// cannot form a hot spot; dark colours heat up in front of the lens (see docs/PRINT_SETTINGS_AND_LIMITS.md).
cover_t              = 1.2;    // disc thickness (6 layers at 0.20 mm, all solid). Owner, Dec 17: the cover is there to stop the lens
                                // burning things when not in use, so it must block light: do not thin it (opaque light PETG only)
cover_overlap        = 5.0;    // disc reaches this far past the opening onto the front face
cover_plug_h         = 4.0;    // plug ring depth into the opening (opening is base_thick deep, lens sits behind it)
cover_plug_w         = 1.6;    // plug ring wall (flexes in the print plane)
cover_clear          = 0.40;   // radial clearance, plug ring vs opening
cover_bump_h         = 0.50;   // friction ribs on the plug ring: 0.10 mm radial interference
cover_n_bumps        = 6;
cover_tab_angle      = 45;     // first latch centre, between the brackets at 0 / 90 / 180 / 270 deg (second latch at +180)
// Positive latch (Dec 17): two snap arms outside the bezel OD hook over the back face of the front ring's skirt, so the
// cover cannot fall or blow off. Each arm is an arc in the print plane (XY), extruded along Z, flexing radially outward
// in the print plane (AGENTS.md rule 4). Release: pull both finger ears outward ~1 mm and lift. No hole in the disc.
cover_latch_n        = 2;      // diametrically opposite; with the disc flat on the front face the cover cannot rock off.
                                // 0 = the Dec 17 friction-only cover with a pull tab (kept so verify/studio_slices.txt can rebuild what was sliced)
cover_tab_len        = 14.0;   // (cover_latch_n = 0 only) pull tab reaches this far beyond the bezel OD
cover_tab_w          = 30.0;   // (cover_latch_n = 0 only)
cover_latch_gap      = 0.40;   // radial clearance, arm inner face vs bezel OD
cover_latch_t        = 2.5;    // arm thickness (radial, the bending direction; 6 lines at 0.42 mm)
cover_latch_len      = 40.0;   // free arm length along the arc (root face to tip)
cover_latch_root     = 10.0;   // root column length along the arc
cover_latch_root_t   = 5.0;    // root column thickness (radial)
cover_latch_hook     = 1.0;    // nose reaches this far inside the bezel OD, over the skirt back face (1.8 mm wide)
cover_latch_play     = 0.30;   // axial play, nose underside vs skirt back face (positive control: -0.5)
cover_latch_nose_flat= 0.6;    // flat part of the nose; above it a 45 deg lead-in up to the arm
cover_latch_nose_w   = 12.0;   // nose length along the arc, at the arm tip
cover_latch_ear      = 8.0;    // finger ear: sticks out radially from the arm tip ...
cover_latch_ear_w    = 6.0;    // ... this long along the arc ...
cover_latch_ear_h    = 10.0;   // ... and this tall from the bed
cover_pad_len        = 60.0;   // disc extension under each latch, along the arc (stiffens the root)
cover_pad_slot       = 0.60;   // pad stops this far inside the bezel OD where the free arm runs outside it
// REAR COVER (owner, Dec 18: cover BOTH lens faces against finger oil, fit the rings as already printed, carry as one unit).
// No new part: a second lens_cover, turned over, fits the back. The rear bore has the same radius as the front opening
// (R_clear) and the same depth (base_thick), and the cover's thickness + the bezel's (cover_t + asm_total_thick) is the same
// distance from either outer face to the opposite face of the bezel, so its latch noses hook over the FRONT face's outer band.
// Turned over about the 0-180 axis its latches land at 315 / 135 deg, the two bracket gaps the front cover leaves free,
// so the two covers close round the bezel like a clamshell with 4 latches at 45 / 135 / 225 / 315. The brackets can stay on;
// its disc passes inside the bracket flanges (R_f_in) and the dovetail rails. Asserts and echo: "REAR COVER" below.

fn_ring = 180;
fn_hole = 32;

// =============================================================================
// DERIVED GEOMETRY
// =============================================================================
mode_A = (fastener_mode == "toolless_twist_lock");
mode_B = (fastener_mode == "minimal_screw_hybrid");

R_lens         = lens_od / 2;
R_pocket       = R_lens + radial_clearance;
R_contact_in   = R_lens - rim_contact_width;
R_clear        = R_contact_in - relief_zone_width;
R_outer        = R_pocket + flange_width;
R_skirt_in     = R_outer - skirt_wall;
R_rear_out     = R_skirt_in - fit_clearance;

pocket_depth   = lens_edge_thick + axial_clearance;
front_contact_z= base_thick + relief_step_depth;
front_mate_z   = front_contact_z + pocket_depth;
rear_thick     = base_thick + relief_step_depth;
asm_total_thick= front_mate_z + rear_thick;
skirt_lead     = 1.0;

rear_seam_offset = 180 / num_segments;

head_flare     = (head_w - neck_w) / 2;
slot_w         = neck_w + 2 * snap_clearance;
chamber_w      = head_w + 2 * snap_clearance;
R_pin          = R_pocket + lug_wall_in + chamber_w / 2;
function deg_per_mm(r) = 180 / (PI * r);
e_in_deg       = (lug_len / 2 + snap_clearance + entry_slop) * deg_per_mm(R_pin);
e_end_deg      = (lug_len / 2 + 0.3) * deg_per_mm(R_pin);

// bracket / rail
R_rc           = R_pin;                       // rail centre radius
R_leg_in       = R_outer + fit_clearance;
R_f_in         = R_pocket + 0.4;
flange_z0      = asm_total_thick + bracket_gap;
bracket_z_top  = asm_total_thick + bracket_flange_t;
bracket_angles = [0, 90, 180, 270];           // trunnion, rail, trunnion, tripod
ear_x0         = bracket_width / 2;           // ear spans ear_x0 .. ear_x0+ear_w (trailing side)

rail_core_size = (focal_rail_type == "2020") ? rail_2020_clear : (focal_rod_d + 0.3);
rail_box_size  = rail_core_size + 2 * rail_wall;
R_rail         = R_outer + rail_wall + rail_core_size / 2;

cone_half_angle  = atan2(R_lens, focal_length);
z_lens_bot       = front_contact_z + axial_clearance / 2;
z_lens_top       = z_lens_bot + lens_edge_thick;
z_focus          = z_lens_top + focal_length;
pin_top_z        = front_mate_z + ledge_t + lug_axial_play + head_flare + head_h;
ceiling_z        = front_mate_z + ledge_t + chamber_h;

assert(num_segments == 2, "v2 lock geometry is designed for num_segments = 2");
assert(R_contact_in - relief_step_depth > R_clear, "relief chamfer wider than relief zone");
assert(ceiling_z > pin_top_z + 0.3, "lug head would touch tunnel ceiling");
assert(ledge_t + chamber_h < rear_thick - 1.2, "rear roof over tunnel too thin");
assert(abs(front_mate_z - front_contact_z - pocket_depth) < 1e-6, "pocket depth mismatch");
assert(pocket_depth > lens_edge_thick, "lens would be pinched: pocket_depth <= lens_edge_thick");
assert(R_rear_out - (R_pin + chamber_w / 2) >= 1.5, "outer wall over tunnel < 1.5 mm");

echo("=== FRESNEL BEZEL v2 SUMMARY ===");
echo(str("Mode: ", fastener_mode));
echo(str("Bezel OD ", 2 * R_outer, " | rear ring OD ", 2 * R_rear_out, " | clear aperture ", 2 * R_clear));
echo(str("Pocket ID ", 2 * R_pocket, " | pocket depth ", pocket_depth, " (lens ", lens_edge_thick, ", play ", axial_clearance, ")"));
echo(str("Assembled thickness ", asm_total_thick, " | cone half-angle ", round(cone_half_angle * 100) / 100));
echo(str("Lug head top z ", pin_top_z, " vs tunnel ceiling ", ceiling_z, " (margin ", ceiling_z - pin_top_z, ")"));
echo(str("R_pin ", R_pin, " | rail centre R_rail ", R_rail, " | nearest rail face to cone edge ", R_rail - rail_core_size / 2 - R_lens, " mm"));

// =============================================================================
// HELPERS
// =============================================================================
module arc_ex(a0, a1) {            // revolve a 2D (r,z) profile from angle a0 to a1
    rotate([0, 0, a0]) rotate_extrude(angle = a1 - a0, $fn = fn_ring) children();
}

module bridged_pocket_hole(hole_d, pocket_d, pdepth, total_h, is_hex = false, hex_rot = 0) {
    translate([0, 0, -0.05])
        if (is_hex) rotate([0, 0, hex_rot]) cylinder(d = pocket_d / cos(30), h = pdepth + 0.05, $fn = 6);
        else cylinder(d = pocket_d, h = pdepth + 0.05, $fn = fn_hole);
    if (add_print_bridges) {
        intersection() {
            translate([0, 0, pdepth - 0.01])
                if (is_hex) rotate([0, 0, hex_rot]) cylinder(d = pocket_d / cos(30), h = bridge_layer_h + 0.02, $fn = 6);
                else cylinder(d = pocket_d, h = bridge_layer_h + 0.02, $fn = fn_hole);
            translate([0, 0, pdepth - 0.02]) linear_extrude(height = bridge_layer_h + 0.04)
                rotate([0, 0, hex_rot]) square([pocket_d * 1.5, hole_d], center = true);
        }
        translate([0, 0, pdepth + bridge_layer_h - 0.01]) linear_extrude(height = bridge_layer_h + 0.02)
            rotate([0, 0, hex_rot]) square([hole_d, hole_d], center = true);
        translate([0, 0, pdepth + 2 * bridge_layer_h - 0.01])
            cylinder(d = hole_d, h = total_h - pdepth - 2 * bridge_layer_h + 0.15, $fn = fn_hole);
    } else {
        translate([0, 0, pdepth - 0.01]) cylinder(d = hole_d, h = total_h - pdepth + 0.15, $fn = fn_hole);
    }
}

// horizontal hole along local +Y (bores in from y=0 plane going -Y), teardrop top (no sag)
module teardrop_hole_y(d, depth) {
    rotate([90, 0, 0]) union() {
        cylinder(d = d, h = depth, $fn = fn_hole);
        rotate([0, 0, 45]) translate([0, 0, 0]) cube([d / 2 / sqrt(2) * sqrt(2) * 0.7071 * 1.4142, d / 2 / sqrt(2) * sqrt(2) * 0.7071 * 1.4142, depth]);
    }
}

// ---- segment masks -----------------------------------------------------------
module seg_mask(idx, start_ang, gap = seam_gap) {
    seg_ang = 360 / num_segments;
    a0 = start_ang + idx * seg_ang;
    a1 = a0 + seg_ang;
    steps = 90;
    pts = [for (i = [0 : steps]) let(a = a0 + (a1 - a0) * i / steps) [(R_outer + 12) * cos(a), (R_outer + 12) * sin(a)]];
    translate([0, 0, -10]) linear_extrude(height = 80)
        difference() {
            polygon(pts);
            rotate([0, 0, a0]) translate([0, -gap / 2]) square([R_outer + 20, gap]);
            rotate([0, 0, a1]) translate([0, -gap / 2]) square([R_outer + 20, gap]);
        }
}

// =============================================================================
// FRONT RING
// =============================================================================
module front_profile() {
    polygon([
        [R_clear, 0], [R_outer, 0], [R_outer, asm_total_thick],
        [R_skirt_in + skirt_lead, asm_total_thick], [R_skirt_in, asm_total_thick - skirt_lead],
        [R_skirt_in, front_mate_z], [R_pocket, front_mate_z], [R_pocket, front_contact_z],
        [R_contact_in, front_contact_z], [R_contact_in, base_thick], [R_clear, base_thick]
    ]);
}

module lug_pin() {          // local: x radial, y tangential, z up from mating face
    h_neck = ledge_t + lug_axial_play;
    translate([0, 0, -0.2]) translate([-neck_w / 2, -lug_len / 2, 0]) cube([neck_w, lug_len, h_neck + 0.2 + 0.01]);
    hull() {
        translate([-neck_w / 2, -lug_len / 2, h_neck]) cube([neck_w, lug_len, 0.01]);
        translate([-head_w / 2, -lug_len / 2, h_neck + head_flare]) cube([head_w, lug_len, 0.01]);
    }
    translate([-head_w / 2, -lug_len / 2, h_neck + head_flare]) cube([head_w, lug_len, head_h]);
}

// ---- bump / notch primitives (local: x = radial outward*dir, y = tangential) ----
module bump_plan(h, wtop, dir) {
    wb = wtop + 2 * h;
    polygon([[-0.5 * dir, -wb / 2], [h * dir, -wtop / 2], [h * dir, wtop / 2], [-0.5 * dir, wb / 2]]);
}
module bump_solid(h, wtop, z0, z1, dir = 1) {
    hull() {
        translate([0, 0, z0 + h]) linear_extrude(z1 - z0 - h) bump_plan(h, wtop, dir);
        translate([0, 0, z0]) linear_extrude(0.01) polygon([[-0.5 * dir, -(wtop / 2 + h)], [0.01 * dir, -(wtop / 2 + h)], [0.01 * dir, (wtop / 2 + h)], [-0.5 * dir, (wtop / 2 + h)]]);
    }
}
module notch_cut(depth, wbot, z0, z1, dir = 1) {
    translate([0, 0, z0]) linear_extrude(z1 - z0)
        polygon([[-0.4 * dir, -(wbot / 2 + depth + 0.4)], [depth * dir, -wbot / 2], [depth * dir, wbot / 2], [-0.4 * dir, (wbot / 2 + depth + 0.4)]]);
}

// detent geometry shared by rear (bumps) and front (notches)
det_bump_off_mm = arm_len / 2 - 5.5;                       // bump sits near arm tip
function det_arm_angle(j)  = lug_phase + e_end_deg + det_phase + j * 360 / n_detents;
function det_bump_angle(j) = det_arm_angle(j) - det_bump_off_mm * deg_per_mm(R_rear_out);
notch_depth = bump_h + (R_rear_out + 0.0 - R_skirt_in) + 0.15;   // bump tip must sit inside

// Mode B groove: continuous annular groove in skirt
groove_depth = hook_h + 0.15;
module skirt_groove() {
    z0 = hook_z0 - 0.3;
    z1 = hook_z1 + lug_axial_play;
    rotate_extrude($fn = fn_ring)
        polygon([[R_skirt_in - 0.01, z0], [R_skirt_in + groove_depth, z0],
                 [R_skirt_in + groove_depth, z1 + groove_depth * tan(hook_retain_slope)],
                 [R_skirt_in - 0.01, z1]]);
}

// ---- bracket retention geometry in the front OD (Mode A) ---------------------
ret_x_off = ear_x0 + ear_w - leg_arm_len / 2 - 3;           // arm centre (tangential, trailing)
ret_bump_x = ret_x_off - leg_arm_len / 2 + 5.5;             // bump near arm tip? tip toward -x? see bracket()
function ret_notch_angle(a) = a - (ret_bump_x) * deg_per_mm(R_leg_in);

module front_ring_full() {
    difference() {
        union() {
            rotate_extrude($fn = fn_ring) front_profile();
            if (mode_A)
                for (k = [0 : n_lugs - 1])
                    rotate([0, 0, lug_phase + k * 360 / n_lugs])
                        translate([R_pin, 0, front_mate_z - 0.01]) lug_pin();
        }
        if (mode_A) {
            for (j = [0 : n_detents - 1])
                rotate([0, 0, det_bump_angle(j)]) translate([R_skirt_in, 0, 0])
                    notch_cut(notch_depth, bump_w + 2 * snap_clearance, bump_z0 - 0.3, bump_z1 + 0.5, 1);
        }
        if (mode_B) {
            skirt_groove();
            for (a = [0, 180]) key_pocket_at(a, front_mate_z - 7.5, 7.6);
        }
        // bracket retention notches in front OD (Mode A)
        if (mode_A)
            for (a = bracket_angles)
                rotate([0, 0, ret_notch_angle(a)]) translate([R_outer, 0, 0])
                    notch_cut(bump_h + 0.15, bump_w + 2 * snap_clearance, ret_bump_z0 - 0.3, ret_bump_z1 + 0.3, -1);
    }
}

// bowtie key (Mode B) ---------------------------------------------------------
module bowtie_2d(clear = 0) {
    L = key_len / 2 + clear; W = key_wing / 2 + clear; N = key_neck / 2 + clear; NL = key_neck_len / 2;
    polygon([[-L, -W], [-L, W], [-NL, N], [NL, N], [L, W], [L, -W], [NL, -N], [-NL, -N]]);
}
module key_pocket_at(a, z0, h) {        // pocket straddling the seam at global angle a, centred on R_pin
    rotate([0, 0, a]) translate([R_pin, 0, z0]) rotate([0, 0, 90]) linear_extrude(h) bowtie_2d(key_clear);
}

// =============================================================================
// REAR RING
// =============================================================================
module rear_profile() {
    polygon([
        [R_clear, asm_total_thick], [R_rear_out, asm_total_thick], [R_rear_out, front_mate_z],
        [R_contact_in, front_mate_z], [R_contact_in - relief_step_depth, front_mate_z + relief_step_depth],
        [R_clear, front_mate_z + relief_step_depth]
    ]);
}

// dovetail rail (male) on the back face, tapered: narrow at -angle end, wide at +angle end
module rail_profile2d(tw) {
    bw = tw - 2 * rail_h;
    polygon([[R_rc - bw / 2, asm_total_thick - 0.02], [R_rc + bw / 2, asm_total_thick - 0.02],
             [R_rc + tw / 2, asm_total_thick + rail_h], [R_rc - tw / 2, asm_total_thick + rail_h]]);
}
module rail_arc(a_c) {
    span = rail_len * deg_per_mm(R_rc);
    a0 = a_c - span / 2;
    n = ceil(span / 1.5);
    for (i = [0 : n - 1]) {
        u1 = (i + 1) / n;
        arc_ex(a0 + span * i / n, a0 + span * u1 + 0.02) rail_profile2d(rail_top_w + dovetail_taper * u1);
    }
}

// Mode A tunnel (T-slot) for lug k
module tunnel_cut(p) {
    a0 = p - twist_angle - e_in_deg;
    a1 = p + e_end_deg;
    s = slot_w / 2; w = chamber_w / 2; fl = (chamber_w - slot_w) / 2;
    z0 = front_mate_z;
    arc_ex(a0, a1)
        polygon([[R_pin - s, z0 - 0.05], [R_pin + s, z0 - 0.05], [R_pin + s, z0 + ledge_t],
                 [R_pin + w, z0 + ledge_t + fl], [R_pin + w, z0 + ledge_t + chamber_h - ceil_chamfer],
                 [R_pin + w - ceil_chamfer, z0 + ledge_t + chamber_h],
                 [R_pin - w + ceil_chamfer, z0 + ledge_t + chamber_h],
                 [R_pin - w, z0 + ledge_t + chamber_h - ceil_chamfer], [R_pin - w, z0 + ledge_t + fl],
                 [R_pin - s, z0 + ledge_t]]);
    // keyhole entry window: vertical prism through the ledge
    rotate([0, 0, p - twist_angle]) translate([R_pin, 0, z0 - 0.05])
        translate([-chamber_w / 2, -(lug_len / 2 + snap_clearance + entry_slop), 0])
            cube([chamber_w, lug_len + 2 * (snap_clearance + entry_slop), ledge_t + fl + 0.05]);
}

// flexure arm slits (in-plane XY).  Arm centred at polar angle ac, tip toward -angle.
module arm_slits(ac, len, r_out, t, z0, z1) {
    r_in = r_out - t;
    half = len / 2 * deg_per_mm(r_out);
    sa = slit_w * deg_per_mm(r_out);
    arc_ex(ac - half - sa, ac + half)
        polygon([[r_in - slit_w, z0], [r_in, z0], [r_in, z1], [r_in - slit_w, z1]]);
    arc_ex(ac - half - sa, ac - half)
        polygon([[r_in - slit_w, z0], [r_out + 0.6, z0], [r_out + 0.6, z1], [r_in - slit_w, z1]]);
    rotate([0, 0, ac + half]) translate([r_in - slit_w / 2, 0, z0]) cylinder(d = slit_w * 2.2, h = z1 - z0, $fn = 24);
}

module hook_solid() {       // Mode B tooth on arm outer face (profile in r,z, revolved over hook_w)
    span = hook_w * deg_per_mm(R_rear_out);
    ex = hook_h * tan(hook_retain_slope);
    arc_ex(-span / 2, span / 2)
        polygon([[R_rear_out - 0.5, hook_z0], [R_rear_out, hook_z0], [R_rear_out + hook_h, hook_z0 + hook_h],
                 [R_rear_out + hook_h, hook_z1 - ex], [R_rear_out, hook_z1], [R_rear_out - 0.5, hook_z1]]);
}

function ear_angle(a) = a - asin(x_pin / R_pin);   // global angle of safety pin / bolt
module rear_ring_full() {
    union() {
        difference() {
            union() {
                rotate_extrude($fn = fn_ring) rear_profile();
                for (a = bracket_angles) rail_arc(a);
            }
            if (mode_A) {
                for (k = [0 : n_lugs - 1]) tunnel_cut(lug_phase + k * 360 / n_lugs);
                for (j = [0 : n_detents - 1])
                    arm_slits(det_arm_angle(j), arm_len, R_rear_out, arm_t, front_mate_z - 0.1, asm_total_thick + 0.1);
            }
            if (mode_B) {
                for (k = [0 : n_clips - 1])
                    arm_slits(clip_phase + k * 360 / n_clips, arm_len, R_rear_out, arm_t, front_mate_z - 0.1, asm_total_thick + 0.1);
                for (a = [90, 270]) key_pocket_at(a, front_mate_z - 0.05, 5.0);
                // captive M3 nut pocket on the mating face (nut is pressed in BEFORE the rings are
                // joined; the front ring then closes the pocket).  Bolt enters later from the top.
                for (a = bracket_angles)
                    rotate([0, 0, ear_angle(a)]) translate([R_pin, 0, front_mate_z])
                        bridged_pocket_hole(m3_hole_d, m3_nut_af + 0.2, m3_nut_depth, rear_thick, true, 30);
            }
            if (mode_A)       // blind seat for the optional printed safety pin
                for (a = bracket_angles)
                    rotate([0, 0, ear_angle(a)]) translate([R_pin, 0, asm_total_thick - pin_hole_depth])
                        cylinder(d = pin_d + 2 * pin_clear + 0.2, h = pin_hole_depth + 0.1, $fn = 24);
        }
        if (mode_A)
            for (j = [0 : n_detents - 1])
                rotate([0, 0, det_bump_angle(j)]) translate([R_rear_out, 0, 0]) bump_solid(bump_h, bump_w, bump_z0, bump_z1, 1);
        if (mode_B)
            for (k = [0 : n_clips - 1])
                rotate([0, 0, clip_phase + k * 360 / n_clips - (arm_len / 2 - 6) * deg_per_mm(R_rear_out)]) hook_solid();
    }
}

module front_segment(i = 0) { intersection() { front_ring_full(); seg_mask(i, 0); } }
module rear_segment(i = 0)  { intersection() { rear_ring_full();  seg_mask(i, rear_seam_offset); } }

// =============================================================================
// BRACKETS  (local frame: bracket centre on +Y; sliding direction = +angle = -X)
// =============================================================================
// Tapered dovetail slot (female), revolved about the lens axis.  The bracket is drawn
// onto the rail by rotating it +angle about the lens axis; the slot is blind at its
// trailing (-angle) end (hard stop = repeatable pin-hole alignment) and open at the
// leading end.  Slot width follows the rail taper (same rate), so the fit tightens
// uniformly with insertion depth -> self-wedging.  dovetail_clearance = total
// horizontal clearance at the fully seated position.
slot_stop_gap = 0.3;       // mm between rail end and blind end when seated
slot_open_ext = 40.0;      // mm of open run-in beyond the rail's leading end
module dovetail_slot() {
    k   = dovetail_taper / rail_len;                 // width growth per mm
    mm  = 1.5;                                       // slice length
    s0  = -rail_len / 2 - slot_stop_gap;
    n   = ceil((rail_len / 2 - s0 + slot_open_ext) / mm);
    zb  = asm_total_thick;
    for (i = [0 : n - 1]) {
        se  = s0 + (i + 1) * mm;                     // slice end position from rail centre (mm)
        tw  = rail_top_w + dovetail_taper * (se + rail_len / 2) / rail_len + dovetail_clearance;
        h   = tw / 2;
        pts = [[R_rc - (h - rail_h - 0.5), zb - 0.5], [R_rc + (h - rail_h - 0.5), zb - 0.5],
               [R_rc + h, zb + rail_h], [R_rc + h + 0.35, zb + rail_h + 0.35],
               [R_rc - h - 0.35, zb + rail_h + 0.35], [R_rc - h, zb + rail_h]];
        arc_ex(90 + (s0 + i * mm) * deg_per_mm(R_rc), 90 + se * deg_per_mm(R_rc) + 0.02) polygon(pts);
    }
}

// generic bracket blank:  plan2d = 2D footprint in local XY (x tangential, y radial)
module bracket_blank() {   // child(0) = 2D footprint
    difference() {
        linear_extrude(bracket_z_top) children(0);
        // cradle around bezel OD (below flange)
        translate([0, 0, -1]) cylinder(r = R_leg_in, h = flange_z0 + 1, $fn = fn_ring);
        // keep lens pocket / light path clear above flange underside
        translate([0, 0, flange_z0 - 0.01]) cylinder(r = R_f_in, h = bracket_z_top, $fn = fn_ring);
        dovetail_slot();
        // safety-pin hole + (Mode B) M3 bolt hole in the ear
        translate([0, 0, 0]) ear_holes();
        if (mode_A) ret_arm_cut();
    }
    if (mode_A) ret_bump();
}

// retention flexure arm in the leg (Mode A).  tip toward -x ... see ret_x_off
module ret_arm_cut() {
    ac = 90 - ret_x_off * deg_per_mm(R_leg_in + leg_arm_t);
    arm_slits_in(ac);
}
module arm_slits_in(ac) {             // arm hangs off the INNER (cradle) face of the leg
    r_in = R_leg_in + leg_arm_t;      // inner boundary of slit
    half = leg_arm_len / 2 * deg_per_mm(r_in);
    sa = slit_w * deg_per_mm(r_in);
    z0 = -0.5; z1 = bracket_z_top + 0.5;
    // tip toward +x (= -angle).  slit behind arm, tip slit, root relief hole at -x end
    arc_ex(ac - half, ac + half + sa) polygon([[r_in, z0], [r_in + slit_w, z0], [r_in + slit_w, z1], [r_in, z1]]);
    arc_ex(ac + half, ac + half + sa) polygon([[R_leg_in - 0.6, z0], [r_in + slit_w, z0], [r_in + slit_w, z1], [R_leg_in - 0.6, z1]]);
    rotate([0, 0, ac - half]) translate([r_in + slit_w / 2, 0, z0]) cylinder(d = slit_w * 2.2, h = z1 - z0, $fn = 24);
}
module ret_bump() {
    ac = 90 - ret_x_off * deg_per_mm(R_leg_in + leg_arm_t);
    half = leg_arm_len / 2 * deg_per_mm(R_leg_in + leg_arm_t);
    ab = ac + half - 5.5 * deg_per_mm(R_leg_in);
    intersection() {
        rotate([0, 0, ab]) translate([R_leg_in, 0, 0]) bump_solid(bump_h, bump_w, ret_bump_z0, ret_bump_z1, -1);
        // keep only the part belonging to the arm
        translate([0, 0, 0]) cylinder(r = R_leg_in + leg_arm_t + 0.01, h = bracket_z_top, $fn = fn_ring);
    }
}

module ear_holes() {            // trailing ear = +x side (bracket slides toward -x = +angle)
    yp = sqrt(R_pin * R_pin - x_pin * x_pin);
    translate([x_pin, yp, 0]) {
        if (mode_A)   // safety-pin through-hole
            translate([0, 0, asm_total_thick - 1]) cylinder(d = pin_d + 2 * pin_clear + 0.2, h = bracket_z_top, $fn = 24);
        if (mode_B)   // M3 bolt from the top: head in a flush counterbore (prints on the bed -> bridged roof)
            translate([0, 0, bracket_z_top]) mirror([0, 0, 1])
                bridged_pocket_hole(m3_hole_d, m3_cbore_d, m3_cbore_depth, bracket_z_top - (asm_total_thick - 1));
    }
}

// plan shapes ------------------------------------------------------------------
module plan_block(outer_y) {
    translate([-bracket_width / 2, 0]) square([bracket_width + ear_w, outer_y]);
}
module plan_trunnion(outer_y, flare_y, pw = 36) {
    hull() {
        translate([-pw / 2, outer_y - 0.5]) square([pw, 0.5]);
        translate([-bracket_width / 2, 0]) square([bracket_width + ear_w, flare_y]);
    }
}

module tripod_boss_local() {
    outer_y = R_outer + 18.0;
    difference() {
        bracket_blank() plan_block(outer_y);
        translate([0, outer_y + 0.1, asm_total_thick / 2]) teardrop_hole_y(insert_q20_d, insert_q20_depth + 0.1);
        for (sx = [-20, 20]) translate([sx, outer_y + 0.1, asm_total_thick / 2]) teardrop_hole_y(insert_m5_d, insert_m5_depth + 0.1);
    }
}

trunnion_face_r = R_outer + 25.0;      // trunnion outer face distance from the lens axis
module tilt_trunnion_local() {
    outer_y = trunnion_face_r;
    difference() {
        bracket_blank() plan_trunnion(outer_y, R_outer + 4.0);
        translate([0, outer_y + 0.1, asm_total_thick / 2]) teardrop_hole_y(trunnion_hole_d, trunnion_hole_depth + 0.1);
        // captive M8 nut for the stand pivot bolt: slot opens on the front (z = 0) face,
        // flats across x, the nut drops in corner-first and self-centres on the bore
        if (trunnion_nut_trap)
            translate([-(m8_nut_af / 2 + nut_slot_clear), outer_y - nut_slot_depth0 - m8_nut_t - 2 * nut_slot_clear, -1])
                cube([m8_nut_af + 2 * nut_slot_clear, m8_nut_t + 2 * nut_slot_clear,
                      1 + asm_total_thick / 2 + m8_nut_af / sqrt(3) + 0.02]);
    }
}

// 2020 / rod socket (vertical)
module focal_rail_socket_cutout(z0, len) {
    if (focal_rail_type == "2020") {
        translate([0, 0, z0]) {
            translate([-rail_2020_clear / 2, -rail_2020_clear / 2, 0]) cube([rail_2020_clear, rail_2020_clear, len]);
            for (sx = [-1, 1], sy = [-1, 1])
                translate([sx * (rail_2020_clear / 2 - 0.2), sy * (rail_2020_clear / 2 - 0.2), 0]) cylinder(d = 2.4, h = len, $fn = 16);
        }
    } else translate([0, 0, z0]) cylinder(d = rail_core_size, h = len, $fn = 48);
}
// clamp on +X side of the socket : printable wedge pocket or M5 insert
// ramp = true: the closed end of the wedge pocket is a one-sided ramp, not a flat roof.  In the bracket's print orientation that
// end is the pocket's ceiling; a flat 5.2 x 14.4 mm roof hung off one wall beside the open socket (Bambu Studio: "floating
// cantilever").  The ramp is deepest at the socket face (x = 0, the original roof height) and wedge_pocket_w * ramp_slope
// shallower at the far wall, so each layer grows outward from the wall at <= 45 deg (ramp_slope >= 1).  The wedge (26 mm) never
// reaches it: the pocket is still > 30 mm long.
module rail_clamp_cut(z_top, z_bot, ramp = false) {
    if (rail_clamp_mode == "wedge") {
        x0 = rail_core_size / 2 - 0.01; y0 = -wedge_width / 2 - 0.2; yl = wedge_width + 0.4; L = z_top - z_bot + 0.5;
        if (ramp)
            translate([x0, y0 + yl, z_bot]) rotate([90, 0, 0]) linear_extrude(yl)
                polygon([[0, 0], [wedge_pocket_w, wedge_pocket_w * ramp_slope], [wedge_pocket_w, L], [0, L]]);
        else
            translate([x0, y0, z_bot]) cube([wedge_pocket_w, yl, L]);
    } else
        for (dz = [10, z_top - z_bot - 10])
            translate([rail_core_size / 2 - 0.5, 0, z_bot + dz]) rotate([0, 90, 0]) cylinder(d = insert_m5_d, h = rail_wall + 1, $fn = fn_hole);
}

// The socket tower stands BESIDE the bezel OD, from the flange top DOWN past the
// front face (the 2020 extrusion simply starts ~9 mm ahead of the lens plane; it is
// outside the lens acceptance cone so it casts no shadow).  Printed flipped, the tower
// is a plain vertical prism rising from the bed -> no overhang, no supports.
box_x_extra     = 3.0;                       // extra wall on the wedge-pocket side (+x)
rail_box_bot_z  = bracket_z_top - rail_socket_len;
module focal_rail_bracket_local() {
    difference() {
        union() {
            bracket_blank_core();
            difference() {
                translate([-rail_box_size / 2, R_leg_in - 1.5, rail_box_bot_z])
                    cube([rail_box_size + box_x_extra, R_rail + rail_box_size / 2 - (R_leg_in - 1.5), rail_socket_len]);
                translate([0, 0, rail_box_bot_z - 1]) cylinder(r = R_leg_in, h = flange_z0 - rail_box_bot_z + 1, $fn = fn_ring);
            }
        }
        translate([0, R_rail, 0]) {
            focal_rail_socket_cutout(rail_box_bot_z - 0.2, rail_socket_len + 0.4);
            rail_clamp_cut(bracket_z_top + 0.1, rail_box_bot_z + 2, ramp = true);
        }
    }
}
module bracket_blank_core() { bracket_blank() plan_block(R_outer + 8); }

// =============================================================================
// FOCAL TARGET COLLAR + PRINTED WEDGE + SAFETY PIN + BOWTIE KEY
// =============================================================================
module focal_target_collar(h = 24.0) {
    difference() {
        union() {
            translate([-rail_box_size / 2, -rail_box_size / 2, 0]) cube([rail_box_size, rail_box_size, h]);
            translate([-rail_box_size / 2, -rail_box_size / 2 - 8.0, 0]) cube([rail_box_size, 8.1, h]);
        }
        focal_rail_socket_cutout(-0.2, h + 0.4);
        rail_clamp_cut(h + 0.1, 1.5);
        translate([0, -rail_box_size / 2 - 8.1, h / 2]) rotate([-90, 0, 0]) cylinder(d = insert_m5_d, h = 10.0, $fn = fn_hole);
    }
}

module rail_wedge() {           // profile in XY (thin tip at -y), extruded flat
    linear_extrude(wedge_width)
        polygon([[0, 0], [wedge_thin, 0], [wedge_thick, wedge_len], [0, wedge_len]]);
}

module safety_pin() {           // T-pin lying flat; stem length crosses flange + into rear ring
    stem = bracket_flange_t - bracket_gap + pin_hole_depth - 0.6;
    translate([0, 0, 0]) {
        linear_extrude(pin_d) union() {
            translate([0, -pin_d / 2]) square([stem, pin_d]);
            translate([-2.2, -pin_d]) square([2.4, 2 * pin_d]);
        }
    }
}

module bowtie_key() { linear_extrude(7.2) bowtie_2d(0); }

// =============================================================================
// PRINT PLACEMENT
// =============================================================================
// segment i printed "arc up", flat on the bed
module seg_up(i, start_ang) { rotate([0, 0, 90 - (start_ang + i * 360 / num_segments + 180 / num_segments)]) children(); }

module front_print(i) { seg_up(i, 0) front_segment(i); }
module rear_print(i)  { translate([0, 0, -front_mate_z]) seg_up(i, rear_seam_offset) rear_segment(i); }

module pair_place(pair_i) {      // first half at origin, second nested in its cavity
    rotate([0, 0, pair_rot]) {
        if (pair_i == 0) children();
        else translate([pair_s, -pair_d, 0]) children();
    }
}

// bracket in print orientation: flange outer face on the bed, leg rising
module bracket_print(kind) {
    translate([0, 0, bracket_z_top]) rotate([180, 0, 0]) translate([0, -(R_outer + 12), 0]) {
        if (kind == "tripod") tripod_boss_local();
        else if (kind == "trunnion") tilt_trunnion_local();
        else focal_rail_bracket_local();
    }
}

// ---- packed small-part placements: [part, rotation deg, tx, ty] (found by raster nesting
//      search, >= 2 mm between any two parts; tuned for the default 300 mm lens dimensions)
plate2_parts = [
    ["focal_rail_bracket", 145, 109.6, 41.05],
    ["tilt_trunnion", 140, 80.37, 101.09],
    ["tilt_trunnion", 185, -17.14, 74.41],
    ["tripod_boss", 0, 87.83, -143.91],
    ["focal_target_collar", 90, 135.53, 146.29],
    ["rail_wedge", 15, 133.06, -88.41],
    ["rail_wedge", 15, 122.56, -88.91]
];
plate2_pins = [      // Mode A only (optional safety pins)
    ["safety_pin", 70, -127.6, -116.32],
    ["safety_pin", 70, -135.6, -92.32],
    ["safety_pin", 70, 109.4, -65.32],
    ["safety_pin", 70, 137.4, -102.32]
];
plate2_keys = [      // Mode B only (bowtie seam keys)
    ["bowtie_key", 90, 41.83, -129.91],
    ["bowtie_key", 0, -116.17, -145.41],
    ["bowtie_key", 90, -137.67, -118.91],
    ["bowtie_key", 0, -115.67, -133.91]
];
print_safety_pins = true;

module part_print(name) {
    if (name == "tripod_boss") bracket_print("tripod");
    else if (name == "tilt_trunnion") bracket_print("trunnion");
    else if (name == "focal_rail_bracket") bracket_print("rail");
    else if (name == "focal_target_collar") focal_target_collar();
    else if (name == "rail_wedge") rail_wedge();
    else if (name == "safety_pin") safety_pin();
    else if (name == "bowtie_key") bowtie_key();
}
module place_list(lst) { for (p = lst) translate([p[2], p[3], 0]) rotate([0, 0, p[1]]) part_print(p[0]); }

// plate offsets only re-centre the nested pair on the 330 x 320 bed (slicers re-centre anyway)
module plate_1() {            // the two FRONT half-rings, nested
    translate([1.708, -7.318, 0]) {
        pair_place(0) front_print(0);
        pair_place(1) front_print(1);
    }
}
module plate_2() {            // the two REAR half-rings, nested + every bracket and small part
    if (abs(R_outer - 165.4) > 0.01) echo("WARNING: plate layouts were packed for R_outer = 165.4; re-pack or print parts singly");
    translate([1.674, -6.090, 0]) {
        pair_place(0) rear_print(0);
        pair_place(1) rear_print(1);
        place_list(plate2_parts);
        if (mode_A && print_safety_pins) place_list(plate2_pins);
        if (mode_B) place_list(plate2_keys);
    }
}

// =============================================================================
// TABLETOP TILT STAND  (see section 6 parameters and docs/STAND.md)
// =============================================================================
stand_x_in   = trunnion_face_r + brake_boss_h;    // upright inner face (|x|)
stand_x_out  = stand_x_in + upright_t;            // upright outer face (|x|)
skid_xc      = stand_x_in + upright_t / 2;        // skid / post mid-plane (|x|)
skid_x_in    = skid_xc - skid_w / 2;              // skid inner face (|x|): the ties end here
pin_z        = (skid_floor + skid_h) / 2;         // lock pin axis height
z_pivot_ring = asm_total_thick / 2;               // pivot axis height in ring coords
rail_tip_z   = z_focus + 30;                      // end of the 2020 rail as drawn (rail_box_bot_z + 2 .. here)
function low_z(y, z, e) = stand_pivot_h + y * cos(e) - (z - z_pivot_ring) * sin(e);
stand_rail_clear   = low_z(R_rail - rail_core_size / 2, rail_tip_z, stand_tilt_max);
stand_collar_clear = low_z(R_rail - rail_box_size / 2 - 8, z_focus + 12, stand_tilt_max);
stand_ring_clear   = stand_pivot_h - (R_outer + 18) - tie_h;      // tripod boss straight down vs tie tops
upright_print_h    = stand_pivot_h + upright_top_r - skid_floor;
assert(stand_rail_clear > 5, str("rail tip hits the table at stand_tilt_max: lower the tilt or raise stand_pivot_h (", stand_rail_clear, ")"));
assert(stand_collar_clear > 5, "focal collar hits the table at stand_tilt_max");
assert(stand_ring_clear > 20, "ring / tripod boss swings into the ties");
assert(upright_print_h <= 330 - 2 * 10 && 2 * upright_foot_half <= 320 - 2 * 10, "upright does not fit the A2L bed with 10 mm margin");
assert(brake_boss_d / 2 < z_pivot_ring + 0.5, "brake boss wider than the trunnion face below the bore");
assert(tie_u - tie_dt_neck / 2 - tie_dt_depth - 5 > post_half, "tie channels cut into the post slot");
assert(tie_u + tie_w / 2 + 10 < upright_foot_half, "ties too close to the skid ends");
assert(skid_end_w >= tie_dt_depth + tie_dt_clear + 12 && skid_end_w <= skid_w, "skid ends: keep >= 12 mm behind the tie dovetail channels");
assert(skid_band_half >= post_half + 10 && skid_band_half + 5 < tie_u - tie_dt_neck / 2 - tie_dt_depth, "skid full-height band must cover the post foot and stop short of the tie channels");
assert(tie_h <= skid_end_h + 1e-6, "ties taller than the low part of the skid they stand in");
assert((skid_w - upright_t) / 2 - post_slot_clear - tie_dt_depth - tie_dt_clear > 0, "skid inner wall too thin");
assert(pin_z + (lockpin_s / 2 + lockpin_clear) * sqrt(2) < skid_h - 2 && pin_z - (lockpin_s / 2 + lockpin_clear) * sqrt(2) > skid_floor + 2, "lock pin does not fit the post band");
echo(str("STANDNUM ", stand_pivot_h, " ", z_pivot_ring, " ", R_rail, " ", z_focus, " ", stand_x_out, " ", upright_foot_half, " ",
         mass_lens_g, " ", mass_rail_g, " ", mass_target_g, " ", infill_factor, " ", brake_boss_d, " ", pivot_bolt_d));
echo(str("STAND: pivot h ", stand_pivot_h, " | upright faces |x| ", stand_x_in, "..", stand_x_out,
         " | rail tip clearance @", stand_tilt_max, " deg ", round(stand_rail_clear * 10) / 10,
         " | collar ", round(stand_collar_clear * 10) / 10, " | ring vs ties ", stand_ring_clear));

module upright_outline2d() {           // (u, v) = (world Y, world Z) for the -X post
    hull() {
        translate([-post_half, skid_floor]) square([2 * post_half, upright_foot_h - skid_floor]);
        translate([0, stand_pivot_h]) circle(r = upright_top_r, $fn = 64);
    }
}
module upright_window2d() {
    offset(r = 6, $fn = 24) offset(delta = -6)
        intersection() {
            offset(delta = -upright_wall) upright_outline2d();
            translate([-200, upright_foot_h + 12]) square([400, stand_pivot_h - upright_top_r - 40 - upright_foot_h - 12]);
        }
}
// diamond hole for the square lock pin, axis along the local X given, centred at (y, z)
module pin_hole_x(len) { rotate([45, 0, 0]) cube([len, lockpin_s + 2 * lockpin_clear, lockpin_s + 2 * lockpin_clear], center = true); }
// +X skid in world position; prints exactly like this (z = 0 on the bed).  The -X skid is the same part turned 180 deg.
module stand_skid() {
    nh = tie_dt_neck / 2 + tie_dt_clear;
    dd = tie_dt_depth + tie_dt_clear;
    difference() {
        union() {
            translate([skid_x_in, -upright_foot_half, 0]) cube([skid_end_w, 2 * upright_foot_half, skid_end_h]);   // ends: inner face kept, outer side trimmed
            translate([skid_x_in, -skid_band_half, 0]) cube([skid_w, 2 * skid_band_half, skid_h]);
        }
        // post slot, open at the top
        translate([skid_xc - upright_t / 2 - post_slot_clear, -post_half - post_slot_clear, skid_floor])
            cube([upright_t + 2 * post_slot_clear, 2 * post_half + 2 * post_slot_clear, skid_h]);
        // lock pin, through both walls
        translate([skid_xc, 0, pin_z]) pin_hole_x(skid_w + 2);
        // vertical dovetail channels for the tie ends, through the full height
        for (yc = [-tie_u, tie_u]) translate([skid_x_in, yc, -1]) linear_extrude(skid_h + 2)
            polygon([[-1, -nh], [0, -nh], [dd, -nh - dd], [dd, nh + dd], [0, nh], [-1, nh]]);
        // chamfer the top inner edge of the slot (lead-in)
        translate([skid_xc, 0, skid_h]) rotate([90, 0, 0]) linear_extrude(2 * post_half + 2, center = true)
            polygon([[-upright_t / 2 - post_slot_clear - 1, 0.01], [upright_t / 2 + post_slot_clear + 1, 0.01],
                     [upright_t / 2 + post_slot_clear, -1], [-upright_t / 2 - post_slot_clear, -1]]);
    }
}
module stand_pin() { translate([-skid_w / 2, -lockpin_s / 2, 0]) cube([skid_w, lockpin_s, lockpin_s]); }   // prints lying flat
// print orientation: outer face on the bed, inner face (boss) up.  u -> X, v -> Y.
module stand_upright_print() {
    difference() {
        union() {
            linear_extrude(upright_t) difference() { upright_outline2d(); upright_window2d(); }
            translate([0, stand_pivot_h, upright_t - 0.01]) cylinder(d = brake_boss_d, h = brake_boss_h + 0.01, $fn = 48);
        }
        translate([0, stand_pivot_h, -1]) cylinder(d = pivot_bolt_d, h = upright_t + brake_boss_h + 2, $fn = fn_hole);
        translate([0, pin_z, upright_t / 2]) rotate([0, 0, 45]) cube([lockpin_s + 2 * lockpin_clear, lockpin_s + 2 * lockpin_clear, upright_t + 2], center = true);   // lock pin (diamond)
    }
}
module bowtie_tie2d(c = 0) {
    offset(delta = c) polygon([[-tie_key_len / 2, -tie_key_wing / 2], [0, -tie_key_neck / 2], [tie_key_len / 2, -tie_key_wing / 2],
                               [tie_key_len / 2, tie_key_wing / 2], [0, tie_key_neck / 2], [-tie_key_len / 2, tie_key_wing / 2]]);
}
// +X half tie in world position (prints standing exactly like this, z = 0 on the bed).  The -X half is the same part turned 180 deg.
module stand_half_tie() {
    nh = tie_dt_neck / 2;
    linear_extrude(tie_h) difference() {
        union() {
            translate([tie_center_gap / 2, -tie_w / 2]) square([skid_x_in - 0.1 - tie_center_gap / 2, tie_w]);
            polygon([[skid_x_in - 0.5, -nh], [skid_x_in, -nh], [skid_x_in + tie_dt_depth, -nh - tie_dt_depth],
                     [skid_x_in + tie_dt_depth, nh + tie_dt_depth], [skid_x_in, nh], [skid_x_in - 0.5, nh]]);
        }
        bowtie_tie2d(tie_key_clear);
    }
}
module stand_tie_key() { linear_extrude(tie_h) bowtie_tie2d(0); }
module stand_knob() {                  // bottom face bears on the upright outer face; M8 head drops into the top
    difference() {
        hull() for (i = [0 : knob_lobes - 1]) rotate([0, 0, i * 360 / knob_lobes]) translate([knob_d / 2 - 6, 0, 0]) cylinder(r = 6, h = knob_h, $fn = 32);
        for (i = [0 : knob_lobes - 1]) rotate([0, 0, (i + 0.5) * 360 / knob_lobes]) translate([knob_d / 2 + 2.5, 0, -1]) cylinder(r = 6, h = knob_h + 2, $fn = 32);
        translate([0, 0, -1]) cylinder(d = pivot_bolt_d, h = knob_h + 2, $fn = fn_hole);
        translate([0, 0, knob_h - m8_head_h - 0.3]) cylinder(d = (m8_head_af + 0.4) / cos(30), h = m8_head_h + 1, $fn = 6);
    }
}
// ---- lens cover --------------------------------------------------------------
R_cover      = R_clear + cover_overlap;               // disc radius
R_cover_plug = R_clear - cover_clear;                 // plug ring outer radius
R_latch      = R_outer + cover_latch_gap;             // latch arm inner face
cl_span      = cover_latch_root + cover_latch_len;    // root + free arm, along the arc at R_latch
cl_H         = cover_t + asm_total_thick + cover_latch_play + cover_latch_nose_flat + cover_latch_gap + cover_latch_hook;  // arm height (print z)
cl_L         = cover_latch_len - cover_latch_nose_w / 2;   // cantilever length, root face to nose centre
cl_strain    = 1.5 * cover_latch_t * cover_latch_hook / (cl_L * cl_L);     // = printlib snap_strain(t, L, y)
cl_E         = 2000;                                  // MPa, PETG (assumed)
cl_force     = 3 * cl_E * (cl_H * pow(cover_latch_t, 3) / 12) * cover_latch_hook / pow(cl_L, 3);   // N per arm at full deflection
assert(cover_plug_h < base_thick - 0.5, "cover plug would reach the lens");
assert(cover_t >= 1.2, "lens cover is a sun block: keep it >= 1.2 mm solid (thinner light PETG lets light through)");
assert(R_cover < R_outer - 2, "cover disc must stay inside the bezel OD (the brackets sit on the OD)");
assert(2 * R_cover + 2 * 8 <= 320 - 2, "cover disc too big for the A2L bed with a 5 mm brim");
assert(cover_bump_h > cover_clear && cover_bump_h - cover_clear < 0.3, "cover ribs: want a light (0.05..0.3 mm) interference");
assert(cl_strain <= 0.025, "cover latch: snap strain over the PETG repeated limit (2.5 %)");
assert(cover_latch_hook <= skirt_wall - skirt_lead - 0.5, "cover latch nose must land on the flat skirt back face");
assert(cover_latch_gap + cover_latch_hook <= 2.0, "cover latch nose overhang > 2 mm (support-scan limit)");
assert(cover_latch_nose_w + cover_latch_t < cover_latch_len, "cover latch nose longer than the free arm");
// latches must stay clear of the bracket legs + ears (centre +- (bracket_width/2 + ear_w) at R_leg_in) at 0/90/180/270
cl_half_deg  = (cl_span / 2) * deg_per_mm(R_latch);
br_half_deg  = (bracket_width / 2 + ear_w) * deg_per_mm(R_leg_in);
assert(45 - cl_half_deg > br_half_deg + 3 && abs((cover_tab_angle % 90) - 45) < 1e-6, "cover latch would reach a bracket");
assert(cover_latch_n == 2 || cover_latch_n == 0, "cover latch layout is for 2 latches (45 / 225 deg), or 0 = old friction-only cover");
if (cover_latch_n == 0) echo("WARNING: cover_latch_n = 0 builds the old friction-only lens cover (time calibration only; not a safe sun block hold)");
echo(str("COVER: disc D ", 2 * R_cover, " x ", cover_t, " mm | plug D ", 2 * R_cover_plug, " x ", cover_plug_h,
         " | ", cover_latch_n, " latches at ", cover_tab_angle, " (+180) deg, arm ", cover_latch_t, " x ", cl_H, " x ", cover_latch_len,
         " mm, hook ", cover_latch_hook, " mm, snap strain ", round(cl_strain * 10000) / 100, " % (limit 2.5), force ",
         round(cl_force * 10) / 10, " N/arm, clear of brackets by ", round((45 - cl_half_deg - br_half_deg) * 10) / 10, " deg"));
// rear cover = lens_cover turned over (see the REAR COVER note in the parameters)
rc_rail_in = R_rc - rail_top_w / 2;                          // inner edge of the dovetail rails on the back face
assert(R_cover < R_f_in - 0.5, "rear cover disc must pass inside the bracket flanges (R_f_in)");
assert(R_cover < rc_rail_in - 0.5, "rear cover disc must stay inside the dovetail rails on the back face");
assert(cover_plug_h < base_thick - 1, "rear cover plug would reach the relief / lens in the rear bore");
assert(abs((cover_tab_angle % 90) - 45) < 1e-6, "rear cover reuses the front latch layout: latches on the 45 deg diagonals");
if (cover_latch_n == 0) echo("WARNING: with cover_latch_n = 0 the rear cover has no latch either: it would fall off the back");
echo(str("REAR COVER: 2nd lens_cover turned over, latches at ", (360 - cover_tab_angle) % 360, " / ", (180 - cover_tab_angle + 360) % 360,
         " deg | disc R ", R_cover, " vs bracket flange R ", R_f_in, " (", round((R_f_in - R_cover) * 100) / 100, " mm) and rails R ", rc_rail_in,
         " | plug ", cover_plug_h, " of ", base_thick, " mm bore"));
// arc piece: angles a0..a1 (deg), radii r0..r1, height z0..z1
module cl_arc(a0, a1, r0, r1, z0, z1) {
    rotate([0, 0, a0]) rotate_extrude(angle = a1 - a0, $fn = 720) translate([r0, z0]) square([r1 - r0, z1 - z0]);
}
module cover_latch() {        // local: latch centred on +X, cover coords (z = 0 is the sun face on the bed)
    d  = deg_per_mm(R_latch);
    s0 = -cl_span / 2;                         // root start
    s1 = s0 + cover_latch_root;                // root face = start of the free arm
    s2 =  cl_span / 2;                         // arm tip
    zb = cover_t + asm_total_thick + cover_latch_play;     // nose underside (on the skirt back face + play)
    // pad: disc extension on the front face (stops cover_pad_slot inside the OD), and under the root out to the column
    cl_arc((s2 - cover_pad_len) * d, s2 * d, R_cover - 1, R_outer - cover_pad_slot, 0, cover_t);
    cl_arc(s0 * d, s1 * d, R_cover - 1, R_latch + cover_latch_root_t, 0, cover_t);
    // root column and free arm, full height from the bed
    cl_arc(s0 * d, s1 * d, R_latch, R_latch + cover_latch_root_t, 0, cl_H);
    cl_arc((s1 - 0.5) * d, s2 * d, R_latch, R_latch + cover_latch_t, 0, cl_H);
    // nose: flat underside (retaining face), 45 deg lead-in on top
    rotate([0, 0, (s2 - cover_latch_nose_w) * d]) rotate_extrude(angle = cover_latch_nose_w * d, $fn = 720)
        polygon([[R_outer - cover_latch_hook, zb], [R_latch + 0.5, zb], [R_latch + 0.5, cl_H],
                 [R_latch, cl_H], [R_outer - cover_latch_hook, zb + cover_latch_nose_flat]]);
    // finger ear at the tip, on the bed
    cl_arc((s2 - cover_latch_ear_w) * d, s2 * d, R_latch + cover_latch_t - 0.5, R_latch + cover_latch_t + cover_latch_ear, 0, cover_latch_ear_h);
}
// print orientation: outer (sun) face on the bed, plug ring and latch arms up.  In ring coords it sits at z = -cover_t.
module lens_cover() {
    union() {
        cylinder(r = R_cover, h = cover_t, $fn = fn_ring);
        if (cover_latch_n > 0) for (k = [0 : cover_latch_n - 1]) rotate([0, 0, cover_tab_angle + k * 360 / cover_latch_n]) cover_latch();
        else rotate([0, 0, cover_tab_angle]) hull() {          // old pull tab
            translate([R_cover - 12, -cover_tab_w / 2, 0]) cube([1, cover_tab_w, cover_t]);
            translate([R_outer + cover_tab_len - cover_tab_w / 2, 0, 0]) cylinder(d = cover_tab_w, h = cover_t, $fn = 48);
        }
        translate([0, 0, cover_t - 0.01]) difference() {
            cylinder(r = R_cover_plug, h = cover_plug_h + 0.01, $fn = fn_ring);
            translate([0, 0, -1]) cylinder(r = R_cover_plug - cover_plug_w, h = cover_plug_h + 2, $fn = fn_ring);
        }
        for (i = [0 : cover_n_bumps - 1]) rotate([0, 0, i * 360 / cover_n_bumps + cover_tab_angle + 30])   // ribs, with a 45 deg lead-in at the top
            translate([R_cover_plug - 0.5, 0, cover_t - 0.01]) hull() {
                translate([0, -2, 0]) cube([0.5 + cover_bump_h, 4, cover_plug_h - cover_bump_h]);
                translate([0, -2, 0]) cube([0.5, 4, cover_plug_h]);
            }
    }
}

// lens covers in ring coordinates (z = 0 front / sun face): front as printed at z = -cover_t, rear = the same part turned over
module lens_cover_front_world() { translate([0, 0, -cover_t]) lens_cover(); }
module lens_cover_rear_world()  { translate([0, 0, asm_total_thick + cover_t]) rotate([180, 0, 0]) lens_cover(); }

// world placement
module stand_upright_world(side) {
    if (side > 0) translate([stand_x_out, 0, 0]) multmatrix([[0, 0, -1, 0], [-1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1]]) stand_upright_print();
    else          translate([-stand_x_out, 0, 0]) multmatrix([[0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1]]) stand_upright_print();
}
module stand_ties_world() {
    for (yc = [-tie_u, tie_u]) translate([0, yc, 0]) { stand_half_tie(); rotate([0, 0, 180]) stand_half_tie(); stand_tie_key(); }
}
module stand_knobs_world() {
    translate([stand_x_out, 0, stand_pivot_h]) rotate([0, 90, 0]) stand_knob();
    translate([-stand_x_out, 0, stand_pivot_h]) rotate([0, -90, 0]) stand_knob();
}
module stand_skids_world() { stand_skid(); rotate([0, 0, 180]) stand_skid(); }
module stand_pins_world() { for (sx = [-1, 1]) translate([sx * skid_xc, 0, pin_z]) rotate([45, 0, 0]) translate([0, 0, -lockpin_s / 2]) stand_pin(); }
ss_what = "all";                       // "all" | "posts" | "skids" | "pins" | "ties" | "knobs" (verify/stand_check.py)
module stand_static() {
    if (ss_what == "all" || ss_what == "posts") { stand_upright_world(1); stand_upright_world(-1); }
    if (ss_what == "all" || ss_what == "skids") stand_skids_world();
    if (ss_what == "all" || ss_what == "pins")  stand_pins_world();
    if (ss_what == "all" || ss_what == "ties")  stand_ties_world();
    if (ss_what == "all" || ss_what == "knobs") stand_knobs_world();
}
module tilt_frame(e) { translate([0, 0, stand_pivot_h]) rotate([90 + e, 0, 0]) translate([0, 0, -z_pivot_ring]) children(); }
// solid stand-in for everything that tilts (used by verify/stand_check.py)
ms_what = "all";                       // "all" | "printed" | "lens" | "rail"
module moving_solids() {
    if (ms_what == "all" || ms_what == "printed") {
        for (i = [0 : num_segments - 1]) { front_segment(i); rear_segment(i); }
        place_bracket(270) tripod_boss_local();
        place_bracket(0)   tilt_trunnion_local();
        place_bracket(180) tilt_trunnion_local();
        place_bracket(90)  focal_rail_bracket_local();
        translate([0, R_rail, z_focus - 12]) focal_target_collar();
    }
    if (ms_what == "all" || ms_what == "rail")
        translate([0, R_rail, rail_box_bot_z + 2]) translate([-10, -10, 0]) cube([20, 20, rail_tip_z - rail_box_bot_z - 2]);
    if (ms_what == "all" || ms_what == "lens")
        translate([0, 0, z_lens_bot]) cylinder(r = R_lens, h = lens_edge_thick, $fn = fn_ring);
}
stand_tilt = 30;                       // preview angle for render_part = "stand_assembly"
module stand_assembly() {
    color([0.55, 0.55, 0.6]) stand_static();
    tilt_frame(stand_tilt) full_assembly();
    for (sx = [-1, 1]) %translate([sx * (stand_x_out + knob_h), 0, stand_pivot_h]) rotate([0, sx * -90, 0]) cylinder(d = 8, h = 45, $fn = 24);
}
// plate 3 (hand layout, kept for reference; print_a2l.3mf is auto-packed): 4 half ties + 2 keys + 2 knobs + 2 pins
module plate_3() {
    tx = -(skid_x_in + tie_dt_depth) / 2;
    for (i = [0 : 3]) translate([tx, -110 + i * 30, 0]) stand_half_tie();
    for (i = [0 : 1]) translate([-60 + i * 56, 40, 0]) stand_knob();
    for (i = [0 : 1]) translate([50, 22 + i * 26, 0]) stand_tie_key();
    for (i = [0 : 1]) translate([0, 90 + i * 16, 0]) stand_pin();
}

// =============================================================================
// ASSEMBLY
// =============================================================================
module place_bracket(a) { rotate([0, 0, a - 90]) children(); }

module full_assembly() {
    for (i = [0 : num_segments - 1])
        color(i % 2 == 0 ? [0.85, 0.87, 0.90] : [0.72, 0.76, 0.82])
            translate([0, 0, -explode_z]) front_segment(i);

    for (i = [0 : num_segments - 1])
        color(i % 2 == 0 ? [0.22, 0.48, 0.72] : [0.16, 0.38, 0.60])
            translate([0, 0, explode_z]) rotate([0, 0, mode_A ? assembly_twist * twist_angle : 0]) rear_segment(i);

    if (show_brackets) {
        color([0.90, 0.45, 0.15]) translate([0, 0, explode_z * 1.5]) {
            place_bracket(270) tripod_boss_local();
            place_bracket(0)   tilt_trunnion_local();
            place_bracket(180) tilt_trunnion_local();
        }
        color([0.20, 0.65, 0.40]) translate([0, 0, explode_z * 1.5]) place_bracket(90) focal_rail_bracket_local();
    }
    if (show_focal_rail) {
        %translate([0, R_rail, rail_box_bot_z + 2]) {
            if (focal_rail_type == "2020") translate([-10, -10, 0]) cube([20, 20, z_focus + 30 - rail_box_bot_z]);
            else cylinder(d = focal_rod_d, h = z_focus + 30 - rail_box_bot_z, $fn = 32);
        }
        color([0.20, 0.65, 0.40]) translate([0, R_rail, z_focus - 12]) focal_target_collar();
    }
    if (show_lens)
        %translate([0, 0, z_lens_bot]) {
            cylinder(r = R_lens, h = lens_edge_thick, $fn = fn_ring);
            translate([0, 0, lens_edge_thick]) scale([1, 1, lens_dome_preview_h / 45])
                difference() { sphere(r = 45, $fn = 48); translate([-50, -50, -50]) cube([100, 100, 50]); }
        }
    if (show_light_cone)
        color([1.0, 0.85, 0.1, 0.18]) translate([0, 0, z_lens_top]) cylinder(r1 = R_lens, r2 = 2.0, h = focal_length, $fn = 72);
}

if (render_part == "assembly") full_assembly();
else if (render_part == "plate_1") plate_1();
else if (render_part == "plate_2") plate_2();
else if (render_part == "front_segment") rotate([0, 0, single_part_rot]) front_print(0);   // one half; print 2x
else if (render_part == "rear_segment") rotate([0, 0, single_part_rot]) rear_print(0);     // one half; print 2x
else if (render_part == "tripod_boss") bracket_print("tripod");
else if (render_part == "tilt_trunnion") bracket_print("trunnion");
else if (render_part == "focal_rail_bracket") bracket_print("rail");
else if (render_part == "focal_target_collar") focal_target_collar();
else if (render_part == "rail_wedge") rail_wedge();
else if (render_part == "safety_pin") safety_pin();
else if (render_part == "bowtie_key") bowtie_key();
else if (render_part == "stand_assembly") stand_assembly();
else if (render_part == "stand_upright") rotate([0, 0, 90]) translate([0, -(stand_pivot_h + upright_top_r + skid_floor) / 2, 0]) stand_upright_print();   // post, print 2x
else if (render_part == "stand_skid") translate([-skid_xc, 0, 0]) stand_skid();   // print 2x
else if (render_part == "stand_pin") stand_pin();               // print 2x
else if (render_part == "stand_half_tie") translate([-(skid_x_in + tie_dt_depth) / 2, 0, 0]) stand_half_tie();   // print 4x
else if (render_part == "stand_tie_key") stand_tie_key();       // print 2x
else if (render_part == "stand_knob") stand_knob();             // print 2x
else if (render_part == "plate_3") plate_3();
else if (render_part == "lens_cover") lens_cover();            // print 1x, outer face down
else if (render_part == "moving_solids") moving_solids();
else if (render_part == "stand_static") stand_static();

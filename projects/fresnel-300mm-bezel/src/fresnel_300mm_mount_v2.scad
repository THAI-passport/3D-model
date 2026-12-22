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
//   "lens_cover" (sun cover, 2x: front + turned over on the back)
//   Dec 19 fit kit: "ring_drill_jig" (1x), "lens_spring_s" (6x, lens OD ~294.5..297.5), "lens_spring_l" (6x, ~297..299)
//   v3 (Dec 19, section 8; docs/TODO_ONE_PLATE_BEZEL_V3.md): "front_quarter" (4x), "rear_quarter" (4x), "seam_key" (8x),
//   "lens_spring_v3" (8x; "lens_spring_v3_soft" / "_firm" = test strip), "tilt_trunnion_v3" (2x), "pivot_puck" (2x: puck + threaded stud),
//   "pivot_washer" (2x), "pivot_knob" (2x), "stand_half_tie_v3" (4x), "tie_wedge" (4x)
//   v4 ties (Dec 21): "stand_half_tie_v4" (4x), "tie_key_v4" (2x); no wedges
render_part      = "assembly";
fastener_mode    = "toolless_twist_lock";   // or "minimal_screw_hybrid"

// BEZEL GENERATION. 3 = v3 (Dec 19): 4 front + 4 rear quarters (one plate), seam keys, retained lens springs, ring screw holes printed,
// printed stand fasteners. 2 = v2 as the owner printed it (two halves per ring). The v2 part names below always build v2, whatever
// bezel_gen_default says, so the v2 STLs and 3MFs the owner already has stay exactly as they were.
bezel_gen_default = 3;
v2_only_parts    = ["plate_1", "plate_2", "plate_3", "front_segment", "rear_segment", "tilt_trunnion", "stand_knob", "stand_half_tie",
                    "bowtie_key", "lens_spring_s", "lens_spring_l", "ring_drill_jig"];
function in_list(x, l) = len([for (e = l) if (e == x) 1]) > 0;
bezel_gen        = in_list(render_part, v2_only_parts) ? 2 : bezel_gen_default;
gen3             = (bezel_gen == 3);

// assembly preview options (ignored for STL parts)
show_lens        = true;
show_light_cone  = true;
show_brackets    = true;
show_focal_rail  = false;  // owner, Dec 21: the focal rail and its parts (90 deg rail bracket, target collar, 2 wedges) are off by default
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
land3_extra          = 0.4;    // v3: the lens land reaches 0.4 mm further in (smaller lenses still sit on it); R_clear and the covers unchanged
relief_step_depth    = 1.0;

// -------------------- 2. RINGS --------------------
num_segments         = gen3 ? 4 : 2;   // v2: 2 (180 deg halves, 90 deg stagger); v3: 4 (90 deg quarters, 45 deg stagger)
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

n_detents            = gen3 ? 0 : 4;   // rear flexure arms / front skirt notches. v3: none (a rear seam key sits where an arm was, and the
                                       // ring screws, now printed in every quarter, stop the rear ring turning back)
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
bracket_jaw_min      = 1.30;   // mm: thinnest root of the slot's inner jaw (bore side): >= 3 lines (owner's rule, Dec 21: never a thin dovetail jaw;
                               // 0.3 mm printed badly, 0.9 mm = 2 lines was still below the rule; Dec 22: 1.35 mm)
bracket_bore_in      = 0.70;   // mm the bracket bore sits inside R_f_in, to thicken that jaw (the rear cover keeps > 0.5 mm); was 0.25 (jaw 0.9)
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

// -------------------- 6. TABLETOP TILT STAND (added Dec 1926) --------------------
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
cover_overlap        = 4.5;    // disc reaches this far past the opening onto the front face (was 5.0; 4.5 lets the bracket bore move in
                               // so the trunnion jaw reaches 1.35 mm, Dec 22)
cover_plug_h         = 4.0;    // plug ring depth into the opening (opening is base_thick deep, lens sits behind it)
cover_plug_w         = 1.6;    // plug ring wall (flexes in the print plane)
cover_clear          = 0.40;   // radial clearance, plug ring vs opening
cover_bump_h         = 0.50;   // friction ribs on the plug ring: 0.10 mm radial interference
cover_n_bumps        = 6;
cover_tab_angle      = 45;     // centre of the bracket gaps the latches use (brackets at 0 / 90 / 180 / 270 deg)
// Positive latch (Dec 17): two snap arms outside the bezel OD hook over the back face of the front ring's skirt, so the
// cover cannot fall or blow off. Each arm is an arc in the print plane (XY), extruded along Z, flexing radially outward
// in the print plane (AGENTS.md rule 4). Release: pull both finger ears outward ~1 mm and lift. No hole in the disc.
// Lock v2 (owner, Dec 22: "the cover would just fall off, i want a more secured lock"; one Dec 17 cover printed). The Dec 17 cover had
// 2 latches, 40 mm arms 2.5 mm thick (4.1 N to open) and a 1.0 mm catch: between its two latches the 1.2 mm disc peels off the face, and
// a soft arm twists off a shallow catch. v2: 4 latches per cover (one per bracket gap, so the disc is held all round), arms 3.0 mm
// thick and shorter (~16 N to open, 4x), catch 1.6 mm (the whole flat of the skirt back face). Front and rear covers share each gap:
// the front cover's latch sits cover_latch_shift below the gap centre, the turned-over rear cover's the same amount above it, tips
// facing each other with room for a finger between. Old cover: -D cover_latch_n=2 -D cover_latch_shift=0 with the Dec 17 numbers in
// docs/AUDIT_AND_BOM.md ("Lens cover lock v2").
cover_latch_n        = 4;      // 4 = lock v2 (90 deg apart), 2 = Dec 17 (diametrically opposite),
                                // 0 = the Dec 17 friction-only cover with a pull tab (kept so verify/studio_slices.txt can rebuild what was sliced)
cover_latch_shift    = 9.0;    // deg, latch centre below the gap centre (cover_tab_angle + k * 90); the rear cover's land the same above
cover_tab_len        = 14.0;   // (cover_latch_n = 0 only) pull tab reaches this far beyond the bezel OD
cover_tab_w          = 30.0;   // (cover_latch_n = 0 only)
cover_latch_gap      = 0.30;   // radial clearance, arm inner face vs bezel OD
cover_latch_t        = 3.0;    // arm thickness (radial, the bending direction; 7 lines at 0.42 mm). Dec 17: 2.5
cover_latch_len      = 34.0;   // free arm length along the arc (root face to tip). Dec 17: 40
cover_latch_root     = 8.0;    // root column length along the arc. Dec 17: 10
cover_latch_root_t   = 6.0;    // root column thickness (radial). Dec 17: 5
cover_latch_hook     = 1.6;    // nose reaches this far inside the bezel OD, over the skirt back face (1.8 mm flat). Dec 17: 1.0
cover_latch_play     = 0.30;   // axial play, nose underside vs skirt back face (positive control: -0.5)
cover_latch_nose_flat= 0.6;    // flat part of the nose; above it a 45 deg lead-in up to the arm
cover_latch_nose_w   = 10.0;   // nose length along the arc, at the arm tip. Dec 17: 12
cover_latch_ear      = 8.0;    // finger ear: sticks out radially from the arm tip ...
cover_latch_ear_w    = 6.0;    // ... this long along the arc ...
cover_latch_ear_h    = 10.0;   // ... and this tall from the bed
cover_pad_len        = 43.0;   // disc extension under each latch, from the arm tip back 1 mm past the root (stiffens the root). Dec 17: 60
                                // (v2: it must stop short of the other cover's latch in the same gap)
cover_pad_slot       = 0.60;   // pad stops this far inside the bezel OD where the free arm runs outside it
// REAR COVER (owner, Dec 18: cover BOTH lens faces against finger oil, fit the rings as already printed, carry as one unit).
// No new part: a second lens_cover, turned over, fits the back. The rear bore has the same radius as the front opening
// (R_clear) and the same depth (base_thick), and the cover's thickness + the bezel's (cover_t + asm_total_thick) is the same
// distance from either outer face to the opposite face of the bezel, so its latch noses hook over the FRONT face's outer band.
// Turned over about the 0-180 axis its latches land at 315 / 135 deg, the two bracket gaps the front cover leaves free,
// so the two covers close round the bezel like a clamshell with 4 latches at 45 / 135 / 225 / 315. The brackets can stay on;
// its disc passes inside the bracket flanges (R_f_in) and the dovetail rails. Asserts and echo: "REAR COVER" below.

// -------------------- 7. RING SCREWS + LENS SPRINGS (owner's first print, Dec 19: docs/TODO_RING_LOCK_AND_LENS_FIT.md) ----------
// A. RING SCREWS. The printed bezel wobbled and pulled apart a little on the half without a screw. Fix: 4 extra M3 x 12 screws
// from the back face through the rear ring into the front ring, one past each bracket, so every half-ring (front 0-180 / 180-360,
// rear 90-270 / 270-90) gets 2. Each clamps the rear ring's mating face onto the front ring's (the existing face-to-face hard
// stop), so the lens pocket depth does not change and the lens still cannot be pinched. The angle sits in the solid band
// between a lug tunnel's end (24.4 deg past a bracket) and the next detent arm (37.5 deg) in Mode A, clear of the snap
// clips (15-24.6, 60-69.6 deg) in Mode B, the dovetail rails (+-13.2), the bracket footprints and the rear cover's pads.
//   ring_screws = false : rings exactly as already printed; drill them with the printed ring_drill_jig (no reprint)
//   ring_screws = true  : the same holes modelled in the rings, for a future reprint (both are verified)
ring_screws          = false;
screw_holes_off      = false;  // checks only: build the rings without the screw holes (verify/interference.scad rscrew_*)
ring_screws_on       = (ring_screws || gen3) && !screw_holes_off;   // v3 rings always have the holes printed
ring_screw_phase     = 31.0;   // deg past each bracket angle (0 / 90 / 180 / 270): screws at 31 / 121 / 211 / 301
ring_screw_len       = 12.0;   // M3 x 12 socket head, head on the back face
ring_screw_head_d    = 5.5;    // M3 socket head (DIN 912)
ring_screw_head_h    = 3.0;
ring_screw_pilot_d   = 2.5;    // pilot in the front ring: the M3 screw cuts its own thread in PETG
ring_screw_pilot_dep = 8.0;    // pilot depth below the mating face (front ring is front_mate_z thick there)
ring_screw_min_wall  = 1.2;    // gate: solid ring material kept round every hole (verify/interference.scad rscrew_*)
jig_h                = 10.0;   // drill jig thickness above the back face (guides the 2.5 mm drill)
jig_guide_d          = 2.7;    // printed guide hole for a 2.5 mm drill (printed holes come out a little small)
jig_stop_gap         = 0.2;    // jig end face vs the rail end it is pushed against (positive control: -0.5)
jig_lip_h            = 3.0;    // lip that drops into the rear bore and locates the jig radially
jig_lip_w            = 2.5;
jig_lip_clear        = 0.3;    // lip vs rear bore wall (R_clear)
// B. LENS SPRINGS. The real lens sits loose: the owner measured about 2 mm and 4 mm (+-1) of gap, which reads as the two radial
// gaps of an off-centre lens of about 296 mm OD in the 301.8 mm pocket (CAD lens was 300). Fix without touching the printed
// pocket: 6 identical printed wave springs (thin wavy strips, flexing in the print plane) stand on the contact land round the
// lens edge, between the lens and the pocket wall, and centre and hold it. Each spring size takes a 3 mm band of lens OD;
// two sizes are exported (lens_spring_s, lens_spring_l), so any 300 mm class lens of about 295 .. 299 mm OD fits, and a
// 299 .. 301 mm lens fits the bare pocket as before. Edge thickness up to pocket_depth (3.15) fits; the springs' friction also
// stops the lens rattling front to back. Hand calc: verify/lens_spring_check.py.
lens_spring_od_s     = 296.0;  // lens OD the small-gap set is centred on (the owner's lens, inferred from the 2 + 4 mm gaps)
lens_spring_od_l     = 298.5;  // the second set, for 297 .. 299 mm lenses
spring_set           = "";     // test override: "s" or "l" ("" = follow render_part)
lens_spring_od       = (render_part == "lens_spring_l" || spring_set == "l") ? lens_spring_od_l : lens_spring_od_s;   // set used by a render / test
spring_t             = 1.3;    // strip thickness (radial, the bending direction; 3 lines)
spring_h             = 2.8;    // strip height (print z); <= pocket_depth - 0.3 so it never touches the rear ring
spring_lambda        = 36.0;   // wavelength along the arc
spring_waves         = 4;      // waves per spring: 4 lens contacts each, 24 in total
spring_n             = 6;      // springs per lens (one STL, print 6x)
spring_preload       = 1.05;   // free inner peak sits this far inside the nominal lens edge (mid of the working band)
spring_wall_gap      = 0.10;   // free outer peaks vs the pocket wall
spring_c_min         = 0.50;   // working band: lens edge pushes the inner peaks out by c_min .. c_max
spring_c_max         = 1.80;

// -------------------- 8. BEZEL v3 + PRINTED STAND FASTENERS (owner, Dec 19: docs/TODO_ONE_PLATE_BEZEL_V3.md) --------------------
// A. QUARTERS. Each ring is cut in 4 (front seams at 0/90/180/270, rear seams at 45/135/225/315: every seam lies over the middle of a piece
// of the other ring). Each seam is closed by one printed bowtie key (one STL, 8 in all): front keys drop into pockets in the front
// ring's MATING face (the rear ring then covers them), rear keys into pockets in the rear ring's BACK face. The rear keys make the 4 rear
// quarters turn as one ring during the twist; after that every rear quarter hangs on 2 lugs of the (keyed) front ring and one ring
// screw. Same twist lock (Mode A) / snap clips (Mode B) as v2; the 4 ring screws are printed as holes, one per quarter of each ring.
seam_key_h           = 4.6;    // key height; pockets are seam_key_h + seam_key_pocket_extra deep (key sits that much below the face)
seam_key_pocket_extra= 0.4;
// B. LENS SPRINGS v3 (owner, Dec 19: v2 springs "too stiff to fit the gap" and "frequently fall out"). Softer (0.9 mm strip, 2 lines),
// a 45 deg lead-in on the top inner edge so the lens pushes them aside instead of landing on them, and a tab at each end that drops
// into a slot in the pocket wall (printed in the v3 front ring) so a spring cannot jump out or slide round. 8 springs (2 per front
// quarter), 3 waves each = 24 lens contacts. Hand calc: verify/lens_spring_check.py. Test strip: one soft (0.8) and one firm (1.1).
spring3_t            = 0.90;   // strip thickness (radial, bending direction)
spring3_t_soft       = 0.80;
spring3_t_firm       = 1.10;
spring3_h            = 2.8;    // <= pocket_depth - 0.3
spring3_lambda       = 34.0;   // 3 waves = 102 mm: two springs per quarter fit between the seams
spring3_waves        = 3;
spring3_n            = 8;      // centred at 22.5 + 45 k (between the seams)
spring3_in_gap       = 0.20;   // free inner peaks this far outside the land's inner edge (R_contact_in)
spring3_wall_gap     = 0.10;
spring3_c_min        = 0.70;   // working band: the lens edge pushes the inner peaks out by c_min .. c_max
spring3_c_max        = 2.40;
spring3_lead         = 0.7;    // 45 deg lead-in on the top inner edge
spring3_tab_w        = 2.4;    // end tab, along the arc
spring3_tab_len      = 1.5;    // end tab, radially into the pocket wall
spring3_slot_clear   = 0.25;   // tab vs slot, per side
// C. PIVOT (owner: no M8 bolt, "no concrete way to connect the stand and the knob"). All printed, round holes only:
//   puck   = a square block turned 45 deg (a diamond) that plugs into a diamond socket in the v3 trunnion's outer face, with a threaded
//            stud printed standing on it (axis vertical in the print = round thread). The stud goes out through the post's 8.5 mm bore.
//   washer = keyed to a flat on the stud, so it turns with the bezel; it rubs on the post's outer face.
//   knob   = a nut with lobes. Because the washer is keyed, the knob never turns on the thread when the bezel tilts: no self-loosening.
// Friction: post boss on the puck face + washer on the post's outer face. Clamp loop: knob -> washer -> post -> boss -> puck -> stud; the
// trunnion carries no clamp force, only the tilt torque through the diamond (verify/stand_check.py).
// The pivot axis moves to the middle of the trunnion's 27 mm face height in v3 (was the middle of the bezel), so the socket has walls.
pivot_thread_d       = 8.0;    // stud major diameter (goes through the post's 8.5 mm bore)
pivot_pitch          = 2.0;    // 90 deg trapezoid thread (45 deg flanks: prints standing without supports)
pivot_thread_depth   = 0.70;   // radial
pivot_thread_clear   = 0.30;   // knob thread vs stud, radial (flank clearance ~0.21)
pivot_flat           = 3.3;    // stud flat for the keyed washer, this far from the axis (thread minor radius = 3.3)
puck_s               = 15.5;   // diamond side (corner to corner 21.9)
puck_depth           = 12.0;   // depth of the diamond socket in the trunnion
puck_clear           = 0.25;   // puck vs socket, per side
puck_proud           = 0.5;    // the v3 trunnion face sits this far inside trunnion_face_r: only the puck touches the post's boss
washer_d             = 34.0;   // <= 2 x upright_top_r (the post's round top)
washer_key_clear     = 0.15;   // washer flat vs stud flat
washer_t             = 3.0;
knob3_d              = 46.0;
knob3_h              = 14.0;   // thread length in the knob
knob_engage          = 11.0;   // stud length inside the knob (the rest is tip clearance)
// D. TIE FIT (owner: the tie tongue is too big for the printed skid channel). The v3 half tie has its tongue made tie3_relief smaller
// all round (the skid is NOT changed) and tie3_back_relief more at its back face, so it drops in easily. A printed tapered wedge pushed
// down the channel behind each tongue then takes up the slack: the two wedges of a tie push both tongues toward the middle, the tie
// (two halves + bowtie key) is held in compression between them, so the skids can neither close nor spread. No screws, skids unchanged.
tie3_relief          = 0.70;
tie3_back_relief     = 0.30;
tie_wedge_w          = 12.0;   // across the channel back
tie_wedge_t0         = 0.6;    // thickness at the bottom
tie_wedge_t1         = 2.0;    // thickness at the top. Back gap = 1.2 mm nominal (+ up to ~0.25 as the tie closes up): it seats about 6-9 mm down (6.4 nominal)
tie_wedge_head       = 3.0;    // grip above the channel (pull it out with pliers), 1.5 mm wider than the top of the taper
// E. TIE v4 (owner, Dec 21, after printing plate 1 of a2l_redo2): the v3 tie wobbles, its middle bowtie key is loose and the wedges fall
// out when the stand is pulled. v4 has NO wedges and fits the SAME printed skid (same tongue as v3). One tapered key per tie, pushed down
// between the two halves, pulls them toward each other: each tongue is drawn into the narrow neck of its dovetail channel, so both
// 45 deg flanks bear and the tie, the skids and the key lock solid. The taper (tie4_taper per face) is below the friction angle of
// PETG on PETG (about 17 deg), so the load cannot push the key back up, and pushing it further only tightens. A 2 mm plate over each
// tie end rests on the skid top, so a tie can never slide down out of its channel when the stand is lifted or pulled.
tie_gen              = 4;      // 4 = this design in the assembly; 3 = the printed v3 ties + wedges (kept for the files already printed)
tie4_center_gap      = 3.0;    // gap between the halves at the CAD nominal tongue position (they close up as the key draws them in)
tie4_taper           = 8.0;    // deg, each bearing face of the key and of the slot (self-locking below ~17 deg)
tie4_key_neck        = 6.0;    // key neck width (Y)
tie4_key_head_w      = 12.0;   // key head width (Y)
tie4_key_head_l      = 6.0;    // key head length (X)
tie4_key_h           = 24.0;   // key height; stands 7 to 16 mm proud of the tie top, depending on how tight the printed channel is
tie4_neck_len        = 6.0;    // from the half's centre end to the bearing shoulder (X), at the table (less going up)
tie4_key_clear       = 0.25;   // slot vs key on the faces that do not bear (Y sides, head outer face +0.75)
tie4_plate_t         = 2.0;    // plate over the tie top and over the skid top at each end
tie4_lip             = 10.0;   // plate reaches this far past the skid inner face over the skid top (channel back is 5.2)
tie4_lip_half        = 13.4;   // half width (Y) of the plate over the skid
tie4_key_z0          = 0.3;    // key bottom above the table with the tongues fully drawn in (CAD channel)
tie4_shrink_max      = 0.9;    // largest believable per-side shrink of the printed channel (v3, 0.9 mm under nominal, went in)
tie4_key_dz          = 0;      // checks only: push the key this much further down (positive control: -1)
tie4_draw_dx         = 0;      // checks only: draw the halves in this much further than the CAD seat (positive control: 0.3)
tie4_lead            = 1.0;    // 45 deg lead-in round the bottom of each key head (starts it into the slot)
tie4_pull_d          = 3.2;    // hole across the key's top (above the tie in every case): lever it up with a screwdriver or a nail
// F. BEZEL FIX v4 (owner, Dec 21, after printing the v3 quarters, keys and springs): (1) the bowtie seam keys are loose, so the joined
// quarters wobble; (2) a lens spring lifts out of its slot when the lens does not go in square; (3) the twist lock slides back unless the
// 4 M3 screws are fitted (he has none), and the 4th rear quarter is hard to twist in once 3 are locked; (4) the round knob has no grip.
// The printed quarters do NOT change: every fix is a small part that fits the pockets, slots and holes already printed.
//   seam_key_v4    the same bowtie, 0.10 mm smaller than the pocket all round, with crush ribs that stand seam4_rib_int into the pocket walls
//   lens_spring_v4 the same wave strip, crush ribs on both end tabs (press fit in the slots), and a lead-in on the top AND bottom inner edge
//                  (the lens can go in first and the springs pushed down beside it)
//   ring_pin       printed hexagonal pin through each ring-screw hole: the hex corners bite in the round holes; replaces the M3 screws
//   flower_knob    5 round petals with deep valleys, 54 mm, 18 mm tall, blind thread with a cone roof (no bridge), soft top edges
// The rear quarters are joined into one ring (rear seam keys) BEFORE the twist, then the whole ring is twisted at once (docs/ASSEMBLY).
bezel_fix_gen        = 4;      // 4 = the fix parts in the assembly and kits; 3 = the v3 keys, springs, round knob and M3 screws as before
seam4_body_clear     = 0.10;   // key outline vs pocket, per side (the v3 key was 0.20)
seam4_rib_int        = 0.25;   // crush rib stands this far into the pocket wall (nominal interference, the rib crushes)
seam4_rib_r          = 0.6;    // rib radius
seam4_ribs           = true;   // checks only: false = the key body alone (must clear the pocket: keys4_*_body EMPTY)
seam4_lead           = 0.5;    // the key's bottom 0.8 mm is scaled in this much at the tips (starts it into the pocket)
spring4_rib_int      = 0.20;   // tab rib into the slot wall, per side
spring4_rib_r        = 0.45;
spring4_ribs         = true;   // checks only: false = the spring without its tab ribs (spr4_front_body EMPTY)
spring4_lead_top     = 1.2;    // 45 deg lead-in on the top inner edge (v3: 0.7)
spring4_lead_bot     = 0.6;    // and on the bottom inner edge, for pushing a spring down beside a lens already in the pocket
// Spring ring (owner, Dec 21, his idea): the 8 springs printed as ONE ring, joined by thin bands along the pocket wall, so the 16 tabs
// go into the 16 printed slots in one go and no single spring can lift out (it would have to bend the 2.8 mm tall ring upward).
// The ring is 304.6 mm across and only 0.9 mm wide, so the other small parts print inside it on the same plate.
spring_ring          = true;   // true = the one-piece ring in the assembly and kits (loose lens_spring_v4 only as spares)
ring_rib_int         = 0.15;   // tab ribs into the slot walls, per side (lighter than the loose spring: 16 tabs press in together)
ring_rib_at          = 1.15;   // rib centre this far past spr3_out: near the tab end, so it still bites if the ring prints 0.4 % small
pin_hex_int          = 0.10;   // hex corners into the round hole, radial
pin_front_len        = 7.0;    // into the 8 mm front pilot (1 mm short of the bottom)
pin_head_d           = 5.5;    // same footprint as the M3 head it replaces (clears the brackets and covers, rscrew_head test)
pin_head_h           = 1.6;
pin_tip_chamfer      = 0.5;
flower_petals        = 5;
flower_petal_r       = 8.5;    // petal radius
flower_petal_at      = 18.0;   // petal centre from the axis: OD = 2 * (18 + 8.5) = 53
flower_hub_r         = 12.0;
flower_h             = 19.0;   // taller than the v3 knob (14) for a full finger grip
flower_round         = 2.0;    // 45 deg soft edge round the top
flower_thread_h      = 12.5;   // blind thread from the bearing face; the stud reaches knob_engage (11); a 45 deg cone roofs it (2 mm top left)

fn_ring = 180;
fn_hole = 32;

// =============================================================================
// DERIVED GEOMETRY
// =============================================================================
mode_A = (fastener_mode == "toolless_twist_lock");
mode_B = (fastener_mode == "minimal_screw_hybrid");

R_lens         = lens_od / 2;
R_pocket       = R_lens + radial_clearance;
R_clear        = (R_lens - rim_contact_width) - relief_zone_width;           // same in v2 and v3 (the lens covers plug in here)
R_contact_in   = R_lens - rim_contact_width - (gen3 ? land3_extra : 0);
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
front_seam_angles= [for (i = [0 : num_segments - 1]) i * 360 / num_segments];
rear_seam_angles = [for (a = front_seam_angles) a + rear_seam_offset];
seam_key_pocket  = seam_key_h + seam_key_pocket_extra;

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
R_br_bore      = R_f_in - bracket_bore_in;       // the brackets' bore above the flange underside (lens light path stays clear)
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

assert(num_segments == 2 || num_segments == 4, "the lock geometry is laid out for 2 (v2) or 4 (v3) pieces per ring");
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

// horizontal hole along local +Y (bores in from y=0 plane going -Y), teardrop top (no sag).
// tip = +1 points the tip to local +z, -1 to local -z.  The brackets print upside down (bracket_print flips them), so their holes use
// bracket_hole_tip = -1: the tip then points UP in the print (Dec 20 strict lip gate: with +1 the round side was on top in the print,
// a 0.8 mm unsupported lip at the crown of every bore; docs/TODO_STRICT_OVERHANG_GATE.md).
bracket_hole_tip = -1;
module teardrop_hole_y(d, depth, tip = 1) {
    mirror([0, 0, tip < 0 ? 1 : 0]) rotate([90, 0, 0]) union() {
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
    arc = [for (i = [0 : steps]) let(a = a0 + (a1 - a0) * i / steps) [(R_outer + 12) * cos(a), (R_outer + 12) * sin(a)]];
    pts = num_segments > 2 ? concat([[0, 0]], arc) : arc;      // a 180 deg arc's chord already passes through the centre (v2 unchanged)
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
// both_ends: 45 deg ramp at z1 too, for a bump that prints with z1 down (the bracket retention bump: brackets print upside down,
// and a square z1 end was the 0.8 mm lip Studio flagged on tilt_trunnion_v3, Dec 20).  The rear-ring detent bumps print z0 down: unchanged.
module bump_solid(h, wtop, z0, z1, dir = 1, both_ends = false) {
    base = [[-0.5 * dir, -(wtop / 2 + h)], [0.01 * dir, -(wtop / 2 + h)], [0.01 * dir, (wtop / 2 + h)], [-0.5 * dir, (wtop / 2 + h)]];
    hull() {
        translate([0, 0, z0 + h]) linear_extrude(z1 - z0 - h - (both_ends ? h : 0)) bump_plan(h, wtop, dir);
        translate([0, 0, z0]) linear_extrude(0.01) polygon(base);
        if (both_ends) translate([0, 0, z1 - 0.01]) linear_extrude(0.01) polygon(base);
    }
}
// top_ramp: the roof of the notch rises at 45 deg to the surface instead of a flat roof (a flat roof on an outer wall is a lip as deep
// as the notch; front quarters, Dec 20).  Only removes material above z1.
module notch_cut(depth, wbot, z0, z1, dir = 1, top_ramp = false) {
    prof = [[-0.4 * dir, -(wbot / 2 + depth + 0.4)], [depth * dir, -wbot / 2], [depth * dir, wbot / 2], [-0.4 * dir, (wbot / 2 + depth + 0.4)]];
    translate([0, 0, z0]) linear_extrude(z1 - z0) polygon(prof);
    if (top_ramp) hull() {
        translate([0, 0, z1 - 0.01]) linear_extrude(0.01) polygon(prof);
        translate([0, 0, z1 + depth + 0.4]) linear_extrude(0.01)
            polygon([[-0.4 * dir, -(wbot / 2 + depth + 0.4)], [-0.39 * dir, -(wbot / 2 + depth + 0.4)], [-0.39 * dir, (wbot / 2 + depth + 0.4)], [-0.4 * dir, (wbot / 2 + depth + 0.4)]]);
    }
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
        if (mode_A && n_detents > 0) {
            for (j = [0 : n_detents - 1])
                rotate([0, 0, det_bump_angle(j)]) translate([R_skirt_in, 0, 0])
                    notch_cut(notch_depth, bump_w + 2 * snap_clearance, bump_z0 - 0.3, bump_z1 + 0.5, 1);
        }
        if (mode_B) {
            skirt_groove();
            if (!gen3) for (a = [0, 180]) key_pocket_at(a, front_mate_z - 7.5, 7.6);
        }
        if (gen3) {
            for (a = front_seam_angles) key_pocket_at(a, front_mate_z - seam_key_pocket, seam_key_pocket + 0.1);   // seam keys, from the mating face
            spring3_slots();
        }
        if (ring_screws_on) ring_screw_holes_front();
        // bracket retention notches in front OD (Mode A)
        if (mode_A)
            for (a = bracket_angles)
                rotate([0, 0, ret_notch_angle(a)]) translate([R_outer, 0, 0])
                    notch_cut(bump_h + 0.15, bump_w + 2 * snap_clearance, ret_bump_z0 - 0.3, ret_bump_z1 + 0.3, -1, top_ramp = gen3);   // v2 rings as printed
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
                if (n_detents > 0) for (j = [0 : n_detents - 1])
                    arm_slits(det_arm_angle(j), arm_len, R_rear_out, arm_t, front_mate_z - 0.1, asm_total_thick + 0.1);
            }
            if (gen3) for (a = rear_seam_angles) key_pocket_at(a, asm_total_thick - seam_key_pocket, seam_key_pocket + 0.1);   // from the back face
            if (mode_B) {
                for (k = [0 : n_clips - 1])
                    arm_slits(clip_phase + k * 360 / n_clips, arm_len, R_rear_out, arm_t, front_mate_z - 0.1, asm_total_thick + 0.1);
                if (!gen3) for (a = [90, 270]) key_pocket_at(a, front_mate_z - 0.05, 5.0);
                // captive M3 nut pocket on the mating face (nut is pressed in BEFORE the rings are
                // joined; the front ring then closes the pocket).  Bolt enters later from the top.
                for (a = bracket_angles)
                    rotate([0, 0, ear_angle(a)]) translate([R_pin, 0, front_mate_z])
                        bridged_pocket_hole(m3_hole_d, m3_nut_af + 0.2, m3_nut_depth, rear_thick, true, 30);
            }
            if (ring_screws_on) ring_screw_holes_rear();
            if (mode_A)       // blind seat for the optional printed safety pin
                for (a = bracket_angles)
                    rotate([0, 0, ear_angle(a)]) translate([R_pin, 0, asm_total_thick - pin_hole_depth])
                        cylinder(d = pin_d + 2 * pin_clear + 0.2, h = pin_hole_depth + 0.1, $fn = 24);
        }
        if (mode_A && n_detents > 0)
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
        // the run-in past the rail's wide end only has to pass that end: it stops widening there (it used to keep the taper for
        // another 40 mm, which thinned the inner jaw to 0.13 mm at the open end)
        tw  = rail_top_w + dovetail_taper * (min(se, rail_len / 2) + rail_len / 2) / rail_len + dovetail_clearance;
        h   = tw / 2;
        // 0.35 mm gap over the rail top; it flares 45 deg on the outer side only: on the inner (bore) side a flare would cut the
        // jaw's root to 0.3 mm, narrower than one extrusion line, and Studio dropped it ("floating cantilever", Dec 21)
        pts = [[R_rc - (h - rail_h - 0.5), zb - 0.5], [R_rc + (h - rail_h - 0.5), zb - 0.5],
               [R_rc + h, zb + rail_h], [R_rc + h + 0.35, zb + rail_h + 0.35],
               [R_rc - h, zb + rail_h + 0.35], [R_rc - h, zb + rail_h]];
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
        translate([0, 0, flange_z0 - 0.01]) cylinder(r = R_br_bore, h = bracket_z_top, $fn = fn_ring);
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
        rotate([0, 0, ab]) translate([R_leg_in, 0, 0]) bump_solid(bump_h, bump_w, ret_bump_z0, ret_bump_z1, -1, both_ends = true);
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
        translate([0, outer_y + 0.1, asm_total_thick / 2]) teardrop_hole_y(insert_q20_d, insert_q20_depth + 0.1, bracket_hole_tip);
        for (sx = [-20, 20]) translate([sx, outer_y + 0.1, asm_total_thick / 2]) teardrop_hole_y(insert_m5_d, insert_m5_depth + 0.1, bracket_hole_tip);
    }
}

trunnion_face_r = R_outer + 25.0;      // trunnion outer face distance from the lens axis
module tilt_trunnion_local() {
    outer_y = trunnion_face_r;
    difference() {
        bracket_blank() plan_trunnion(outer_y, R_outer + 4.0);
        translate([0, outer_y + 0.1, asm_total_thick / 2]) teardrop_hole_y(trunnion_hole_d, trunnion_hole_depth + 0.1, bracket_hole_tip);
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
        else if (kind == "trunnion_v3") tilt_trunnion_v3_local();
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
z_pivot_ring = gen3 ? bracket_z_top / 2 : asm_total_thick / 2;   // pivot axis height in ring coords (v3: middle of the trunnion face, for the socket walls)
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
echo(str("STANDGEN ", bezel_gen));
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
assert(cover_bump_h == 0 || (cover_bump_h > cover_clear && cover_bump_h - cover_clear < 0.3), "cover ribs: want a light (0.05..0.3 mm) interference");   // 0 = ribs off (checks only)
assert(cl_strain <= 0.025, "cover latch: snap strain over the PETG repeated limit (2.5 %)");
assert(cover_latch_hook <= skirt_wall - skirt_lead - 0.2 + 1e-6, "cover latch nose must land on the flat skirt back face");
assert(cover_latch_gap + cover_latch_hook <= 2.0, "cover latch nose overhang > 2 mm (support-scan limit)");
assert(cover_latch_nose_w + cover_latch_t < cover_latch_len, "cover latch nose longer than the free arm");
// latches must stay clear of the bracket legs + ears (centre +- (bracket_width/2 + ear_w) at R_leg_in) at 0/90/180/270
cl_half_deg  = (cl_span / 2) * deg_per_mm(R_latch);
br_half_deg  = (bracket_width / 2 + ear_w) * deg_per_mm(R_leg_in);
function cover_latch_angle(k) = cover_tab_angle - cover_latch_shift + k * 360 / cover_latch_n;   // front cover, ring coords
cl_root_clear_deg = 45 - cover_latch_shift - cl_half_deg - br_half_deg;     // root end vs the bracket legs + ears
cl_tip_gap_mm     = 2 * (cover_latch_shift - cl_half_deg) / deg_per_mm(R_latch);   // front tip to rear tip in one gap (4 latches)
assert(cl_root_clear_deg > 3 && abs((cover_tab_angle % 90) - 45) < 1e-6, "cover latch would reach a bracket");
assert(cover_latch_n == 4 || cover_latch_n == 2 || cover_latch_n == 0, "cover latch layout: 4 (lock v2), 2 (Dec 17) or 0 (friction only)");
assert(cover_latch_n != 4 || cl_tip_gap_mm >= 8, str("front and rear cover latches in one bracket gap: tips only ", cl_tip_gap_mm, " mm apart (want >= 8 for a finger)"));
assert(cover_latch_n != 2 || abs(cover_latch_shift) < 1e-6, "2 latches (Dec 17 layout) sit on the gap centre: cover_latch_shift = 0");
assert(cover_pad_len >= cl_span && cover_pad_len <= cl_span + 2, "cover pad: under the whole latch, and at most 2 mm past its root (lock v2: the back-face bracket flange starts ~1 mm beyond)");
if (cover_latch_n == 0) echo("WARNING: cover_latch_n = 0 builds the old friction-only lens cover (time calibration only; not a safe sun block hold)");
echo(str("COVER: disc D ", 2 * R_cover, " x ", cover_t, " mm | plug D ", 2 * R_cover_plug, " x ", cover_plug_h,
         " | ", cover_latch_n, " latches from ", cover_latch_angle(0), " deg every ", cover_latch_n > 0 ? 360 / cover_latch_n : 0, ", arm ", cover_latch_t, " x ", cl_H, " x ", cover_latch_len,
         " mm, hook ", cover_latch_hook, " mm, snap strain ", round(cl_strain * 10000) / 100, " % (limit 2.5), force ",
         round(cl_force * 10) / 10, " N/arm, clear of brackets by ", round(cl_root_clear_deg * 10) / 10, " deg",
         cover_latch_n == 4 ? str(", front/rear tips ", round(cl_tip_gap_mm * 10) / 10, " mm apart") : ""));
// rear cover = lens_cover turned over (see the REAR COVER note in the parameters)
rc_rail_in = R_rc - rail_top_w / 2;                          // inner edge of the dovetail rails on the back face
assert(R_cover < R_br_bore - 0.5, "rear cover disc must pass inside the bracket flanges (R_br_bore)");
br_jaw_root = R_rc - (rail_top_w + dovetail_taper + dovetail_clearance) / 2 - R_br_bore;   // thinnest root: the slot's wide end
assert(br_jaw_root >= bracket_jaw_min, str("bracket inner dovetail jaw root ", br_jaw_root, " mm < ", bracket_jaw_min, ": Studio drops it"));
echo(str("BRACKET JAW: inner jaw root ", round(br_jaw_root * 100) / 100, " mm (min ", bracket_jaw_min, ") | bore R ", R_br_bore));
assert(R_cover < rc_rail_in - 0.5, "rear cover disc must stay inside the dovetail rails on the back face");
assert(cover_plug_h < base_thick - 1, "rear cover plug would reach the relief / lens in the rear bore");
assert(abs((cover_tab_angle % 90) - 45) < 1e-6, "rear cover reuses the front latch layout: latches on the 45 deg diagonals");
if (cover_latch_n == 0) echo("WARNING: with cover_latch_n = 0 the rear cover has no latch either: it would fall off the back");
echo(str("REAR COVER: 2nd lens_cover turned over, latches at ", [for (k = [0 : max(cover_latch_n, 1) - 1]) (720 - cover_latch_angle(k)) % 360],
         " deg | disc R ", R_cover, " vs bracket flange R ", R_br_bore, " (", round((R_br_bore - R_cover) * 100) / 100, " mm) and rails R ", rc_rail_in,
         " | plug ", cover_plug_h, " of ", base_thick, " mm bore"));
// ---- ring screws + lens springs (section 7) --------------------------------------
ring_screw_r      = R_pin;                                                   // centre of the solid band 150.9 .. 162.3
ring_screw_angles = [for (a = bracket_angles) a + ring_screw_phase];
rail_half_deg     = rail_len * deg_per_mm(R_rc) / 2;
jig_a0            = rail_half_deg + jig_stop_gap * deg_per_mm(R_rc);          // jig end face, pushed against the rail's + end
jig_a1            = ring_screw_phase + 6.0;
jig_r0            = R_clear - jig_lip_clear - jig_lip_w;
jig_r1            = R_rear_out - 0.5;
jig_drill_depth   = jig_h + rear_thick + ring_screw_pilot_dep;               // 2.5 mm drill, measured from the jig top
assert(ring_screw_pilot_dep < front_mate_z - 1.5, "ring screw pilot would come out of the front (sun) face");
assert(ring_screw_len - rear_thick >= 4 && ring_screw_len - rear_thick <= ring_screw_pilot_dep - 0.5,
       "ring screw: want >= 4 mm in the front ring and its tip >= 0.5 mm above the pilot bottom");
assert(ring_screw_r - m3_hole_d / 2 - ring_screw_min_wall >= R_pocket, "ring screw hole too close to the lens pocket");
assert(ring_screw_r + ring_screw_head_d / 2 <= R_rear_out, "ring screw head hangs over the rear ring OD");
assert(jig_a1 > ring_screw_phase + m3_hole_d * deg_per_mm(R_pin) && jig_a0 < ring_screw_phase - 3, "drill jig does not cover the screw angle");
echo(str("RING SCREWS: 4x M3 x ", ring_screw_len, " at ", ring_screw_angles, " deg, R ", ring_screw_r, " | ",
         ring_screws_on ? "holes printed in the rings" : "rings as printed: drill with ring_drill_jig",
         " | drill 2.5 mm to ", jig_drill_depth, " mm below the jig top; jig off, then 3.4 mm through the rear ring only (", rear_thick, " mm from the back face)"));

R_spring_fit  = lens_spring_od / 2;                                           // nominal lens edge for this set
spr_out       = R_pocket - spring_wall_gap;                                   // outer face of the outer peaks
spr_in        = R_spring_fit - spring_preload;                                // inner face of the inner peaks (free)
spr_mid       = (spr_out - spring_t / 2 + spr_in + spring_t / 2) / 2;         // wave centre line radius
spr_a         = (spr_out - spring_t / 2 - spr_in - spring_t / 2) / 2;         // wave half-amplitude (free)
spr_len       = spring_waves * spring_lambda;                                 // arc length along the centre line
spr_deg       = spr_len / spr_mid * 180 / PI;
spr_lens_min  = 2 * (spr_in + spring_c_min);                                  // lens OD window of this set
spr_lens_max  = 2 * (spr_in + min(spring_c_max, 2 * spr_a));
assert(spring_h <= pocket_depth - 0.3, "lens spring taller than the pocket: it would touch the rear ring");
assert(spr_a > 0.3, "lens spring set too big for the pocket: nothing left to spring");
assert(spring_n * spr_deg < 360 - spring_n * 3, "lens springs do not fit round the pocket");
assert(spr_in + spring_c_min > R_contact_in + 0.2, "smallest lens of this set would miss the contact land");
echo(str("LENS SPRINGS: set for lens OD ", lens_spring_od, ": ", spring_n, " x ", round(spr_len), " mm wave strips, ", spring_t, " x ",
         spring_h, " mm, wave ", spring_lambda, " mm, free gap ", round((spr_out - spr_in) * 100) / 100, " mm | fits lens OD ",
         round(spr_lens_min * 10) / 10, " .. ", round(spr_lens_max * 10) / 10, " (bare pocket: up to ", 2 * R_pocket - 0.4, ")"));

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
        if (cover_latch_n > 0) for (k = [0 : cover_latch_n - 1]) rotate([0, 0, cover_latch_angle(k)]) cover_latch();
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

// ---- ring screws (section 7A) -------------------------------------------------
module ring_screw_holes_rear() {        // clearance holes through the rear ring (ring_screws = true)
    for (a = ring_screw_angles) rotate([0, 0, a]) translate([ring_screw_r, 0, front_mate_z - 0.1])
        cylinder(d = m3_hole_d, h = rear_thick + 0.3, $fn = fn_hole);
}
module ring_screw_holes_front() {       // blind pilots from the mating face into the front ring
    for (a = ring_screw_angles) rotate([0, 0, a]) translate([ring_screw_r, 0, front_mate_z - ring_screw_pilot_dep])
        cylinder(d = ring_screw_pilot_d, h = ring_screw_pilot_dep + 0.1, $fn = fn_hole);
}
module ring_screws_world(core = false) {   // the 4 screws as fitted (core = thread minor diameter only, for the depth check)
    for (a = ring_screw_angles) rotate([0, 0, a]) translate([ring_screw_r, 0, 0]) {
        translate([0, 0, asm_total_thick - ring_screw_len]) cylinder(d = core ? 2.4 : 3.0, h = ring_screw_len, $fn = 24);
        if (!core) translate([0, 0, asm_total_thick]) cylinder(d = ring_screw_head_d, h = ring_screw_head_h, $fn = 24);
    }
}
// keep-out round each hole: hole + ring_screw_min_wall, full depth of the screw (used by the rscrew_* interference tests)
module ring_screw_keepout() {
    for (a = ring_screw_angles) rotate([0, 0, a]) translate([ring_screw_r, 0, front_mate_z - ring_screw_pilot_dep - 1])
        cylinder(d = m3_hole_d + 2 * ring_screw_min_wall, h = rear_thick + ring_screw_pilot_dep + 1, $fn = 32);
}
// drill jig, in ring coordinates for the screw past bracket angle a: sits on the back face, its lip in the rear bore, its
// end face pushed against the + end of that bracket's dovetail rail (bracket slid off first). One jig does all 4 holes.
module ring_drill_jig_world(a = 0) {
    zb = asm_total_thick;
    rotate([0, 0, a]) difference() {
        union() {
            cl_arc(jig_a0, jig_a1, jig_r0, jig_r1, zb, zb + jig_h);
            cl_arc(jig_a0, jig_a1, jig_r0, R_clear - jig_lip_clear, zb - jig_lip_h, zb + 0.01);
        }
        rotate([0, 0, ring_screw_phase]) translate([ring_screw_r, 0, zb - 1]) cylinder(d = jig_guide_d, h = jig_h + 2, $fn = 24);
    }
}
// print orientation: top face on the bed, lip up; centred near the origin
module ring_drill_jig() {
    am = (jig_a0 + jig_a1) / 2; rm = (jig_r0 + jig_r1) / 2;
    translate([0, 0, asm_total_thick + jig_h]) rotate([180, 0, 0]) translate([0, -rm, 0]) rotate([0, 0, 90 - am]) ring_drill_jig_world(0);
}

// ---- lens springs (section 7B) -------------------------------------------------
// One wave strip, centre line r(s) = spr_mid + spr_a * cos(2 pi s / lambda): both ends and every lambda an OUTER peak
// (on the pocket wall), every lambda/2 + k lambda an INNER peak (on the lens edge). 2D profile in XY, extruded along Z,
// so it flexes in the print plane (AGENTS.md rule 4). Drawn from angle 0 to spr_deg.
function spr_c(s) = let(th = s / spr_mid * 180 / PI, r = spr_mid + spr_a * cos(360 * s / spring_lambda)) [r * cos(th), r * sin(th)];
function spr_n(s) = let(d = 0.05, p0 = spr_c(s - d), p1 = spr_c(s + d), tx = p1[0] - p0[0], ty = p1[1] - p0[1], L = sqrt(tx * tx + ty * ty))
                    [ty / L, -tx / L];       // unit normal, pointing outward
module lens_spring_2d() {
    n = ceil(spr_len / 0.6);
    outer = [for (i = [0 : n]) let(s = spr_len * i / n, c = spr_c(s), m = spr_n(s)) c + m * spring_t / 2];
    inner = [for (i = [n : -1 : 0]) let(s = spr_len * i / n, c = spr_c(s), m = spr_n(s)) c - m * spring_t / 2];
    polygon(concat(outer, inner));
}
module lens_spring() { linear_extrude(spring_h) lens_spring_2d(); }
// fitted in the pocket (ring coords): standing on the contact land, spaced evenly round the lens
module lens_springs_world() {
    for (k = [0 : spring_n - 1]) rotate([0, 0, k * 360 / spring_n]) translate([0, 0, front_contact_z]) lens_spring();
}
// print orientation: centred, flat on the bed
module lens_spring_print() { translate([0, -spr_mid, 0]) rotate([0, 0, 90 - spr_deg / 2]) lens_spring(); }

// world placement
module stand_upright_world(side) {
    if (side > 0) translate([stand_x_out, 0, 0]) multmatrix([[0, 0, -1, 0], [-1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1]]) stand_upright_print();
    else          translate([-stand_x_out, 0, 0]) multmatrix([[0, 0, 1, 0], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1]]) stand_upright_print();
}
module stand_ties_world() {
    for (yc = [-tie_u, tie_u]) translate([0, yc, 0]) { stand_half_tie(); rotate([0, 0, 180]) stand_half_tie(); stand_tie_key(); }
}
module stand_ties3_world() {
    for (yc = [-tie_u, tie_u]) translate([0, yc, 0]) { stand_half_tie_v3(); rotate([0, 0, 180]) stand_half_tie_v3(); stand_tie_key(); }
}
module tie_wedges_world() { for (yc = [-tie_u, tie_u], sd = [1, -1]) tie_wedge_world(yc, sd); }
module stand_knobs_world() {
    translate([stand_x_out, 0, stand_pivot_h]) rotate([0, 90, 0]) stand_knob();
    translate([-stand_x_out, 0, stand_pivot_h]) rotate([0, -90, 0]) stand_knob();
}
module stand_skids_world() { stand_skid(); rotate([0, 0, 180]) stand_skid(); }
module stand_pins_world() { for (sx = [-1, 1]) translate([sx * skid_xc, 0, pin_z]) rotate([45, 0, 0]) translate([0, 0, -lockpin_s / 2]) stand_pin(); }
ss_what = "all";                       // "all" | "posts" | "skids" | "pins" | "ties" | "knobs" | "wedges" (verify/stand_check.py)
module stand_static() {
    if (ss_what == "all" || ss_what == "posts") { stand_upright_world(1); stand_upright_world(-1); }
    if (ss_what == "all" || ss_what == "skids") stand_skids_world();
    if (ss_what == "all" || ss_what == "pins")  stand_pins_world();
    if (ss_what == "all" || ss_what == "ties")  { if (gen3 && tie_gen == 4) stand_ties4_world(); else if (gen3) stand_ties3_world(); else stand_ties_world(); }
    if (ss_what == "all" || ss_what == "knobs") { if (!gen3) stand_knobs_world(); }   // v3: the knobs turn with the bezel (moving_solids "pivot")
    if (gen3 && (ss_what == "all" || ss_what == "wedges")) { if (tie_gen == 4) tie4_keys_world(); else tie_wedges_world(); }   // v4: the draw keys
}
module tilt_frame(e) { translate([0, 0, stand_pivot_h]) rotate([90 + e, 0, 0]) translate([0, 0, -z_pivot_ring]) children(); }
// solid stand-in for everything that tilts (used by verify/stand_check.py)
ms_what = "all";                       // "all" | "printed" | "lens" | "rail" | "pivot" (v3 puck / washer / knob)
module moving_solids() {
    if (ms_what == "all" || ms_what == "printed") {
        for (i = [0 : num_segments - 1]) { front_segment(i); rear_segment(i); }
        place_bracket(270) tripod_boss_local();
        place_bracket(0)   if (gen3) tilt_trunnion_v3_local(); else tilt_trunnion_local();
        place_bracket(180) if (gen3) tilt_trunnion_v3_local(); else tilt_trunnion_local();
        place_bracket(90)  focal_rail_bracket_local();
        translate([0, R_rail, z_focus - 12]) focal_target_collar();
    }
    if (gen3 && (ms_what == "all" || ms_what == "pivot")) pivot_hw_world();     // puck + stud, keyed washer and knob turn with the bezel
    if (ms_what == "all" || ms_what == "rail")
        translate([0, R_rail, rail_box_bot_z + 2]) translate([-10, -10, 0]) cube([20, 20, rail_tip_z - rail_box_bot_z - 2]);
    if (ms_what == "all" || ms_what == "lens")
        translate([0, 0, z_lens_bot]) cylinder(r = R_lens, h = lens_edge_thick, $fn = fn_ring);
}
stand_tilt = 30;                       // preview angle for render_part = "stand_assembly"
module stand_assembly() {
    color([0.55, 0.55, 0.6]) stand_static();
    tilt_frame(stand_tilt) { full_assembly(); if (gen3) color([0.85, 0.3, 0.3]) pivot_hw_world(); }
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
// v3 (section 8): SEAM KEYS, LENS SPRINGS, PRINTED PIVOT, TIE FIT
// =============================================================================
// ---- A. seam keys --------------------------------------------------------------
module seam_key() { linear_extrude(seam_key_h) bowtie_2d(0); }           // print 8x (4 front seams + 4 rear seams)
module seam_keys_world() {
    for (a = front_seam_angles) rotate([0, 0, a]) translate([R_pin, 0, front_mate_z - seam_key_pocket + 0.1]) rotate([0, 0, 90]) seam_key();
    for (a = rear_seam_angles)  rotate([0, 0, a]) translate([R_pin, 0, asm_total_thick - seam_key_pocket + 0.1]) rotate([0, 0, 90]) seam_key();
}
assert(!gen3 || R_pin - key_wing / 2 - key_clear > R_pocket + 1.2, "seam key pocket too close to the lens pocket");
assert(!gen3 || seam_key_pocket < rear_thick - 1.5, "rear seam key pocket leaves < 1.5 mm under it");
assert(!gen3 || seam_key_pocket < front_mate_z - front_contact_z + 2.5, "front seam key pocket too deep");

// ---- B. lens springs v3 --------------------------------------------------------
spr3_out    = R_pocket - spring3_wall_gap;                    // outer face of the outer peaks
spr3_in     = R_contact_in + spring3_in_gap;                  // inner face of the inner peaks (free)
function spr3_mid(t) = (spr3_out - t / 2 + spr3_in + t / 2) / 2;
function spr3_a(t)   = (spr3_out - spr3_in - t) / 2;
spr3_len    = spring3_waves * spring3_lambda;
spr3_deg    = spr3_len / spr3_mid(spring3_t) * 180 / PI;
spring3_centres = [for (q = [0 : 3]) each [90 * q + 45 - 21.5, 90 * q + 45 + 21.5]];   // 2 per front quarter, clear of the front seams
spr3_lens_min = 2 * (spr3_in + spring3_c_min);
spr3_lens_max = 2 * (spr3_in + min(spring3_c_max, 2 * spr3_a(spring3_t)));
function wv_c(s, rm, a, lam) = let(th = s / rm * 180 / PI, r = rm + a * cos(360 * s / lam)) [r * cos(th), r * sin(th)];
function wv_n(s, rm, a, lam) = let(d = 0.05, p0 = wv_c(s - d, rm, a, lam), p1 = wv_c(s + d, rm, a, lam), tx = p1[0] - p0[0], ty = p1[1] - p0[1],
                                   L = sqrt(tx * tx + ty * ty)) [ty / L, -tx / L];
module wave_strip_2d(t, rm, a, lam, len) {
    n = ceil(len / 0.6);
    outer = [for (i = [0 : n]) let(s = len * i / n) wv_c(s, rm, a, lam) + wv_n(s, rm, a, lam) * t / 2];
    inner = [for (i = [n : -1 : 0]) let(s = len * i / n) wv_c(s, rm, a, lam) - wv_n(s, rm, a, lam) * t / 2];
    polygon(concat(outer, inner));
}
// one v3 spring drawn from angle 0 to spr3_deg (its own centre line), standing at z = 0 .. spring3_h
module lens_spring3(t = spring3_t) {
    rm = spr3_mid(t); a = spr3_a(t); deg = spr3_len / rm * 180 / PI;
    difference() {
        linear_extrude(spring3_h) union() {
            wave_strip_2d(t, rm, a, spring3_lambda, spr3_len);
            for (e = [0, deg]) rotate([0, 0, e]) translate([spr3_out - 0.4, -spring3_tab_w / 2]) square([spring3_tab_len + 0.4, spring3_tab_w]);
        }
        // 45 deg lead-in on the top inner edge: the lens edge slides the inner peaks outward instead of landing on them
        rotate([0, 0, -5]) rotate_extrude(angle = deg + 10, $fn = 720)
            polygon([[spr3_in - 2, spring3_h - spring3_lead], [spr3_in, spring3_h - spring3_lead], [spr3_in + spring3_lead + 0.05, spring3_h + 0.05], [spr3_in - 2, spring3_h + 0.05]]);
    }
}
function spr3_ends(c) = [c - spr3_deg / 2, c + spr3_deg / 2];
module lens_springs3_world(t = spring3_t) {
    for (c = spring3_centres) rotate([0, 0, c - spr3_deg / 2]) translate([0, 0, front_contact_z]) lens_spring3(t);
}
module spring3_slots() {                // in the v3 front ring: one slot per spring end, open toward the mating face
    for (c = spring3_centres, e = spr3_ends(c)) rotate([0, 0, e])
        translate([R_pocket - 0.2, -(spring3_tab_w / 2 + spring3_slot_clear), front_contact_z - 0.01])
            cube([spr3_out + spring3_tab_len + spring3_slot_clear - (R_pocket - 0.2), spring3_tab_w + 2 * spring3_slot_clear, pocket_depth + 0.2]);
}
module lens_spring3_print(t = spring3_t) {
    rm = spr3_mid(t); deg = spr3_len / rm * 180 / PI;
    translate([0, -rm, 0]) rotate([0, 0, 90 - deg / 2]) lens_spring3(t);
}
assert(!gen3 || spring3_h <= pocket_depth - 0.3, "v3 lens spring taller than the pocket");
assert(!gen3 || spr3_a(spring3_t) > 0.5, "v3 lens spring: no room left to spring");
assert(!gen3 || spr3_in >= R_contact_in, "v3 lens spring inner peaks must stand on the land");
assert(!gen3 || min([for (i = [0 : len(spring3_centres) - 1]) let(d = spring3_centres[(i + 1) % len(spring3_centres)] - spring3_centres[i]) (d + 360) % 360]) > spr3_deg + 2 * (spring3_tab_w + 2) * 180 / (PI * R_pocket),
       "v3 lens springs overlap");
assert(!gen3 || min([for (c = spring3_centres, e = spr3_ends(c), f = front_seam_angles) abs(((e - f + 540) % 360) - 180)]) * PI * R_pocket / 180 > 6,
       "a v3 spring slot is within 6 mm of a front seam");
if (gen3) echo(str("LENS SPRINGS v3: ", spring3_n, " x ", round(spr3_len), " mm wave strips (", spring3_waves, " waves, ", spring3_t, " x ", spring3_h,
         " mm, test ", spring3_t_soft, " / ", spring3_t_firm, "), end tabs in wall slots, ", spring3_lead, " mm lead-in | fits lens OD ",
         round(spr3_lens_min * 10) / 10, " .. ", round(spr3_lens_max * 10) / 10, " (bare pocket up to ", 2 * R_pocket - 0.4, ")"));

// ---- C. printed pivot: trunnion socket, puck + stud, keyed washer, knob ------------------------------------------
trunnion3_face = trunnion_face_r - puck_proud;                // v3 trunnion outer face
puck_len       = puck_depth + puck_proud - 0.3;               // the puck stops 0.3 short of the socket floor
stud_thread_z0 = brake_boss_h + 1.0;                          // plain 8 mm root inside the post's boss bore, thread beyond
stud_len       = brake_boss_h + upright_t + washer_t + knob_engage;
pivot_minor_r  = pivot_thread_d / 2 - pivot_thread_depth;
// 90 deg trapezoid thread profile along the axis (u = 0 .. pitch): root, 45 deg flank, crest, 45 deg flank
function thr_rise(u) = let(H = pivot_thread_depth, w = (pivot_pitch - 2 * H), wr = w * 0.55, wc = w - wr)
    u < wr ? 0 : u < wr + H ? u - wr : u < wr + H + wc ? H : max(0, H - (u - wr - H - wc));
module thread_section_2d(grow = 0, n = 96) {
    polygon([for (i = [0 : n - 1]) let(th = 360 * i / n, u = (pivot_pitch - pivot_pitch * i / n) % pivot_pitch,
                                       r = pivot_minor_r + thr_rise(u) + grow) [r * cos(th), r * sin(th)]]);
}
// right-hand thread solid (everything inside the thread surface), z = 0 .. len
module thread_rod(len, grow = 0) {
    linear_extrude(height = len, twist = -360 * len / pivot_pitch, slices = ceil(len / pivot_pitch * 24), convexity = 6) thread_section_2d(grow);
}
// puck local frame: stud axis = +Z (radially outward from the lens axis), puck face at z = 0, puck body below. Diamond corners along X and Y.
module pivot_puck_local() {
    difference() {
        union() {
            translate([0, 0, -puck_len]) linear_extrude(puck_len) rotate(45) square(puck_s, center = true);
            cylinder(d = pivot_thread_d, h = stud_thread_z0, $fn = 48);                 // plain root through the boss bore, ending flush with the thread
            // the join overlaps only inside the thread's minor radius: a full-diameter 0.01 mm overlap left float32 slivers (8 doubled edges, Dec 21)
            translate([0, 0, stud_thread_z0 - 0.5]) cylinder(r = pivot_minor_r - 0.05, h = 1, $fn = 48);
            translate([0, 0, stud_thread_z0]) thread_rod(stud_len - stud_thread_z0);
        }
        // flat for the keyed washer, from just past the boss to the tip
        translate([pivot_flat, -10, stud_thread_z0]) cube([10, 20, stud_len]);
        // 0.8 mm tip chamfer
        translate([0, 0, stud_len - 0.8]) difference() { cylinder(r = 10, h = 2, $fn = 32); translate([0, 0, -0.01]) cylinder(r1 = pivot_thread_d / 2, r2 = pivot_thread_d / 2 - 0.8, h = 0.82, $fn = 48); }
    }
}
module pivot_washer_local() {               // washer local frame = puck frame, bottom face on the post's outer face
    translate([0, 0, brake_boss_h + upright_t]) difference() {
        cylinder(d = washer_d, h = washer_t, $fn = 96);
        translate([0, 0, -1]) intersection() {
            cylinder(d = pivot_thread_d + 0.4, h = washer_t + 2, $fn = 48);
            translate([-10, -10, 0]) cube([10 + pivot_flat + washer_key_clear, 20, washer_t + 2]);
        }
    }
}
module knob3_blank() {
    difference() {
        hull() for (i = [0 : knob_lobes - 1]) rotate([0, 0, i * 360 / knob_lobes]) translate([knob3_d / 2 - 6, 0, 0]) cylinder(r = 6, h = knob3_h, $fn = 32);
        for (i = [0 : knob_lobes - 1]) rotate([0, 0, (i + 0.5) * 360 / knob_lobes]) translate([knob3_d / 2 + 2.5, 0, -1]) cylinder(r = 6, h = knob3_h + 2, $fn = 32);
    }
}
module knob3_entry_chamfers() {
    translate([0, 0, -0.01]) cylinder(r1 = pivot_thread_d / 2 + pivot_thread_clear + 0.6, r2 = pivot_minor_r, h = 0.6 + pivot_thread_clear + pivot_thread_depth, $fn = 48);
    translate([0, 0, knob3_h + 0.01]) mirror([0, 0, 1]) cylinder(r1 = pivot_thread_d / 2 + pivot_thread_clear + 0.6, r2 = pivot_minor_r, h = 0.6 + pivot_thread_clear + pivot_thread_depth, $fn = 48);
}
// knob in the puck frame (its thread cut with the stud's own rod, so the two helices line up)
module pivot_knob_local() {
    z0 = brake_boss_h + upright_t + washer_t;
    difference() {
        translate([0, 0, z0]) knob3_blank();
        translate([0, 0, stud_thread_z0]) thread_rod(z0 + knob3_h + 2 - stud_thread_z0, pivot_thread_clear);
        translate([0, 0, z0]) knob3_entry_chamfers();
    }
}
module pivot_knob_print() {                 // bearing face on the bed
    difference() {
        knob3_blank();
        translate([0, 0, -1]) thread_rod(knob3_h + 2, pivot_thread_clear);
        knob3_entry_chamfers();
    }
}
module tilt_trunnion_v3_local() {
    outer_y = trunnion3_face;
    difference() {
        bracket_blank() plan_trunnion(outer_y, R_outer + 4.0);
        translate([0, outer_y + 0.1, z_pivot_ring]) rotate([90, 0, 0]) linear_extrude(puck_depth + 0.1) rotate(45) square(puck_s + 2 * puck_clear, center = true);
    }
}
// pivot hardware for the trunnion at bracket angle a (0 or 180), ring coordinates
module pivot_at(a) { place_bracket(a) translate([0, trunnion_face_r, z_pivot_ring]) rotate([-90, 0, 0]) children(); }
pivot3_what = "all";                    // "all" | "puck" | "washer" | "knob" (checks)
module pivot_hw_world() {
    for (a = [0, 180]) pivot_at(a) {
        if (pivot3_what == "all" || pivot3_what == "puck")   pivot_puck_local();
        if (pivot3_what == "all" || pivot3_what == "washer") pivot_washer_local();
        if (pivot3_what == "all" || pivot3_what == "knob")   { if (bezel_fix_gen == 4) flower_knob_local(); else pivot_knob_local(); }
    }
}
sock_half = (puck_s + 2 * puck_clear) / sqrt(2);
assert(!gen3 || z_pivot_ring - sock_half >= 2.0 && bracket_z_top - (z_pivot_ring + sock_half) >= 2.0, "v3 trunnion: < 2 mm round the puck socket");
assert(!gen3 || puck_s / 2 > pivot_thread_d / 2 + 2.5, "puck face too small round the stud");
assert(!gen3 || pivot_thread_d < pivot_bolt_d - 0.3, "stud does not pass the post's printed bore");
assert(!gen3 || washer_d <= 2 * upright_top_r, "washer wider than the post's round top");
assert(!gen3 || pivot_flat >= pivot_minor_r - 0.01, "washer flat cuts into the stud core");
pivot_core_area = PI * pivot_minor_r * pivot_minor_r;
if (gen3) echo(str("PIVOT v3: printed puck + stud (thread ", pivot_thread_d, " x ", pivot_pitch, ", 90 deg, core ", round(pivot_core_area), " mm2), ",
         "keyed washer D", washer_d, ", knob D", knob3_d, " | pivot axis at z ", z_pivot_ring, " in the bezel | socket walls ",
         round((z_pivot_ring - sock_half) * 100) / 100, " mm"));
echo(str("PIVOTNUM ", pivot_minor_r, " ", washer_d, " ", pivot_thread_d, " ", puck_s, " ", pivot_pitch, " ", pivot_thread_depth));

// ---- D. tie fit -------------------------------------------------------------------
module tie3_tongue2d() {
    sx = skid_x_in; nh = tie_dt_neck / 2; d = tie_dt_depth;
    intersection() {
        offset(delta = -tie3_relief) polygon([[sx - 3, -nh], [sx, -nh], [sx + d, -nh - d], [sx + d, nh + d], [sx, nh], [sx - 3, nh]]);
        translate([sx - 5, -50]) square([5 + d - tie3_relief - tie3_back_relief, 100]);
    }
}
module stand_half_tie_v3() {            // +X half tie in world position, prints standing like this (z = 0 on the bed); print 4x
    linear_extrude(tie_h) difference() {
        union() { translate([tie_center_gap / 2, -tie_w / 2]) square([skid_x_in - 0.1 - tie_center_gap / 2, tie_w]); tie3_tongue2d(); }
        bowtie_tie2d(tie_key_clear);
    }
}
tie3_back_gap = (tie_dt_depth + tie_dt_clear) - (tie_dt_depth - tie3_relief - tie3_back_relief);
module tie_wedge() {                     // print: profile in XY (x = thickness, y = along the channel, head at +y), 12 mm tall
    L = tie_h;
    linear_extrude(tie_wedge_w) polygon([[0, 0], [tie_wedge_t0, 0], [tie_wedge_t1, L], [tie_wedge_t1 + 1.5, L],
                                         [tie_wedge_t1 + 1.5, L + tie_wedge_head], [0, L + tie_wedge_head]]);
}
// in the +X skid's channel at y = yc, behind the tongue (tongue at its nominal place), pushed down until it fills the back gap
tie_wedge_dz = 0;          // checks only: push the wedge this much further down (positive control: -3)
tie_wedge_z  = tie_h - (tie3_back_gap - tie_wedge_t0) / (tie_wedge_t1 - tie_wedge_t0) * tie_h + tie_wedge_dz;   // wedge bottom above the table
module tie_wedge_world(yc, side = 1) {
    xb = skid_x_in + tie_dt_depth - tie3_relief - tie3_back_relief;   // tongue back face
    rotate([0, 0, side > 0 ? 0 : 180]) translate([xb, side * yc + tie_wedge_w / 2, tie_wedge_z]) rotate([90, 0, 0]) tie_wedge();
}
assert(!gen3 || (tie3_back_gap > tie_wedge_t0 + 0.2 && tie3_back_gap < tie_wedge_t1 - 0.3), "tie wedge taper does not cover the back gap");
assert(!gen3 || tie_dt_neck - 2 * tie3_relief >= 8, "tie tongue neck < 8 mm after the relief");
if (gen3) echo(str("TIE v3: tongue ", tie3_relief, " mm smaller all round + ", tie3_back_relief, " at the back, back gap ", tie3_back_gap,
                   " mm, wedge ", tie_wedge_t0, " .. ", tie_wedge_t1, " mm: home ", round((tie_h - tie_wedge_z) * 10) / 10, " mm into the channel"));


// ---- E. tie v4: tapered draw key, no wedges (parameters in section E above) ---------------------------------------------------
// The key is a dumbbell: a neck and two heads. Its heads' inner faces bear on a shoulder in each half and lean in going up, so the key is
// narrower at the top. Pushing it down brings its narrow upper part between the shoulders: they are pulled toward the middle, which draws
// each tongue into the neck of its channel. Seated, the load from the shoulders cannot push the key up (taper below the friction angle).
tie4_t     = tan(tie4_taper);                                    // X change per mm of height, each bearing face
tie4_seat  = tie3_relief * sqrt(2) + tie_dt_clear;               // X travel that brings both tongue flanks onto the channel flanks (CAD channel)
tie4_top   = tie_h + tie4_plate_t;                               // tie top (plate top) above the table
tie4_sh0   = tie4_center_gap / 2 + tie4_neck_len;                // bearing shoulder X at the table, half in its CAD (undrawn) place
function tie4_sh(z) = tie4_sh0 - tie4_t * z;                     // shoulder X at height z (leans in going up)
tie4_out   = tie4_sh(tie4_key_z0) + tie4_key_head_l + 0.75;      // head cavity outer wall (vertical): clears the key's widest part
// slanted prism: [x0(z) .. x0(z) + len] x [-w/2, w/2] between heights za and zb, x0 = a + t * z
module tie4_lean(a, len, w, za, zb, t)
    hull() for (z = [za, zb]) translate([a + t * z, -w / 2, z]) cube([len, w, 0.001]);
module stand_half_tie_v4() {            // +X half tie, CAD (undrawn) place; prints upside down (plate on the bed); print 2 per tie
    difference() {
        union() {
            // same tongue as v3 (it goes into the printed skid). A lead-in chamfer was tried and dropped: the hulled flank was no longer
            // exactly the CAD flank and the contact check read 8 mm3 of overlap per end instead of 0
            linear_extrude(tie_h) union() { translate([tie4_center_gap / 2, -tie_w / 2]) square([skid_x_in - 0.1 - tie4_center_gap / 2, tie_w]); tie3_tongue2d(); }
            translate([tie4_center_gap / 2, -tie_w / 2, tie_h]) cube([skid_x_in - tie4_center_gap / 2, tie_w, tie4_plate_t]);      // plate over the bar
            translate([skid_x_in - 1, -tie4_lip_half, tie_h]) cube([tie4_lip + 1, 2 * tie4_lip_half, tie4_plate_t]);             // lip over the skid top
        }
        // neck channel, open to the centre end, up to just past the leaning shoulder
        tie4_lean(tie4_center_gap / 2 - 3, tie4_sh0 - tie4_center_gap / 2 + 3.5, tie4_key_neck + 2 * tie4_key_clear, -1, tie4_top + 1, -tie4_t);
        // head cavity: leaning bearing shoulder on the inside, vertical wall outside
        hull() for (z = [-1, tie4_top + 1]) translate([tie4_sh(z), -(tie4_key_head_w / 2 + tie4_key_clear), z])
            cube([tie4_out - tie4_sh(z), tie4_key_head_w + 2 * tie4_key_clear, 0.001]);
    }
}
// the key in world position at y = 0 (whole tie drawn in by tie4_seat), bottom at tie4_key_z0 + tie4_key_dz
module tie4_key_world() {
    zb = tie4_key_z0 + tie4_key_dz; zt = zb + tie4_key_h;
    ka = tie4_sh0 - tie4_seat + tie4_t * tie4_key_dz;            // head inner face X at z = 0 (deeper key: further in, so it bears harder)
    difference() {
        union() {
            for (m = [0, 1]) mirror([m, 0, 0]) hull() {
                tie4_lean(ka, tie4_key_head_l, tie4_key_head_w, zb + tie4_lead, zt, -tie4_t);
                tie4_lean(ka, tie4_key_head_l - tie4_lead, tie4_key_head_w - 2 * tie4_lead, zb, zb + 0.01, -tie4_t);   // bearing face stays straight
            }
            hull() for (z = [zb, zt]) translate([-(ka - tie4_t * z) - 0.5, -tie4_key_neck / 2, z]) cube([2 * (ka - tie4_t * z) + 1, tie4_key_neck, 0.001]);
        }
        // pull hole along Y through the neck near the top; teardrop (prints horizontal, nothing passes through it)
        translate([0, 0, zt - 2.5 - tie4_pull_d / 2]) rotate([90, 0, 0]) linear_extrude(tie4_key_head_w + 2, center = true)
            union() { circle(d = tie4_pull_d, $fn = 24); rotate(45) square(tie4_pull_d / 2); }
    }
}
module tie_key_v4() translate([0, 0, -tie4_key_z0]) tie4_key_world();   // print: as used, wide end on the bed
module stand_ties4_world() {            // both ties, drawn in (tongue flanks on the CAD channel flanks)
    for (yc = [-tie_u, tie_u]) translate([0, yc, 0]) for (r = [0, 180]) rotate([0, 0, r]) translate([-tie4_seat - tie4_draw_dx, 0, 0]) stand_half_tie_v4();
}
module tie4_keys_world() { for (yc = [-tie_u, tie_u]) translate([0, yc, 0]) tie4_key_world(); }
tie4_rise = tie4_shrink_max * sqrt(2) / tie4_t;                  // how much higher the key stops when the channel is tie4_shrink_max undersize
tie4_k_top = tie4_sh(tie4_key_z0 + tie4_key_h) - tie4_seat;      // head inner face X at the key top
assert(tie4_center_gap / 2 - tie4_seat > 0.1, "tie v4: the halves meet before the tongues are drawn in");
assert(tie4_key_z0 >= 0.2, "tie v4: the key would stand on the table");
assert(tie4_top - (tie4_key_z0 + tie4_rise) >= 6, "tie v4: < 6 mm of key in the slot when the channel is at its tightest");
assert(tie4_taper <= 12, "tie v4: taper too steep to stay put (PETG friction angle ~17 deg, keep a margin)");
assert(tie4_k_top >= 2, "tie v4: key heads meet at the top");
assert(tie4_key_z0 + tie4_key_h - 2.5 - tie4_pull_d >= tie4_top + 0.5, "tie v4: the pull hole sits inside the slot when the key is fully in");
assert(2 * tie4_k_top - tie4_pull_d >= 2, "tie v4: < 1 mm of key neck beside the pull hole");
assert(tie4_sh(tie4_top) - tie4_center_gap / 2 >= 3, "tie v4: < 3 mm of shoulder at the tie top");
assert(tie_w / 2 - tie4_key_head_w / 2 - tie4_key_clear >= 4, "tie v4: < 4 mm wall beside the key head");
assert(tie4_lip > tie_dt_depth + tie_dt_clear + 2 && tie4_lip < skid_end_w - 2, "tie v4: plate lip must pass the channel back and stay on the skid top");
if (tie_gen == 4) echo(str("TIE v4: draw key ", tie4_taper, " deg per face, tongues drawn in ", round(tie4_seat * 100) / 100,
                    " mm (CAD channel), key bottom ", tie4_key_z0, " mm above the table (up to ", round(tie4_rise * 10) / 10,
                    " mm higher in a tight channel), shoulder ", round((tie4_sh(tie4_top) - tie4_center_gap / 2) * 10) / 10, "..", tie4_neck_len,
                    " mm, plate ", tie4_plate_t, " mm, lip ", tie4_lip, " mm onto the skid top"));

// ---- F. bezel fix v4: press-fit seam keys and lens springs, printed ring pins, flower knob (parameters in section F above) ----------
// A. seam key v4: the v3 bowtie 0.10 mm under the pocket, 6 crush ribs (2 ends + the 4 slanted faces that take the pull-apart load)
function seam4_rib_centres() = let(
    Lp = key_len / 2 + key_clear, Wp = key_wing / 2 + key_clear, Np = key_neck / 2 + key_clear, NL = key_neck_len / 2,
    dx = Lp - NL, dy = Wp - Np, L = sqrt(dx * dx + dy * dy),
    o = seam4_rib_int - seam4_rib_r,                                           // centre this far outside the pocket wall (negative = inside)
    c = [-(Lp + NL) / 2 + dy / L * o, (Wp + Np) / 2 + dx / L * o])            // upper-left slanted face (outward normal up and right)
    concat([[-(Lp + o), 0], [Lp + o, 0]], [for (sx = [-1, 1], sy = [-1, 1]) [sx * c[0], sy * c[1]]]);
module seam_key_v4_2d() {
    union() {
        bowtie_2d(key_clear - seam4_body_clear);
        if (seam4_ribs) for (c = seam4_rib_centres()) translate(c) circle(r = seam4_rib_r, $fn = 24);
    }
}
module seam_key_v4() {                  // print flat; both ends have a 0.8 mm lead-in, so either face goes in first
    ld = 0.8; sc = 1 - seam4_lead / (key_len / 2);
    linear_extrude(ld, scale = 1 / sc) scale(sc) seam_key_v4_2d();
    translate([0, 0, ld - 0.01]) linear_extrude(seam_key_h - 2 * ld + 0.02) seam_key_v4_2d();
    translate([0, 0, seam_key_h - ld]) linear_extrude(ld, scale = sc) seam_key_v4_2d();
}
module seam_keys_v4_world() {
    for (a = front_seam_angles) rotate([0, 0, a]) translate([R_pin, 0, front_mate_z - seam_key_pocket + 0.1]) rotate([0, 0, 90]) seam_key_v4();
    for (a = rear_seam_angles)  rotate([0, 0, a]) translate([R_pin, 0, asm_total_thick - seam_key_pocket + 0.1]) rotate([0, 0, 90]) seam_key_v4();
}
// B. lens spring v4: v3 wave strip, a crush rib on each side of both end tabs, lead-ins on the top and bottom inner edges
module spring4_rib() {
    hull() {
        cylinder(r = 0.15, h = 0.01, $fn = 16);
        translate([0, 0, 0.5]) cylinder(r = spring4_rib_r, h = spring3_h - 1.0, $fn = 20);
        translate([0, 0, spring3_h - 0.01]) cylinder(r = 0.15, h = 0.01, $fn = 16);
    }
}
module lens_spring4(t = spring3_t) {
    rm = spr3_mid(t); a = spr3_a(t); deg = spr3_len / rm * 180 / PI;
    yr = spring3_tab_w / 2 + spring3_slot_clear + spring4_rib_int - spring4_rib_r;
    difference() {
        union() {
            linear_extrude(spring3_h) union() {
                wave_strip_2d(t, rm, a, spring3_lambda, spr3_len);
                for (e = [0, deg]) rotate([0, 0, e]) translate([spr3_out - 0.4, -spring3_tab_w / 2]) square([spring3_tab_len + 0.4, spring3_tab_w]);
            }
            if (spring4_ribs) for (e = [0, deg], s = [-1, 1]) rotate([0, 0, e]) translate([spr3_out + 0.75, s * yr, 0]) spring4_rib();
        }
        rotate([0, 0, -5]) rotate_extrude(angle = deg + 10, $fn = 720) {
            polygon([[spr3_in - 2, spring3_h - spring4_lead_top], [spr3_in, spring3_h - spring4_lead_top], [spr3_in + spring4_lead_top + 0.05, spring3_h + 0.05], [spr3_in - 2, spring3_h + 0.05]]);
            polygon([[spr3_in - 2, spring4_lead_bot], [spr3_in, spring4_lead_bot], [spr3_in + spring4_lead_bot + 0.05, -0.05], [spr3_in - 2, -0.05]]);
        }
    }
}
module lens_springs4_world(t = spring3_t) {
    for (c = spring3_centres) rotate([0, 0, c - spr3_deg / 2]) translate([0, 0, front_contact_z]) lens_spring4(t);
}
module lens_spring4_print(t = spring3_t) {
    rm = spr3_mid(t); deg = spr3_len / rm * 180 / PI;
    translate([0, -rm, 0]) rotate([0, 0, 90 - deg / 2]) lens_spring4(t);
}
// B2. spring ring: the 8 v4 wave strips (same angles, same tabs) joined by bands along the pocket wall between each pair of tabs
function arc_pts(r, a0, a1, n) = [for (i = [0 : n]) [r * cos(a0 + (a1 - a0) * i / n), r * sin(a0 + (a1 - a0) * i / n)]];
module arc_band_2d(r0, r1, a0, a1) { n = max(4, ceil(abs(a1 - a0) * 2)); polygon(concat(arc_pts(r1, a0, a1, n), arc_pts(r0, a1, a0, n))); }
module lens_spring_ring(t = spring3_t, ribs = true) {
    rm = spr3_mid(t); a = spr3_a(t); deg = spr3_len / rm * 180 / PI;
    nc = len(spring3_centres);
    yr = spring3_tab_w / 2 + spring3_slot_clear + ring_rib_int - spring4_rib_r;
    difference() {
        union() {
            linear_extrude(spring3_h) union() {
                for (c = spring3_centres) rotate([0, 0, c - deg / 2]) {
                    wave_strip_2d(t, rm, a, spring3_lambda, spr3_len);
                    for (e = [0, deg]) rotate([0, 0, e]) translate([spr3_out - 0.4, -spring3_tab_w / 2]) square([spring3_tab_len + 0.4, spring3_tab_w]);
                }
                for (i = [0 : nc - 1]) let(e0 = spring3_centres[i] + deg / 2, e1 = spring3_centres[(i + 1) % nc] - deg / 2 + (i == nc - 1 ? 360 : 0))
                    arc_band_2d(spr3_out - t, spr3_out, e0 - 0.3, e1 + 0.3);
            }
            if (ribs && spring4_ribs) for (c = spring3_centres, e = [-deg / 2, deg / 2], sd = [-1, 1])
                rotate([0, 0, c + e]) translate([spr3_out + ring_rib_at, sd * yr, 0]) spring4_rib();
        }
        rotate_extrude($fn = 1440) {
            polygon([[spr3_in - 2, spring3_h - spring4_lead_top], [spr3_in, spring3_h - spring4_lead_top], [spr3_in + spring4_lead_top + 0.05, spring3_h + 0.05], [spr3_in - 2, spring3_h + 0.05]]);
            polygon([[spr3_in - 2, spring4_lead_bot], [spr3_in, spring4_lead_bot], [spr3_in + spring4_lead_bot + 0.05, -0.05], [spr3_in - 2, -0.05]]);
        }
    }
}
module lens_spring_ring_world() { translate([0, 0, front_contact_z]) lens_spring_ring(); }
spring_ring_od = 2 * (spr3_out + spring3_tab_len);
assert(!gen3 || !spring_ring || spr3_out - spring3_t > spr3_lens_max / 2 + 0.5, "spring ring (v3 rings only): the bands along the wall would touch the largest lens the springs take");
assert(!gen3 || !spring_ring || ring_rib_at + spring4_rib_r <= spring3_tab_len + spring3_slot_clear && ring_rib_at - spring4_rib_r > R_pocket - spr3_out, "spring ring: tab rib must sit on the tab, inside the slot");
if (spring_ring) echo(str("SPRING RING: one part, ", round(spring_ring_od * 10) / 10, " mm across, ", spring3_n, " wave sections + bands, 16 tabs, ribs ",
        ring_rib_int, " mm | bands ", round((spr3_out - spring3_t - spr3_lens_max / 2) * 10) / 10, " mm clear of a ", spr3_lens_max, " mm lens"));

// C. ring pin: hexagonal pin through each ring-screw hole (rear 3.4 through, front 2.5 pilot). Print standing on its head.
pin_rear_ac  = m3_hole_d + 2 * pin_hex_int;                     // across corners in the rear hole
pin_front_ac = ring_screw_pilot_d + 2 * pin_hex_int;            // across corners in the front pilot
pin_len      = pin_head_h + rear_thick + pin_front_len;
assert(pin_front_ac <= pin_rear_ac && pin_rear_ac < pin_head_d - 0.8, "ring pin: each hex must start inside the wider solid below it");
module ring_pin() {
    // Dec 22: built so no two solids meet at the same radius (AGENTS.md gotcha): the head is one rotate_extrude, each hex starts
    // 0.3 mm inside the wider solid below it, and the tip chamfer is a hull with the front hex. The old 0.01 mm same-radius overlaps
    // gave doubled float32 edges on a later render (stlcheck NOT MANIFOLD) although the committed copy had passed.
    r = pin_head_d / 2;
    rotate_extrude($fn = 32) polygon([[0, 0], [r - 0.2, 0], [r, 0.2], [r, pin_head_h - 0.4], [r - 0.4, pin_head_h], [0, pin_head_h]]);
    translate([0, 0, pin_head_h - 0.3]) cylinder(d = pin_rear_ac, h = rear_thick + 0.3, $fn = 6);
    hull() {
        translate([0, 0, pin_head_h + rear_thick - 0.3]) cylinder(d = pin_front_ac, h = pin_front_len - pin_tip_chamfer + 0.3, $fn = 6);
        translate([0, 0, pin_len - 0.01]) cylinder(d = pin_front_ac - 2 * pin_tip_chamfer, h = 0.01, $fn = 6);
    }
}
module ring_pins_world() {
    for (a = ring_screw_angles) rotate([0, 0, a]) translate([ring_screw_r, 0, asm_total_thick + pin_head_h]) mirror([0, 0, 1]) ring_pin();
}
// D. flower knob: 5 petals round a hub, valleys filleted, soft top edge, blind thread with a 45 deg cone roof
module flower_2d(inset = 0) {
    offset(r = -inset) offset(r = -3) offset(r = 3) union() {
        circle(r = flower_hub_r, $fn = 96);
        for (i = [0 : flower_petals - 1]) rotate([0, 0, i * 360 / flower_petals]) translate([flower_petal_at, 0]) circle(r = flower_petal_r, $fn = 64);
    }
}
module flower_blank() {
    n = 8; st = flower_round / n;
    linear_extrude(flower_h - flower_round + 0.01) flower_2d(0);
    for (i = [1 : n]) translate([0, 0, flower_h - flower_round + (i - 1) * st - 0.01]) linear_extrude(st + 0.01) flower_2d(i * st);
}
module flower_cone() { cylinder(r1 = pivot_thread_d / 2 + pivot_thread_clear, r2 = 0, h = pivot_thread_d / 2 + pivot_thread_clear, $fn = 48); }
module flower_knob_print() {                // bearing face on the bed
    difference() {
        flower_blank();
        translate([0, 0, -1]) thread_rod(flower_thread_h + 1, pivot_thread_clear);
        translate([0, 0, flower_thread_h - 0.01]) flower_cone();
        translate([0, 0, -0.01]) cylinder(r1 = pivot_thread_d / 2 + pivot_thread_clear + 0.6, r2 = pivot_minor_r, h = 0.6 + pivot_thread_clear + pivot_thread_depth, $fn = 48);
    }
}
module flower_knob_local() {                // puck frame, like pivot_knob_local (thread cut with the stud's own rod: the helices line up)
    z0 = brake_boss_h + upright_t + washer_t;
    difference() {
        translate([0, 0, z0]) flower_blank();
        translate([0, 0, stud_thread_z0]) thread_rod(z0 + flower_thread_h - stud_thread_z0, pivot_thread_clear);
        translate([0, 0, z0 + flower_thread_h - 0.01]) flower_cone();
        translate([0, 0, z0 - 0.01]) cylinder(r1 = pivot_thread_d / 2 + pivot_thread_clear + 0.6, r2 = pivot_minor_r, h = 0.6 + pivot_thread_clear + pivot_thread_depth, $fn = 48);
    }
}
assert(seam4_rib_int > 0 && seam4_rib_int < seam4_rib_r, "seam key v4: rib interference must be positive and less than the rib radius");
assert(seam4_body_clear > 0, "seam key v4: the body must stay clear of the pocket (only the ribs bear)");
assert(spring4_lead_top + spring4_lead_bot <= spring3_h - 0.8, "lens spring v4: < 0.8 mm straight band left between the lead-ins");
assert(spring4_rib_int > 0 && spring4_rib_int < spring4_rib_r, "lens spring v4: rib interference");
assert(pin_hex_int > 0 && pin_hex_int < 0.3, "ring pin: hex corners must bite 0 .. 0.3 mm");
assert(pin_front_len <= ring_screw_pilot_dep - 0.5, "ring pin longer than the front pilot");
assert(flower_thread_h >= knob_engage + 1.0, "flower knob: the stud tip would hit the thread end");
assert(flower_h - flower_thread_h - (pivot_thread_d / 2 + pivot_thread_clear) >= 1.6, "flower knob: < 1.6 mm roof over the thread cone");
assert(flower_petal_at + flower_petal_r > flower_hub_r + 8, "flower knob: valleys too shallow to grip");
if (bezel_fix_gen == 4) echo(str("BEZEL FIX v4: seam key ", seam4_body_clear, " mm under the pocket + 6 ribs ", seam4_rib_int, " mm in | spring tabs ribbed ",
        spring4_rib_int, " mm per side, lead-ins ", spring4_lead_top, " top / ", spring4_lead_bot, " bottom | ring pin hex ",
        round(pin_rear_ac * 100) / 100, " / ", round(pin_front_ac * 100) / 100, " AC, ", pin_len, " mm | flower knob ",
        2 * (flower_petal_at + flower_petal_r), " x ", flower_h, " mm, ", flower_petals, " petals, valleys ",
        flower_petal_at + flower_petal_r - flower_hub_r, " mm deep"));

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
            place_bracket(0)   if (gen3) tilt_trunnion_v3_local(); else tilt_trunnion_local();
            place_bracket(180) if (gen3) tilt_trunnion_v3_local(); else tilt_trunnion_local();
        }
        if (show_focal_rail) color([0.20, 0.65, 0.40]) translate([0, 0, explode_z * 1.5]) place_bracket(90) focal_rail_bracket_local();
    }
    if (show_focal_rail) {
        %translate([0, R_rail, rail_box_bot_z + 2]) {
            if (focal_rail_type == "2020") translate([-10, -10, 0]) cube([20, 20, z_focus + 30 - rail_box_bot_z]);
            else cylinder(d = focal_rod_d, h = z_focus + 30 - rail_box_bot_z, $fn = 32);
        }
        color([0.20, 0.65, 0.40]) translate([0, R_rail, z_focus - 12]) focal_target_collar();
    }
    color([0.95, 0.75, 0.2]) if (gen3 && bezel_fix_gen == 4 && spring_ring) lens_spring_ring_world(); else if (gen3 && bezel_fix_gen == 4) lens_springs4_world(); else if (gen3) lens_springs3_world(); else lens_springs_world();
    if (gen3 && bezel_fix_gen == 4) color([0.3, 0.3, 0.3]) ring_pins_world(); else if (ring_screws_on) color([0.3, 0.3, 0.3]) ring_screws_world();
    if (gen3) color([0.95, 0.55, 0.2]) { if (bezel_fix_gen == 4) seam_keys_v4_world(); else seam_keys_world(); }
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
else if (render_part == "lens_cover") lens_cover();            // print 2x (front + rear), outer face down
else if (render_part == "ring_drill_jig") ring_drill_jig();    // print 1x: drill guide for the 4 ring screws (section 7A)
else if (render_part == "lens_spring_s") lens_spring_print();  // print 6x: lens springs for the default set (lens_spring_od_s)
else if (render_part == "lens_spring_l") lens_spring_print();  // print 6x: lens springs for a 297 .. 299 mm lens (lens_spring_od_l)
else if (render_part == "front_quarter") front_print(0);       // v3: print 4x (one plate with the 4 rear quarters)
else if (render_part == "rear_quarter") rear_print(0);         // v3: print 4x
else if (render_part == "seam_key") seam_key();                // v3: print 8x
else if (render_part == "lens_spring_v3") lens_spring3_print(spring3_t);        // v3: print 8x
else if (render_part == "lens_spring_v3_soft") lens_spring3_print(spring3_t_soft);   // test strip: softer
else if (render_part == "lens_spring_v3_firm") lens_spring3_print(spring3_t_firm);   // test strip: firmer
else if (render_part == "tilt_trunnion_v3") bracket_print("trunnion_v3");     // v3: print 2x
else if (render_part == "pivot_puck") translate([0, 0, puck_len]) pivot_puck_local();          // v3: print 2x, stud up
else if (render_part == "pivot_washer") translate([0, 0, -(brake_boss_h + upright_t)]) pivot_washer_local();   // v3: print 2x
else if (render_part == "pivot_knob") pivot_knob_print();      // v3: print 2x, bearing face down
else if (render_part == "stand_half_tie_v3") translate([-(skid_x_in + tie_dt_depth) / 2, 0, 0]) stand_half_tie_v3();   // v3: print 4x
else if (render_part == "tie_wedge") tie_wedge();              // v3: print 4x
else if (render_part == "stand_half_tie_v4") translate([-(skid_x_in + tie4_lip) / 2, 0, tie4_top]) mirror([0, 0, 1]) stand_half_tie_v4();   // v4: print 2 per tie, plate on the bed
else if (render_part == "tie_key_v4") tie_key_v4();             // v4: 1 per tie, as used (wide end on the bed)
else if (render_part == "seam_key_v4") seam_key_v4();           // fix v4: print 8x, press fit in the printed pockets
else if (render_part == "lens_spring_v4") lens_spring4_print(spring3_t);   // fix v4: print 8x, tabs press into the printed slots
else if (render_part == "lens_spring_ring") lens_spring_ring();    // fix v4: print 1, flat; small parts print inside it
else if (render_part == "ring_pin") ring_pin();                 // fix v4: print 4x, standing on its head; replaces the M3 screws
else if (render_part == "flower_knob") flower_knob_print();     // fix v4: print 2x, bearing face down; replaces pivot_knob
else if (render_part == "moving_solids") moving_solids();
else if (render_part == "stand_static") stand_static();

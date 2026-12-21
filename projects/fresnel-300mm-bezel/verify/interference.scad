include <../src/fresnel_300mm_mount_v2.scad>
t = "ff";      // which pair
tw = 0; dd = 0; zz = 0;        // twist fraction of rear ring (0=locked)
module rear_t() { translate([0,0,zz]) rotate([0,0,mode_A ? tw*twist_angle : 0]) rear_ring_full(); }
module br(a) { place_bracket(a) { if (a==270) tripod_boss_local(); else if (a==90) focal_rail_bracket_local(); else if (gen3) tilt_trunnion_v3_local(); else tilt_trunnion_local(); } }
module lens_solid() { translate([0,0,z_lens_bot]) cylinder(r=R_lens, h=lens_edge_thick, $fn=180); }
module cone_clear() { translate([0,0,z_lens_top]) cylinder(r1=R_clear, r2=2, h=focal_length, $fn=90); }
module cone() { translate([0,0,z_lens_top]) cylinder(r1=R_lens, r2=2, h=focal_length, $fn=90); }
if (t=="ff") intersection(){ front_ring_full(); rear_t(); }
else if (t=="lens_front") intersection(){ lens_solid(); front_ring_full(); }
else if (t=="lens_rear") intersection(){ lens_solid(); rear_t(); }
else if (t=="cone_rear") intersection(){ cone(); rear_t(); }
else if (t=="cclr_rear") intersection(){ cone_clear(); rear_t(); }
else if (t=="cclr_front") intersection(){ cone_clear(); front_ring_full(); }
else if (t=="cone_front") intersection(){ cone(); front_ring_full(); }
else if (t=="b0f") intersection(){ br(0); front_ring_full(); }
else if (t=="b90f") intersection(){ br(90); front_ring_full(); }
else if (t=="b180f") intersection(){ br(180); front_ring_full(); }
else if (t=="b270f") intersection(){ br(270); front_ring_full(); }
else if (t=="b0r") intersection(){ br(0); rear_t(); }
else if (t=="b90r") intersection(){ br(90); rear_t(); }
else if (t=="b180r") intersection(){ br(180); rear_t(); }
else if (t=="b270r") intersection(){ br(270); rear_t(); }
else if (t=="cone_b") intersection(){ cone(); union(){ br(0); br(90); br(180); br(270);} }
else if (t=="bb") intersection(){ br(0); br(90); }

// bracket slide path: bracket at angle a rotated by -d degrees
module brs(a, d) { rotate([0,0,-d]) br(a); }
if (t=="slide_r270") intersection(){ brs(270, dd); rear_t(); }
if (t=="slide_f270") intersection(){ brs(270, dd); front_ring_full(); }
if (t=="slide_r90") intersection(){ brs(90, dd); rear_t(); }
if (t=="slide_f90") intersection(){ brs(90, dd); front_ring_full(); }
if (t=="slide_r0") intersection(){ brs(0, dd); rear_t(); }
if (t=="slide_f0") intersection(){ brs(0, dd); front_ring_full(); }
if (t=="ffin") intersection(){ cylinder(r=R_rear_out-0.6, h=100, $fn=180); front_ring_full(); rear_t(); }
// lens cover in place (ring coords: outer face at z = -cover_t). Expected: cover_front = the rib interference only
// (EMPTY with -D cover_bump_h=0; latch positive control: -D cover_latch_play=-0.5 makes the noses hit the skirt), cover_lens / cover_b /
// cover_rear EMPTY. cover_slide (zz = mm the cover is still away from home) is the latch path: the noses ride over the OD
// (intentional snap interference) while zz is in about 0.3 .. 19.5; at zz = 0 only the ribs remain.
module cover_w() { translate([0, 0, -cover_t]) lens_cover(); }
if (t=="cover_slide") intersection(){ translate([0, 0, -zz]) cover_w(); front_ring_full(); }
if (t=="cover_nose") intersection(){ translate([0, 0, -zz]) cover_w(); difference(){ front_ring_full(); cylinder(r=R_outer-3, h=100, $fn=180); } }
if (t=="cover_rear") intersection(){ cover_w(); rear_t(); }
if (t=="cover_front") intersection(){ cover_w(); front_ring_full(); }
if (t=="cover_lens") intersection(){ cover_w(); lens_solid(); }
if (t=="cover_b") intersection(){ cover_w(); union(){ br(0); br(90); br(180); br(270); } }

// rear cover (= a 2nd lens_cover turned over, on the back face). Expected EMPTY: rcover_front, rcover_lens, rcover_b,
// rcover_cover (vs the front cover, both fitted), rcover_rail (vs the 2020 rail + target collar, rail left on),
// rcover_rear with -D cover_bump_h=0 (with ribs it is the rib interference only). rcover_nose: nose zone vs the front face,
// EMPTY at home; positive control -D cover_latch_play=-0.5 must go non-empty. rcover_slide (zz = mm still away from home).
rr = 0;   // extra turn of the rear cover (deg); positive control for rcover_b: -D rr=45 puts its latches on the brackets
module rcover_w() { rotate([0, 0, rr]) lens_cover_rear_world(); }
module rail_and_collar() {
    translate([0, R_rail, rail_box_bot_z + 2]) translate([-10, -10, 0]) cube([20, 20, z_focus + 30 - rail_box_bot_z]);
    translate([0, R_rail, z_focus - 12]) focal_target_collar();
}
if (t=="rcover_front") intersection(){ rcover_w(); front_ring_full(); }
if (t=="rcover_rear")  intersection(){ rcover_w(); rear_t(); }
if (t=="rcover_lens")  intersection(){ rcover_w(); lens_solid(); }
if (t=="rcover_b")     intersection(){ rcover_w(); union(){ br(0); br(90); br(180); br(270); } }
if (t=="rcover_cover") intersection(){ rcover_w(); lens_cover_front_world(); }
if (t=="rcover_rail")  intersection(){ rcover_w(); rail_and_collar(); }
if (t=="rcover_nose")  intersection(){ translate([0, 0, zz]) rcover_w(); difference(){ front_ring_full(); cylinder(r=R_outer-3, h=100, $fn=180); } }
if (t=="rcover_slide") intersection(){ translate([0, 0, zz]) rcover_w(); union(){ front_ring_full(); rear_t(); } }

// Dec 19 (docs/TODO_RING_LOCK_AND_LENS_FIT.md) -------------------------------------------------------------------------
// A. ring screws. rscrew_rear / rscrew_front: keep-out (hole + ring_screw_min_wall) vs every feature CUT into the ring
// (tunnels, detent / clip slits, key and nut pockets, pin seats): EMPTY = >= 1.2 mm of solid ring round each hole. Run with
// ring_screws = false (the rings as printed). Positive control: -D ring_screw_phase=20 (into a lug tunnel / clip arm).
module rear_plain()  { rotate_extrude($fn = fn_ring) rear_profile(); }
module front_plain() { rotate_extrude($fn = fn_ring) front_profile(); }
if (t=="rscrew_rear")  intersection(){ ring_screw_keepout(); difference(){ rear_plain(); rear_t(); } }
if (t=="rscrew_front") intersection(){ ring_screw_keepout(); difference(){ front_plain(); front_ring_full(); } }
// rscrew_head: heads + shanks above the mating face vs brackets, both covers, rail + collar: EMPTY
if (t=="rscrew_head")  intersection(){ ring_screws_world(); union(){ br(0); br(90); br(180); br(270); lens_cover_front_world(); lens_cover_rear_world(); rail_and_collar(); } }
// with ring_screws = true: rscrew_shank (3.0 shank vs both rings with their holes) EMPTY except the thread cut in the front
// pilot, so it is run with core = true (2.4 thread core) -> EMPTY means the screw tip stays inside the pilot. Control: -D core_dz=4
// (the screw 4 mm deeper; not via ring_screw_len, whose assert would abort the render and fake an EMPTY).
core_dz = 0;
if (t=="rscrew_core")  intersection(){ translate([0, 0, -core_dz]) ring_screws_world(true); union(){ front_ring_full(); rear_t(); } }
if (t=="rscrew_shank") intersection(){ ring_screws_world(); rear_t(); }
// drill jig at each rail, on the back face: vs rear ring (rails) and front ring EMPTY. Control: -D jig_stop_gap=-0.5 (into the rail end)
if (t=="jig_rear")  intersection(){ union(){ for (a = bracket_angles) ring_drill_jig_world(a); } rear_t(); }
if (t=="jig_front") intersection(){ union(){ for (a = bracket_angles) ring_drill_jig_world(a); } front_ring_full(); }
// jig guide hole lines up with the modelled hole: guide-hole cylinder minus the ring_screws = true rear hole -> EMPTY
if (t=="jig_align") intersection(){ for (a = ring_screw_angles) rotate([0,0,a]) translate([ring_screw_r, 0, front_mate_z]) cylinder(d = 3.0, h = rear_thick, $fn = 24);
                                    rear_t(); }
// B. lens springs (set by -D spring_set="s"|"l"). spr_front / spr_rear / spr_covers EMPTY (the free springs fit the printed
// pocket, below the rear ring, clear of both covers' plugs). spr_lens: lens of radius lens_r (default = the free inner peak
// minus 0.05) -> EMPTY; positive control -D lens_r_add=0.3 (a lens that compresses them) must go non-empty.
lens_r_add = -0.05;
module lens_at(r) { translate([0,0,z_lens_bot]) cylinder(r = r, h = lens_edge_thick, $fn = 360); }
if (t=="spr_front")  intersection(){ lens_springs_world(); front_ring_full(); }
if (t=="spr_rear")   intersection(){ lens_springs_world(); rear_t(); }
if (t=="spr_covers") intersection(){ lens_springs_world(); union(){ lens_cover_front_world(); lens_cover_rear_world(); } }
if (t=="spr_lens")   intersection(){ lens_springs_world(); lens_at(spr_in + lens_r_add); }

// v3 (Dec 19, section 8 of the design). Run with the default bezel_gen_default = 3. Expected EMPTY unless noted.
// qsym_front / qsym_rear: every quarter = quarter 0 turned by 90 k (one STL printed 4x is honest): symmetric difference EMPTY.
if (t=="qsym_front") for (i = [1 : 3]) { difference(){ front_segment(i); rotate([0,0,90*i]) front_segment(0); } difference(){ rotate([0,0,90*i]) front_segment(0); front_segment(i); } }
if (t=="qsym_rear")  for (i = [1 : 3]) { difference(){ rear_segment(i);  rotate([0,0,90*i]) rear_segment(0);  } difference(){ rotate([0,0,90*i]) rear_segment(0);  rear_segment(i);  } }
// seam keys in their pockets: vs the ring they sit in, vs the other ring, brackets, covers and lens. Control: -D key_clear=-0.3
if (t=="keys_front") intersection(){ seam_keys_world(); front_ring_full(); }
if (t=="keys_rear")  intersection(){ seam_keys_world(); rear_t(); }
if (t=="keys_other") intersection(){ seam_keys_world(); union(){ br(0); br(90); br(180); br(270); lens_cover_front_world(); lens_cover_rear_world(); lens_solid(); } }
// v3 lens springs: tabs in the wall slots, standing on the land (contact only), below the rear ring, clear of the covers' plugs.
// spr3_lens: a lens just short of the free inner peaks -> EMPTY; control -D lens_r_add=0.3 must go non-empty. Control for the slots:
// -D spring3_slot_clear=-0.3 -> spr3_front non-empty.
if (t=="spr3_front")  intersection(){ lens_springs3_world(); front_ring_full(); }
if (t=="spr3_rear")   intersection(){ lens_springs3_world(); rear_t(); }
if (t=="spr3_covers") intersection(){ lens_springs3_world(); union(){ lens_cover_front_world(); lens_cover_rear_world(); } }
if (t=="spr3_lens")   intersection(){ lens_springs3_world(); lens_at(spr3_in + lens_r_add); }
// printed pivot (one side = trunnion at 0 deg; the other is the same turned 180). pivot_trun: puck vs its socket; pivot_thread: knob vs
// stud (control -D pivot_thread_clear=-0.2); pivot_washer: keyed washer vs stud flat (control -D pivot_flat=3.8); pivot_bezel: all
// of it vs the rings, the other brackets and both covers.
if (t=="pivot_trun")   intersection(){ pivot_at(0) pivot_puck_local(); br(0); }
if (t=="pivot_thread") intersection(){ pivot_at(0) pivot_knob_local(); pivot_at(0) pivot_puck_local(); }
if (t=="pivot_washer") intersection(){ pivot_at(0) pivot_washer_local(); pivot_at(0) pivot_puck_local(); }
if (t=="pivot_bezel")  intersection(){ pivot_hw_world(); union(){ front_ring_full(); rear_t(); br(90); br(270); lens_cover_front_world(); lens_cover_rear_world(); } }
// v3 ties (world / stand frame): relieved tongue vs the skid channel (control -D tie3_relief=-0.3); the wedges home in the back gap vs
// skids + ties (contact only; control -D tie_wedge_dz=-3 drives them 3 mm too far)
if (t=="tie3_skid")  intersection(){ stand_ties3_world(); stand_skids_world(); }
if (t=="tie3_wedge") intersection(){ tie_wedges_world(); union(){ stand_skids_world(); stand_ties3_world(); } }
// v4 ties (Dec 21): drawn-in halves vs the skid channels (flank contact only; control -D tie4_draw_dx=0.3) and the draw keys vs the
// halves (bearing-face contact only; control -D tie4_key_dz=-1 pushes them 1 mm too deep)
if (t=="tie4_skid") intersection(){ stand_ties4_world(); stand_skids_world(); }
if (t=="tie4_key")  intersection(){ tie4_keys_world(); union(){ stand_skids_world(); stand_ties4_world(); } }
// bezel fix v4 (Dec 21, after the owner printed the v3 quarters). keys4_front / keys4_rear: the press-fit seam keys vs the rings ->
// ONLY the crush ribs overlap (intended, ~ the rib volume echoed by run_all.sh); with -D seam4_ribs=false the body alone -> EMPTY;
// control -D seam4_body_clear=-0.1 -> big. keys4_other: vs brackets, covers, lens -> EMPTY.
if (t=="keys4_front") intersection(){ seam_keys_v4_world(); front_ring_full(); }
if (t=="keys4_rear")  intersection(){ seam_keys_v4_world(); rear_t(); }
if (t=="keys4_other") intersection(){ seam_keys_v4_world(); union(){ br(0); br(90); br(180); br(270); lens_cover_front_world(); lens_cover_rear_world(); lens_solid(); } }
// spr4_front: the springs' tab ribs in the slots (intended); -D spring4_ribs=false -> EMPTY. spr4_lens like spr3_lens (control lens_r_add=0.3).
if (t=="spr4_front")  intersection(){ lens_springs4_world(); front_ring_full(); }
if (t=="spr4_rear")   intersection(){ lens_springs4_world(); rear_t(); }
if (t=="spr4_covers") intersection(){ lens_springs4_world(); union(){ lens_cover_front_world(); lens_cover_rear_world(); } }
if (t=="spr4_lens")   intersection(){ lens_springs4_world(); lens_at(spr3_in + lens_r_add); }
// ring pins: hex corners bite the round holes (intended, small); -D pin_hex_int=0.001 -> ~0. pin_other: heads vs brackets, covers,
// rail -> EMPTY. pin_block: twist the rear ring (tw > 0) with the pins in: must be non-empty (the pins stop the ring sliding back).
if (t=="pin_rings")   intersection(){ ring_pins_world(); union(){ front_ring_full(); rear_t(); } }
if (t=="pin_other")   intersection(){ ring_pins_world(); union(){ br(0); br(90); br(180); br(270); lens_cover_front_world(); lens_cover_rear_world(); rail_and_collar(); lens_solid(); } }
if (t=="pin_block")   intersection(){ ring_pins_world(); rear_t(); }
// spring ring (Dec 21, owner's idea): ring_front = the tab ribs only (intended); -D spring4_ribs=false -> EMPTY. ring_lens like spr3_lens.
if (t=="ring_front")  intersection(){ lens_spring_ring_world(); front_ring_full(); }
if (t=="ring_other")  intersection(){ lens_spring_ring_world(); union(){ rear_t(); lens_cover_front_world(); lens_cover_rear_world(); seam_keys_v4_world(); } }
if (t=="ring_lens")   intersection(){ lens_spring_ring_world(); lens_at(spr3_in + lens_r_add); }

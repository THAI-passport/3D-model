// spin-battle — rack-and-pinion ripcord launcher + 4 battle tops (core + swappable ring).  No hardware, no supports, one plate.
// Brief: ../spec.md.  Rules: ../../../AGENTS.md, numbers: ../../../docs/DESIGN_RULES_A2L.md.  Checks: ../verify/check.py
// Launcher frame = print frame of the body: floor on z = 0.  In use it is turned over: floor on top, drive hex pointing down at the top.
include <../../../lib/printlib.scad>

render_part = "assembly";        // "assembly" | each printable part (build.conf PARTS)
variant     = "default";         // build.conf MODE_VAR / MODES

// ---- gear pair (mm, deg) ----
gear_m      = 1.5;    // module: 2.4 mm thick teeth print well with a 0.4 mm nozzle
gear_z      = 10;     // pinion teeth: small pinion = more turns per pull
gear_pa     = 25;     // pressure angle: strong teeth, little undercut at 10 teeth
gear_add    = 0.9;    // addendum, x module (0.9 keeps the pinion tooth tips over 2 lines wide)
gear_ded    = 1.1;    // dedendum, x module
gear_back   = 0.15;   // backlash: each rack tooth flank is this much thinner
gear_h      = 4.0;    // tooth width (Z)
rack_teeth  = 32;     // pull length = rack_teeth x pitch = 151 mm
rack_back   = 3.4;    // solid strip behind the rack teeth
rack_lead   = 7;      // plain tapered end, for threading it in
ring_pull_r = 13.5;     // finger ring outer / inner radius
ring_pull_i = 10;

// ---- launcher body ----
floor_t     = 1.6;    // floor (top face in use): takes the push onto the top
cav_play    = 0.3;    // axial play each side of gear and rack
lid_t       = 2.0;
wall        = 2.4;
head_x      = 21;   // half length of the rack channel
grip_w      = 20;
grip_len    = 48;     // from the head circle down
rack_clear  = fit_slide;     // rack in its channel, per side
gear_clear  = 0.6;    // gear tips to the pocket wall
pivot_d     = 5.0;    // pin on the floor that centres the spindle
pivot_h     = 2.3;
pivot_clear = fit_slide;
journal_d   = 12.2;   // spindle neck in the lid hole (<= 0.4 mm over the tooth roots, or the gaps get a lip)
journal_clear = fit_slide;
journal_out = 0.5;    // neck stands out of the lid by at least this (the legs keep the ring off the lid)

// ---- legs: the launcher stands on the table, never on the top (its weight or a hand on it would brake the top to a stop) ----
leg_d       = 7;
leg_gap     = 0.8;    // spindle shoulder to the top's face when standing: room to spin free, little room to lean
leg_pos     = [[-25.5, -9], [25.5, -9], [0, -52]];

// ---- lid pegs (press fit on crush ribs) ----
peg_d       = 5.0;
peg_len     = 4.2;
peg_clear   = 0.15;   // peg to hole per side, before hole_comp
rib_press   = 0.10;   // rib overlap per side with the nominal hole
peg_pos     = [[-16, 0.6], [16, 0.6], [0, -16.5]];

// ---- drive and tops ----
drive_d     = 8.0;    // male cross on the spindle, tip to tip (a hex with this clearance carried on 0.1 mm of corner: it would round off)
drive_w     = 3.0;    // cross arm width
drive_len   = 4.0;
drive_clear = 0.35;   // per side: must fall out by itself
core_af     = 16;     // hex that carries the ring
core_hex_h  = 2.5;
flare       = 1.5;    // 45 deg seat under the ring
flange_h    = 0.4;
tip_h       = 5.4;    // cone + ball below the flange (lower = steadier)
tip_r       = 1.2;
cone_r      = 6;
ring_t      = core_hex_h + flare;
ring_clear  = 0.15;   // ring on core, per side
ring_r      = 19;
edge_r      = 1.5;    // smallest outside corner radius on a ring

// ---- derived ----
pitch   = PI * gear_m;
rp      = gear_m * gear_z / 2;                 // pitch radius
ra      = rp + gear_add * gear_m;              // pinion tip radius
rf      = rp - gear_ded * gear_m;              // pinion root radius
rack_tip  = rp - gear_add * gear_m;            // y of rack tooth tips (rack above the pinion, teeth pointing -y)
rack_root = rp + (gear_ded + 0.1) * gear_m;
rack_top  = rack_root + rack_back;
cav_h   = gear_h + 2 * cav_play;
body_h  = floor_t + cav_h;
neck_h  = cav_play * 2 + lid_t + journal_out;  // spindle neck above the gear
spindle_z = floor_t + cav_play;                // spindle in the launcher frame (mid play)
core_z  = spindle_z + gear_h + neck_h;         // top face of a core seated on the spindle shoulder
sock_h  = drive_len + 0.4;
core_h  = core_hex_h + flare + flange_h + tip_h;
leg_top = core_z + cav_play + leg_gap + core_h;   // table plane in the launcher frame (in use the spindle hangs on the lid: + cav_play)
rack_len = rack_teeth * pitch;
turns   = rack_len / (2 * PI * rp);

assert(rf - (pivot_d / 2 + pivot_clear) >= 1.3, "pinion wall over the pivot hole under 3 lines");
assert(journal_d / 2 + journal_clear < ra - 1.5, "gear must be wider than the lid hole (it holds the spindle in)");
assert(journal_d / 2 - rf <= 0.4, "spindle neck overhangs the tooth gaps: a lip");
assert(pivot_h - cav_play * 2 >= 1.5, "pivot engagement under 1.5 mm at the end of the play");
assert(cone_r - (drive_d / 2 + drive_clear) >= 1.3, "core wall outside the drive socket under 3 lines");
assert(sock_h > drive_len, "drive must bottom on the shoulder, not in the socket");
assert(body_h - peg_len >= 1.2, "peg hole breaks through the floor");
assert(leg_top <= 22, "legs taller than 22 mm");
assert(drive_len - leg_gap >= 3, "drive engages under 3 mm when standing");
assert(min([for (p = leg_pos) norm(p)]) - leg_d / 2 >= ring_r + 3, "a leg is inside the ring's circle");
assert(edge_r >= 1, "ring corners sharper than 1 mm");
echo(str("spin-battle: ", turns, " turns per pull, top ", core_h, " mm high, spindle ", gear_h + neck_h + drive_len, " mm high"));
// numbers the checks need (verify/check.py reads these lines)
echo(str("KV pitch=", pitch)); echo(str("KV rp=", rp)); echo(str("KV rack_len=", rack_len)); echo(str("KV rack_teeth=", rack_teeth));
echo(str("KV spindle_z=", spindle_z)); echo(str("KV cav_play=", cav_play)); echo(str("KV floor_t=", floor_t)); echo(str("KV body_h=", body_h));
echo(str("KV core_z=", core_z)); echo(str("KV core_h=", core_h)); echo(str("KV ring_t=", ring_t)); echo(str("KV lid_t=", lid_t));
echo(str("KV drive_d=", drive_d)); echo(str("KV drive_w=", drive_w)); echo(str("KV drive_len=", drive_len)); echo(str("KV gear_m=", gear_m)); echo(str("KV gear_h=", gear_h));
echo(str("KV leg_top=", leg_top)); echo(str("KV leg_gap=", leg_gap)); echo(str("KV rack_clear=", rack_clear)); echo(str("KV gear_z=", gear_z));

module hex2(af) { circle(d = af / cos(30), $fn = 6); }
module cross2(g = 0) { for (a = [0, 90]) rotate(a) square([drive_d + 2 * g, drive_w + 2 * g], center = true); }
module hexcone(af1, af2, h) { cylinder(d1 = af1 / cos(30), d2 = af2 / cos(30), h = h, $fn = 6); }

// ---- gears ----
// one rack tooth: tip toward -y, flanks at the pressure angle; hw = half width on the pitch line y = rp
module rack_tooth(hw, tip, root) {
    polygon([[-hw - (root - rp) * tan(gear_pa), root], [-hw + (rp - tip) * tan(gear_pa), tip],
             [hw - (rp - tip) * tan(gear_pa), tip], [hw + (root - rp) * tan(gear_pa), root]]);
}
// Pinion cut by its own rack rolling around it, so the pair is conjugate by construction. At angle 0 a rack tooth points at the axis.
module pinion_2d() {
    step = 2;
    difference() {
        circle(r = ra, $fn = 180);
        for (a = [0 : step : 360 - step]) let (s = rp * a * PI / 180, s0 = s - round(s / pitch) * pitch)
            rotate(a) for (k = [-2 : 2]) translate([s0 + k * pitch, 0]) rack_tooth(pitch / 4, rf, ra + 1);
    }
}
module rack_2d() {                      // first tooth centred on x = 0, the rest toward -x; finger ring at the +x end
    x0 = pitch; x1 = -(rack_teeth - 1) * pitch - pitch / 2; xr = x0 + 6 + ring_pull_r;
    yc = rack_root + rack_back / 2;
    difference() {
        union() {
            for (k = [0 : rack_teeth - 1]) translate([-k * pitch, 0]) rack_tooth(pitch / 4 - gear_back, rack_tip, rack_root + 0.01);
            polygon([[x0 + 10, rack_root], [x1, rack_root], [x1 - rack_lead, rack_root + 1.2], [x1 - rack_lead, rack_top - 1.2], [x1 - rack_lead + 1.2, rack_top], [x0 + 10, rack_top]]);
            translate([xr, yc]) circle(r = ring_pull_r, $fn = 96);
            // shoulder: stops the ripcord at the head and spreads the pull into the ring
            polygon([[x0, rack_root], [x0 + 12, rack_root - 6], [x0 + 12, rack_top + 6], [x0, rack_top]]);
        }
        translate([xr, yc]) circle(r = ring_pull_i, $fn = 96);
    }
}

// ---- launcher ----
module cavity_2d() {
    circle(r = ra + gear_clear, $fn = 96);
    translate([-head_x - 1, rack_tip - rack_clear]) square([2 * head_x + 2, rack_top - rack_tip + 2 * rack_clear]);
}
module head_2d() {
    offset(r = 3) offset(delta = -3) {
        translate([-head_x, -5]) square([2 * head_x, rack_top + rack_clear + wall + 5]);
        circle(r = ra + gear_clear + wall, $fn = 96);
        translate([-grip_w / 2, -21]) square([grip_w, 21]);
    }
}
module grip_2d() {
    offset(r = -4) offset(r = 4) {      // soft inside corners where the grip meets the head
        head_2d();
        translate([-grip_w / 2, -ra - grip_len]) offset(r = 8, $fn = 48) offset(delta = -8) square([grip_w, grip_len + ra]);
        for (p = [leg_pos[0], leg_pos[1]]) hull() { translate(p) circle(d = leg_d + 1.6, $fn = 48); translate([p[0] * 0.5, 0]) circle(r = 4, $fn = 48); }
    }
}
module body() {
    hole = hole_d(peg_d + 2 * peg_clear);
    difference() {
        foot_chamfer_extrude(body_h) grip_2d();
        translate([0, 0, floor_t]) linear_extrude(cav_h + 1) cavity_2d();
        for (p = peg_pos) translate([p[0], p[1], body_h - peg_len - 0.4]) {
            cylinder(d = hole, h = peg_len + 1, $fn = pl_fn);
            translate([0, 0, peg_len]) cylinder(d1 = hole, d2 = hole + 0.82, h = 0.41, $fn = pl_fn);      // lead-in
        }
    }
    for (p = leg_pos) translate([p[0], p[1], body_h - 0.5]) {
        cylinder(d = leg_d, h = leg_top - body_h - 0.5, $fn = 48);
        translate([0, 0, leg_top - body_h - 0.5]) cylinder(d1 = leg_d, d2 = leg_d - 2, h = 1, $fn = 48);
    }
    translate([0, 0, floor_t - 0.5]) cylinder(d = pivot_d, h = pivot_h + 0.1, $fn = pl_fn);
    translate([0, 0, floor_t + pivot_h - 0.4]) cylinder(d1 = pivot_d, d2 = pivot_d - 0.8, h = 0.4, $fn = pl_fn);
}
module lid() {                          // print frame: outside face on the bed, pegs up.  In place: see place_lid()
    hole = hole_d(peg_d + 2 * peg_clear);
    difference() {
        foot_chamfer_extrude(lid_t) mirror([1, 0]) head_2d();
        translate([0, 0, -1]) cylinder(d = journal_d + 2 * journal_clear, h = lid_t + 2, $fn = 96);
        translate([0, 0, -0.01]) cylinder(d1 = journal_d + 2 * journal_clear + 0.8, d2 = journal_d + 2 * journal_clear, h = 0.4, $fn = 96);
    }
    for (p = peg_pos) translate([-p[0], p[1], lid_t - 0.5]) {
        cylinder(d = peg_d, h = peg_len + 0.1, $fn = pl_fn);
        translate([0, 0, peg_len + 0.1]) cylinder(d1 = peg_d, d2 = peg_d - 0.8, h = 0.4, $fn = pl_fn);
        for (a = [30 : 120 : 270]) rotate(a) translate([hole / 2 + rib_press - 0.5, 0, 0]) cylinder(r = 0.5, h = peg_len - 0.6, $fn = 16);
    }
}
module place_lid() { translate([0, 0, body_h + lid_t]) rotate([0, 180, 0]) children(); }
module spindle() {                      // print frame: gear on the bed, drive hex up
    difference() {
        union() {
            foot_chamfer_extrude(gear_h) pinion_2d();
            translate([0, 0, gear_h]) cylinder(d = journal_d, h = neck_h, $fn = 96);
            translate([0, 0, gear_h + neck_h - 0.5]) linear_extrude(drive_len) cross2();
            translate([0, 0, gear_h + neck_h + drive_len - 0.5]) linear_extrude(0.25) cross2(-0.25);
            translate([0, 0, gear_h + neck_h + drive_len - 0.25]) linear_extrude(0.25) cross2(-0.5);
        }
        pd = pivot_d + 2 * pivot_clear;
        translate([0, 0, -0.01]) cylinder(d = pd, h = pivot_h + 0.31, $fn = pl_fn);
        translate([0, 0, pivot_h + 0.3 - 0.001]) cylinder(d1 = pd, d2 = 0.4, h = (pd - 0.4) / 2, $fn = pl_fn);   // 45 deg roof
        translate([0, 0, -0.01]) cylinder(d1 = pd + 0.8, d2 = pd, h = 0.4, $fn = pl_fn);
    }
}
module ripcord() { foot_chamfer_extrude(gear_h) rack_2d(); }

// ---- tops ----
module core() {                         // print frame: top face (with the drive socket) on the bed, tip up
    hr = core_af / 2 + ring_clear + rib_press;
    difference() {
        union() {
            foot_chamfer_extrude(core_hex_h) { hex2(core_af); for (a = [30 : 120 : 270]) rotate(a) translate([hr - 0.5, 0]) circle(r = 0.5, $fn = 16); }
            translate([0, 0, core_hex_h]) hexcone(core_af, core_af + 2 * flare, flare);
            translate([0, 0, core_hex_h + flare]) linear_extrude(flange_h) hex2(core_af + 2 * flare);
            z0 = core_h - tip_h; zb = core_h - tip_r;
            rotate_extrude($fn = 72) polygon(concat([[0, z0 - 0.5], [cone_r, z0 - 0.5], [cone_r, z0]],
                [for (a = [0 : 15 : 90]) [tip_r * cos(a), zb + tip_r * sin(a)]]));
        }
        translate([0, 0, -0.01]) linear_extrude(sock_h + 0.01) cross2(drive_clear);        // roof = a 3.7 mm bridge
        for (i = [0 : 2]) translate([0, 0, i * 0.2 - 0.01]) linear_extrude(0.21) cross2(drive_clear + 0.6 - i * 0.2);   // lead-in
    }
}
module ring_shape(kind) {
    offset(r = edge_r, $fn = 32) offset(delta = -edge_r) offset(r = -1, $fn = 32) offset(delta = 1)
    if (kind == "shield") circle(r = ring_r, $fn = 120);
    else if (kind == "star") polygon([for (i = [0 : 15]) let (r = i % 2 == 0 ? ring_r + 3 : ring_r - 4) r * [cos(i * 22.5), sin(i * 22.5)]]);
    else if (kind == "saw") polygon([for (i = [0 : 5], f = [0 : 6]) let (r = ring_r - 4.5 + 6.5 * f / 6, a = i * 60 + 56 * f / 6) r * [cos(a), sin(a)]]);
    else if (kind == "flower") { circle(r = ring_r - 6, $fn = 72); for (i = [0 : 5]) rotate(i * 60) translate([ring_r - 7.5, 0]) circle(r = 7.8, $fn = 64); }
    else assert(false, str("unknown ring ", kind));
}
module ring(kind) {                     // print frame: top face on the bed, 45 deg seat up; same frame as the core it sits on
    af = core_af + 2 * ring_clear;
    difference() {
        foot_chamfer_extrude(ring_t) ring_shape(kind);
        translate([0, 0, -1]) linear_extrude(ring_t + 2) hex2(af);
        translate([0, 0, core_hex_h]) hexcone(af, af + 2 * flare + 0.02, flare + 0.01);
        translate([0, 0, -0.01]) hexcone(af + 1, af, 0.5);                                  // lead-in
    }
}

// ---- assembly scene (also what viewer/export_parts.scad exports): launcher open side up, the four tops standing in front of it ----
ripcord_d = 15.5;                                      // ripcord pushed home: its shoulder 0.25 mm off the head
roll0     = -ripcord_d / rp * 180 / PI;                // spindle angle that meshes there
top_kinds = ["shield", "star", "flower", "saw"];
top_x     = [-75, -25, 25, 75];
top_y     = 50;
module place_spindle() { translate([0, 0, spindle_z]) rotate(roll0) children(); }
module place_ripcord() { translate([ripcord_d, 0, spindle_z]) children(); }
module place_top(i)    { translate([top_x[i], top_y, core_h]) rotate([180, 0, 0]) rotate(roll0) children(); }   // standing on its tip
module launcher_all()  { body(); place_spindle() spindle(); place_lid() lid(); place_ripcord() ripcord(); }
module tops_all()      { for (i = [0 : 3]) place_top(i) { core(); ring(top_kinds[i]); } }
module full_assembly() { launcher_all(); tops_all(); }

if (render_part == "assembly") full_assembly();
else if (render_part == "body") body();
else if (render_part == "lid") lid();
else if (render_part == "spindle") spindle();
else if (render_part == "ripcord") ripcord();
else if (render_part == "core") core();
else if (render_part == "ring_shield") ring("shield");
else if (render_part == "ring_star") ring("star");
else if (render_part == "ring_saw") ring("saw");
else if (render_part == "ring_flower") ring("flower");

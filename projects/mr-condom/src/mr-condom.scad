// mr-condom — gag prop: a very long, hollow, unrolled condom in TPU.  NOT a real one, never for use.  Printer: see build.conf PRINTER.
// Rules: ../../../AGENTS.md, numbers: ../../../docs/DESIGN_RULES_A2L.md.  Brief: ../spec.md
// It is one closed (r, z) outline spun round the Z axis.  It prints standing on its open end, nub up: the inside has no support because
// every inner surface closes at `lean` (42 deg) or steeper, so nothing ever has to be dug out of the tube.
include <../../../lib/printlib.scad>

render_part = "assembly";        // "assembly" | "one_piece" | "long_base" | "long_tip"
variant     = "default";         // build.conf MODE_VAR / MODES (one part set)

// ---- critical dimensions (mm) ----   (verify/check_shape.py reads these lines: keep them `name = number;`)
size        = 56;     // the "56 mm"
flat_width  = 0;      // 0 = size is the outside diameter (default, the gag size); 1 = size is the width lying flat, as condoms are sold (35.7 mm round)
length      = 310;    // one_piece, bed to the tip of the nub (A2L limit: 325)
long_length = 480;    // long_base + long_tip glued together
wall        = 1.26;   // 3 lines of 0.42: soft enough to flop, stiff enough to stand while it prints
lean        = 42;     // steepest inward lean of any surface, degrees from vertical (45 is the repo limit)
nub_d       = 16;     // reservoir tip, outside diameter
nub_h       = 8;      // straight part of the nub
dome_r      = 45;     // rounding where the tube turns in
neck_r      = 8;      // rounding where the shoulder turns up into the nub
cap_t       = 1.6;    // thickness at the very top of the nub
bridge_r    = 1.5;    // the only flat ceiling inside: a 3 mm wide bridge at the top of the nub
rim_r       = 2.6;    // rolled rim, bead radius
rim_out     = 0.6;    // bead centre outside the tube wall
foot        = 0.4;    // 45 deg foot chamfer inside the open end
joint_h     = 25;     // long version: how far the base plugs into the tip
joint_gap   = 0.2;    // per side (fit_snug), filled by flexible glue
max_z       = 325;    // printers/bambu_a2l.conf MAX_Z
facets      = 180;

// ---- derived ----
pi_    = 3.14159265358979;
od     = flat_width == 1 ? 2 * size / pi_ : size;
ro     = od / 2;                 // tube outside
ri     = ro - wall;              // tube bore
rn     = nub_d / 2;              // nub outside
rni    = rn - wall;              // nub bore
drop   = ro - rn;                // the shoulder takes the radius from ro to rn
fitk   = min(1, 0.8 * drop / ((dome_r + neck_r) * (1 - cos(lean))));                  // shrinks both roundings on a thin tube (flat_width = 1)
rd     = dome_r * fitk;
rk     = neck_r * fitk;
flat_r = drop - (rd + rk) * (1 - cos(lean));                                          // part of it on the straight 42 deg cone
h_shoulder = (rd + rk) * sin(lean) + flat_r / tan(lean);
h_ceil = rni * sin(lean) + (rni * cos(lean) - bridge_r) / tan(lean);                  // inner nub: end of the straight bore -> ceiling
lift   = h_ceil + cap_t - rn;                                                         // the outer half ball sits this much higher
h_top  = h_shoulder + nub_h + lift + rn;                                              // start of the shoulder -> tip
seat   = wall + joint_gap;       // long version: step from the tube wall to the plug
h_seat = seat / tan(lean) + wall;
split  = (long_length - joint_h) / 2;       // joint line: both pieces come out equally tall
steps  = 14;

assert(flat_r >= 0 && rd > 2 * wall, "tube too thin for a shoulder: raise size or lower nub_d");
assert(lift >= 0, "nub cap: the inner cone would come out of the top");
assert(lean <= 45, "lean over 45 deg needs support inside the tube");
assert(rni - bridge_r > 2, "nub too narrow");
assert(length <= max_z - 5 && split + joint_h <= max_z - 5, "too tall for the printer");
assert(length > h_top + 40 && long_length - split > h_top + 5, "too short for the shoulder and nub");
assert(2 * bridge_r <= 10, "bridge inside the nub over 10 mm");
assert(wall >= 0.84, "wall under 2 lines");
echo(str("mr-condom: tube ", od, " mm outside, ", 2 * ri, " mm bore, wall ", wall, "; rim ", 2 * (ro + rim_out + rim_r), " mm; one piece ", length,
         " mm; long ", long_length, " mm in two pieces of ", split + joint_h, " mm"));

// ---- outline pieces, each a list of [r, z] ----
// Shoulder curve starting at height z, moved inward by t along its normal (t = 0 outside, t = wall inside).
function shoulder(z, t) = concat(
    [for (i = [0 : steps]) let(a = lean * i / steps) [ro - rd + (rd - t) * cos(a), z + (rd - t) * sin(a)]],
    [for (i = [0 : steps]) let(a = lean * (1 - i / steps)) [rn + rk - (rk + t) * cos(a), z + h_shoulder - (rk + t) * sin(a)]]);
function tip_outside(z) = let(zc = z + h_shoulder + nub_h + lift) concat(shoulder(z, 0),
    [for (i = [0 : 2 * steps]) let(a = 90 * i / (2 * steps)) [i == 2 * steps ? 0 : rn * cos(a), zc + rn * sin(a)]]);
function tip_inside(z) = let(zc = z + h_shoulder + nub_h) concat(shoulder(z, wall),
    [for (i = [0 : steps]) let(a = lean * i / steps) [rni * cos(a), zc + rni * sin(a)]],
    [[bridge_r, zc + h_ceil], [0, zc + h_ceil]]);
// Rolled rim: a round bead cut flat where it would lean out more than `lean`, so it stands on the bed without support.
rim_z  = rim_r * sin(lean);
rim_a1 = 180 - acos(rim_out / rim_r);
rim    = [for (i = [0 : 2 * steps]) let(a = -lean + (rim_a1 + lean) * i / (2 * steps)) [ro + rim_out + rim_r * cos(a), rim_z + rim_r * sin(a)]];
function rev(v) = [for (i = [len(v) - 1 : -1 : 0]) v[i]];
foot_in = [[ri, foot], [ri + foot, 0]];

function one_piece_pts(L) = concat(rim, tip_outside(L - h_top), rev(tip_inside(L - h_top)), foot_in);
long_tip_pts = let(z = long_length - split - h_top) concat([[ro - foot, 0], [ro, foot]], tip_outside(z), rev(tip_inside(z)), foot_in);
long_base_pts = concat(rim, [[ro, split], [ri - joint_gap, split], [ri - joint_gap, split + joint_h - foot], [ri - joint_gap - foot, split + joint_h],
    [ri - joint_gap - wall, split + joint_h], [ri - joint_gap - wall, split - h_seat + seat / tan(lean)], [ri, split - h_seat]], foot_in);

module spin(pts) { rotate_extrude($fn = facets) polygon(pts); }

if (render_part == "assembly") {
    spin(one_piece_pts(length));
    translate([100, 0, 0]) { spin(long_base_pts); color("orange") translate([0, 0, split]) spin(long_tip_pts); }
}
else if (render_part == "one_piece") spin(one_piece_pts(length));
else if (render_part == "long_base") spin(long_base_pts);
else if (render_part == "long_tip")  spin(long_tip_pts);

# Engineering Audit & No-Screw / Minimal-Screw Conversion Request (OpenSCAD)

I have attached `fresnel_300mm_mount.scad` (and an interactive 3D preview `fresnel_300mm_viewer.html`) for a **300 mm diameter, 360 mm focal length (f/1.2) circular Fresnel lens mounting bezel & focal-rail system**, designed specifically for a **Bambu Lab A2L** 3D printer (**330 × 320 × 325 mm** build volume).

Please perform two tasks in order:

---

## Task 1: Comprehensive Engineering & CAD Audit of `fresnel_300mm_mount.scad`
Review the existing parametric OpenSCAD code and verify every critical mechanical, optical, and 3D-printing interface:
1. **Non-Pinching PMMA Floating Pocket:** Verify that `R_pocket = 150.9 mm` (`+0.9 mm` radial thermal expansion clearance per side) and `pocket_depth = 3.15 mm` (`+0.35 mm` axial play over the `2.8 mm` lens rim) prevent thermal buckling or optical stress, and that the `1.0 mm` stepped inner relief lip strictly contacts only the outermost `3.0 mm` smooth rim (`R = 147–150 mm`) while clearing the steep outer f/1.2 Fresnel grooves and central convex dome.
2. **Bambu Lab A2L Bed Fitment & Staggered Split-Ring:** Verify that `num_segments = 2` (180° halves rotated 45° on the bed, ~282 × 282 mm footprint) fits comfortably inside the A2L's `330 × 320 mm` build area with 90°-staggered front/rear seams, and check whether any boolean intersections, manifoldness issues, or bridging tolerances could fail in OpenSCAD / Bambu Studio.
3. **Shadow-Free 360 mm Focal Alignment:** Verify that the `2020` extrusion rail socket at `R_rail = 180.6 mm` stays completely outside the `~22.6°` converging light cone (`atan2(150, 360)`) so zero rays are blocked between the lens and the 360 mm focus.

Report any edge cases, tolerance improvements, or structural weak points you find.

---

## Task 2: Convert the Design to a No-Screw or Less-Screw Architecture
Currently, the bezel uses **16× M3 bolts + 16× M3 hex nuts** around the perimeter plus brass heat-set inserts. Redesign `fresnel_300mm_mount.scad` to eliminate or drastically reduce fasteners by adding a top-level `fastener_mode` parameter with two selectable options:

### Mode A: `fastener_mode = "toolless_twist_lock"` (Zero Screws on the Bezel & Brackets)
1. **Perimeter Bayonet / Helical Twist-Lock + Compliant Snap Detents:**
   - Replace all 16 M3 perimeter bolts/nuts with an **interlocking perimeter bayonet lug system** (e.g., 8 or 12 chamfered helical/stepped twist-lock lugs around the outer rabbet) combined with **in-plane (XY-oriented) compliant cantilever snap-fit locking tabs** that click into detent notches when twisted ~10–15° closed, preventing accidental un-twisting.
   - **Critical 3D-Printing Layer-Line Rule:** Because the Bambu Lab A2L is an open-frame printer (80°C bed max), parts will be printed in **PETG** or **annealed HT-PLA**. Never orient thin snap-fit hooks vertically along the Z-axis (where layer delamination would snap them). Design all compliant snap latches to flex **in the XY print plane** (perpendicular to Z layers) and give bayonet lugs generous 45° lead-in chamfers so **zero supports** are required.
   - Ensure the **90° staggered front/rear seams** still lock each other into a rigid hoop once twisted together (e.g., alternating bayonet lugs span across the split seams).
2. **Tool-Free Dovetail Slide-Lock Brackets:**
   - Convert `tripod_boss`, `tilt_trunnion` (left & right), and `focal_rail_bracket` to attach onto the rear bezel perimeter using **tapered self-wedging dovetail tracks** with an **XY-printed compliant spring-clip retainer** (plus an optional safety pin/wedge), eliminating the 8 bracket M3 bolts/nuts while still bridging across the split seams.
   - Keep only the threaded metal interfaces where high mechanical loads occur (`1/4"-20` tripod insert, U-yoke trunnion pivot, and 2020 rail clamp—or provide a printable cam-lever/wedge clamp option for the 2020 rail).

### Mode B: `fastener_mode = "minimal_screw_hybrid"` (4 Screws Total Instead of 16)
- Replace the 12 non-bracket perimeter bolts with **interlocking dovetail keys + XY snap-fit perimeter clips**, and retain only **4× M3 bolts/nuts** (1 per cardinal bracket or 2 per seam-bridging boss) solely to lock the load-bearing tripod/trunnion/focal-rail brackets across the split-ring seams.

---

## Strict Deliverables & Constraints for Your Response
1. Keep all critical dimensions adjustable at the top of the file (`lens_od`, `focal_length`, `lens_edge_thick`, `radial_clearance`, `axial_clearance`, `num_segments`, `fastener_mode`, `snap_clearance`).
2. Keep the `render_part` selector working for `"assembly"` and every individual printable STL part oriented flat on the build plate with **zero supports**.
3. Ensure the floating pocket height (`3.15 mm`) remains **positively stopped by hard flange contact** so neither twist-lock cams nor snap clips can ever pinch the acrylic Fresnel lens.
4. Provide the complete, runnable, well-commented OpenSCAD code and an updated minimal BOM comparing Mode A and Mode B.

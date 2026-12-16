# 300 mm f/1.2 Fresnel Lens Bezel — Hardware BOM & Bambu Lab A2L Print Guide

## 1. Key Engineering Dimensions
- **Lens Outer Diameter:** 300.0 mm (Pocket ID: 301.8 mm -> +0.9 mm per-side PMMA thermal expansion gap)
- **Focal Length:** 360.0 mm (f/1.2, converging beam half-angle: ~22.62°)
- **Pocket Axial Height:** 3.15 mm (for 2.8 mm rim thickness -> +0.35 mm non-pinching axial play)
- **Smooth Rim Contact Land:** Outermost 3.0 mm only (R = 147.0 to 150.0 mm)
- **Stepped Groove Relief Lip:** 1.0 mm axial step-back clearing outer Fresnel prisms; open 291.0 mm clear bore
- **Assembled Bezel OD:** 330.8 mm (2-piece 180° halves rotated 45° = 282 × 282 mm print footprint)
- **Focal Rail Center Radius:** R = 180.6 mm (strictly outside the 22.62° light cone for zero shadowing)

---

## 2. Hardware Bill of Materials (Current 16-Bolt Baseline)
| Qty | Item | Purpose |
| :--- | :--- | :--- |
| 8 | M3 × 14 mm Socket Head Cap Screws (SHCS) | Clamps open bezel perimeter holes |
| 8 | M3 × 25 mm Socket Head Cap Screws (SHCS) | Bolts through bezel + rear bracket flanges (2 per bracket × 4 brackets) |
| 16 | M3 Hex Nuts (DIN 934, 5.5 mm AF) | Seated in Rear Ring nut traps (8×) and Bracket nut traps (8×) |
| 16 | M3 Washers (optional) | Distributes clamping load on PETG counterbores |
| 1 | 1/4"-20 Brass Heat-Set Insert (8.3 mm OD × 10–12 mm) | Tripod mounting thread in `tripod_boss` |
| 2 | M6 or 1/4"-20 Brass Heat-Set Inserts (8.3 mm OD) | Side U-yoke pivot threads in `tilt_trunnion` (left & right) |
| 4–6 | M5 Brass Heat-Set Inserts (6.6 mm OD) + M5 × 10 mm screws | Clamping 2020 extrusion in `focal_rail_bracket` & `focal_target_collar` |
| 1 | 2020 Aluminum Extrusion (400–450 mm length) | Shadow-free focal rail extending past the 360 mm focus |
| 1 | Aluminum Flat Bar (~200 × 20 × 3 mm) | Bolts to `focal_target_collar` to reach inward to the 360 mm hotspot |

---

## 3. Bambu Lab A2L Print Settings & Solar Thermal Safety
- **Recommended Filament (Open-Frame 80°C Bed):**
  - **White or Silver PETG** (best all-around for the A2L: prints reliably at 70–80°C bed, UV-resistant, ~70–75°C heat deflection, reflects sunlight instead of absorbing heat like black filament).
  - **PETG-CF** (higher stiffness, requires installing a hardened steel nozzle on the A2L).
  - **Annealed HT-PLA** (~110–130°C HDT after oven annealing; test XY shrinkage ~1–2% first).
- **Bambu Studio Slicer Settings:**
  - Layer height: `0.20 mm` (matches `bridge_layer_h = 0.2` for support-free counterbore/nut bridges)
  - Wall loops: `4` | Infill: `25–30% Gyroid` | Supports: `None (0%)`
  - Bed adhesion: Textured PEI plate; optional `5 mm` outer brim if room is drafty; disable part cooling for first 3 layers.
- **Stray-Focus & Heat Protection:**
  - Wrap the inner 291 mm aperture lip and lens-facing bevel with **reflective aluminum foil HVAC tape** (e.g., 3M 425) to reflect >90% of stray off-axis rays.
  - Keep all 3D-printed polymers at `R ≥ 150 mm`; always use a **metal bar/rod** to hold targets at the 360 mm focal point.
  - Cover the lens with an opaque shield when adjusting hardware outdoors and wear Shade #5–#10 solar/welding eye protection.

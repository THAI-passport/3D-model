# Print priority (plate order)

Total print hours stays the objective; priority decides plate ORDER and which parts share the first free plate.
Rule (owner, Dec 19): parts that **unblock something already printed** (fit kit: drill jig, lens springs, replacements) go on the first free plate,
ahead of the rest of the set, even though they are tiny. They ride on a plate that has room, so no extra plate is added.

Tiers: T0 unblocks printed parts > T1 critical path to first use (stand) > T2 completes the set (spares, extras) > T3 covers/cosmetic.
Procedure: (1) record what is already printed and freeze those plates, never repack them; (2) rank unprinted parts; (3) sections in AUTOPACK
(`>>`) are in print order, put T0+T1 in section 1; (4) report the order to the owner with hours per plate.
Fresnel: `print_a2l_next` = `@FIT @STAND_LEFT >> @COVER` (plates 4.. of `print_a2l` after plates 1-3 were printed). The old `print_a2l` order
(bezel >> stand >> cover+fit) put the springs on plate 5; it is kept because plates 1-3 are printed from it.
Pack one line only: `PACK_ONLY=print_a2l_next PACK_MODES=toolless_twist_lock tools/pipeline.sh projects/<p> package`.
An agent skill with the same rule: `print-priority` (user-level skill, not committed).

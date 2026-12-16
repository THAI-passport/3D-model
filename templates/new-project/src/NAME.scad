// NAME — one-line purpose.  Printer: see build.conf PRINTER.  Rules: ../../AGENTS.md, brief: ../spec.md
render_part = "assembly";        // "assembly" | each printable part | plate_N
variant     = "default";

// ---- critical dimensions (mm) ----
// size_x = 50;   // comment with units + why

// ---- derived + asserts ----
// assert(size_x > 0, "size_x must be positive");
// echo(str("key derived number: ", size_x));

module part_a() { cube([20, 20, 10]); }          // placeholder: print orientation, flat on z=0, no supports
module part_b() { cylinder(d = 20, h = 10, $fn = 64); }   // placeholder
module full_assembly() { part_a(); part_b(); }

if (render_part == "assembly") full_assembly();
else if (render_part == "part_a") part_a();
else if (render_part == "part_b") part_b();

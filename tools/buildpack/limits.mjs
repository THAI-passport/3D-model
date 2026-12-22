// limits.mjs - every numeric cap a reader of a build package enforces, in one place.
// Shared by validate.mjs, the browser worker (ticket B) and the tests. Defaults; change one only with a reason written beside it.
// Sizes are measured on ACTUAL bytes produced, never on a size field from the file.
export const LIMITS = Object.freeze({
  compressedInput: 100 * 1024 * 1024,   // bytes of the file the user opened
  entries: 500,                         // central-directory entries per archive (nested archives counted separately)
  looseEntries: 5000,                   // the same for a zip that is not a package: a FreeCAD building has 1,700
  entryBytes: 50 * 1024 * 1024,         // decompressed bytes of one entry
  sessionBytes: 150 * 1024 * 1024,      // decompressed bytes across the whole open, nested archives included
  expansionRatio: 100,                  // decompressed / compressed, enforced only past expansionFloor
  expansionFloor: 1024 * 1024,          // small XML compresses extremely well; ratios below 1 MB are not judged
  comment: 64 * 1024,                   // archive comment bytes
  pathLength: 255,                      // entry name, in UTF-16 code units after NFC
  nesting: 2,                           // package -> 3MF; a third level is refused
  jsonBytes: 5 * 1024 * 1024,           // one JSON entry (the largest repo assembly is ~0.4 MB)
  jsonDepth: 64,
  jsonKeys: 250000,                     // total object keys in one JSON entry
  string: 2000,                         // longest string a reader displays (longer is cut, not rejected)
  triangles: 2000000,                   // unique triangles in one archive
  vertices: 3000000,
  renderedTriangles: 5000000,           // unique triangles x expanded instances, summed
  componentInstances: 2000,             // expanded 3MF component / build-item instances
  componentDepth: 16,
  xmlDepth: 64,
  xmlAttributes: 64,                    // per element
  xmlText: 1024 * 1024,                 // one text node or attribute value
  xmlComment: 64 * 1024,
  coordinate: 1e6,                      // |x| in mm for any vertex, transform element or pose number
  workerIdleMs: 10000,                  // ticket B: no progress message for this long -> terminate
  workerCeilingMs: 45000,               // ticket B: hard ceiling
  progressEveryMs: 100,
  cadInput: 40 * 1024 * 1024,           // bytes of one STEP / IGES / BREP shape: the CAD engine needs many times that in memory
  cadBodies: 2000,                      // more bodies than this are drawn as one
  longCeilingMs: 300000,                // the CAD engine cannot report progress while it works: only this ceiling and Cancel stop it
});

/** a session-wide byte budget: one per open, passed into every nested read */
export function newBudget(limits = LIMITS) {
  return { limits, bytes: 0, triangles: 0, vertices: 0 };
}

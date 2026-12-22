// formats.mjs - which files the viewer opens, and how one is recognised. The bytes decide; the file name only breaks ties. Pure.
// A new type: add it to READS, teach sniff() its first bytes, and give importer.mjs its reader.
import { extOf } from './names.mjs';

export const READS = Object.freeze([
  { kind: '3mf', ext: ['3mf'], label: '3MF model' },
  { kind: 'stl', ext: ['stl'], label: 'STL mesh' },
  { kind: 'step', ext: ['step', 'stp', 'stpz'], label: 'STEP CAD model' },
  { kind: 'iges', ext: ['iges', 'igs'], label: 'IGES CAD model' },
  { kind: 'brep', ext: ['brep', 'brp'], label: 'BREP CAD model' },
  { kind: 'fcstd', ext: ['fcstd'], label: 'FreeCAD model' },
  { kind: 'obj', ext: ['obj'], label: 'OBJ mesh' },
  { kind: 'ply', ext: ['ply'], label: 'PLY mesh' },
  { kind: 'off', ext: ['off'], label: 'OFF mesh' },
  { kind: 'amf', ext: ['amf'], label: 'AMF model' },
  { kind: 'gltf', ext: ['glb', 'gltf'], label: 'glTF model' },
]);
const KIND = new Map(READS.flatMap((r) => r.ext.map((x) => [x, r.kind])));
/** every ending the file picker offers */
export const EXTENSIONS = Object.freeze(['zip', ...READS.flatMap((r) => r.ext)]);
export const kindOfName = (name) => KIND.get(extOf(name)) || null;
export const labelOf = (kind) => READS.find((r) => r.kind === kind)?.label || 'Zip with model files';

const EXPORT = 'Export it as STEP from that program, then open the STEP file here.';
/** files people try that nothing here can read: what to do instead */
const OTHER = new Map([
  ...['f3d', 'f3z'].map((x) => [x, `This is a Fusion file, which only Fusion can read. ${EXPORT}`]),
  ...['sldprt', 'sldasm', 'slddrw'].map((x) => [x, `This is a SolidWorks file, which only SolidWorks can read. ${EXPORT}`]),
  ...['ipt', 'iam'].map((x) => [x, `This is an Inventor file, which only Inventor can read. ${EXPORT}`]),
  ...['catpart', 'catproduct', 'prt', 'asm', 'par', 'x_t', 'x_b', 'sat', '3dm', 'skp', 'dwg'].map((x) => [x, `A .${x} file belongs to one CAD program. ${EXPORT}`]),
  ['scad', 'This is OpenSCAD source text, not a shape yet. Render it in OpenSCAD and export an STL or 3MF.'],
  ['dxf', 'A DXF is a flat drawing. Open the 3D model it came from instead.'],
  ['blend', 'This is a Blender project. Export an STL, OBJ or GLB from Blender.'],
  ...['fbx', 'dae', '3ds', 'max', 'usdz', 'wrl'].map((x) => [x, `A .${x} file cannot be opened here. Export an OBJ, GLB or STL from the program that made it.`]),
  ...['gcode', 'bgcode', 'gco'].map((x) => [x, 'This file holds printer movements, not a shape. Open the 3MF or STL it was sliced from.']),
]);
export const otherAdvice = (name) => OTHER.get(extOf(name)) || null;

const text = (b, from, n) => { let s = ''; for (let i = from; i < Math.min(b.length, from + n); i++) s += String.fromCharCode(b[i]); return s; };

/** the kind of a file that is not a zip, or null when neither the bytes nor the name say */
export function sniff(b, name) {
  const t = text(b, b[0] === 0xef && b[1] === 0xbb ? 3 : 0, 2048), head = t.trimStart(), named = kindOfName(name);
  if (t.startsWith('glTF')) return 'gltf';
  if (/^ply[\r\n]/.test(t)) return 'ply';
  if (head.startsWith('ISO-10303-21')) return 'step';
  if (/CASCADE Topology V\d/.test(t) || head.startsWith('DBRep_DrawableShape')) return 'brep';
  if (/^.{72}[SBC] *\d+ *[\r\n]/.test(t)) return 'iges';
  if (/^(?:ST)?C?N?4?n?OFF(?:\s|$)/.test(head)) return 'off';
  if (head.startsWith('<') && /<amf[\s>]/i.test(t)) return 'amf';
  if (head.startsWith('{') && named === 'gltf') return 'gltf';
  if (b.length >= 84) { const n = new DataView(b.buffer, b.byteOffset, b.byteLength).getUint32(80, true), over = b.length - (84 + 50 * n); if (over >= 0 && over <= 1024) return 'stl'; }
  if (/^solid\b/i.test(head)) return 'stl';
  // these have no fixed first bytes: the name says it, and the reader refuses what does not follow
  if (named && !['3mf', 'fcstd', 'gltf'].includes(named)) return named;
  if (/^(?:v|o|g|mtllib) /m.test(t) && /^v +[-+\d.]/m.test(text(b, 0, 65536))) return 'obj';
  return null;
}

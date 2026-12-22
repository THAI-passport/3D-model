// zip.mjs - a strict, pure ZIP reader for build packages and 3MF files (spec "Container"; brief section S.5).
// The central directory is the only source of truth. Every local header must agree with it, entry data ranges must tile the file
// from byte 0 to the central directory with no overlap and no gap (data descriptors accounted for), and every entry that is read is
// inflated against a byte budget measured on real output, then checked against its CRC-32 and its declared size.
// Decompression is injected (inflateRaw), so the same code runs in node (zlib) and in a browser worker (DecompressionStream).
import { LIMITS } from './limits.mjs';
import { fail, PackError } from './errors.mjs';
import { crc32 } from './crc32.mjs';
import { checkName, foldName } from './names.mjs';

const SIG_LOCAL = 0x04034b50, SIG_CENTRAL = 0x02014b50, SIG_EOCD = 0x06054b50, SIG_Z64LOC = 0x07064b50, SIG_Z64END = 0x06064b50, SIG_DESC = 0x08074b50;
const utf8 = new TextDecoder('utf-8', { fatal: true });

function decodeName(bytes, where) {
  try { return utf8.decode(bytes); } catch { fail('NAME_INVALID', 'entry name is not valid UTF-8', where); }
}

/** a 64-bit field; everything here is under 4 GB (the input cap is far lower), so a high word is refused */
function u64(dv, p, where) {
  if (dv.getUint32(p + 4, true) !== 0) fail('ZIP_ZIP64', 'a ZIP64 field over 4 GB', where);
  return dv.getUint32(p, true);
}
/** the ZIP64 extra field (0x0001) inside [p, end) -> {p, len} or null */
function z64extra(dv, p, end) {
  for (let x = p; x + 4 <= end;) {
    const len = dv.getUint16(x + 2, true);
    if (dv.getUint16(x, true) === 0x0001) return x + 4 + len <= end ? { p: x + 4, len } : null;
    x += 4 + len;
  }
  return null;
}
/** replace each 0xffffffff in vals by the next 64-bit value of the extra field (the order the format fixes) */
function z64fill(dv, ex, vals, where) {
  let q = 0;
  return vals.map((v) => {
    if (v !== 0xffffffff) return v;
    if (!ex || q + 8 > ex.len) fail('ZIP_ZIP64', 'ZIP64 size without its extra field', where);
    q += 8;
    return u64(dv, ex.p + q - 8, where);
  });
}

/** find the end-of-central-directory record; refuse an ambiguous one */
function findEocd(b, dv, limits, zip64) {
  if (b.length < 22) fail('ZIP_EOCD', 'file too short to be a zip');
  // the end record is the last signature whose comment reaches exactly the end of the file; a second signature INSIDE that
  // comment makes it ambiguous (signatures earlier in the file are just entry data, e.g. a stored zip inside the zip)
  const lo = Math.max(0, b.length - 22 - 0xffff);
  let at = -1, sawAny = false, exact = 0;
  for (let i = b.length - 22; i >= lo; i--) {
    if (dv.getUint32(i, true) !== SIG_EOCD) continue;
    sawAny = true;
    if (i + 22 + dv.getUint16(i + 20, true) === b.length) { exact++; if (at < 0) at = i; }
  }
  if (exact > 1) fail('ZIP_AMBIGUOUS', 'more than one end-of-central-directory record fits this file');
  if (at < 0) fail('ZIP_EOCD', sawAny ? 'end record comment does not reach the end of the file (truncated or padded)' : 'no end-of-central-directory record (not a zip, or truncated)');
  for (let i = at + 22; i + 4 <= b.length; i++) if (dv.getUint32(i, true) === SIG_EOCD) fail('ZIP_AMBIGUOUS', 'a second end-of-central-directory signature inside the archive comment');
  if (dv.getUint16(at + 20, true) > limits.comment) fail('ZIP_COMMENT', 'archive comment over the limit');
  if (!zip64 && at >= 20 && dv.getUint32(at - 20, true) === SIG_Z64LOC) fail('ZIP_ZIP64', 'ZIP64 archives are not supported');
  return at;
}

/**
 * Parse the structure of a zip. opts.zip64 reads ZIP64 records too (a bare 3MF: lib3mf and streaming writers use them on small files);
 * without it they are refused, as the build package format requires. Reads no entry data except the 12/16 bytes of a data descriptor.
 * @returns {entries: [{name, dir, method, crc, csize, usize, dataStart, flags}], byName: Map(fold -> entry)}
 */
export function openZip(bytes, opts = {}) {
  const limits = opts.limits || LIMITS;
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (b.length > limits.compressedInput) fail('ZIP_TOO_BIG', `file is ${b.length} bytes, over the ${limits.compressedInput} limit`);
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const zip64 = !!opts.zip64;
  let e = findEocd(b, dv, limits, zip64);
  const disk = dv.getUint16(e + 4, true), cdDisk = dv.getUint16(e + 6, true);
  let nDisk = dv.getUint16(e + 8, true), n = dv.getUint16(e + 10, true);
  let cdSize = dv.getUint32(e + 12, true), cdOff = dv.getUint32(e + 16, true);
  if (zip64 && e >= 76 && dv.getUint32(e - 20, true) === SIG_Z64LOC) {
    // [ZIP64 end record][locator][end record], touching each other; the classic record must agree wherever it is not a sentinel
    const loc = e - 20, z = u64(dv, loc + 8);
    if (dv.getUint32(loc + 4, true) !== 0 || dv.getUint32(loc + 16, true) > 1) fail('ZIP_MULTIDISK', 'multi-disk archives are not supported');
    if (z + 56 > loc || dv.getUint32(z, true) !== SIG_Z64END || z + 12 + u64(dv, z + 4) !== loc) fail('ZIP_ZIP64', 'the ZIP64 end record is missing or damaged');
    if (dv.getUint32(z + 16, true) !== 0 || dv.getUint32(z + 20, true) !== 0) fail('ZIP_MULTIDISK', 'multi-disk archives are not supported');
    const big = [u64(dv, z + 24), u64(dv, z + 32), u64(dv, z + 40), u64(dv, z + 48)];
    [[nDisk, 0xffff], [n, 0xffff], [cdSize, 0xffffffff], [cdOff, 0xffffffff]].forEach(([v, s], i) => { if (v !== s && v !== big[i]) fail('ZIP_AMBIGUOUS', 'the ZIP64 and classic end records disagree'); });
    [nDisk, n, cdSize, cdOff] = big;
    e = z;                                // the central directory ends where the ZIP64 end record starts
  }
  if (n === 0xffff || cdSize === 0xffffffff || cdOff === 0xffffffff) fail('ZIP_ZIP64', 'ZIP64 archives are not supported');
  if (disk !== 0 || cdDisk !== 0 || nDisk !== n) fail('ZIP_MULTIDISK', 'multi-disk archives are not supported');
  if (n > limits.entries) fail('ZIP_TOO_MANY', `${n} entries, over the ${limits.entries} limit`);
  if (cdOff + cdSize !== e) fail('ZIP_GAP', 'central directory does not end where the end record starts');
  const entries = [], byName = new Map();
  let p = cdOff;
  for (let k = 0; k < n; k++) {
    if (p + 46 > e || dv.getUint32(p, true) !== SIG_CENTRAL) fail('ZIP_TRUNCATED', `central directory entry ${k} is missing or damaged`);
    const made = dv.getUint16(p + 4, true), flags = dv.getUint16(p + 8, true), method = dv.getUint16(p + 10, true);
    const crc = dv.getUint32(p + 16, true);
    let csize = dv.getUint32(p + 20, true), usize = dv.getUint32(p + 24, true);
    const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
    const dstart = dv.getUint16(p + 34, true), ext = dv.getUint32(p + 38, true);
    let loff = dv.getUint32(p + 42, true);
    if (p + 46 + nl + xl + cl > e) fail('ZIP_TRUNCATED', `central directory entry ${k} runs past its end`);
    const nameBytes = b.subarray(p + 46, p + 46 + nl);
    const name = decodeName(nameBytes, `entry ${k}`);
    // extra fields: ZIP64 (0x0001) is read for a bare 3MF and refused in a build package
    const cex = z64extra(dv, p + 46 + nl, p + 46 + nl + xl);
    if (cex && !zip64) fail('ZIP_ZIP64', 'ZIP64 extra field', name);
    if (zip64) [usize, csize, loff] = z64fill(dv, cex, [usize, csize, loff], name);
    if (csize === 0xffffffff || usize === 0xffffffff || loff === 0xffffffff) fail('ZIP_ZIP64', 'ZIP64 sizes', name);
    if (dstart !== 0) fail('ZIP_MULTIDISK', 'entry on another disk', name);
    if (flags & 0x41) fail('ZIP_ENCRYPTED', 'encrypted entries are not supported', name);
    if (method !== 0 && method !== 8) fail('ZIP_METHOD', `compression method ${method} is not supported (only store and deflate)`, name);
    const { dir } = checkName(name, limits);
    // entry type: unix mode in the high word when the writer was unix (3); a DOS writer (0) may leave everything 0
    const host = made >> 8, mode = ext >>> 16, ftype = mode & 0o170000;
    const dosDir = (ext & 0x10) !== 0;
    if (host === 3 && ftype !== 0 && ftype !== 0o100000 && ftype !== 0o040000) fail('ZIP_ENTRY_TYPE', 'symlink, device, pipe or socket entry', name);
    const isDir = dir || (host === 3 && ftype === 0o040000) || dosDir;
    if (isDir && (!dir || usize !== 0 || csize > 2)) fail('ZIP_ENTRY_TYPE', 'a directory entry must be empty and end with "/"', name);
    const fold = foldName(name);
    if (byName.has(fold)) fail('NAME_DUPLICATE', 'two entries with the same name (after Unicode and case folding)', name);
    // local header
    if (loff + 30 > cdOff || dv.getUint32(loff, true) !== SIG_LOCAL) fail('ZIP_LOCAL', 'local header missing', name);
    const lflags = dv.getUint16(loff + 6, true), lmethod = dv.getUint16(loff + 8, true);
    const lcrc = dv.getUint32(loff + 14, true);
    let lcs = dv.getUint32(loff + 18, true), lus = dv.getUint32(loff + 22, true);
    const lnl = dv.getUint16(loff + 26, true), lxl = dv.getUint16(loff + 28, true);
    if (lnl !== nl || !nameBytes.every((v, i) => b[loff + 30 + i] === v)) fail('ZIP_LOCAL', 'local and central names differ', name);
    if (lmethod !== method) fail('ZIP_LOCAL', 'local and central methods differ', name);
    const lex = zip64 ? z64extra(dv, loff + 30 + lnl, Math.min(loff + 30 + lnl + lxl, cdOff)) : null;
    if (zip64) [lus, lcs] = z64fill(dv, lex, [lus, lcs], name);
    const desc = (flags & 8) !== 0;
    if (((lflags & 8) !== 0) !== desc) fail('ZIP_LOCAL', 'local and central disagree on the data descriptor', name);
    if (!desc && (lcrc !== crc || lcs !== csize || lus !== usize)) fail('ZIP_LOCAL', 'local and central sizes or CRC differ', name);
    if (desc && ((lcrc && lcrc !== crc) || (lcs && lcs !== csize) || (lus && lus !== usize))) fail('ZIP_LOCAL', 'local and central sizes or CRC differ', name);
    const dataStart = loff + 30 + lnl + lxl, dataEnd = dataStart + csize;
    if (dataEnd > cdOff) fail('ZIP_TRUNCATED', 'entry data runs into the central directory', name);
    let end = dataEnd;
    if (desc) {
      let q = dataEnd;
      if (q + 4 <= cdOff && dv.getUint32(q, true) === SIG_DESC) q += 4;
      const w = lex ? 8 : 4, len = 4 + 2 * w;       // a ZIP64 entry has 8-byte sizes in its descriptor
      if (q + len > cdOff) fail('ZIP_TRUNCATED', 'data descriptor missing', name);
      const size = (at) => (w === 8 ? u64(dv, at, name) : dv.getUint32(at, true));
      if (dv.getUint32(q, true) !== crc || size(q + 4) !== csize || size(q + 4 + w) !== usize) fail('ZIP_LOCAL', 'data descriptor disagrees with the central directory', name);
      end = q + len;
    }
    if (method === 0 && csize !== usize) fail('ZIP_LOCAL', 'stored entry with different sizes', name);
    const ent = { name, dir: isDir, method, crc, csize, usize, dataStart, start: loff, end, index: k };
    entries.push(ent); byName.set(fold, ent);
    p += 46 + nl + xl + cl;
  }
  if (p !== e) fail('ZIP_GAP', 'bytes between the central directory and the end record');
  // data ranges must tile [0, cdOff): no overlap (the overlap bomb), no hidden gap
  const sorted = [...entries].sort((a, c) => a.start - c.start);
  let at = 0;
  for (const s of sorted) {
    if (s.start < at) fail('ZIP_OVERLAP', 'two entries share bytes (overlapping entries)', s.name);
    if (s.start > at) fail('ZIP_GAP', `${s.start - at} unaccounted bytes before this entry`, s.name);
    at = s.end;
  }
  if (at !== cdOff) fail('ZIP_GAP', `${cdOff - at} unaccounted bytes before the central directory`);
  return { bytes: b, entries, byName, get: (name) => byName.get(foldName(name)) || null };
}

/**
 * Read one entry's bytes. budget: newBudget() shared by the whole open (nested archives included).
 * inflateRaw(data, maxOut, size) -> Promise<{out: Uint8Array, consumed: number}>; it must stop (and throw) when output passes maxOut.
 * `size` is what the directory claims: a hint for the buffer, never trusted (the real length is checked below).
 */
export async function readEntry(zip, ent, { budget, inflateRaw }) {
  const limits = budget.limits;
  if (ent.dir) return new Uint8Array(0);
  const data = zip.bytes.subarray(ent.dataStart, ent.dataStart + ent.csize);
  const room = Math.min(limits.entryBytes, limits.sessionBytes - budget.bytes);
  let out;
  if (ent.method === 0) {
    if (ent.csize > room) fail('ZIP_TOO_BIG', 'entry or session byte limit reached', ent.name);
    out = data;
  } else {
    let r;
    try { r = await inflateRaw(data, room, ent.usize); } catch (err) {
      if (err instanceof PackError) throw err;
      fail('ZIP_DEFLATE', `deflate stream is damaged (${String(err.message || err).slice(0, 80)})`, ent.name);
    }
    out = r.out;
    if (out.length > room) fail('ZIP_TOO_BIG', 'entry or session byte limit reached', ent.name);
    if (r.consumed !== ent.csize) fail('ZIP_DEFLATE', `deflate stream ends after ${r.consumed} of ${ent.csize} bytes (hidden data)`, ent.name);
  }
  if (out.length !== ent.usize) fail('ZIP_SIZE', `entry is ${out.length} bytes, the directory says ${ent.usize}`, ent.name);
  if (out.length > limits.expansionFloor && out.length > limits.expansionRatio * Math.max(1, ent.csize)) fail('ZIP_TOO_BIG', 'expansion ratio over the limit', ent.name);
  if (crc32(out) !== ent.crc) fail('ZIP_CRC', 'CRC-32 does not match', ent.name);
  budget.bytes += out.length;
  return out;
}

// scan.mjs - read words and numbers straight from bytes: a 100 MB text mesh never becomes one big string. Pure.
const P10 = Array.from({ length: 23 }, (_, i) => 10 ** i);
const isEnd = (c) => c === 10 || c === 13;
const isGap = (c) => c === 32 || c === 9;

export class Scan {
  constructor(bytes, at = 0) { this.b = bytes; this.i = at; this.n = bytes.length; }
  /** blanks, and a backslash that carries a line on */
  gap() {
    const b = this.b;
    for (;;) {
      const c = b[this.i];
      if (isGap(c)) this.i++;
      else if (c === 92 && isEnd(b[this.i + 1])) this.i += b[this.i + 1] === 13 && b[this.i + 2] === 10 ? 3 : 2;
      else return;
    }
  }
  /** nothing left on this line? */
  end() { this.gap(); return this.i >= this.n || isEnd(this.b[this.i]); }
  nextLine() { const b = this.b; while (this.i < this.n && !isEnd(b[this.i])) this.i++; while (this.i < this.n && isEnd(b[this.i])) this.i++; }
  /** past blanks, empty lines and # comments: true when a word follows */
  toWord() { for (;;) { if (this.i >= this.n) return false; if (this.end()) { if (this.i >= this.n) return false; this.nextLine(); } else if (this.b[this.i] === 35) this.nextLine(); else return true; } }
  /** the next word on this line ('' at its end), at most 64 characters of it */
  word() {
    this.gap();
    const s = this.i, b = this.b;
    while (this.i < this.n && !isGap(b[this.i]) && !isEnd(b[this.i])) this.i++;
    let w = '';
    for (let k = s; k < Math.min(this.i, s + 64); k++) w += String.fromCharCode(b[k]);
    return w;
  }
  rest(max = 200) {
    this.gap();
    const s = this.i, b = this.b;
    while (this.i < this.n && !isEnd(b[this.i])) this.i++;
    return new TextDecoder().decode(b.subarray(s, Math.min(this.i, s + max))).trim();
  }
  /** a whole number that may be followed by more of the word (OBJ "12/3/4"); NaN when there is none */
  int() {
    this.gap();
    const b = this.b;
    let c = b[this.i], neg = false, v = 0, k = 0;
    if (c === 45) { neg = true; c = b[++this.i]; }
    while (c >= 48 && c <= 57) { v = v * 10 + c - 48; k++; c = b[++this.i]; }
    return k && k < 16 ? (neg ? -v : v) : NaN;
  }
  skipWord() { const b = this.b; while (this.i < this.n && !isGap(b[this.i]) && !isEnd(b[this.i])) this.i++; }
  /** the next word as a number; NaN for anything else. Up to 15 digits are exact here, longer ones go through Number() */
  num() {
    this.gap();
    const b = this.b, s = this.i;
    let i = s, c = b[i], neg = false, m = 0, used = 0, e = 0, any = false, slow = false;
    if (c === 45) { neg = true; c = b[++i]; } else if (c === 43) c = b[++i];
    while (c >= 48 && c <= 57) { any = true; if (used < 15) { m = m * 10 + c - 48; if (m) used++; } else slow = true; c = b[++i]; }
    if (c === 46) { c = b[++i]; while (c >= 48 && c <= 57) { any = true; if (used < 15) { m = m * 10 + c - 48; if (m) used++; e--; } else slow = true; c = b[++i]; } }
    if (any && (c === 101 || c === 69)) {
      let x = 0, k = 0, minus = false; c = b[++i];
      if (c === 45) { minus = true; c = b[++i]; } else if (c === 43) c = b[++i];
      while (c >= 48 && c <= 57) { x = Math.min(9999, x * 10 + c - 48); k++; c = b[++i]; }
      if (!k) any = false;
      e += minus ? -x : x;
    }
    if (i < this.n && !isGap(c) && !isEnd(c)) { any = false; while (i < this.n && !isGap(b[i]) && !isEnd(b[i])) i++; }
    this.i = i;
    if (!any) return NaN;
    if (slow || e < -22 || e > 22) { if (i - s > 400) return NaN; let w = ''; for (let k = s; k < i; k++) w += String.fromCharCode(b[k]); return Number(w); }
    const v = e < 0 ? m / P10[-e] : m * P10[e];
    return neg ? -v : v;
  }
}

/** a typed array that grows */
export class Grow {
  constructor(Type, size = 4096) { this.a = new Type(size); this.n = 0; }
  room(k) { if (this.n + k > this.a.length) { const b = new this.a.constructor(Math.max(this.a.length * 2, this.n + k)); b.set(this.a); this.a = b; } }
  push3(x, y, z) { this.room(3); const a = this.a; a[this.n++] = x; a[this.n++] = y; a[this.n++] = z; }
  get() { return this.a.slice(0, this.n); }
}

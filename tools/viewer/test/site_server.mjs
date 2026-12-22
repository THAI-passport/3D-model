// The built site (site/dist) served with the headers of site/public/_headers, and a real browser on it: shared by browser_site.mjs and
// browser_check.mjs. Needs CHROME_PATH and PUPPETEER.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../site/dist'), shots = process.argv[2];
export const puppeteer = createRequire(import.meta.url)(path.resolve(process.env.PUPPETEER));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.mjs': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const rules = []; for (const l of fs.readFileSync(path.join(root, '_headers'), 'utf8').split('\n')) { if (/^\//.test(l)) rules.push([l.trim().replace(/\*$/, ''), l.trim().endsWith('*'), {}]); else if (/^\s+! /.test(l)) rules.at(-1)[2][l.trim().slice(2)] = null; else if (/^\s+\S/.test(l)) { const i = l.indexOf(':'); rules.at(-1)[2][l.slice(0, i).trim()] = l.slice(i + 1).trim(); } }
export const server = http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x').pathname;
  let p = path.join(root, u); if (p.endsWith('/')) p += 'index.html';
  if (!p.startsWith(root) || !fs.existsSync(p)) { r.writeHead(404); r.end(); return; }
  const head = { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' };
  for (const [pre, star, h] of rules) if (star ? u.startsWith(pre) : u === pre) Object.assign(head, h);
  r.writeHead(200, head); fs.createReadStream(p).pipe(r);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
export const origin = `http://127.0.0.1:${server.address().port}`;      // localhost counts as secure: service workers run
export const state = { failed: 0 };
export const check = (name, ok, info) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ': ' + JSON.stringify(info)}`); if (!ok) state.failed++; };
export const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
export const errors = [];
export const open = async (w, h, phone) => { const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone }); p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && errors.push(m.text())); return p; };
export const pause = (ms) => new Promise((r) => setTimeout(r, ms));
export const stop = async (name) => { await b.close(); server.close(); console.log(state.failed ? `${name}: ${state.failed} failed` : `${name}: all checks passed`); process.exit(state.failed ? 1 : 0); };

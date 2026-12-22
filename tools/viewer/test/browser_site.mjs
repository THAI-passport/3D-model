// The built site (site/dist) in a real browser, with the headers of site/public/_headers: the live shape on the home page, a file opened
// straight from there, the viewer without a connection, a file handed over by Android's Share. Build the site first.
//   CHROME_PATH=... PUPPETEER=... node tools/viewer/test/browser_site.mjs [screenshot folder]
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { ball, stl } from '../samples/shapes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../site/dist'), shots = process.argv[2];
const puppeteer = createRequire(import.meta.url)(path.resolve(process.env.PUPPETEER));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.mjs': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const rules = []; for (const l of fs.readFileSync(path.join(root, '_headers'), 'utf8').split('\n')) { if (/^\//.test(l)) rules.push([l.trim().replace(/\*$/, ''), l.trim().endsWith('*'), {}]); else if (/^\s+! /.test(l)) rules.at(-1)[2][l.trim().slice(2)] = null; else if (/^\s+\S/.test(l)) { const i = l.indexOf(':'); rules.at(-1)[2][l.slice(0, i).trim()] = l.slice(i + 1).trim(); } }
const server = http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x').pathname;
  let p = path.join(root, u); if (p.endsWith('/')) p += 'index.html';
  if (!p.startsWith(root) || !fs.existsSync(p)) { r.writeHead(404); r.end(); return; }
  const head = { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' };
  for (const [pre, star, h] of rules) if (star ? u.startsWith(pre) : u === pre) Object.assign(head, h);
  r.writeHead(200, head); fs.createReadStream(p).pipe(r);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;      // localhost counts as secure: service workers run
let failed = 0;
const check = (name, ok, info) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ': ' + JSON.stringify(info)}`); if (!ok) failed++; };
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, headless: true });
const errors = [];
const open = async (w, h, phone) => { const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone }); p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && errors.push(m.text())); return p; };
const live = (p) => p.waitForSelector('.s-demo iframe.ready', { timeout: 20000 });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const model = (p) => p.waitForFunction(() => window.__viewer?.mem && document.querySelector('#loading').hidden, { timeout: 20000 });
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
try {
  for (const [w, h, phone] of [[1440, 900, false], [820, 1100, true], [288, 560, true], [390, 780, true]]) {
    const p = await open(w, h, phone);
    await p.goto(origin + '/'); await live(p); await pause(700);
    const r = await p.evaluate(() => { const v = document.querySelector('.s-demo-view').getBoundingClientRect(); return { top: v.top, seen: (Math.min(innerHeight, v.bottom) - v.top) / v.height, wide: document.documentElement.scrollWidth - innerWidth }; });
    check(`${w}px: the live shape is on the first screen and nothing runs off the side`, r.seen > (w === 288 ? 0.7 : 0.85) && r.wide <= 0, r);
    if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, `home_${w}.png`) }); await p.screenshot({ path: path.join(shots, `home_${w}_full.png`), fullPage: true }); }
    const frame = () => p.frames().find((f) => /embed=1/.test(f.url()));
    if (phone) {      // real touch drags, not the CSS: on a phone the first version could not be scrolled at all
      const cdp = await p.createCDPSession(), ready = await p.evaluate(() => { const g = document.querySelector('.s-demo-grab').getBoundingClientRect(), v = document.querySelector('.s-demo-view').getBoundingClientRect(); return { x: g.x + g.width / 2, y: g.y + g.height / 2, sx: v.x + 8, sy: v.y + 30 }; });
      const at = () => p.evaluate(() => scrollY), cam = () => frame().evaluate(() => window.__viewer.stage.view());
      const drag = async (x, y, dx, dy) => {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
        for (let i = 1; i <= 10; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / 10, y: y + (dy * i) / 10 }] }); await pause(16); }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await pause(250);
      };
      const c0 = await cam(); await drag(ready.x, ready.y, 0, -60); const c1 = await cam(), y1 = await at(); await drag(ready.x, ready.y, 60, 0); const c2 = await cam();
      check(`${w}px: a drag on the shape turns it up, down and sideways, and the page stays still`, c1.el < c0.el - 20 && Math.abs(c2.az - c1.az) > 20 && y1 === 0 && (await at()) === 0, { c0, c1, c2, y1 });
      await drag(ready.sx, ready.sy, 0, -120); const y2 = await at(); await p.evaluate(() => scrollTo(0, 0)); await drag(w / 2, 150, 0, -100);
      check(`${w}px: a drag beside the shape, or on the text, scrolls the page`, y2 > 60 && (await at()) > 50, [y2, await at()]);
      await p.evaluate(() => scrollTo(0, 0));
    }
    if (w === 288 || w === 1440) for (const u of ['/formats/', '/guide/']) { await p.goto(origin + u); await pause(200); check(`${w}px: ${u} has nothing off the side`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); if (shots) await p.screenshot({ path: path.join(shots, `${u.slice(1, -1)}_${w}.png`), fullPage: true }); }
    if (w === 288 || w === 1440) {      // Measure, with real taps (or clicks) on a CAD plate whose sizes are known: 40 x 30 x 10, a 12 mm hole
      await p.goto(origin + '/viewer/'); await p.waitForSelector('#loading .dropzone');
      const load = async (n) => { await (await p.$('input[type=file]')).uploadFile(path.resolve(root, '../../tools/buildpack/conformance/models', n)); await p.waitForFunction((n) => document.querySelector('#title').textContent === n && document.querySelector('#loading').hidden, { timeout: 30000 }, n); await pause(phone ? 4600 : 700); };
      await load('plate.step');
      // a place on the model, as fractions of its box plus millimetres -> pixels on the page
      const px = (f, d = [0, 0, 0]) => p.evaluate((f, d) => { const v = window.__viewer, b = v.data.A.asm.boundsOf(v.data.A.man.instances.map((i) => i.id)), q = v.stage.project([0, 1, 2].map((k) => b.lo[k] + (b.hi[k] - b.lo[k]) * f[k] + d[k])), r = document.querySelector('#stage').getBoundingClientRect(); return [q[0] + r.left, q[1] + r.top]; }, f, d);
      const at = async (f, d) => { const [x, y] = await px(f, d); if (phone) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await pause(120); };
      const says = () => p.evaluate(() => document.querySelector('#mpanel .msay')?.innerText.replace(/\s+/g, ' ') || '');
      const name = `${w}px: Measure`, pic = async (n) => { if (shots) await p.screenshot({ path: path.join(shots, `m_${n}_${w}.png`) }); };
      await p.evaluate(() => window.__viewer.stage.setView({ ...window.__viewer.stage.view(), az: 20, el: 55 })); await pause(300);
      if (phone) { await p.click('[data-tool=more]'); await pause(150); await p.evaluate(() => [...document.querySelectorAll('.tiles .btn')].find((x) => /^Measure/.test(x.textContent)).click()); } else await p.click('[data-tool=measure]');
      await pause(200); await pic('start');
      check(`${name} starts with one small panel, and the tools panel is gone`, /two points/.test(await says()) && !(await p.$('.popover')) && (await p.evaluate(() => { const r = document.querySelector('#mpanel').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.height < 130 && document.querySelector('#mpanel').scrollWidth <= document.querySelector('#mpanel').clientWidth; })), await says());
      await at([0.5, 0.5, 1], [6, 0, 0]); const hole = await says();
      check(`${name}: a tap on the rim gives the hole`, /^Hole, 1[12]\.\d\d mm across/.test(hole) && Math.abs(parseFloat(hole.slice(6)) - 12) < 0.12, hole); await pic('hole');
      await at([0.5, 0, 0.5], [9, 0, 0]); const wall = await says();
      check(`${name}: from the hole to a side`, /^15\.0\d mm From the hole centre straight to the face/.test(wall), wall); await pic('wall');
      await p.evaluate(() => [...document.querySelectorAll('#mpanel .btn')].find((x) => x.textContent === 'Clear').click());
      await at([0.5, 0.5, 1]); { const z = await p.evaluate(() => { const v = window.__viewer; return [v.measure.first?.point[2], v.data.A.asm.boundsOf(v.data.A.man.instances.map((i) => i.id)).hi[2]]; }); check(`${name}: a tap into the open hole finds its near rim`, /^Hole, /.test(await says()) && Math.abs(z[0] - z[1]) < 0.01, [await says(), z]); }
      // drag the point to another place: the numbers follow, the model stays still, a phone shows the enlarged view
      const cam = () => p.evaluate(() => JSON.stringify(window.__viewer.stage.view(), (k, v) => (typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v))), c0 = await cam(), [fx, fy] = await px([0.5, 0.5, 1]), [tx, ty] = await px([0.5, 0.9, 1], [12, 0, 0]);
      let lens = null;
      if (phone) {
        const cdp = await p.createCDPSession(), send = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x == null ? [] : [{ x, y }] });
        await send('touchStart', fx, fy); for (let i = 1; i <= 8; i++) { await send('touchMove', fx + ((tx - fx) * i) / 8, fy + ((ty - fy) * i) / 8); await pause(30); }
        lens = await p.evaluate(() => { const l = document.querySelector('.mlens')?.getBoundingClientRect(); return l && l.width === 112 && l.left >= 0 && l.right <= innerWidth && !!window.__viewer.stage.lens; }); await pic('lens'); await send('touchEnd'); await pause(200);
      } else { await p.mouse.move(fx, fy); await p.mouse.down(); await p.mouse.move(tx, ty, { steps: 8 }); await pause(100); await p.mouse.up(); await pause(100); }
      check(`${name}: a point can be dragged${phone ? ', with an enlarged view beside the finger' : ''}`, !/Hole/.test(await says()) && (await cam()) === c0 && (!phone || (lens && !(await p.$('.mlens')))), [await says(), lens]);
      // a cut: the half that is gone cannot be measured, and the picture that is saved has the numbers in it
      await p.evaluate(() => { const v = window.__viewer; v.measure.clear(); v.data.A.asm.setOption('section', { on: true, axis: 'x', pos: v.data.A.asm.boundsOf(v.data.A.man.instances.map((i) => i.id)).lo[0] + 12 }); }); await pause(200);
      await at([0.85, 0.3, 1]); const gone = await says();
      check(`${name}: what a section has cut away cannot be tapped`, /two points|Nothing there/.test(gone) && !/Flat|Corner|Edge/.test(gone), gone);
      await p.evaluate(() => { const v = window.__viewer; v.data.A.asm.setOption('section', { on: false, axis: 'x', pos: 0 }); }); await at([0.5, 0.5, 1], [6, 0, 0]); await at([0, 0.5, 0.5]); await pause(100);
      const inked = await p.evaluate(async () => { const v = window.__viewer, load = (u) => new Promise((r) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); r(g.getImageData(0, 0, c.width, c.height).data); }; i.src = u; }); const a = await load(v.stage.snapshot()), b = await load(v.stage.snapshot((g, k) => v.measure.paint(g, k))); let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 3] - b[i + 3]) > 40) n++; return n; });
      check(`${name}: a saved picture has the numbers in it`, inked > 500, inked);
      await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); check(`${name}: Escape clears, then leaves`, !(await p.evaluate(() => window.__viewer.measure.on || document.body.classList.contains('measuring') || document.querySelector('.mpoint'))));
      // the next file starts clean, and the details to send never hold its name
      await load('block.obj'); await p.evaluate(() => window.__viewer.impUI.showReport()); await pause(200); await pic('report');
      const rep = await p.evaluate(() => document.querySelector('.report').textContent);
      check(`${name.split(':')[0]}: Copy details has the facts and not the file's name`, /File: obj, 1 KB/.test(rep) && /First picture: /.test(rep) && /Browser: /.test(rep) && !/block/.test(rep), rep);
      check(`${name.split(':')[0]}: the details fit the screen`, await p.evaluate(() => { const d = document.querySelector('#reportDlg'); return d.scrollWidth <= d.clientWidth && d.getBoundingClientRect().right <= innerWidth; }));
      await p.evaluate(() => document.querySelector('#reportDlg').close());
    }
    if (w === 288) {      // the owner's phone: large display size, so 288 px across
      const over = (q) => p.evaluate((q) => [...document.querySelectorAll(q)].filter((x) => x.clientWidth && x.scrollWidth > x.clientWidth + 1).map((x) => x.id || x.className || x.textContent), q);
      await p.goto(origin + '/viewer/'); await p.waitForSelector('.shapes img'); await pause(400);
      check('288px: the start page shows the shapes as pictures and its title whole', (await p.evaluate(() => [...document.querySelectorAll('.shapes img')].filter((i) => i.naturalWidth > 100).length)) === 3 && !(await over('#title, .shapes .btn span, #loading')).length, await over('#title, .shapes .btn span, #loading'));
      if (shots) await p.screenshot({ path: path.join(shots, 'n_empty.png') });
      await p.goto(origin + '/viewer/?sample=moon-garden'); await model(p); await pause(4500);
      check('288px: the size in the bar is whole', !(await over('#sheetBtn, #sheetBtn .sm, #sheetBtn .ss')).length, await over('#sheetBtn, #sheetBtn .sm, #sheetBtn .ss'));
      if (shots) await p.screenshot({ path: path.join(shots, 'n_model.png') });
      await p.click('[data-tool=more]'); await pause(200);
      const o1 = await over('.popover, .popover .btn'); if (shots) await p.screenshot({ path: path.join(shots, 'n_tools.png') });
      await p.click('.task'); await pause(200);
      const said = await p.evaluate(() => [...document.querySelectorAll('.tiles .btn')].every((x) => x.querySelector('.tw').offsetHeight > 10));
      if (shots) await p.screenshot({ path: path.join(shots, 'n_explained.png') });
      check('288px: the tools fit, and "What do these do?" explains every one', !o1.length && said && !(await over('.popover, .popover .btn')).length, [o1, said]);
      await p.evaluate(() => { document.body.click(); window.__viewer.impUI.pickPrinter(); }); await p.waitForSelector('.pgroups summary'); await p.evaluate(() => document.querySelector('.pgroups details').setAttribute('open', '')); await pause(200);
      if (shots) { await p.evaluate(() => { document.querySelector('#printerDlg').scrollTop = 200; }); await p.screenshot({ path: path.join(shots, 'n_printer.png') }); }
      const inner = await p.evaluate(() => [...document.querySelectorAll('#printerDlg *')].filter((x) => x.scrollHeight > x.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(x).overflowY)).length);
      check('288px: the printer list is not cropped, and only the dialog scrolls', !(await over('#printerDlg, #printerDlg *')).filter((x) => x !== 'pfind').length && !inner, [await over('#printerDlg, #printerDlg *'), inner]);
    }
    if (w === 1440) { await p.goto(origin + '/viewer/?sample=moon-garden'); await model(p); await p.click('[data-tool=labels]'); await pause(300); if (shots) await p.screenshot({ path: path.join(shots, 'd_rail.png') }); await p.click('[data-tool=labels]'); await p.hover('[data-tool=section]'); await pause(600); const t = await p.evaluate(() => document.querySelector('#tt').innerText.split(/\n+/)); check('desktop: hovering a tool says its name and what it does', t.length === 2 && t[0] === 'Section' && /^Cuts/.test(t[1]), t); if (shots) await p.screenshot({ path: path.join(shots, 'd_tip.png') }); }
    if (w !== 390) { await p.close(); continue; }
    const e = await frame().evaluate(() => ({ chrome: [...document.querySelectorAll('#top, #toolbar, #tabbar, #sheetBtn, #cube, #right')].filter((x) => getComputedStyle(x).display !== 'none').map((x) => x.id), zoom: window.__viewer.stage.controls.enableZoom }));
    check('the shape is alone in its frame', !e.chrome.length && !e.zoom, e);
    const before = await p.evaluate(() => history.length);
    await p.evaluate(() => document.querySelector('[data-sample=helix-vase]').click()); await pause(200); await live(p);
    check('another shape: shown, and the back button still leaves the page', (await frame().evaluate(() => document.querySelector('#title').textContent)) === 'Helix Vase' && (await p.evaluate(() => history.length)) === before);
    // open a file from the home page
    const f = path.join(dir, 'pebble.stl'); fs.writeFileSync(f, stl(ball(2000, 12)));
    const [ch] = await Promise.all([p.waitForFileChooser(), p.evaluate(() => document.querySelector('.s-home [data-pick]').click())]);
    await ch.accept([f]); await p.waitForFunction(() => location.pathname === '/viewer/', { timeout: 10000 }); await model(p); await pause(300);
    check('a file picked on the home page opens in the viewer', (await p.evaluate(() => document.querySelector('#title').textContent)) === 'pebble.stl' && /^\?file=[^&]+$/.test(new URL(p.url()).search), p.url());
    // Android's Share: the phone posts the file to /viewer/share/, the service worker keeps and opens it
    await p.waitForFunction(() => navigator.serviceWorker.controller, { timeout: 15000 });
    const post = (name, text) => p.evaluate(async (n, t) => { const d = new FormData(); d.append('file', new File([Uint8Array.from(atob(t), (c) => c.charCodeAt(0))], n)); return (await fetch('/viewer/share/', { method: 'POST', body: d })).url; }, name, Buffer.from(text).toString('base64'));
    await p.goto(await post('shared.stl', stl(ball(1200, 30)))); await model(p);
    check('a file shared from another app opens', (await p.evaluate(() => document.querySelector('#title').textContent)) === 'shared.stl', p.url());
    const kept = () => p.evaluate(async () => new Promise((r) => { const q = indexedDB.open('viewer-files', 1); q.onsuccess = () => { const g = q.result.transaction('meta').objectStore('meta').getAll(); g.onsuccess = () => r(g.result.map((x) => x.name + ':' + x.kind).sort()); }; }));
    await p.goto(await post('junk.stl', 'not a model')); await p.waitForSelector('#loading.error:not([hidden])', { timeout: 15000 });
    check('a shared file that cannot be read says so and is not kept', !(await kept()).some((x) => /junk/.test(x)) && (await kept()).includes('shared.stl:stl'), await kept());
    // CAD: the engine comes only now, runs in the worker under the worker's own policy, and the page itself may not start one
    const conf = path.resolve(root, '../../tools/buildpack/conformance/models'), asked = []; p.on('request', (r) => asked.push(r.url()));
    const pick = async (name) => { await (await p.$('input[type=file]')).uploadFile(path.join(conf, name)); await p.waitForFunction((n) => document.querySelector('#title').textContent === n && document.querySelector('#loading').hidden, { timeout: 30000 }, name); await pause(300); };
    const size = () => p.evaluate(() => { const b = window.__viewer.mem.plates.packages[0].plates[0].items.map((i) => i.bbox); return [0, 1, 2].map((k) => Math.round(Math.max(...b.map((x) => x[k + 3])) - Math.min(...b.map((x) => x[k])))); });
    await p.goto(origin + '/viewer/'); await p.waitForSelector('#loading .dropzone');
    check('the page itself cannot start WebAssembly', await p.evaluate(() => WebAssembly.compile(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0])).then(() => false, () => true))); errors.length = 0;
    await pick('block.obj'); check('an OBJ opens without fetching the CAD engine', !asked.some((u) => /occt/.test(u)) && String(await size()) === '40,30,10', await size());
    await pick('assembly.step'); check('a STEP assembly opens on the built site, with its names and colours', String(await size()) === '70,30,30' && (await p.evaluate(() => Object.values(window.__viewer.mem.man.parts).map((x) => x.title + x.color).join())) === 'Plate#ff0000,Pin#0000ff', await p.evaluate(() => JSON.stringify(window.__viewer.mem.man.parts)));
    await pause(1500); if (shots) await p.screenshot({ path: path.join(shots, 'step.png') });
    // a file without a unit: read in inches instead, and remembered with the file
    await pick('block.obj'); await p.evaluate(() => window.__viewer.impUI.ctx.about()); await pause(200);
    await p.select('#unitCard select', 'in'); await pause(600);
    const inch = await size(); if (shots) await p.screenshot({ path: path.join(shots, 'unit.png'), fullPage: true });
    await p.reload(); await model(p); check('a file without a unit can be read in inches, and stays so', String(inch) === '1016,762,254' && String(await size()) === '1016,762,254', [inch, await size()]);
    await (await p.$('input[type=file]')).uploadFile(path.join(conf, 'part.sldprt')); await p.waitForSelector('#loading.error:not([hidden])'); if (shots) await p.screenshot({ path: path.join(shots, 'solidworks.png') });
    check('a SolidWorks file is answered with what to do', await p.evaluate(() => /SolidWorks.*STEP/.test(document.querySelector('#loading').innerText)));
    // no connection
    const n = errors.length;
    server.closeAllConnections(); await new Promise((r) => server.close(r));
    await p.goto(origin + '/viewer/'); await p.waitForSelector('#loading .dropzone', { timeout: 10000 });
    const input = await p.$('input[type=file]'); await input.uploadFile(f); await model(p);
    check('without a connection the viewer still starts and opens a file', (await p.evaluate(() => document.querySelector('#title').textContent)) === 'pebble.stl');
    await pick('plate.step'); check('without a connection a CAD file opens too, once the engine was here', String(await size()) === '40,30,10', await size());
    errors.length = n;
  }
  const m = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest')));
  check('the manifest: start, icons and share target exist', m.icons.every((i) => fs.existsSync(path.join(root, i.src))) && m.share_target.action === '/viewer/share/');
  check('no script errors, no policy violations', !errors.length, errors);
} catch (e) { check('the run finished', false, e.message + ' ' + JSON.stringify(errors)); }
await b.close(); server.close(); fs.rmSync(dir, { recursive: true, force: true });
console.log(failed ? `browser_site: ${failed} failed` : 'browser_site: all checks passed'); process.exit(failed ? 1 : 0);

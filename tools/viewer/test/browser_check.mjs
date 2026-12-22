// Print check on the built site, with real taps: what it finds on a part with one of every fault, the walk from place to place, turning the
// model, plates.   CHROME_PATH=... PUPPETEER=... node tools/viewer/test/browser_check.mjs [screenshot folder]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { root, shots, origin, check, errors, open, pause, stop } from './site_server.mjs';

const box = (x0, y0, z0, x1, y1, z1) => { const p = (i) => [i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0]; return [[0, 2, 3], [0, 3, 1], [4, 5, 7], [4, 7, 6], [0, 1, 5], [0, 5, 4], [2, 6, 7], [2, 7, 3], [0, 4, 6], [0, 6, 2], [1, 3, 7], [1, 7, 5]].map((t) => t.map(p)); };
const stl = (tris) => { const b = Buffer.alloc(84 + 50 * tris.length); b.writeUInt32LE(tris.length, 80); tris.forEach((t, i) => t.flat().forEach((v, k) => b.writeFloatLE(v, 96 + 50 * i + 4 * k))); return b; };
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-')), file = (n, t) => { const f = path.join(dir, n); fs.writeFileSync(f, stl(t)); return f; };
const T = (() => { const q = [[15, 0], [25, 0], [25, 20], [40, 20], [40, 25], [0, 25], [0, 20], [15, 20]], P = (i, y) => [q[i][0], y, q[i][1]], out = []; for (const [a, b, c] of [[0, 1, 2], [0, 2, 7], [7, 2, 4], [2, 3, 4], [7, 4, 5], [7, 5, 6]]) out.push([P(a, 0), P(b, 0), P(c, 0)], [P(a, 20), P(c, 20), P(b, 20)]); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; out.push([P(i, 0), P(i, 20), P(j, 20)], [P(i, 0), P(j, 20), P(j, 0)]); } return out; })();
// a T: a post 20 tall under a bar 40 x 20 x 5 (two undersides of 15 x 20), a fin 0.5 thick on top, and a small block with a triangle missing on the side
const bad = file('trouble.stl', [...T, ...box(5, 10, 25, 35, 10.5, 40), ...box(-20, 0, 0, -10, 10, 10).slice(1)]);
const good = path.resolve(root, '../../tools/buildpack/conformance/models/plate.step');
const kit = path.resolve(root, '../../projects/fresnel-300mm-bezel/exports/toolless_twist_lock/v3_kit.3mf');
try {
  await Promise.all([[1440, 900, false], [288, 560, true], [390, 780, true]].map(async ([w, h, phone]) => {
    const p = await open(w, h, phone), N = `${w}px`, pic = async (n) => { if (shots) { await p.bringToFront(); await p.screenshot({ path: path.join(shots, `c_${n}_${w}.png`) }); } };
    const load = async (f) => { const n = path.basename(f); await (await p.$('input[type=file]')).uploadFile(f); await p.waitForFunction((n) => window.__viewer?.impUI?.current?.res.name === n && document.querySelector('#loading').hidden, { timeout: 30000, polling: 100 }, n); await pause(500); };
    const start = async () => { if (phone) { await p.click('[data-tool=more]'); await pause(150); await p.evaluate(() => [...document.querySelectorAll('.tiles .btn')].find((x) => /^Print check/.test(x.textContent)).click()); } else await p.click('[data-tool=check]'); await done(); };
    const done = async () => { await p.waitForFunction(() => window.__viewer.check.res, { timeout: 15000, polling: 100 }); await pause(700); };
    const says = () => p.evaluate(() => document.querySelector('#cpanel').innerText.replace(/\s+/g, ' ')), view = () => p.evaluate(() => window.__viewer.stage.view());
    const press = (re) => p.evaluate((re) => [...document.querySelectorAll('#cpanel button')].find((x) => new RegExp(re).test(x.textContent)).click(), re);
    const fits = () => p.evaluate(() => { const e = document.querySelector('#cpanel'), r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.height <= innerHeight * (innerWidth > 700 ? 0.62 : 0.55) && e.scrollWidth <= e.clientWidth; });
    await p.goto(origin + '/viewer/'); await p.waitForSelector('#loading .dropzone');
    await load(bad); await start(); const t = await says(); await pic('found');
    check(`${N}: finds two overhangs, the thin fin and the hole, and nothing else`, /2 steep overhangs May need support: 600 mm²/.test(t) && /1 thin wall/.test(t) && /3 open edges/.test(t) && !/barely|shared/.test(t), t);
    check(`${N}: the panel fits`, await fits());
    const colours = await p.evaluate(() => window.__viewer.check.marks.length); check(`${N}: they are coloured on the model`, colours === 4, colours);
    await press('overhang'); await pause(700); const v1 = await view(), l1 = await p.evaluate(() => { const l = document.querySelector('#clabel').getBoundingClientRect(), c = document.querySelector('#cpanel').getBoundingClientRect(); return [document.querySelector('#clabel').textContent, l.bottom < c.top || innerWidth > 700, l.left >= 0 && l.right <= innerWidth]; }); await pic('under');
    check(`${N}: a tap on the line looks at the first one from below`, v1.el < 0 && /^1 of 2: 300 mm²$/.test(l1[0].replace(/\u00a0/g, ' ')) && l1[1] && l1[2], [v1.el, l1]);
    await press('overhang'); await pause(700); check(`${N}: another tap, the second one`, /^2 of 2/.test(await p.evaluate(() => document.querySelector('#clabel').textContent)) && Math.abs((await view()).az - v1.az) > 20, [v1.az, (await view()).az]);
    await press('thin'); await pause(700); await pic('thin'); await press('open edge'); await pause(700); await pic('open');
    // the angle: nothing here leans less than 90 degrees, so 70 changes nothing; the panel keeps its place
    await p.evaluate(() => { const d = document.querySelector('#cpanel details'); d.open = true; const s = d.querySelector('input[type=range]'); s.value = 70; s.dispatchEvent(new Event('input', { bubbles: true })); }); await pause(500); await pic('angle');
    check(`${N}: the angle slider looks again`, /2 steep/.test(await says()) && (await p.evaluate(() => window.__viewer.check.angle === 70)) && (await fits()), await says());
    await press('^$'); check(`${N}: closing takes the colours away`, await p.evaluate(() => !window.__viewer.check.marks.length && document.querySelector('#cpanel').hidden && document.querySelector('#clabel').hidden));
    // turn it: tap the long side of the plate, 40 x 30 x 10 becomes 40 wide and 30 tall
    await load(good); await start(); const ok = await says(); await pic('clean');
    check(`${N}: a sound part gets no marks`, /No overhangs over 45°, no walls under 0.8 mm, the surface is closed, 1,0\d\d mm² on the bed\./.test(ok) && !(await p.$('.crow')), ok);
    await p.evaluate(() => { const s = window.__viewer.stage; s.setView({ ...s.view(), az: 0, el: 20 }); }); await pause(200); await press('Turn'); await pic('turn');
    const xy = await p.evaluate(() => { const s = window.__viewer, b = s.data.A.asm.boundsOf(['i0']), q = s.stage.project([(b.lo[0] + b.hi[0]) / 2, b.lo[1], (b.lo[2] + b.hi[2]) / 2]), r = document.querySelector('#stage').getBoundingClientRect(); return [q[0] + r.left, q[1] + r.top]; });
    if (phone) await p.touchscreen.tap(...xy); else await p.mouse.click(...xy);
    await pause(800); await done(); const size = () => p.evaluate(() => { const b = window.__viewer.data.A.asm.boundsOf(['i0']); return b.hi.map((v, k) => Math.round(v - b.lo[k])).join() + ' ' + Math.abs(b.lo[2]).toFixed(3); }); await pic('turned');
    check(`${N}: the tapped side is on the bed, and the check ran again`, (await size()) === '40,10,30 0.000' && /1 short bridge/.test(await says()), [await size(), await says()]);
    await p.waitForFunction(() => new URLSearchParams(location.search).has('file'), { timeout: 5000, polling: 100 }); await p.reload(); await p.waitForFunction(() => window.__viewer?.mem && document.querySelector('#loading').hidden, { timeout: 30000, polling: 100 }); await pause(400);
    check(`${N}: the turn is remembered with the file`, (await size()) === '40,10,30 0.000', await size());
    await start(); await press('Turn the'); await press('^X 90'); await pause(800); await done(); check(`${N}: an exact quarter turn, and the panel stays for the next`, (await size()) === '40,30,10 0.000' && /quarter/.test(await says()) && (await fits()), await size()); await pic('quarter');
    await press('^Undo'); await pause(800); await done(); check(`${N}: undo takes back one turn, not all`, (await size()) === '40,10,30 0.000', await size()); await press('Done');
    await press('As in the file'); await pause(800); await done(); check(`${N}: and undone`, (await size()) === '40,30,10 0.000', await size());
    await p.keyboard.press('m'); check(`${N}: Measure and Print check take turns`, await p.evaluate(() => window.__viewer.measure.on && !window.__viewer.check.on));
    await p.keyboard.press('p'); await done(); await p.keyboard.press('Escape'); check(`${N}: P starts it, Escape ends it`, await p.evaluate(() => !window.__viewer.measure.on && !window.__viewer.check.on));
    if (!phone) {      // a project with plates: every plate at once, then one of them
      await load(path.resolve(root, '../../tools/viewer/samples/helix-vase.3mf')); await start(); check(`${N}: a plain 3MF can be turned too`, /Turn the model/.test(await says())); await p.keyboard.press('Escape');
      await load(kit); await p.keyboard.press('p'); await done(); const n = () => p.evaluate(() => [window.__viewer.view, window.__viewer.check.items.size, !!document.querySelector('#cpanel .cfoot button')]), all = await n(); await pic('plates');
      check(`${N}: a project is checked on its plates and cannot be turned`, all[0] === 'plates' && all[1] === 56 && !all[2], all);
      await p.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === '2').click()); await p.waitForFunction(() => window.__viewer.check.res && window.__viewer.check.items.size < 56, { timeout: 15000, polling: 100 });
      check(`${N}: another plate is checked by itself`, (await n())[1] > 0, await n());
    }
    await p.close();
  }));
  check('no script errors, no policy violations', !errors.length, errors);
} catch (e) { check('the run finished', false, e.message + ' ' + JSON.stringify(errors)); }
fs.rmSync(dir, { recursive: true, force: true });
await stop('browser_check');

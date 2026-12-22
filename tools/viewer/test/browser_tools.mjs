// The tools on the built site with real taps: Measure (undo, exact points, across, area), Section, Explode, Hide and fade.
//   CHROME_PATH=... PUPPETEER=... node tools/viewer/test/browser_tools.mjs [screenshot folder]
import path from 'node:path';
import { root, shots, origin, check, errors, open, pause, stop } from './site_server.mjs';

const at = (f) => path.resolve(root, '../../tools', f), plate = at('buildpack/conformance/models/plate.step'), vase = at('viewer/samples/helix-vase.3mf'), garden = at('viewer/samples/moon-garden.3mf');
try {
  await Promise.all([[1440, 900, false], [288, 560, true], [390, 780, true]].map(async ([w, h, phone]) => {
    const p = await open(w, h, phone), N = `${w}px`, pic = async (n) => { if (shots) { await p.bringToFront(); await p.screenshot({ path: path.join(shots, `x_${n}_${w}.png`) }); } };
    const load = async (f) => { await p.goto(origin + '/viewer/'); await p.waitForSelector('#loading .dropzone'); await (await p.$('input[type=file]')).uploadFile(f); await p.waitForFunction(() => window.__viewer?.mem && document.querySelector('#loading').hidden, { timeout: 30000, polling: 100 }); await pause(500); };
    const tool = async (id, name) => { if (phone) { await p.click('[data-tool=more]'); await pause(150); await p.evaluate((n) => [...document.querySelectorAll('.tiles .btn')].find((x) => x.textContent.startsWith(n)).click(), name); } else await p.click(`[data-tool=${id}]`); await pause(700); };
    const says = () => p.evaluate(() => document.querySelector('#mpanel').innerText.replace(/\s+/g, ' '));
    const press = async (box, re) => { await p.evaluate((b, re) => { const e = [...document.querySelectorAll(b + ' button')].find((x) => new RegExp(re).test(x.textContent)); if (!e || e.disabled) throw new Error('no button ' + re); e.click(); }, box, re); await pause(120); };
    const m = (id) => press2(`#mpanel [data-m="${id}"]`), press2 = async (q) => { await p.evaluate((q) => { const e = document.querySelector(q); if (!e || e.disabled) throw new Error('no ' + q); e.click(); }, q); await pause(120); };
    const px = (f) => p.evaluate((f) => { const v = window.__viewer, b = v.data.A.asm.boundsOf(v.data.A.man.instances.map((i) => i.id)), q = v.stage.project([0, 1, 2].map((k) => b.lo[k] + (b.hi[k] - b.lo[k]) * f[k])), r = document.querySelector('#stage').getBoundingClientRect(); return [q[0] + r.left, q[1] + r.top]; }, f);
    const tap = async (f) => { const [x, y] = await px(f); if (phone) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await pause(200); };
    const look = async (az, el) => { await p.evaluate((az, el) => window.__viewer.stage.setView({ ...window.__viewer.stage.view(), az, el }), az, el); await pause(200); };
    const count = () => p.evaluate(() => [window.__viewer.measure.list.length, !!window.__viewer.measure.first].join());
    const fits = (q, most) => p.evaluate((q, most) => { const e = document.querySelector(q), r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && r.height <= innerHeight * most && e.scrollWidth <= e.clientWidth && [...e.querySelectorAll('button')].every((b) => b.getBoundingClientRect().right <= r.right && b.scrollWidth <= b.clientWidth + 1); }, q, most);

    // ---- distances: exact points, and undo one point at a time
    await load(plate); await tool('measure', 'Measure'); await look(20, 40);
    await pic('start'); check(`${N}: Measure starts small`, await fits('#mpanel', 0.4)); await m('exact'); await pic('exact'); check(`${N}: the exact points fit`, await fits('#mpanel', 0.62));
    await m('left'); await m('right'); check(`${N}: left to right is the width`, /^40\.00 mm Full width, left to right\./.test(await says()), await says()); await pic('width'); check(`${N}: every button fits`, await fits('#mpanel', 0.45));
    await m('exact'); await m('centre'); await m('top'); check(`${N}: centre to the highest point`, /^5\.00 mm/.test(await says()) && (await count()) === '2,false', [await says(), await count()]);
    await m('undo'); check(`${N}: undo takes back one point`, (await count()) === '1,true', await count()); await m('undo'); await m('undo'); check(`${N}: and then the one before`, (await count()) === '0,true', await count());
    await m('exact'); await m('mid-x'); check(`${N}: from a side to the middle plane`, /^20\.00 mm/.test(await says()), await says());
    await press('#mpanel', '^Clear$'); await m('undo'); check(`${N}: even Clear can be taken back`, (await count()) === '1,false', await count());
    await m('exact'); await m('front'); await m('back'); await p.evaluate(() => document.querySelector('.mlabel').click()); await pause(100); await press('#mpanel', '^Remove$'); check(`${N}: one of several can be removed by its number`, (await count()) === '1,false' && /^30\.00/.test(await says()), [await count(), await says()]);
    // ---- area
    await m('area'); await tap([0.2, 0.2, 1]); check(`${N}: the area of the top without its hole`, /^Flat face, 1,0\d\d mm²/.test((await says()).replace(/\u00a0/g, ' ')), await says());
    await tap([0.5, 0, 0.5]); await pic('area'); check(`${N}: a second face is added`, /^2 faces, 1,[34]\d\d/.test(await says()), await says()); await tap([0.2, 0.2, 1]); check(`${N}: tapped again it is left out`, /^Flat face, 3\d\d/.test(await says()), await says());
    check(`${N}: undo works here too`, (await m('undo'), /^2 faces/.test(await says())), await says());
    // ---- the vase
    await load(vase); await tool('measure', 'Measure'); await m('across'); await look(20, 20); await tap([0.5, 0.03, 0.62]); const v = await says(); await pic('vase');
    check(`${N}: a lobed vase has a size across`, /^[67]\d\.\d\d mm across The smallest circle around it/.test(v) && /Circle inside [56]\d/.test(v) && !/Remove/.test(v), v); check(`${N}: its panel fits`, await fits('#mpanel', 0.5));
    const y = await p.evaluate(() => { const v = window.__viewer.measure, r = document.querySelector('.mpoint').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, v.list[0].cut.at]; });
    if (!phone) { await p.mouse.move(y[0], y[1]); await p.mouse.down(); await p.mouse.move(y[0], y[1] + 60, { steps: 6 }); await pause(150); await p.mouse.up(); await pause(100); const z = await p.evaluate(() => window.__viewer.measure.list[0].cut.at); check(`${N}: dragging the point moves the cut`, z < y[2] - 5, [y[2], z]); await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control'); check(`${N}: Ctrl Z puts it back`, Math.abs((await p.evaluate(() => window.__viewer.measure.list[0].cut.at)) - y[2]) < 1e-6); }
    await m('x'); check(`${N}: cut the other way`, /from the left/.test(await says()), await says());
    await press2('#mpanel .mtop .icon-b'); check(`${N}: closing leaves nothing behind`, await p.evaluate(() => !document.querySelector('.mpoint, button.mlabel') && !window.__viewer.measure.fills.length));
    // ---- Section
    await tool('section', 'Section'); await p.evaluate(() => { const i = document.querySelector('.xnum input'); i.value = '20'; i.dispatchEvent(new Event('change', { bubbles: true })); }); await pause(150);
    const cut = () => p.evaluate(() => { const a = window.__viewer.data.A.asm, s = a.opts.section, b = a.boundsOf(['i0']); return [s.on, +(s.pos - b.lo[0]).toFixed(2), +((b.hi[0] - b.lo[0]) / 2).toFixed(2), !!s.flip, a.clipPlane.normal.x]; });
    let c = await cut(); check(`${N}: a cut at a typed place`, c[0] && c[1] === 20, c); await press('.popover', '^Middle$'); c = await cut(); check(`${N}: a cut through the middle`, c[1] === c[2], c); await pic('section');
    await press('.popover', '^Other half$'); c = await cut(); check(`${N}: the other half`, c[3] && c[4] === 1, c); check(`${N}: the Section panel fits`, await fits('.popover', 0.62));
    // ---- several objects: exact points on the tapped one, Explode, Hide and fade
    await load(garden); if (await p.evaluate(() => !!document.querySelector('[data-tool=explode]') || true)) {
      await tool('explode', 'Explode'); await press('.popover', '^Full$'); const x1 = await p.evaluate(() => window.__viewer.data.A.asm.opts.explode); await pic('explode'); await press('.popover', '^Put back'); check(`${N}: explode, and back together in one tap`, x1 === 1 && (await p.evaluate(() => window.__viewer.data.A.asm.opts.explode)) === 0, x1);
      if (phone) await p.evaluate(() => document.querySelector('#stage').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); else await p.keyboard.press('Escape');
      await tool('vis', 'Hide and fade'); check(`${N}: Hide and fade shows Undo`, await p.evaluate(() => /Undo/.test(document.querySelector('.popover').innerText)));
    }
    if (!phone) {      // several plates: an exact point needs to know which object, and belongs to that one
      await load(path.resolve(root, '../../projects/fresnel-300mm-bezel/exports/toolless_twist_lock/v3_kit.3mf')); await p.evaluate(() => [...document.querySelectorAll('nav.tabs [data-view]')].find((x) => x.dataset.view === 'plates').click()); await pause(900); await p.keyboard.press('m'); await pause(500);
      await m('exact'); await m('left'); check(`${N}: several plates: asks for the object first`, /object first/.test(await says()) && (await count()) === '0,false', await says());
      const o = await p.evaluate(() => { const v = window.__viewer, i = v.data.A.plv.items.find((q) => q.mesh.userData.item.name.startsWith('lens_cover')), b = i.mesh.userData.item.bbox, all = v.data.A.plv.solids().find((s) => s.mesh === i.mesh).box, q = v.stage.project([(all.min.x + all.max.x) / 2, (all.min.y + all.max.y) / 2, all.max.z]), r = document.querySelector('#stage').getBoundingClientRect(); return [q[0] + r.left, q[1] + r.top, b[3] - b[0]]; });
      await m('undo').catch(() => {}); await p.mouse.click(o[0], o[1]); await pause(200); await press('#mpanel', '^Undo$'); await m('left'); await m('right');
      check(`${N}: then gives the width of that object`, Math.abs(parseFloat(await says()) - o[2]) < 0.02, [await says(), o]); await pic('plates');
    }
    await p.close();
  }));
  check('no script errors, no policy violations', !errors.length, errors);
} catch (e) { check('the run finished', false, e.message + ' ' + JSON.stringify(errors)); }
await stop('browser_tools');

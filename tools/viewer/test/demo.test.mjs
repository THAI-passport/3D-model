// Node tests for the declarative interactive demo engine (core/demo_spin.js), Spin Battle's CAD-derived demo physics,
// and buildpack x-demo round-tripping through validatePackage -> importBytes -> toViewerData.
//   node --test tools/viewer/test/demo.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  dragTorque, afterRelease, createTopBody, stepTopBody, collideTops,
  topEnergy, topWorldPose, simulateSpinTime, SpinLauncherSim,
} from '../js/core/demo_spin.js';
import { groupPose } from '../js/anim.js';
import { validatePackage } from '../../buildpack/validate.mjs';
import { importBytes } from '../../buildpack/importer.mjs';
import { inflateRaw } from '../../buildpack/inflate-node.mjs';
import { toViewerData } from '../js/core/imported.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
const sbManPath = path.join(repo, 'projects/spin-battle/exports/viewer/default/manifest.json');
const hasSb = fs.existsSync(sbManPath);
const sbMan = hasSb ? JSON.parse(fs.readFileSync(sbManPath, 'utf8')) : null;
const sbDemo = sbMan?.demo || null;

test('spin_launcher demo manifest carries exact CAD-derived mass properties for all four tops', { skip: !sbDemo }, () => {
  assert.equal(sbDemo.kind, 'spin_launcher');
  assert.ok(sbDemo.caveat.length > 20, 'demo must declare an honest CAD caveat');
  assert.equal(sbDemo.payloads.length, 4);
  for (const pl of sbDemo.payloads) {
    const ph = pl.physics;
    assert.ok(ph.mass_kg > 0.003 && ph.mass_kg < 0.006, `${pl.id} mass ${ph.mass_kg}`);
    assert.ok(ph.Ia > 4e-7 && ph.Ia < 9e-7, `${pl.id} Ia ${ph.Ia}`);
    assert.ok(ph.It > 2e-7 && ph.It < 5e-7, `${pl.id} It ${ph.It}`);
    assert.ok(ph.l_m > 0.005 && ph.l_m < 0.008, `${pl.id} l_m ${ph.l_m}`);
    assert.ok(ph.rim_r_m > 0.018 && ph.rim_r_m < 0.023, `${pl.id} rim_r ${ph.rim_r_m}`);
    assert.ok(ph.limit_deg > 14 && ph.limit_deg < 18, `${pl.id} limit ${ph.limit_deg}`);
  }
  const sp = sbDemo.launcher.spindle;
  assert.ok(sp.mass_kg > 0.001 && sp.mass_kg < 0.002, `spindle mass ${sp.mass_kg}`);
  assert.ok(sp.Ia > 2e-8 && sp.Ia < 6e-8, `spindle Ia ${sp.Ia}`);
});

test('rigid-top physics: lossless energy conservation, step convergence, and positive controls', { skip: !sbDemo }, () => {
  const star = sbDemo.payloads.find((p) => p.id === 'star');
  const ln = sbDemo.launcher;

  // 1. Lossless energy conservation control (< 2% relative drift over 5 s, same gate as verify/spin.py)
  const loss = simulateSpinTime(star, { pullSpeed: 0.75, leanDeg: 5, lossless: true, tmax: 5, hMax: 4e-4 });
  assert.ok(loss.energyDrift < 0.02, `lossless energy drift ${(loss.energyDrift * 100).toFixed(2)}%`);

  // 2. Normal 1.0 m/s pull spins at > 1000 rpm after release and stays up >= 15 s (matches verify/spin.py)
  const normal = simulateSpinTime(star, { pullSpeed: 1.0, leanDeg: 5, mu: 0.3, spindle: ln.spindle, releaseDelay: ln.release_delay, pitchRadiusMm: ln.rack.pitch_radius, tmax: 60, hMax: 4e-4 });
  assert.ok(normal.rpm0 > 950 && normal.rpm0 < 1250, `normal rpm0 ${normal.rpm0}`);
  assert.ok(normal.time >= 15, `normal spin time ${normal.time}s`);

  // 3. Convergence control: 8e-4 vs 4e-4 step size agrees within 10%
  const coarse = simulateSpinTime(star, { pullSpeed: 1.0, leanDeg: 5, mu: 0.3, spindle: ln.spindle, releaseDelay: ln.release_delay, pitchRadiusMm: ln.rack.pitch_radius, tmax: 60, hMax: 8e-4 });
  assert.ok(Math.abs(coarse.time - normal.time) < 0.1 * Math.max(coarse.time, normal.time), `step convergence ${coarse.time.toFixed(1)}s vs ${normal.time.toFixed(1)}s`);

  // 4. Positive control: stronger pull gives higher rpm & longer spin
  const weak = simulateSpinTime(star, { pullSpeed: 0.65, leanDeg: 5, mu: 0.3, spindle: ln.spindle, releaseDelay: ln.release_delay, pitchRadiusMm: ln.rack.pitch_radius, tmax: 60, hMax: 8e-4 });
  const strong = simulateSpinTime(star, { pullSpeed: 1.5, leanDeg: 5, mu: 0.3, spindle: ln.spindle, releaseDelay: ln.release_delay, pitchRadiusMm: ln.rack.pitch_radius, tmax: 60, hMax: 8e-4 });
  assert.ok(strong.rpm0 > normal.rpm0 && normal.rpm0 > weak.rpm0, 'RPM must increase monotonically with pull speed');
  assert.ok(strong.time > weak.time, `strong (${strong.time.toFixed(1)}s) must spin longer than weak (${weak.time.toFixed(1)}s)`);

  // 5. Positive control: very weak pull (~190 rpm) falls over in < 2 s
  const slow = simulateSpinTime(star, { pullSpeed: 0.15, leanDeg: 5, mu: 0.3, pitchRadiusMm: ln.rack.pitch_radius, tmax: 10, hMax: 4e-4 });
  assert.ok(slow.time < 2.0, `190 rpm should fall in < 2s, got ${slow.time}s`);

  // 6. Positive control: launching past rim-touch limit angle immediately tumbles
  const tipped = simulateSpinTime(star, { pullSpeed: 1.2, leanDeg: star.physics.limit_deg + 2, mu: 0.3, pitchRadiusMm: ln.rack.pitch_radius, tmax: 5 });
  assert.equal(tipped.phase, 'tumbling');
  assert.ok(tipped.time < 0.1, `steep launch should touch rim immediately, got ${tipped.time}s`);

  // 7. Release spindle drag reduces speed cleanly and never reverses sign
  assert.ok(afterRelease(100, star.physics, ln.spindle, 0.3, 0.35) < 100);
  assert.equal(afterRelease(0.1, star.physics, ln.spindle, 0.3, 10), 0);
  assert.ok(dragTorque(100, 0.02, 2) > 0 && dragTorque(0, 0.02, 2) === 0);
});

test('SpinLauncherSim: launch sequence, geared pull, free spin, surface trail, and two-top collision', { skip: !sbDemo }, () => {
  const sim = new SpinLauncherSim(sbDemo);
  const usePose = groupPose(sbDemo.launcher.pose, null, null, sbMan.params, sbMan.poses);
  assert.equal(sim.phase, 'ready');

  // Adjust sliders: clamping and live preview
  sim.setValue('pull_speed', 999);
  assert.equal(sim.pullSpeed, 2.0);
  sim.setValue('pull_speed', 1.4);
  sim.setValue('launch_angle', 10);
  sim.setValue('launch_dir', 45);
  const pv = sim.preview();
  assert.ok(pv.rpmRelease > 1400 && pv.rpmRelease < 2000, `preview rpm ${pv.rpmRelease}`);

  // Ready state has visible launcher and poised top
  const ls0 = sim.launcherState(usePose);
  assert.ok(ls0.visible && ls0.poisedPose && ls0.poisedPose.p.every(Number.isFinite));

  // Launch -> pulling -> lifting -> free
  sim.launch();
  assert.equal(sim.phase, 'pulling');
  let sawPull = false, sawLift = false;
  for (let i = 0; i < 80; i++) {
    sim.step(0.02);
    if (sim.phase === 'pulling' && sim.rackDispMm > 10) {
      sawPull = true;
      assert.ok(Math.abs(sim.spindleDeg) > 50, 'spindle must rotate with rack pull');
    }
    if (sim.phase === 'lifting') sawLift = true;
    if (sim.phase === 'free') break;
  }
  assert.ok(sawPull, 'must pass through geared pulling phase');
  assert.ok(sawLift, 'must pass through lifting phase');
  assert.equal(sim.phase, 'free');
  assert.equal(sim.active.length, 1);

  // Spin for 2 seconds: stays upright, builds surface trail, world pose stays finite
  for (let i = 0; i < 100; i++) sim.step(0.02);
  const b1 = sim.active[0];
  assert.equal(b1.phase, 'spinning');
  assert.ok(b1.rpm > 800, `still spinning fast: ${b1.rpm} rpm`);
  assert.ok(b1.trail.length >= 2, `trail recorded ${b1.trail.length} points`);
  const wp = topWorldPose(b1, sbDemo.surface.z);
  assert.ok(wp.p.every(Number.isFinite) && wp.q.every(Number.isFinite));

  // Launch a second top into the same arena
  sim.selectPayload('saw');
  assert.equal(sim.phase, 'ready');
  sim.launch();
  for (let i = 0; i < 80; i++) { sim.step(0.02); if (sim.phase === 'free') break; }
  assert.equal(sim.active.length, 2, 'two tops should be active simultaneously');

  // Direct collision test: place two bodies overlapping moving toward each other
  const a = createTopBody(sbDemo.payloads[0], { xMm: -15, yMm: 0, w0: 120, leanDeg: 3, launchKick: 0.2, dirDeg: 0 });
  const b = createTopBody(sbDemo.payloads[3], { xMm: 15, yMm: 0, w0: 120, leanDeg: 3, launchKick: 0.2, dirDeg: 180 });
  collideTops([a, b]);
  assert.equal(a.collisions, 1);
  assert.equal(b.collisions, 1);
  assert.ok(a.y[6] < 0 && b.y[6] > 0, 'tops must bounce apart on collision');
  const distAfter = Math.hypot((b.y[8] - b.l * b.y[0]) - (a.y[8] - a.l * a.y[0]), (b.y[9] - b.l * b.y[1]) - (a.y[9] - a.l * a.y[1]));
  assert.ok(distAfter >= a.r + b.r - 1e-4, 'collision must separate overlapping rims');

  sim.reset();
  assert.equal(sim.phase, 'ready');
  assert.equal(sim.active.length, 0);
});

test('buildpack round-trip: x-demo validates under 0.1.0 and survives export -> import -> toViewerData', { skip: !sbDemo, timeout: 60000 }, async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bp-demo-'));
  try {
    const py = path.join(repo, 'tools/python.sh');
    execFileSync(py, [path.join(repo, 'tools/export_buildpack.py'), path.join(repo, 'projects/spin-battle'), '--mode', 'default', '--names', 'spin_battle', '--out', tmp], { stdio: 'pipe' });
    const zipPath = path.join(tmp, 'spin_battle.buildpack.zip');
    const bytes = new Uint8Array(fs.readFileSync(zipPath));

    const v = await validatePackage(bytes, { inflateRaw });
    assert.ok(v.ok, 'buildpack with x-demo must pass 0.1.0 validation: ' + JSON.stringify(v.errors));
    assert.ok(v.assembly['x-demo'], 'assembly.json must carry x-demo');

    const imp = await importBytes(bytes, 'spin_battle.buildpack.zip', { inflateRaw });
    assert.ok(imp.ok, JSON.stringify(imp.errors));
    const data = toViewerData(imp);
    assert.ok(data.man?.demo, 'toViewerData must rehydrate x-demo');
    assert.equal(data.man.demo.kind, 'spin_launcher');
    assert.equal(data.man.demo.payloads.length, 4);
    for (let i = 0; i < 4; i++) {
      assert.ok(Math.abs(data.man.demo.payloads[i].physics.mass_kg - sbDemo.payloads[i].physics.mass_kg) < 1e-9);
      assert.ok(Math.abs(data.man.demo.payloads[i].physics.Ia - sbDemo.payloads[i].physics.Ia) < 1e-12);
    }
    const sim = new SpinLauncherSim(data.man.demo);
    sim.launch();
    for (let i = 0; i < 60; i++) sim.step(0.02);
    assert.equal(sim.active.length, 1);

    // Positive control: a corrupt x-demo (unknown rack instance) is rejected safely to null, never crashes
    const broken = structuredClone(imp);
    broken.package.assembly['x-demo'].launcher.rack.instance = 'nonexistent_inst';
    assert.equal(toViewerData(broken).man.demo, null, 'invalid x-demo must be dropped cleanly');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

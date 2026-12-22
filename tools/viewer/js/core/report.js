// core/report.js - "Copy details": what someone sends us when a file is slow or does not open. Plain text the person reads before they copy
// it. Never the file's name, its part names or anything from inside it. Pure: the numbers come in as an argument.
import { kindOfName } from '../../../buildpack/formats.mjs';

const size = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');
const sec = (ms) => (ms >= 1000 ? (ms / 1000).toFixed(1) + ' s' : Math.round(ms) + ' ms');

/** @param f {name, size, res, readMs, showMs, errors}  @param env {build, agent, screen, memory, cores, gpu, slow} */
export function reportText(f, env) {
  const kind = f.res?.kind || kindOfName(f.name || '') || 'unknown';
  const tris = f.res?.ok ? f.res.meshes.reduce((n, m) => n + m.triangles, 0) : 0;
  return [
    `vywr ${env.build || 'development'}`,
    `File: ${kind}, ${size(f.size || 0)}`,
    f.res?.ok ? `Inside: ${tris.toLocaleString('en')} triangles, ${f.res.meshes.length} meshes, ${f.res.items.length} objects` : null,
    f.readMs != null ? `Reading: ${sec(f.readMs)}` : null,
    f.showMs != null ? `First picture: ${sec(f.showMs)} after that` : null,
    f.res?.ok ? `Turning: ${env.slow ? 'slow, drawn simpler while it moves' : 'smooth so far'}` : null,
    f.errors?.length ? `Problem: ${[...new Set(f.errors.map((e) => e.code))].slice(0, 6).join(', ')}` : null,
    `Screen: ${env.screen}`,
    `Device: ${[env.cores && `${env.cores} cores`, env.memory && `${env.memory} GB memory or more`, env.gpu].filter(Boolean).join(', ') || 'not known'}`,
    `Browser: ${env.agent}`,
  ].filter(Boolean).join('\n');
}

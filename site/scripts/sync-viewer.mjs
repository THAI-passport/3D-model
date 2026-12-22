// Syncs the built viewer engine (tools/viewer/) and project viewer exports (projects/*/exports/viewer/) into site/public/
// (only those listed in site/published.json) so Astro serves the unmodified three.js viewer at /viewer/ with zero duplication committed to git.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(siteDir, '..');
const viewerSrc = path.join(repoRoot, 'tools/viewer');
const pubDir = path.join(siteDir, 'public');

const cpDir = (src, dst) => {
  fs.rmSync(dst, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.cpSync(src, dst, { recursive: true });
};

// 1. Copy shared fonts & Blueprint tokens stylesheet for Astro pages
cpDir(path.join(viewerSrc, 'fonts'), path.join(pubDir, 'fonts'));
fs.mkdirSync(path.join(pubDir, 'css'), { recursive: true });
fs.copyFileSync(path.join(viewerSrc, 'css/viewer.css'), path.join(pubDir, 'css/viewer.css'));

// 2. Copy the generic viewer engine to public/viewer/
const viewerOut = path.join(pubDir, 'viewer');
fs.rmSync(viewerOut, { recursive: true, force: true });
fs.mkdirSync(viewerOut, { recursive: true });
for (const sub of ['css', 'dist', 'fonts']) cpDir(path.join(viewerSrc, sub), path.join(viewerOut, sub));
// the CAD engine: one folder per version, fetched by the import worker when the first CAD file is opened
for (const d of fs.readdirSync(path.join(viewerSrc, 'vendor')).filter((d) => d.startsWith('occt-'))) cpDir(path.join(viewerSrc, 'vendor', d), path.join(viewerOut, 'vendor', d));
// the sample shapes (tools/viewer/samples): the files, their pictures and the list; not the scripts that make them
fs.mkdirSync(path.join(viewerOut, 'samples'));
for (const f of fs.readdirSync(path.join(viewerSrc, 'samples'))) if (/\.(3mf|webp|json)$/.test(f)) fs.copyFileSync(path.join(viewerSrc, 'samples', f), path.join(viewerOut, 'samples', f));
for (const file of ['printers.json']) {
  if (fs.existsSync(path.join(viewerSrc, file))) fs.copyFileSync(path.join(viewerSrc, file), path.join(viewerOut, file));
}
// Rewrite Home button link in the deployed viewer copy to point to site root "/"
const indexHtml = fs.readFileSync(path.join(viewerSrc, 'index.html'), 'utf8')
  .replace('href="home.html"', 'href="/"')
  .replace('<title>3D file viewer</title>', '<title>Open a 3D file: STL, 3MF, STEP, OBJ, GLB | vywr.app</title>')
  .replace('<link rel="icon" href="data:,">', [
    '<link rel="manifest" href="/manifest.webmanifest">',
    '<link rel="canonical" href="https://vywr.app/viewer/">',
    '<meta name="robots" content="max-image-preview:large">',
    '<link rel="icon" href="/favicon.ico" sizes="48x48">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<link rel="icon" href="/brand/vywr-icon-96.png" sizes="96x96" type="image/png">',
    '<link rel="apple-touch-icon" href="/brand/vywr-icon-180.png">',
    '<meta property="og:site_name" content="vywr">',
    '<meta property="og:type" content="website">',
    '<meta property="og:title" content="Open a 3D file: STL, 3MF, STEP, OBJ, GLB | vywr.app">',
    '<meta property="og:description" content="Open a 3MF, STL, STEP, OBJ or GLB file in your browser: see every part, print plate and assembly step. Files stay on your device.">',
    '<meta property="og:url" content="https://vywr.app/viewer/">',
    '<meta property="og:locale" content="en_US">',
    '<meta property="og:image" content="https://vywr.app/og/viewer.png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="vywr: open a 3D file in your browser">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:image" content="https://vywr.app/og/viewer.png">',
  ].join('\n'))
  // the page is drawn by script: this is what it says without one
  .replace('<div class="msg">Loading…</div>', '<div class="msg">Loading…</div><noscript><h1>Open a 3D file</h1><p>The viewer needs JavaScript to read 3MF, STL, STEP, OBJ and GLB files on your device. <a href="/formats/">All file types</a>, <a href="/guide/">how it works</a>.</p></noscript>');
for (const must of ['rel="canonical"', '| vywr.app</title>', 'og/viewer.png', '<noscript>', 'id="btnHome" class="icon-b" href="/"']) {
  if (!indexHtml.includes(must)) throw new Error(`sync-viewer: tools/viewer/index.html changed, "${must}" was not written`);
}
fs.writeFileSync(path.join(viewerOut, 'index.html'), indexHtml);

// the service worker, with the list of files the viewer needs to open without a connection
const dist = (f) => fs.readFileSync(path.join(viewerSrc, 'dist', f), 'utf8');
const hash = JSON.parse(dist('BUILD.json')).source_sha1;
const css = fs.readFileSync(path.join(viewerSrc, 'css/viewer.css'));
const urls = ['/', '/viewer/', '/css/viewer.css', '/css/site.css', '/viewer/css/viewer.css', '/viewer/printers.json', '/viewer/samples/samples.json', ...fs.readdirSync(path.join(viewerSrc, 'samples')).filter((f) => f.endsWith('.webp')).map((f) => `/viewer/samples/${f}`), '/manifest.webmanifest', '/brand/vywr-mark.svg', '/favicon.svg',
  ...['app.js', 'import.worker.js', 'site.js'].map((f) => `/viewer/dist/${f}?v=${hash}`),
  ...fs.readdirSync(path.join(viewerSrc, 'fonts')).filter((f) => f.endsWith('.woff2')).flatMap((f) => [`/fonts/${f}`, `/viewer/fonts/${f}`])];
const v = createHash('sha1').update(hash).update(css).update(indexHtml).update(urls.join()).digest('hex').slice(0, 12);
fs.writeFileSync(path.join(pubDir, 'sw.js'), `self.__SHELL=${JSON.stringify({ v, urls })};\n${dist('sw.js')}`);

// 3. Copy built project viewer data & rewrite projects.json for root-relative URLs
const rawProjects = JSON.parse(fs.readFileSync(path.join(viewerSrc, 'projects.json'), 'utf8'));
const projectsOut = path.join(pubDir, 'projects');
const downloadsOut = path.join(pubDir, 'downloads');
fs.rmSync(projectsOut, { recursive: true, force: true });
fs.rmSync(downloadsOut, { recursive: true, force: true });

const published = JSON.parse(fs.readFileSync(path.join(siteDir, 'published.json'), 'utf8')).projects;
const known = new Set((rawProjects.projects || []).map((p) => p.id));
for (const id of published) if (!known.has(id)) throw new Error(`site/published.json names "${id}", which has no viewer data`);

const siteProjects = [];
for (const p of rawProjects.projects || []) {
  if (!published.includes(p.id)) continue;
  const srcData = path.join(repoRoot, 'projects', p.id, 'exports/viewer');
  if (!fs.existsSync(srcData)) continue;
  cpDir(srcData, path.join(projectsOut, p.id, 'exports/viewer'));

  let bpUrl = null;
  if (p.buildpack) {
    const bpAbs = path.resolve(viewerSrc, p.buildpack);
    if (fs.existsSync(bpAbs)) {
      const bpName = path.basename(bpAbs);
      const dst = path.join(downloadsOut, p.id, bpName);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(bpAbs, dst);
      bpUrl = `/downloads/${p.id}/${bpName}`;
    }
  }
  siteProjects.push({
    ...p,
    base: `/projects/${p.id}/exports/viewer`,
    buildpack: bpUrl,
  });
}

fs.writeFileSync(
  path.join(viewerOut, 'projects.json'),
  JSON.stringify({ generated_from: 'tools/viewer/projects.json by site/scripts/sync-viewer.mjs', projects: siteProjects }, null, 1)
);

console.log(`Synced viewer engine + ${siteProjects.length} project(s) into site/public/`);

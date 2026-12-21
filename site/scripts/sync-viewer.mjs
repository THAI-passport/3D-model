// Syncs the built viewer engine (tools/viewer/) and project viewer exports (projects/*/exports/viewer/) into site/public/
// so Astro serves the unmodified three.js viewer at /viewer/ with zero duplication committed to git.
import fs from 'node:fs';
import path from 'node:path';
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
for (const file of ['printers.json']) {
  if (fs.existsSync(path.join(viewerSrc, file))) fs.copyFileSync(path.join(viewerSrc, file), path.join(viewerOut, file));
}
// Rewrite Home button link in the deployed viewer copy to point to site root "/"
const indexHtml = fs.readFileSync(path.join(viewerSrc, 'index.html'), 'utf8')
  .replace('href="home.html"', 'href="/"');
fs.writeFileSync(path.join(viewerOut, 'index.html'), indexHtml);

// 3. Copy built project viewer data & rewrite projects.json for root-relative URLs
const rawProjects = JSON.parse(fs.readFileSync(path.join(viewerSrc, 'projects.json'), 'utf8'));
const projectsOut = path.join(pubDir, 'projects');
const downloadsOut = path.join(pubDir, 'downloads');
fs.rmSync(projectsOut, { recursive: true, force: true });
fs.rmSync(downloadsOut, { recursive: true, force: true });

const siteProjects = [];
for (const p of rawProjects.projects || []) {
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

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** Read the synced project list at Astro build time (never hardcodes any project name). */
export function getProjects() {
  // only the synced list: the repo's own list also holds projects that are not published (site/published.json)
  const src = path.join(siteDir, 'public/viewer/projects.json');
  if (!fs.existsSync(src)) return [];
  const data = JSON.parse(fs.readFileSync(src, 'utf8'));
  return data.projects || [];
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** Read the synced project list at Astro build time (never hardcodes any project name). */
export function getProjects() {
  const synced = path.join(siteDir, 'public/viewer/projects.json');
  const fallback = path.resolve(siteDir, '../tools/viewer/projects.json');
  const src = fs.existsSync(synced) ? synced : fallback;
  if (!fs.existsSync(src)) return [];
  const data = JSON.parse(fs.readFileSync(src, 'utf8'));
  return data.projects || [];
}

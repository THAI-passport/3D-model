// When a page last changed, from git: the sitemap's lastmod and the dates in the structured data. Google only trusts dates that are true,
// so a page counts as changed when its own source changed, not at every build.
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const root = path.resolve(process.cwd(), '..');      // astro runs in site/
const git = (...a) => { try { return execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim(); } catch { return ''; } };
const sources = (page) => {
  const slug = page.replace(/^\/|\/$/g, '');
  if (slug === 'viewer') return ['tools/viewer/js', 'tools/viewer/css', 'tools/viewer/index.html'];
  if (slug.startsWith('projects/')) return [`${slug}/exports/viewer`];
  return [`site/src/pages/${slug || 'index'}.astro`];
};

/** '/guide/' -> { published, modified } as ISO times; undefined when git does not know */
export function pageDates(page) {
  const files = sources(page), log = git('log', '--format=%cI', '--', ...files).split('\n').filter(Boolean);
  const dirty = git('status', '--porcelain', '--', ...files) !== '';
  const now = new Date().toISOString();
  return { published: log.at(-1) || (dirty ? now : undefined), modified: dirty ? now : log[0] };
}

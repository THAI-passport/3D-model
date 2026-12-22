// Search and share checks on the built site (site/dist); the last step of `npm run build`, so a page with a fault is not deployed.
// Each rule is first shown a broken page that it must catch (positive control).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dist = path.join(site, 'dist'), host = 'https://vywr.app';
const text = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const all = (html, re) => [...html.matchAll(re)].map((m) => text(m[1]));
const meta = (html, name) => all(html, new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`, 'g'));
const pngSize = (f) => { const b = fs.readFileSync(f); return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`; };
/** the file a site address is served from, or null */
const served = (url) => {
  const p = path.join(dist, decodeURIComponent(new URL(url, host).pathname)), f = p.endsWith('/') ? p + 'index.html' : p;
  return fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
};
const sitemap = all(fs.readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8'), /<url>(.*?)<\/url>/gs);

/** faults of one page */
function faults(url, html) {
  const bad = [], one = (what, list) => { if (list.length !== 1) bad.push(`${list.length} x ${what}`); return list[0] || ''; };
  const title = one('title', all(html, /<title>([^<]*)<\/title>/g)), desc = one('description', meta(html, 'description'));
  if (title.length < 25 || title.length > 60) bad.push(`title has ${title.length} characters (25 to 60)`);
  if (desc.length < 70 || desc.length > 160) bad.push(`description has ${desc.length} characters (70 to 160)`);
  one('h1', all(html, /<h1[^>]*>([^<]*)/g));
  if (one('canonical', all(html, /<link rel="canonical" href="([^"]*)"/g)) !== host + url) bad.push('canonical is not the page itself');
  if (meta(html, 'og:url')[0] !== host + url) bad.push('og:url is not the page itself');
  if (/noindex/.test(meta(html, 'robots').join())) bad.push('noindex');
  const img = one('og:image', meta(html, 'og:image')), f = img && served(img);
  if (!img.startsWith(host) || !f || pngSize(f) !== '1200x630') bad.push(`og:image ${img} is not a 1200x630 PNG on the site`);
  if (meta(html, 'twitter:card')[0] !== 'summary_large_image') bad.push('twitter:card');
  const entry = sitemap.find((e) => e.includes(`<loc>${host}${url}</loc>`));
  if (!entry) bad.push('not in the sitemap'); else if (!/<lastmod>/.test(entry)) bad.push('no lastmod in the sitemap');
  for (const s of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { if (!JSON.parse(s[1])['@graph'].every((n) => n['@type'])) bad.push('structured data without a type'); } catch { bad.push('structured data does not parse'); }
  }
  for (const u of all(html, /(?:href|src)="(\/[^"]*)"/g)) if (!served(u)) bad.push(`${u} does not exist`);
  for (const t of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt\b/.test(t[0])) bad.push('img without alt');
  return bad;
}

const pages = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name === 'index.html') pages.push(p); } })(dist);
const read = new Map(pages.map((p) => ['/' + path.relative(dist, path.dirname(p)).split(path.sep).filter(Boolean).map((s) => s + '/').join(''), fs.readFileSync(p, 'utf8')]));
const problems = [];

const home = read.get('/');
const controls = {
  'long title': [home.replace(/<title>/, '<title>' + 'x'.repeat(60)), /title has/],
  'no description': [home.replace(/<meta name="description"[^>]*>/, ''), /0 x description/],
  'wrong canonical': [home.replace('rel="canonical" href="https://vywr.app/', 'rel="canonical" href="https://vywr.app/spec/'), /canonical is not/],
  'second h1': [home.replace('</h1>', '</h1><h1>two</h1>'), /2 x h1/],
  'missing picture': [home.replace(/og\/home\.png/g, 'og/none.png'), /og:image/],
  'broken link': [home.replace('href="/guide/"', 'href="/gone/"'), /\/gone\/ does not exist/],
  'broken data': [home.replace('{"@context"', '{@context'), /does not parse/],
  'hidden page': [home.replace('max-image-preview:large', 'noindex'), /noindex/],
};
for (const [n, [html, want]] of Object.entries(controls)) if (html === home || !faults('/', html).some((x) => want.test(x))) problems.push(`control "${n}" was not caught`);

const seen = new Map();
for (const [url, html] of read) {
  for (const b of faults(url, html)) problems.push(`${url}: ${b}`);
  for (const k of [all(html, /<title>([^<]*)/g)[0], meta(html, 'description')[0]]) { if (seen.has(k)) problems.push(`${url} repeats the title or description of ${seen.get(k)}`); seen.set(k, url); }
}
if (sitemap.length !== read.size) problems.push(`${sitemap.length} addresses in the sitemap, ${read.size} pages`);
if (!/noindex/.test(meta(fs.readFileSync(path.join(dist, '404.html'), 'utf8'), 'robots')[0])) problems.push('404 page may be indexed');
if (!/^Sitemap: https:\/\/vywr\.app\/sitemap-index\.xml$/m.test(fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8'))) problems.push('robots.txt does not name the sitemap');
if (!/"@type":"WebSite"/.test(home) || !/"@type":"Organization"/.test(home)) problems.push('home does not name the site and its logo');
for (const i of JSON.parse(fs.readFileSync(path.join(dist, 'manifest.webmanifest'), 'utf8')).icons) if (!served(i.src) || pngSize(served(i.src)) !== i.sizes) problems.push(`manifest icon ${i.src}`);
const { google, bing } = JSON.parse(fs.readFileSync(path.join(site, 'search.json'), 'utf8'));
if (google && !/^[\w-]{43}$/.test(google)) problems.push('search.json: the Google code is 43 letters, digits, - or _ (only the content value)');
if (google && meta(home, 'google-site-verification')[0] !== google) problems.push('the Google code is not on the home page');
if (bing && meta(home, 'msvalidate.01')[0] !== bing) problems.push('the Bing code is not on the home page');

console.log(problems.length ? 'check-seo FAILED\n  ' + problems.join('\n  ') : `check-seo: ${read.size} pages, ${Object.keys(controls).length} controls caught, all good`);
process.exit(problems.length ? 1 : 0);

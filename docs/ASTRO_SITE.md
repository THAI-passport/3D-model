# Astro site documentation (`site/` for `vywr.app`)

Reference for the static marketing, SEO, and viewer-hosting site under `site/`. Built with **Astro 5** (`output: 'static'`) targeting **Cloudflare Workers Static Assets**, while keeping the 3D viewer engine in `tools/viewer/` completely framework-free and untouched.

## 1. Why Astro + isolated `site/`

| Concern | How this architecture solves it |
|---|---|
| **SEO & open-source discoverability** | Pre-rendered static HTML with zero client JS on content pages (`/`, `/pipeline`, `/spec`, `/projects/<id>`). Shared `BaseLayout.astro` emits canonical URLs, OpenGraph, Twitter cards, and JSON-LD (`SoftwareApplication`, `TechArticle`). `@astrojs/sitemap` generates `sitemap-index.xml` and `sitemap-0.xml` automatically. |
| **Strict CSP (`script-src 'self'; style-src 'self'`)** | `astro.config.mjs` sets `build.inlineStylesheets: 'never'` and uses no Astro client hydration islands. `site/public/_headers` enforces `default-src 'none'; script-src 'self'; style-src 'self'; frame-ancestors 'none'` on Cloudflare. |
| **Zero backend / privacy promise** | Fully static output (`site/dist/`). No Cloudflare Worker server code, no D1/KV/R2, no upload endpoint. Files opened in `/viewer/` are parsed locally in a Web Worker and never leave the user's device. |
| **Engine isolation** | `tools/viewer/` keeps zero `package.json` / `node_modules` and its 66 node tests. `site/` has its own `package.json` and syncs the built viewer into `site/public/` at build time. |

## 2. Directory layout

```
site/
  package.json                 Astro 5 + @astrojs/sitemap + sync/dev/build/preview scripts
  astro.config.mjs             site: "https://vywr.app", output: "static", inlineStylesheets: "never"
  wrangler.jsonc               Cloudflare Workers Static Assets config (assets.directory = "./dist")
  .gitignore                   ignores node_modules/, dist/, .astro/, and synced public/ viewer/project copies
  scripts/
    sync-viewer.mjs            copies tools/viewer/{dist,css,fonts,index.html,printers.json} and
                               projects/*/exports/viewer/ + .buildpack.zip into site/public/
  public/
    _headers                   Cloudflare CSP, Referrer-Policy, X-Content-Type-Options, immutable cache rules
    robots.txt                 points crawlers to https://vywr.app/sitemap-index.xml
    css/site.css               site layout rules using ONLY Blueprint tokens from tools/viewer/css/viewer.css
  src/
    lib/projects.mjs           reads projects.json at build time (zero hardcoded project names)
    layouts/BaseLayout.astro   shared Blueprint header, nav, footer, SEO meta, OpenGraph, JSON-LD
    pages/
      index.astro              /               hero, Prompt-to-3D pitch, featured projects, GitHub CTA
      pipeline.astro           /pipeline/      4-stage gated OpenSCAD -> 3MF pipeline guide
      spec.astro               /spec/          open .buildpack.zip 0.1.0 format & security baseline
      projects/[id].astro      /projects/<id>/ dynamic static SEO page per project (auto-generated)
      privacy.astro            /privacy/       what stays in the browser, what the host sees
      404.astro                /404.html       Blueprint 404 fallback
```

## 3. How the viewer mounts at `/viewer/`

1. Run `tools/viewer/bundle.sh` whenever `tools/viewer/js/` or `projects/*/exports/viewer/` changes. This updates `tools/viewer/dist/` and `tools/viewer/projects.json`.
2. `npm run sync` (run automatically by `npm run dev` and `npm run build`) executes `site/scripts/sync-viewer.mjs`:
   - Copies `tools/viewer/dist/`, `css/`, `fonts/`, `printers.json`, and `index.html` into `site/public/viewer/` (rewriting the header Home link from `home.html` to `/`).
   - Writes the viewer page's site title, canonical, icons and OpenGraph tags (the script fails if `index.html` no longer matches).
   - Copies each published (`site/published.json`) `projects/<id>/exports/viewer/` into `site/public/projects/<id>/exports/viewer/` and any published `.buildpack.zip` into `site/public/downloads/<id>/`.
   - Writes `site/public/viewer/projects.json` with root-relative paths (`/projects/<id>/exports/viewer` and `/downloads/...`).
3. Because `tools/viewer/js/core/data.js` resolves `?project=<id>` as `../../projects/<id>/exports/viewer`, `/viewer/?project=<id>` resolves cleanly to `/projects/<id>/exports/viewer` with **zero 404s** and zero viewer code changes.

## 4. Local development & build commands

```bash
cd site
npm install          # once
npm run dev          # syncs viewer + starts Astro dev server at http://127.0.0.1:4321
npm run build        # syncs viewer + builds static output into site/dist/
npm run preview      # serves site/dist/ locally at http://127.0.0.1:4321
```

## 5. Adding new pages or projects

- **A project is published only when its id is in `site/published.json`** (empty since Dec 22: the owner took the Fresnel bezel off the site).
  Without it, `sync-viewer.mjs` copies none of its data, page or download. The GitHub repo itself is public and still holds every project.
- **Service worker and manifest:** `/sw.js` is written at build time (docs/VIEWER.md 8.4), `public/manifest.webmanifest` is by hand. Test: `tools/viewer/test/browser_site.mjs`.
- **Sample shapes:** the home page shows, live, the three in `tools/viewer/samples/samples.json`, linking to `/viewer/?sample=<id>`; `sync-viewer.mjs` copies them.
- **New 3D project:** add its id to `site/published.json`, then run `python3 tools/build_viewer.py projects/<name>` and `tools/viewer/bundle.sh`. The next `npm run build` in `site/` automatically generates `/projects/<name>/`, adds it to `/` and `sitemap-0.xml`, and makes `/viewer/?project=<name>` work.
- **Search and share tags:** docs/SEARCH_CONSOLE.md. `npm run build` ends with `scripts/check-seo.mjs` and fails on a missing picture, a cut-off title, a dead link.
- **New marketing / docs page:** add `site/src/pages/<slug>.astro` (or `.md` using `BaseLayout.astro`). Follow `tools/viewer/DESIGN.md` rules: Blueprint CSS tokens only, no emoji, no inline `<style>` or `<script>`, sentence case, honest "CAD only" framing.

## 6. Deploying to Cloudflare Workers Static Assets (deployed Dec 21)

1. Verify `site/wrangler.jsonc` (`name`, `compatibility_date`, `assets.directory`).
2. Build and deploy:
   ```bash
   cd site
   npm run build
   npx wrangler deploy
   ```
3. The custom domain `vywr.app` is in `wrangler.jsonc` (`routes`, `custom_domain: true`), so `wrangler deploy` attaches it; no dashboard step.
   `www.vywr.app` is a Worker of its own (`site/www/`, Dec 22) that sends every address to `https://vywr.app` with a 301: `npx wrangler deploy -c www/wrangler.jsonc`.
4. Verify response headers (`Content-Security-Policy`, `X-Content-Type-Options`, `Cache-Control`) on `https://vywr.app/` and `https://vywr.app/viewer/` (checked Dec 21: CSP, nosniff and a 404 page served).
5. The browser console shows Cloudflare Web Analytics (`static.cloudflareinsights.com/beacon.min.js`) blocked by the CSP: Cloudflare
   injects it when Web Analytics is on for the zone. The block is right (the site promises nothing leaves the device); turn Web Analytics
   off for the zone to stop the injection, never widen `script-src` for it.

### URLs
Every internal link, canonical and sitemap entry uses the trailing-slash form (`/spec/`): Cloudflare redirects `/spec` to it, and until
Dec 22 the canonical named the redirecting form while the sitemap named the other. `/viewer/` is in the sitemap through `customPages`.

## 7. Open items for future passes
- Share pictures for project pages (they use the home page's; every other page has its own, docs/SEARCH_CONSOLE.md).
- Wire `tools/viewer/home.html` vs. `site/src/pages/index.astro` (currently both exist: `home.html` for standalone `tools/viewer.sh` without Node/Astro, and `site/` for `vywr.app`).
- Licence remains undecided (owner's call).

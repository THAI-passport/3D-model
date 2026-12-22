# Google Search Console for vywr.app

The site side is ready (Dec 22). What is left needs the owner's Google account, about five minutes.

## 1. Prove the domain is yours (DNS, recommended)
1. Open https://search.google.com/search-console and choose **Add property**.
2. Take the left box, **Domain**, and type `vywr.app`. It covers http, https and `www` together.
3. Google recognises Cloudflare and offers to sign in there and add the record. Or copy the `google-site-verification=...` text and add it in
   Cloudflare: vywr.app, DNS, Add record, type **TXT**, name `@`, content = the text.
4. Press **Verify**. If it fails, wait ten minutes and press it again. Keep the record: Google checks it again later.

**Other way (the right box, URL prefix, `https://vywr.app/`):** choose "HTML tag", paste only the `content="..."` value into `google` in
`site/search.json`, build and deploy, then Verify. Do not use the "HTML file" way: Cloudflare redirects `/google123.html` to `/google123`,
and Google does not promise to follow redirects there. The Google Analytics way does not work either: the site blocks outside scripts.

## 2. Send the sitemap
**Sitemaps**, enter `https://vywr.app/sitemap-index.xml`, Submit. "Couldn't fetch" on the first day is common and usually clears by itself.

## 3. Ask for the pages
Paste each address in the box at the top (URL inspection), then **Request indexing**. There is a daily limit, so in this order:
`https://vywr.app/`, `/viewer/`, `/guide/`, `/formats/`, `/spec/`, `/pipeline/`. On `/viewer/`, "Test live page" and look at the screenshot:
it should show "Open a 3D file" or the drop area.

## 4. Later
- After some days: **Pages** shows what is indexed. "Page with redirect" for http, `www` or addresses without the last slash is right.
- After some weeks: **Performance** shows the searches. Choose new pages from those (docs/TODO_VYWR_NEXT.md S.2), not from guesses.
- The logo beside a result and the site name can take weeks, and Google decides whether to show them.
- Bing: https://www.bing.com/webmasters can import the site from Search Console; a code of its own goes in `bing` in `site/search.json`.
- Cloudflare: SSL/TLS, Edge Certificates, **Always Use HTTPS** should be on. It could not be checked from here (the network used blocked
  the http address with a page of its own).

## What the site gives search engines
| What | Where |
|---|---|
| Title, description, canonical, share tags | `site/src/layouts/BaseLayout.astro`; the viewer page: `site/scripts/sync-viewer.mjs` |
| Site name, logo, breadcrumbs, article dates (schema.org) | `BaseLayout.astro`; the app itself: `site/src/pages/index.astro` |
| One share picture per page, 1200 x 630 | `site/public/og/`, drawn by `site/scripts/make_share.py` |
| Icons: `favicon.ico` (16, 32, 48), SVG, 96, 180, 192, 512 | `site/scripts/make_brand.py` |
| Sitemap with true change dates | `site/astro.config.mjs`, `site/src/lib/dates.mjs` (from git: commit before building) |
| `/sitemap.xml` leads to the sitemap | `site/public/_redirects` |
| Check of all of it, with positive controls | `site/scripts/check-seo.mjs`, last step of `npm run build` |

A new page: title 25 to 60 characters with the ` | vywr.app` ending, description 70 to 160, one `h1`, a line in `CARDS` in `make_share.py`.

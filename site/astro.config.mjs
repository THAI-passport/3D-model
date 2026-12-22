import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { pageDates } from './src/lib/dates.mjs';

export default defineConfig({
  site: 'https://vywr.app',
  output: 'static',
  // Cloudflare serves /spec/ and redirects /spec to it: links, canonicals and the sitemap all use the slash form
  trailingSlash: 'always',
  // Keep all CSS in external files so the strict Content-Security-Policy (style-src 'self') never needs unsafe-inline.
  build: {
    inlineStylesheets: 'never',
  },
  integrations: [sitemap({
    customPages: ['https://vywr.app/viewer/'],
    serialize: (item) => ({ ...item, lastmod: pageDates(new URL(item.url).pathname).modified }),
  })],
});

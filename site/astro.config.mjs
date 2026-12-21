import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vywr.app',
  output: 'static',
  // Keep all CSS in external files so the strict Content-Security-Policy (style-src 'self') never needs unsafe-inline.
  build: {
    inlineStylesheets: 'never',
  },
  integrations: [sitemap()],
});

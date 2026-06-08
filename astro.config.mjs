// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// NOTE: `site` is the public origin used for canonical/hreflang/sitemap absolute URLs.
// It is finalized at deploy time (e.g. https://<username>.github.io). The build is
// origin-independent until then because internal links are root-relative.
export default defineConfig({
  site: 'https://alhammadim4-cell.github.io',
  base: '/',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar'],
    routing: {
      prefixDefaultLocale: false, // English at /, Arabic at /ar/
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-AE', ar: 'ar-AE' },
      },
    }),
  ],
});

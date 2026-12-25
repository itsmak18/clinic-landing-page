import { defineConfig } from 'astro/config';

// Set `site` once the final domain is registered on Cloudflare, e.g.:
// site: 'https://alwateenclinic.com',
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});

import { defineConfig } from 'astro/config';

// Set `site` once your domain is registered, e.g.:
// site: 'https://your-clinic-domain.com',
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

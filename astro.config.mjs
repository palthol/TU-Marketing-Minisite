// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const siteFromEnv =
  typeof process.env.PUBLIC_SITE_URL === 'string' && process.env.PUBLIC_SITE_URL.trim()
    ? process.env.PUBLIC_SITE_URL.trim()
    : undefined;

// https://astro.build/config
export default defineConfig({
  site: siteFromEnv,
  integrations: [react()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

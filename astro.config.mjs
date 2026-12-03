// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

const sitemapExcludedPaths = new Set([
  '/404/',
  '/checkout/',
  '/gracias/',
  '/politicas-privacidad-taller-electronico/'
]);

// https://astro.build/config
export default defineConfig({
  // Una sola versión pública evita dividir las señales de indexación entre
  // posmovi.com y www.posmovi.com.
  site: 'https://posmovi.com',
  redirects: {
    '/sistema-de-recursos-humanos': {
      status: 301,
      destination: '/rrhh/'
    },
    '/blog/facturacion-electronica-costa-rica': {
      status: 301,
      destination: '/blog/facturacion-electronica/'
    }
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: 'esbuild'
    }
  },
  integrations: [
    sitemap({
      filter: (page) => !sitemapExcludedPaths.has(new URL(page).pathname)
    })
  ]
});

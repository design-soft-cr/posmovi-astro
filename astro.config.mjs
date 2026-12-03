// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

import { findHomeRegion, homeAlternates, findLocalizedPage, findPathRegion, indexedPages, pageAlternates } from './src/data/homeRegions.mjs';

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
    '/sistema-de-facturacion-electronica': {
      status: 301,
      destination: '/software-facturacion-electronica/'
    },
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
      filter: (page) => {
        const path = new URL(page).pathname;
        const localized = findLocalizedPage(path);
        return !sitemapExcludedPaths.has(path) && !(findPathRegion(path)?.slug && (localized === "precios" || localized === "contacto"));
      },
      // Las portadas por país declaran en el sitemap las mismas alternativas que en el <head>.
      serialize: (item) => {
        const url = new URL(item.url);
        const page = findLocalizedPage(url.pathname);
        if (!findHomeRegion(url.pathname) && !(page && indexedPages.includes(page))) return item;
        return {
          ...item,
          links: (page ? pageAlternates(page) : homeAlternates()).map(({ hreflang, path }) => ({ lang: hreflang, url: new URL(path, url).toString() }))
        };
      }
    })
  ]
});

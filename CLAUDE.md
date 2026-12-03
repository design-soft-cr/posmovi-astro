## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

This Astro project follows the engineering-squad-astro standard. The machine-facing commands are in .claude/engineering-squad-astro.json.

## Project profile

| Field | Value |
|---|---|
| Project and purpose | posmovi-astro: sitio comercial y blog de POSMOVI (sistema POS y facturación) |
| Response language | Español |
| Base branch and ticket prefix | master; no se utilizan prefijos de tickets |
| Astro version and rendering mode | 7.4.0; estático |
| Integrations and adapter | @astrojs/sitemap, Tailwind v4 (Vite); sin adapter |
| Node and package manager / lockfile | Node 24; pnpm 12.14.0; pnpm-lock.yaml |
| Public site URL, base, locales and redirects | https://posmovi.com; base /; es; 2 redirecciones 301 en astro.config.mjs |
| Deploy target and CI checks | Destino: TODO (debe ejecutar PHP para /api y /register); checks: check, build |

### Components

| Nombre | Ruta | Astro | Salida | Local | Arranque y salud | Job CI |
|---|---|---|---|---|---|---|
| web | . | 7.4.0 | estática | http://localhost:4321/ | `pnpm run dev --background`; GET / | ci-web (previsto) |

### Design and content

- Marca y diseño: conservar la identidad visual, tipografía, colores y componentes actuales. Estilos en src/styles/. Licencias de fuentes y recursos: TODO.
- Contenido: colección `blog` (Markdown/MDX) con esquema en src/content.config.ts. Contrato de URL y campos SEO: TODO.
- Navegadores: modernos. Accesibilidad: WCAG 2.2 AA. Tamaños de pantalla objetivo: TODO.
- Archivos públicos: conservar los APK existentes en public/app/.

### Hydration and motion

- Marcado Astro y renderizado estático por defecto; no se encontraron directivas `client:*` en src/.
- Registro de efectos y limpieza al navegar: TODO.
- Rendimiento: priorizar Core Web Vitals sin sacrificar la calidad visual ni las animaciones.
- Movimiento reducido, criterios de aceptación y presupuesto numérico: TODO.

### Server modules

- Endpoints PHP en public/api/ y registro en public/register/. Autenticación, roles y validación: TODO.
- Base de datos y migraciones: TODO.
- Variables de entorno (solo nombres): TODO.
- Servicios externos: WhatsApp, Cloudflare (challenges), tiendas de apps, YouTube, PayPal. Límites público/privado: TODO.

### Deployment and verification

- Repositorio remoto, destino y lista de despliegue: TODO.
- Matriz de QA en navegador: TODO.
- Comandos: `pnpm run check`, `pnpm run build`.

## Domain

Negocios que evalúan un sistema POS: conocen las soluciones por sector, ven precios, contactan o se registran.

## Exceptions to the standard

Ninguna aprobada.

## Known technical debt

Auditoría de adopción del 2026-12-03.

| Prioridad | Regla | Cumple | Evidencia | Resolución propuesta | Esfuerzo |
|---|---|---|---|---|---|
| Alta | No publicar registros ni archivos sensibles | No | public/register/error_log y public/api/test.php se copian a dist/ | Revisarlos y sacarlos de lo publicado | Bajo |
| Alta | Secretos fuera del repositorio y de lo publicado | Sin verificar | public/register/constant.php (no abierto); se copia a dist/ | Revisión humana; mover secretos fuera de public/ | Bajo |
| Alta | Repositorio publicable | No | APK de 179 y 175 MB en public/app/; GitHub rechaza más de 100 MB | Conservarlos con Git LFS o alojamiento externo | Medio |
| Media | Validación y pruebas de endpoints | Sin verificar | public/api/*.php; sin script de pruebas en package.json | Revisar validación y autenticación; añadir pruebas | Alto |
| Media | Lint y formato | No | package.json sin scripts de lint ni formato | Proponer herramientas (requiere aprobar dependencias) | Medio |
| Media | Imágenes con dimensiones | Parcial | 36 etiquetas sin width o height en el HTML generado; p. ej. src/components/BlackFridayPricing.astro:471 | Declarar dimensiones sin alterar el diseño | Bajo |
| Media | WCAG 2.2 AA: texto alternativo | Parcial | 12 imágenes sin alt en public/marketing/publish/pos-y-app-para-restaurante-oferta-19012020.html; 70 más son el píxel de Meta | Añadir alt | Bajo |
| Baja | Metadatos | Parcial | public/data-safety.html y la página antigua anterior sin descripción ni canonical | Completar metadatos | Bajo |
| Baja | Código sin avisos | Parcial | 10 sugerencias de astro check; p. ej. src/layouts/MainLayout.astro:216 | Corregir gradualmente | Bajo |

Sin verificar: navegador real, Core Web Vitals, teclado y contraste, limpieza de efectos al navegar y uso de innerHTML / set:html.

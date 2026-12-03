# Portadas por país

Revisado: diciembre de 2026.

## Estructura

| URL | Idioma | Contenido |
|---|---|---|
| `/` | es-CR y x-default | `src/pages/index.astro` con `src/data/home-cr.ts` |
| `/pa/` | es-PA | `src/data/regions/pa.ts` |
| `/mx/` | es-MX | `src/data/regions/mx.ts` |
| `/co/` | es-CO | `src/data/regions/co.ts` |
| `/pe/` | es-PE | `src/data/regions/pe.ts` |

- `src/data/homeRegions.mjs`: registro único para canonical, hreflang, sitemap y selector.
- `src/data/regions/shared.ts`: mensaje de WhatsApp y adaptaciones comunes de las secciones.
- `src/pages/[region]/index.astro`: replica las secciones de la portada de Costa Rica, que son las de la página original. Sin la propiedad `adapt`, cada componente muestra el texto de Costa Rica. El enfoque por país va en los textos: metadatos, H1, definición, introducciones y preguntas frecuentes.
- El selector de países está en el pie de página y en el menú móvil.

## Páginas compartidas

- `src/utils/countryMemory.ts` recuerda en `sessionStorage` la última portada visitada y ajusta en el navegador el selector, los enlaces a Inicio (`data-home-link`) y el mensaje de WhatsApp. El HTML del servidor sigue siendo el de Costa Rica.

Para agregar un país: registro, archivo de datos, bandera en `CountrySelector.astro` y entrada en `public/llms.txt`.

## Regla fiscal

El propietario confirmó el 3 de diciembre de 2026 que la factura electrónica está integrada en Panamá (DGI), México (SAT), Colombia (DIAN) y Perú (SUNAT), además de Costa Rica y El Salvador. La versión 4.4 corresponde solo a Costa Rica. No se afirma ser PAC, OSE o PSE, generar el documento equivalente POS colombiano, timbrar nómina ni integrar Yappy, CoDi, Nequi, Daviplata, Yape o Plin. Tampoco cálculos laborales locales.

## Competencia observada

Fuente: resultados de búsqueda, en su mayoría páginas de los propios proveedores. No son una verificación independiente ni una medición de posiciones; la búsqueda usada es de Estados Unidos.

| País | Proveedores que aparecen | En qué ponen el énfasis | Ángulo usado en la portada |
|---|---|---|---|
| Panamá | Alegra (se presenta como PAC), Siigo, módulos Odoo (Rootstack), Softland BSP, MundoPOS, GestionPOS | Cumplimiento DGI y PAC | Operación del comercio, depósitos y transparencia sobre el Facturador Gratuito |
| México | Alegra POS, Aspel Caja, SenHub, SICAR, MyBusiness POS, Mercado Pago, Odoo | CFDI 4.0, inventario, terminales | «Punto de venta», corte de caja, almacenes, reloj checador |
| Colombia | Siigo, Alegra, Loggro, Vendty, Treinta, Tin Pos, Odoo | DIAN, documento equivalente POS, contabilidad | «Software POS», bodegas, cartera, preguntas sobre el POS electrónico |
| Perú | Siigo, Alegra, Bsale, Nubefact, Xelera POS, Odoo | SUNAT, boletas y facturas, mypes | «Sistema de ventas», stock, almacenes, mypes |

Enlaces: [Alegra Panamá](https://blog.alegra.com/panama/facturacion-electronica-panama/), [Siigo POS](https://www.siigo.com/sistema-pos/), [Alegra México](https://blog.alegra.com/mexico/punto-de-venta-en-mexico/), [Alegra vs. Loggro](https://blog.alegra.com/colombia/alegra-vs-loggro-colombia/), [Siigo Perú](https://www.siigo.com/pe/sistema-punto-de-venta-pos/), [Bsale en Capterra](https://www.capterra.com/p/196368/Bsale/).

## Datos fiscales usados en las preguntas frecuentes y cómo se comprobaron

| País | Comprobación | Fuente |
|---|---|---|
| Panamá | Página oficial leída (límites del Facturador Gratuito) | [DGI](https://dgi.mef.gob.pa/_7FacturaElectronica/f-Gratuito) |
| Colombia | Páginas oficiales leídas | [DIAN](https://micrositios.dian.gov.co/sistema-de-facturacion-electronica/documento-equivalente-electronico/) |
| México | **Solo extractos de búsqueda**; el SAT rechazó la lectura directa | [SAT](http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/Guia_llenado_CFDI_global.pdf) |
| Perú | **Solo extractos de búsqueda**; SUNAT rechazó la lectura directa | [SUNAT](https://cpe.sunat.gob.pe/node/116) |

## Pendiente de confirmar

- Abrir en un navegador las fuentes de México y Perú.
- Que los precios en USD, la disponibilidad comercial, las apps y el soporte apliquen a los cuatro países.
- Qué funciones sin conexión sirven fuera de Costa Rica.
- Las páginas internas (`/software-facturacion-electronica/`, precios, módulos y sectores) siguen siendo compartidas y pueden mencionar Costa Rica. La cobertura fiscal anunciada en `/software-facturacion-electronica/` (`countriesSupported` y preguntas frecuentes) quedó limitada a Costa Rica y El Salvador.
- Las capturas e imagen para redes se conservan y pueden mostrar colones.
- Build, Astro Check y revisión en navegador.

Las rutas de precios, contacto, sistema POS, control de inventario y Navidad también están disponibles bajo `/pa/`, `/mx/`, `/co/` y `/pe/`. Precios y contacto comparten contenido y canonical con Costa Rica y quedan fuera del sitemap regional; las otras tres páginas tienen canonical y hreflang propios. Los precios se muestran en USD para todos los países. El selector conserva la página localizada y los enlaces internos respetan el país recordado durante la sesión.

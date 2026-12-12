// Registro de las portadas por país. Es JavaScript plano porque también lo usa astro.config.mjs
// para declarar las alternativas hreflang en el sitemap.

/** @typedef {{ slug: "" | "pa" | "mx" | "co" | "pe" | "ve" | "sv" | "ar", path: string, lang: string, name: string, flag: string }} HomeRegion */

/** @type {readonly HomeRegion[]} */
export const homeRegions = [
  { slug: "", path: "/", lang: "es-CR", name: "Costa Rica", flag: "costa-rica" },
  { slug: "pa", path: "/pa/", lang: "es-PA", name: "Panamá", flag: "panama" },
  { slug: "mx", path: "/mx/", lang: "es-MX", name: "México", flag: "mexico" },
  { slug: "co", path: "/co/", lang: "es-CO", name: "Colombia", flag: "colombia" },
  { slug: "pe", path: "/pe/", lang: "es-PE", name: "Perú", flag: "peru" },
  { slug: "ve", path: "/ve/", lang: "es-VE", name: "Venezuela", flag: "venezuela" },
  { slug: "sv", path: "/sv/", lang: "es-SV", name: "El Salvador", flag: "el-salvador" },
  { slug: "ar", path: "/ar/", lang: "es-AR", name: "Argentina", flag: "argentina" }
];

/** @param {string} pathname */
export const findHomeRegion = (pathname) => {
  const normalized = pathname === "/" ? "/" : `${pathname.replace(/\/+$/, "")}/`;
  return homeRegions.find((region) => region.path === normalized);
};

/** Conjunto recíproco de alternativas; x-default apunta a la portada raíz. */
export const homeAlternates = () => [
  ...homeRegions.map((region) => ({ hreflang: region.lang, path: region.path })),
  { hreflang: "x-default", path: "/" }
];

/** Páginas disponibles para los países. */
export const localizedPages = ["precios", "contacto", "sistema-pos-para-negocios", "control-de-inventario", "navidad"];
export const indexedPages = ["sistema-pos-para-negocios", "control-de-inventario", "navidad"];

/** @param {string} pathname */
export const findPathRegion = (pathname) => {
  const slug = pathname.split("/")[1];
  return homeRegions.find((region) => region.slug && region.slug === slug) ?? findHomeRegion(pathname);
};

/** @param {string} pathname */
export const findLocalizedPage = (pathname) => {
  const segments = pathname.split("/").filter(Boolean);
  if (homeRegions.some((region) => region.slug && region.slug === segments[0])) segments.shift();
  return segments.length === 1 && localizedPages.includes(segments[0]) ? segments[0] : undefined;
};

/** @param {string} page */
export const pageAlternates = (page) => [
  ...homeRegions.map((region) => ({ hreflang: region.lang, path: `${region.path}${page}/` })),
  { hreflang: "x-default", path: `/${page}/` }
];

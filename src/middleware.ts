import { defineMiddleware } from "astro:middleware";
import { localizedPages } from "./data/homeRegions.mjs";

// Solo se transforman enlaces HTML internos durante el prerender de rutas regionales.
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const region = context.url.pathname.match(/^\/(pa|mx|co|pe)(?:\/|$)/)?.[1];
  if (!region || !response.headers.get("content-type")?.includes("text/html")) return response;

  const html = await response.text();
  const rewritten = html.replace(/<a\b[^>]*>/gi, (tag) => {
    if (/\bdata-country-option\b/i.test(tag)) return tag;
    return tag.replace(/\bhref=(['"])([^'"]*)\1/i, (attribute, quote: string, href: string) => {
      if (href === "/" && /\bdata-home-link\b/i.test(tag)) return `href=${quote}/${region}/${quote}`;
      const match = href.match(/^\/([^/?#]+)(\/?)([?#].*)?$/);
      if (!match || !localizedPages.includes(match[1])) return attribute;
      return `href=${quote}/${region}/${match[1]}${match[2]}${match[3] ?? ""}${quote}`;
    });
  });
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(rewritten, { status: response.status, statusText: response.statusText, headers });
});

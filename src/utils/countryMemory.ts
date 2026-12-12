// Recuerda durante la sesión la portada por país visitada, para que las páginas compartidas
// conserven el selector, los enlaces a Inicio y el mensaje de WhatsApp de ese país.
// El HTML del servidor no cambia: los buscadores siguen viendo la versión de Costa Rica.
import { findPathRegion, findLocalizedPage, localizedPages, homeRegions } from "../data/homeRegions.mjs";
import { detectCountry } from "./countryDetect";

const storageKey = "posmovi-country";
const whatsappPrefix = "https://wa.me/50670243401";

const readSlug = () => {
  try {
    return sessionStorage.getItem(storageKey);
  } catch {
    return null;
  }
};

const saveSlug = (slug: string) => {
  try {
    sessionStorage.setItem(storageKey, slug);
  } catch {
    // Sin almacenamiento disponible las páginas compartidas muestran Costa Rica.
  }
};

const localizeWhatsapp = (href: string, country: string) => {
  const url = new URL(href);
  const message = url.searchParams.get("text") ?? "";
  if (message.includes("escribo desde")) return href;
  const greeting = `Hola, escribo desde ${country}.`;
  const rest = message.replace(/^Hola[,.!]?\s*/i, "");
  const text = rest ? `${greeting} ${rest.charAt(0).toUpperCase()}${rest.slice(1)}` : greeting;
  return `${whatsappPrefix}?text=${encodeURIComponent(text)}`;
};

export const initCountryMemory = () => {
  const pageRegion = findPathRegion(window.location.pathname) ?? (findLocalizedPage(window.location.pathname) ? homeRegions[0] : undefined);
  if (pageRegion) saveSlug(pageRegion.slug);

  let slug = pageRegion ? pageRegion.slug : readSlug();
  if (slug === null) {
    try { slug = localStorage.getItem("posmovi-country-choice"); } catch { /* Se intenta con la sesión. */ }
    if (slug === null) {
      try { slug = sessionStorage.getItem("posmovi-country-choice"); } catch { /* Sin memoria disponible. */ }
    }
    if (slug === null) {
      let timeZone = "";
      try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* Se intenta con el idioma. */ }
      slug = detectCountry(timeZone, navigator.languages ?? [navigator.language]);
    }
    if (slug !== null) saveSlug(slug);
  }
  if (slug === null) return;
  const region = homeRegions.find((entry) => entry.slug === slug);
  if (!region) return;

  document.querySelectorAll<HTMLAnchorElement>("a[href]:not([data-country-option])").forEach((link) => {
    const href = link.getAttribute("href") ?? "";
    const match = href.match(/^\/(?:pa\/|mx\/|co\/|pe\/|ve\/|sv\/|ar\/)?([^/?#]+)(\/?)([?#].*)?$/);
    if (!match || !localizedPages.includes(match[1])) return;
    link.setAttribute("href", `${region.path}${match[1]}${match[2]}${match[3] ?? ""}`);
  });

  document.querySelectorAll<HTMLAnchorElement>("a[data-home-link]").forEach((link) => {
    link.setAttribute("href", region.path);
  });

  document.querySelectorAll<HTMLElement>(".country-picker").forEach((picker) => {
    const option = Array.from(picker.querySelectorAll<HTMLAnchorElement>(".country-list a[data-country-option]"))
      .find((link) => link.dataset.countrySlug === region.slug);
    const name = picker.querySelector<HTMLElement>("[data-country-name]");
    const flag = picker.querySelector<HTMLElement>("[data-country-current-flag]");
    const optionFlag = option?.querySelector<HTMLElement>(".country-flag");
    if (!option || !name || !flag || !optionFlag) return;

    name.textContent = region.name;
    // Los ids de máscara del SVG copiado deben seguir siendo únicos.
    flag.innerHTML = optionFlag.innerHTML.replace(/(id="|url\(#)([^")]+)/g, "$1$2-current");

    picker.querySelectorAll<HTMLAnchorElement>(".country-list a").forEach((link) => {
      const selected = link === option;
      if (selected) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
      const check = link.querySelector<HTMLElement>(".country-current");
      if (check) check.hidden = !selected;
    });
  });

  document.querySelectorAll<HTMLAnchorElement>(`a[href^="${whatsappPrefix}"]`).forEach((link) => {
    const original = link.dataset.originalHref ?? link.href;
    link.dataset.originalHref = original;
    link.href = region.slug ? localizeWhatsapp(original, region.name) : original;
  });
};

// Al volver con «Atrás» desde la caché del navegador se vuelve a aplicar el último país.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) initCountryMemory();
});

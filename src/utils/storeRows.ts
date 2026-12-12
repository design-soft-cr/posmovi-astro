import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = new WeakMap<HTMLElement, () => void>();

function initStoreRows() {
  document.querySelectorAll<HTMLElement>("#tienda-en-linea").forEach((section) => {
    if (sections.has(section)) return;

    const controller = new AbortController();
    const media = gsap.matchMedia();
    let refreshFrame = 0;
    const refresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    section.querySelectorAll<HTMLImageElement>("[data-store-row] img").forEach((image) => {
      if (!image.complete) {
        image.addEventListener("load", refresh, { signal: controller.signal });
        image.addEventListener("error", refresh, { signal: controller.signal });
      }
    });

    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      reduced: "(prefers-reduced-motion: reduce)",
      desktop: "(min-width: 1024px)"
    }, (context) => {
      if (!context.conditions?.motion) return;
      const desktop = Boolean(context.conditions.desktop);

      section.querySelectorAll<HTMLElement>("[data-store-row]").forEach((row, index) => {
        const frame = row.querySelector<HTMLElement>(".home-media");
        const image = frame?.querySelector<HTMLImageElement>("img");
        const copy = row.querySelector<HTMLElement>(".home-feature-copy");
        if (!frame || !image || !copy) return;

        // Las filas ya visibles conservan su estado inicial completo.
        if (row.getClientRects().length && row.getBoundingClientRect().top >= window.innerHeight) {
          const imageSide = desktop && index % 2 ? 1 : -1;
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: row, start: "top 82%", once: true }
          });
          timeline.fromTo(frame,
            { "--reveal": 0, opacity: 0, y: 56, x: imageSide * 24 },
            { "--reveal": 1, opacity: 1, y: 0, x: 0, duration: .9, ease: "power3.out" }, 0);
          timeline.fromTo(image,
            { scale: 1.06, filter: "blur(8px)" },
            { scale: 1, filter: "blur(0px)", duration: .9, ease: "power3.out", clearProps: "filter" }, 0);
          timeline.fromTo(Array.from(copy.children),
            { x: -imageSide * 24, opacity: 0 },
            { x: 0, opacity: 1, duration: .6, stagger: .08, ease: "power3.out" }, .9);
        }

      });
    });

    refresh();
    sections.set(section, () => {
      controller.abort();
      cancelAnimationFrame(refreshFrame);
      media.revert();
      sections.delete(section);
    });
  });
}

document.addEventListener("astro:page-load", initStoreRows);
document.addEventListener("astro:before-swap", () => {
  document.querySelectorAll<HTMLElement>("#tienda-en-linea").forEach((section) => sections.get(section)?.());
});
initStoreRows();

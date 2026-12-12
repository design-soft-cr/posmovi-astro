import "../styles/home-motion.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

let cleanup: (() => void) | undefined;
let disabledByCleanup = false;

export function initScrollReveal(): () => void {
  if (!document.querySelector("[data-home-bc], [data-reveal], [data-split]")) return () => {};
  if (cleanup) return cleanup;
  const html = document.documentElement;
  html.classList.add("js");
  if (disabledByCleanup) { html.classList.remove("reveal-off"); disabledByCleanup = false; }
  if (html.classList.contains("reveal-off")) return () => {};
  const controller = new AbortController();
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const splits: SplitText[] = [];
    const batchTweens: gsap.core.Tween[] = [];
    const eligible = (el: Element) => !el.closest("[data-admin-panel], #dashboard-general");

    document.querySelectorAll<HTMLElement>("[data-split]").forEach((heading) => {
      if (!eligible(heading)) return;
      if (!heading.getClientRects().length || heading.getBoundingClientRect().top < window.innerHeight) {
        gsap.set(heading, { visibility: "visible" });
        return;
      }
      const split = SplitText.create(heading, {
        type: "lines", autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.lines,
          { y: 28, autoAlpha: 0, filter: "blur(8px)" },
          { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: .7,
            stagger: .08, ease: "power3.out", clearProps: "filter",
            scrollTrigger: { trigger: heading, start: "top 85%", once: true } })
      });
      splits.push(split);
      gsap.set(heading, { visibility: "visible" });
    });

    document.querySelectorAll<HTMLElement>(".home-store-row[data-reveal]").forEach((row, index) => {
      // El estado inicial pertenece a los hijos; el contenedor deja de competir con ellos.
      gsap.set(row, { opacity: 1, y: 0 });
      const image = row.querySelector<HTMLElement>(".home-media");
      const copy = row.querySelector<HTMLElement>(".home-feature-copy");
      if (!image || !copy || !row.getClientRects().length || row.getBoundingClientRect().top < window.innerHeight) return;
      const timeline = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", once: true } });
      timeline.from(image, { y: 48, x: index % 2 ? 12 : -12, opacity: 0, scale: .97, filter: "blur(6px)", duration: .7, ease: "power3.out", clearProps: "filter" });
      timeline.from(Array.from(copy.children), { y: 24, x: index % 2 ? -10 : 10, opacity: 0, duration: .6, stagger: .08, ease: "power3.out" }, .15);
    });

    const blocks = gsap.utils.toArray<HTMLElement>("[data-reveal]").filter((el) => {
      if (!eligible(el) || el.matches(".home-store-row")) return false;
      if (!el.getClientRects().length || el.getBoundingClientRect().top < window.innerHeight) {
        gsap.set(el, { y: 0, opacity: 1 });
        return false;
      }
      return true;
    });
    gsap.set(blocks, { y: 40, opacity: 0 });
    ScrollTrigger.batch(blocks, {
      start: "top 85%", once: true,
      onEnter: (batch) => { batchTweens.push(gsap.to(batch, { y: 0, opacity: 1, duration: .7, stagger: .08, ease: "power3.out", overwrite: true })); }
    });
    return () => { batchTweens.forEach((tween) => tween.kill()); splits.forEach((split) => split.revert()); };
  });
  media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((container) => {
      if (container.closest("#dashboard-general")) return;
      const image = container.querySelector<HTMLImageElement>("img");
      if (!image) return;
      gsap.fromTo(image, { yPercent: -6, scale: 1.15 }, {
        yPercent: 6, scale: 1.15, ease: "none",
        scrollTrigger: { trigger: container, start: "top bottom", end: "bottom top", scrub: 1 }
      });
    });
  });
  ScrollTrigger.refresh();
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true, signal: controller.signal });
  html.classList.add("reveal-ready");
  const dispose = () => {
    if (cleanup !== dispose) return;
    html.classList.add("reveal-off");
    html.classList.remove("reveal-ready");
    disabledByCleanup = true;
    controller.abort();
    media.revert();
    cleanup = undefined;
  };
  cleanup = dispose;
  return dispose;
}

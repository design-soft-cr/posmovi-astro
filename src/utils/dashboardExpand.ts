import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const active = new Map<HTMLElement, () => void>();

function initDashboardExpand(): void {
  document.querySelectorAll<HTMLElement>("[data-dashboard-expand]").forEach((section) => {
    if (active.has(section)) return;
    const track = section.querySelector<HTMLElement>("[data-dashboard-track]");
    const stage = section.querySelector<HTMLElement>("[data-dashboard-stage]");
    const head = section.querySelector<HTMLElement>("[data-cabeza]");
    const card = section.querySelector<HTMLElement>("[data-dashboard-card]");
    const content = section.querySelector<HTMLElement>("[data-contenido]");
    const ring = section.querySelector<HTMLElement>("[data-aro]");
    const rule = section.querySelector<HTMLElement>("[data-regla]");
    const words = section.querySelectorAll<HTMLElement>("[data-palabra]");
    const items = section.querySelectorAll<HTMLElement>("[data-item]");
    const text = section.querySelectorAll<HTMLElement>("[data-dashboard-text]");
    const image = section.querySelector<HTMLImageElement>("img");
    if (!track || !stage || !head || !card || !content || !rule || !words.length || !items.length) return;

    const controller = new AbortController();
    const media = gsap.matchMedia();
    section.dataset.ready = "true";
    media.add("(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
      section.dataset.animado = "true";
      const proxy = { p: 0 };
      let from = [0, 0, 0];
      let to = [0, 0, 0];
      const radius = 40;
      const measure = () => {
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const stageTop = stage.getBoundingClientRect().top;
        const ruleBottom = rule.getBoundingClientRect().bottom - stageTop;
        const w0 = matchMedia("(max-width: 899px)").matches ? W * .6 : Math.min(W * .24, 425);
        const w1 = Math.min(W - 32, 1180);
        card.style.setProperty("--w1", `${w1}px`);
        const padding = parseFloat(getComputedStyle(content).paddingTop) || 0;
        const gap = parseFloat(getComputedStyle(content).rowGap) || 0;
        const textHeight = Array.from(text).reduce((height, element) => height + element.offsetHeight, 0);
        const h1 = (w1 - 2 * padding) * 1195 / 2547 + textHeight + gap * text.length + 2 * padding;
        const t1 = Math.max(head.offsetTop + head.offsetHeight + 16, (H - h1) / 2);
        card.style.setProperty("--h1", `${h1}px`);
        card.style.setProperty("--t1", `${t1}px`);
        from = [ruleBottom + 40, (W - w0) / 2, 20];
        to = [t1, (W - w1) / 2, H + 60 - (t1 + h1)];
      };
      const apply = () => {
        const q = (i: number) => from[i] + (to[i] - from[i]) * proxy.p;
        card.style.clipPath = `inset(${q(0)}px ${q(1)}px ${q(2)}px round ${radius}px)`;
        if (ring) ring.style.clipPath = `inset(${q(0) - 3}px ${q(1) - 3}px ${q(2) - 3}px round ${radius + 3}px)`;
      };
      measure();
      apply();
      const onRefresh = () => { measure(); apply(); };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track, start: "top top", end: "bottom bottom", scrub: .5,
          refreshPriority: -1, invalidateOnRefresh: true, onRefresh,
        },
      });
      tl.to(proxy, { p: 1, ease: "power2.inOut", duration: .6, onUpdate: apply }, .05);
      tl.to(words, { opacity: 0, scale: .96, filter: "blur(6px)", duration: .3 }, .1);
      tl.to(rule, { opacity: 0, duration: .25 }, .1);
      tl.fromTo(items, { autoAlpha: 0, y: 24, filter: "blur(8px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", ease: "power2.out", duration: .25, stagger: .06 }, .4);
      tl.to({}, { duration: .1 });

      return () => {
        delete section.dataset.animado;
        card.style.removeProperty("clip-path");
        card.style.removeProperty("--w1");
        card.style.removeProperty("--h1");
        card.style.removeProperty("--t1");
        ring?.style.removeProperty("clip-path");
      };
    });

    if (image && !image.complete) {
      image.addEventListener("load", () => ScrollTrigger.refresh(), { once: true, signal: controller.signal });
    }
    active.set(section, () => {
      controller.abort();
      media.revert();
      delete section.dataset.ready;
      active.delete(section);
    });
  });
}

function cleanupDashboardExpand(): void {
  active.forEach((dispose) => dispose());
}

const lifecycle = new AbortController();
document.addEventListener("astro:page-load", initDashboardExpand, { signal: lifecycle.signal });
document.addEventListener("astro:before-swap", cleanupDashboardExpand, { signal: lifecycle.signal });
initDashboardExpand();

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stories = new Map<HTMLElement, () => void>();

export function initWarehouseStories() {
  document.querySelectorAll<HTMLElement>("[data-warehouse-story]").forEach((root) => {
    if (stories.has(root)) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-warehouse-step]"));
    const copies = Array.from(root.querySelectorAll<HTMLElement>("[data-warehouse-copy]"));
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-warehouse-card]"));
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-warehouse-select]"));
    const stage = root.querySelector<HTMLElement>("[data-warehouse-stage]");
    const pin = root.closest<HTMLElement>("[data-warehouse-pin]");
    const counter = root.querySelector<HTMLElement>("[data-warehouse-counter]");
    const progress = root.querySelector<HTMLElement>("[data-warehouse-progress]");
    if (!stage || !pin || !counter || !progress || steps.length < 2 || copies.length !== steps.length || cards.length !== steps.length) return;

    const controller = new AbortController();
    const media = gsap.matchMedia();
    let refreshFrame = 0;
    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        cleanupWarehouseStories();
        initWarehouseStories();
      }, 150);
    }, { signal: controller.signal });
    const scheduleRefresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const desktopController = new AbortController();
      root.dataset.ready = "true";
      const headerOffset = () => {
        const header = document.querySelector<HTMLElement>("header");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        return headerHeight + parseFloat(getComputedStyle(document.documentElement).fontSize);
      };
      const available = window.innerHeight - headerOffset();
      const stageOffset = stage.getBoundingClientRect().top - pin.getBoundingClientRect().top;
      // Reserve room for the bottom padding and the offset/rotation of the stacked cards.
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      pin.style.setProperty("--warehouse-card-height", `${Math.max(0, available - stageOffset - 4 * rem)}px`);
      if (pin.getBoundingClientRect().height > available || available - stageOffset < 6 * rem) {
        delete root.dataset.ready;
        pin.style.removeProperty("--warehouse-card-height");
        return () => desktopController.abort();
      }
      pin.dataset.warehousePinReady = "true";
      gsap.set(cards, { y: (i) => i * 14, scale: (i) => 1 - i * .04, rotation: (i) => i === 0 ? 0 : (i % 2 ? 1.5 : -1.5), zIndex: (i) => cards.length - i, force3D: true });
      gsap.set(copies.slice(1), { autoAlpha: 0, y: 12, force3D: true });
      gsap.set(progress, { scaleX: 0, force3D: true });
      let current = -1;
      const updateCurrent = (index: number) => {
        if (index === current) return;
        current = index;
        counter.textContent = String(index + 1).padStart(2, "0");
        buttons.forEach((button, i) => {
          if (i === index) button.setAttribute("aria-current", "step");
          else button.removeAttribute("aria-current");
        });
      };
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: pin, start: () => `top top+=${headerOffset()}`, end: () => `+=${window.innerHeight * .45 * (steps.length - 1)}`,
          pin: true, pinSpacing: true, anticipatePin: 0, scrub: .7, invalidateOnRefresh: true,
          snap: { snapTo: "labels", duration: { min: .2, max: .5 }, ease: "power2.out" },
        },
        onUpdate: () => updateCurrent(Math.min(steps.length - 1, Math.floor(timeline.time() + .35))),
      });
      timeline.addLabel("step1", 0);
      for (let i = 0; i < steps.length - 1; i++) {
        timeline.to(cards[i], { y: -60, x: 40, rotation: 6, scale: .94, autoAlpha: 0, duration: .7, ease: "power3.in", force3D: true }, i);
        for (let j = i + 1; j < cards.length; j++) {
          const depth = j - i - 1;
          timeline.to(cards[j], { y: depth * 14, scale: 1 - depth * .04, rotation: depth === 0 ? 0 : (depth % 2 ? 1.5 : -1.5), duration: 1, force3D: true }, i);
        }
        timeline.to(copies[i], { y: -12, autoAlpha: 0, duration: .35, ease: "power3.out", force3D: true }, i + .3);
        timeline.fromTo(copies[i + 1], { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .35, ease: "power3.out", immediateRender: false, force3D: true }, i + .65);
        timeline.addLabel(`step${i + 2}`, i + 1);
      }
      timeline.to(progress, { scaleX: 1, duration: steps.length - 1 }, 0);
      updateCurrent(0);
      const onSelect = (event: Event) => {
        const index = buttons.indexOf(event.currentTarget as HTMLButtonElement);
        const trigger = timeline.scrollTrigger;
        if (index < 0 || !trigger) return;
        const position = trigger.start + (trigger.end - trigger.start) * index / (steps.length - 1);
        window.scrollTo({ top: position, behavior: "smooth" });
      };
      buttons.forEach((button) => button.addEventListener("click", onSelect, { signal: desktopController.signal }));
      scheduleRefresh();
      return () => {
        desktopController.abort();
        delete root.dataset.ready;
        delete pin.dataset.warehousePinReady;
        pin.style.removeProperty("--warehouse-card-height");
        counter.textContent = "01";
        buttons.forEach((button, i) => i === 0 ? button.setAttribute("aria-current", "step") : button.removeAttribute("aria-current"));
      };
    });

    media.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      // Do not hide content while waiting for a scroll event.
      const triggers = ScrollTrigger.batch(steps, {
        start: "top 90%", once: true,
        onEnter: (batch) => gsap.fromTo(batch, { y: 12, autoAlpha: .75 }, { y: 0, autoAlpha: 1, duration: .45, stagger: .08, ease: "power3.out", immediateRender: false, force3D: true, overwrite: true }),
      });
      scheduleRefresh();
      return () => {
        triggers.forEach((trigger) => trigger.kill());
        gsap.killTweensOf(steps);
        steps.forEach((step) => {
          step.style.removeProperty("transform");
          step.style.removeProperty("opacity");
          step.style.removeProperty("visibility");
        });
      };
    });
    media.add("(prefers-reduced-motion: reduce)", () => { delete root.dataset.ready; });

    root.querySelectorAll<HTMLImageElement>("img").forEach((image) => {
      if (image.complete) {
        if (image.decode) image.decode().then(() => { if (!controller.signal.aborted) scheduleRefresh(); }, () => {});
      } else {
        image.addEventListener("load", scheduleRefresh, { once: true, signal: controller.signal });
        image.addEventListener("error", scheduleRefresh, { once: true, signal: controller.signal });
      }
    });
    stories.set(root, () => {
      controller.abort();
      window.clearTimeout(resizeTimer);
      cancelAnimationFrame(refreshFrame);
      media.revert();
      delete root.dataset.ready;
    });
  });
}

export function cleanupWarehouseStories() {
  stories.forEach((cleanup) => cleanup());
  stories.clear();
}

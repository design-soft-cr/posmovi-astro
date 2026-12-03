type SliderCleanup = () => void;

const globalState = globalThis as typeof globalThis & {
  __manualSliderCleanups?: WeakMap<Element, SliderCleanup>;
};

const cleanupMap = globalState.__manualSliderCleanups ??= new WeakMap();

export const initManualScrollSliders = (): void => {
  document.querySelectorAll<HTMLElement>("[data-manual-slider]").forEach((root) => {
    if (cleanupMap.has(root)) return;

    const track = root.querySelector<HTMLElement>("[data-manual-slider-track]");
    const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-manual-slider-slide]"));
    const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-manual-slider-dot]"));

    if (!track || slides.length === 0) return;

    const controller = new AbortController();
    const { signal } = controller;
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;

    const scrollToSlide = (index: number, behavior: ScrollBehavior = "smooth") => {
      const target = slides[index];
      if (!target) return;

      const left = target.offsetLeft - track.clientWidth / 2 + target.clientWidth / 2;
      track.scrollTo({ left, behavior });
    };

    const updateDots = () => {
      let closest = 0;
      let minDistance = Infinity;
      const center = track.scrollLeft + track.clientWidth / 2;

      slides.forEach((slide, index) => {
        const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
        const distance = Math.abs(center - slideCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closest = index;
        }
      });

      dots.forEach((dot, index) => {
        const active = index === closest;
        if (dot.classList.contains("dotnav-button")) {
          dot.classList.toggle("is-active", active);
        } else {
          dot.classList.toggle("w-6", active);
          dot.classList.toggle("bg-white", active);
          dot.classList.toggle("w-2", !active);
          dot.classList.toggle("bg-white/45", !active);
        }
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
    };

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        scrollToSlide(index);
      }, { signal });
    });

    track.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(updateDots, 60);
    }, { passive: true, signal });

    scrollToSlide(0, "auto");
    updateDots();

    cleanupMap.set(root, () => {
      clearTimeout(scrollTimer);
      controller.abort();
      cleanupMap.delete(root);
    });
  });
};

document.addEventListener("astro:before-swap", () => {
  document.querySelectorAll("[data-manual-slider]").forEach((root) => {
    cleanupMap.get(root)?.();
  });
});

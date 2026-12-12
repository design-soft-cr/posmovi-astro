import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const flows = new Map<HTMLElement, () => void>();
let nextId = 0;

export function initRouteFlows() {
  document.querySelectorAll<HTMLElement>("[data-route-flow]").forEach((root) => {
    if (flows.has(root) || root.dataset.ready) return;
    const list = root.querySelector<HTMLOListElement>("[data-route-list]");
    const mediaBox = root.querySelector<HTMLElement>("[data-route-media]");
    const pause = root.querySelector<HTMLButtonElement>("[data-route-pause]");
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-route-step]"));
    const tabs = steps.map((step) => step.querySelector<HTMLButtonElement>("[data-route-tab]"));
    const panels = steps.map((step) => step.querySelector<HTMLElement>("[data-route-panel]"));
    if (!list || !mediaBox || !pause || !steps.length || tabs.some((tab) => !tab) || panels.some((panel) => !panel)) return;
    const buttons = tabs as HTMLButtonElement[];
    const images = panels as HTMLElement[];
    const controller = new AbortController();
    const { signal } = controller;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = gsap.matchMedia();
    const id = `route-flow-${++nextId}`;
    let active = 0;
    let manuallyPaused = false;
    let hovered = false;
    let focused = false;
    let visible = false;
    let elapsed = 0;
    let last = 0;
    let frame = 0;
    let disposed = false;
    const duration = 5000;

    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Pasos de ruteo y entregas");
    list.setAttribute("aria-orientation", "vertical");
    steps.forEach((step, i) => {
      step.setAttribute("role", "presentation");
      const title = step.querySelector<HTMLElement>("[data-route-static-title]");
      if (title) title.hidden = true;
      const button = buttons[i];
      button.hidden = false;
      button.id = `${id}-tab-${i}`;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", `${id}-panel-${i}`);
      const panel = images[i];
      panel.id = `${id}-panel-${i}`;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", button.id);
      mediaBox.append(panel);
    });
    root.dataset.ready = "true";

    function render(animate: boolean) {
      steps.forEach((step, i) => {
        const selected = i === active;
        step.classList.toggle("is-active", selected);
        buttons[i].setAttribute("aria-selected", String(selected));
        buttons[i].tabIndex = selected ? 0 : -1;
        step.querySelector<HTMLElement>("[data-route-description]")?.setAttribute("aria-hidden", String(!selected && !motion.matches));
        images[i].setAttribute("aria-hidden", String(!selected));
        gsap.killTweensOf(images[i]);
        if (animate && !motion.matches) {
          if (selected) {
            gsap.fromTo(images[i], { opacity: 0, filter: "blur(6px)", scale: 1.02, zIndex: 2 }, { opacity: 1, filter: "blur(0px)", scale: 1, duration: .5, ease: "power2.out" });
          } else {
            gsap.to(images[i], { opacity: 0, duration: .5, ease: "power2.out", zIndex: 1 });
          }
        } else {
          gsap.set(images[i], { opacity: selected ? 1 : 0, filter: "blur(0px)", scale: 1, zIndex: selected ? 2 : 1 });
        }
      });
      updateProgress();
    }
    function updateProgress() {
      steps.forEach((step, i) => {
        const bar = step.querySelector<HTMLElement>("[data-route-progress]");
        if (bar) bar.style.transform = `scaleY(${i === active ? elapsed / duration : 0})`;
      });
    }
    function tick(now: number) {
      if (disposed) return;
      const running = visible && !hovered && !focused && !manuallyPaused && !motion.matches && !document.hidden;
      if (running && last) {
        elapsed += Math.min(now - last, duration);
        if (elapsed >= duration) { elapsed = 0; active = (active + 1) % steps.length; render(true); }
        else updateProgress();
      }
      last = running ? now : 0;
      frame = requestAnimationFrame(tick);
    }
    function select(index: number, focus: boolean) {
      manuallyPaused = true;
      if (pause) pause.textContent = "Reanudar avance automático";
      active = index;
      elapsed = 0;
      render(true);
      if (focus) buttons[index].focus();
    }
    buttons.forEach((button, i) => {
      button.addEventListener("click", () => select(i, false), { signal });
      button.addEventListener("keydown", (event) => {
        let index: number;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") index = (i + 1) % steps.length;
        else if (event.key === "ArrowUp" || event.key === "ArrowLeft") index = (i - 1 + steps.length) % steps.length;
        else if (event.key === "Home") index = 0;
        else if (event.key === "End") index = steps.length - 1;
        else return;
        event.preventDefault();
        select(index, true);
      }, { signal });
    });
    pause.addEventListener("click", () => {
      manuallyPaused = !manuallyPaused;
      pause.textContent = manuallyPaused ? "Reanudar avance automático" : "Pausar avance automático";
    }, { signal });
    root.addEventListener("pointerenter", (event) => { if (event.pointerType !== "touch") hovered = true; }, { signal });
    root.addEventListener("pointerleave", () => { hovered = false; }, { signal });
    root.addEventListener("focusin", () => { focused = true; }, { signal });
    root.addEventListener("focusout", (event) => { if (!root.contains(event.relatedTarget as Node | null)) focused = false; }, { signal });
    const syncMotion = () => { pause.hidden = motion.matches; last = 0; render(false); };
    motion.addEventListener("change", syncMotion, { signal });
    const observer = new IntersectionObserver((entries) => { visible = entries.some((entry) => entry.isIntersecting); last = 0; });
    observer.observe(root);
    animations.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(root, { y: 24, autoAlpha: 0, duration: .6, ease: "power2.out", scrollTrigger: { trigger: root, start: "top 85%", once: true } });
    });
    syncMotion();
    frame = requestAnimationFrame(tick);
    flows.set(root, () => {
      disposed = true;
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      animations.revert();
      gsap.killTweensOf(images);
      gsap.set(images, { clearProps: "opacity,filter,transform,zIndex" });
      list.removeAttribute("role"); list.removeAttribute("aria-label"); list.removeAttribute("aria-orientation");
      steps.forEach((step, i) => {
        step.removeAttribute("role"); step.classList.remove("is-active");
        const title = step.querySelector<HTMLElement>("[data-route-static-title]");
        if (title) title.hidden = false;
        const description = step.querySelector<HTMLElement>("[data-route-description]");
        description?.removeAttribute("aria-hidden");
        const bar = step.querySelector<HTMLElement>("[data-route-progress]");
        if (bar) bar.style.removeProperty("transform");
        const button = buttons[i];
        button.hidden = true; button.removeAttribute("id"); button.removeAttribute("role"); button.removeAttribute("aria-controls"); button.removeAttribute("aria-selected"); button.removeAttribute("tabindex");
        const panel = images[i];
        panel.removeAttribute("id"); panel.removeAttribute("role"); panel.removeAttribute("aria-labelledby"); panel.removeAttribute("aria-hidden");
        step.append(panel);
      });
      pause.hidden = true;
      pause.textContent = "Pausar avance automático";
      delete root.dataset.ready;
    });
  });
}

export function cleanupRouteFlows() {
  flows.forEach((cleanup) => cleanup());
  flows.clear();
}

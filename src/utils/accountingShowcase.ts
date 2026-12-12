import { gsap } from "gsap";

const cleanups = new Map<HTMLElement, () => void>();

export function initAccountingShowcases() {
  document.querySelectorAll<HTMLElement>("[data-accounting-showcase]").forEach((root) => {
    if (cleanups.has(root)) return;
    const list = root.querySelector<HTMLElement>("[data-accounting-list]");
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-accounting-tab]"));
    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-accounting-panel]"));
    const descriptions = Array.from(root.querySelectorAll<HTMLElement>("[data-accounting-description]"));
    const titles = Array.from(root.querySelectorAll<HTMLElement>("[data-accounting-fallback-title]"));
    const bars = Array.from(root.querySelectorAll<HTMLElement>("[data-accounting-progress]"));
    const pause = root.querySelector<HTMLButtonElement>("[data-accounting-pause]");
    const admin = root.closest<HTMLElement>("[data-admin-root]");
    const adminPanel = root.closest<HTMLElement>("[data-admin-panel]");
    if (!list || !pause || !tabs.length || [panels, descriptions, titles, bars].some((items) => items.length !== tabs.length)) return;

    const controller = new AbortController();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let active = 0;
    let visible = false;
    let hovered = false;
    let focused = false;
    let stopped = false;
    let userPaused = false;
    let progress: gsap.core.Tween | undefined;
    let transition: gsap.core.Timeline | undefined;
    const canRun = () => visible && !adminPanel?.hidden && !hovered && !focused && !stopped && !userPaused && !reduced.matches;
    const sync = () => {
      if (!progress) return;
      if (canRun()) progress.resume(); else progress.pause();
    };
    const startProgress = () => {
      progress?.kill();
      gsap.set(bars, { scaleX: 0 });
      progress = gsap.fromTo(bars[active], { scaleX: 0 }, { scaleX: 1, duration: 6, ease: "none", paused: true, onComplete: () => select((active + 1) % tabs.length) });
      sync();
    };
    const select = (index: number, manual = false, focus = false) => {
      const previous = active;
      active = index;
      if (manual) { stopped = true; pause.hidden = true; }
      transition?.kill();
      const incoming = panels[index];
      const wasHidden = incoming.hidden;
      panels.forEach((panel, i) => {
        const current = i === index;
        panel.setAttribute("aria-hidden", String(!current));
        tabs[i].setAttribute("aria-selected", String(current));
        tabs[i].tabIndex = current ? 0 : -1;
        descriptions[i].hidden = !current;
      });
      if (previous !== index && !reduced.matches) {
        const outgoing = panels.filter((panel, i) => i !== index && !panel.hidden);
        incoming.hidden = false;
        gsap.set(outgoing, { zIndex: 1 });
        gsap.set(incoming, wasHidden ? { opacity: 0, filter: "blur(8px)", scale: 1.03, zIndex: 2 } : { zIndex: 2 });
        transition = gsap.timeline({ onComplete: () => {
          outgoing.forEach((panel) => { panel.hidden = true; });
          gsap.set(panels, { clearProps: "opacity,filter,transform,zIndex" });
        } });
        transition.to(outgoing, { opacity: 0, filter: "blur(8px)", scale: 1.03, duration: .6, ease: "power3.out" }, 0)
          .to(incoming, { opacity: 1, filter: "blur(0px)", scale: 1, duration: .6, ease: "power3.out" }, 0);
      } else {
        panels.forEach((panel, i) => { panel.hidden = i !== index; });
        gsap.set(panels, { clearProps: "opacity,filter,transform,zIndex" });
      }
      if (focus) tabs[index].focus();
      startProgress();
    };
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Vistas del software de Contabilidad Posmovi");
    list.setAttribute("aria-orientation", "vertical");
    tabs.forEach((tab, i) => {
      tab.hidden = false;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panels[i].id);
      descriptions[i].id = `accounting-showcase-description-${i}`;
      tab.setAttribute("aria-describedby", descriptions[i].id);
      panels[i].setAttribute("role", "tabpanel");
      panels[i].setAttribute("aria-labelledby", tab.id);
      tab.addEventListener("click", () => select(i, true), { signal: controller.signal });
      tab.addEventListener("keydown", (event) => {
        let next = i;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault(); select(next, true, true);
      }, { signal: controller.signal });
    });
    titles.forEach((title) => { title.hidden = true; });
    root.classList.add("is-enhanced");
    const motionChange = () => {
      pause.hidden = reduced.matches || stopped;
      if (reduced.matches) {
        transition?.kill();
        panels.forEach((panel, i) => { panel.hidden = i !== active; gsap.set(panel, { clearProps: "opacity,filter,transform,zIndex" }); });
      }
      sync();
    };
    reduced.addEventListener("change", motionChange, { signal: controller.signal });
    root.addEventListener("mouseenter", () => { hovered = true; sync(); }, { signal: controller.signal });
    root.addEventListener("mouseleave", () => { hovered = false; sync(); }, { signal: controller.signal });
    root.addEventListener("focusin", () => { focused = true; sync(); }, { signal: controller.signal });
    root.addEventListener("focusout", (event) => { if (!root.contains(event.relatedTarget as Node | null)) { focused = false; sync(); } }, { signal: controller.signal });
    pause.addEventListener("click", () => { userPaused = !userPaused; pause.textContent = userPaused ? "Reanudar avance automático" : "Pausar avance automático"; sync(); }, { signal: controller.signal });
    admin?.addEventListener("admin:change", () => { if (!adminPanel?.hidden) startProgress(); else sync(); }, { signal: controller.signal });
    const observer = new IntersectionObserver((entries) => { visible = entries.some((entry) => entry.isIntersecting); sync(); }, { threshold: .15 });
    observer.observe(root);
    select(0);
    motionChange();
    cleanups.set(root, () => {
      observer.disconnect(); controller.abort(); progress?.kill(); transition?.kill(); gsap.set([...panels, ...bars], { clearProps: "opacity,filter,transform,zIndex" });
      root.classList.remove("is-enhanced"); list.removeAttribute("role"); list.removeAttribute("aria-label"); list.removeAttribute("aria-orientation");
      tabs.forEach((tab, i) => { tab.hidden = true; tab.removeAttribute("role"); tab.removeAttribute("aria-controls"); tab.removeAttribute("aria-selected"); tab.removeAttribute("aria-describedby"); tab.removeAttribute("tabindex"); panels[i].hidden = false; panels[i].removeAttribute("role"); panels[i].removeAttribute("aria-labelledby"); panels[i].removeAttribute("aria-hidden"); descriptions[i].hidden = false; descriptions[i].removeAttribute("id"); titles[i].hidden = false; });
      pause.hidden = true; cleanups.delete(root);
    });
  });
}

export function cleanupAccountingShowcases() {
  cleanups.forEach((cleanup) => cleanup());
}

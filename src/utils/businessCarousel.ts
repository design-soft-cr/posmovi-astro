import { initBusinessCarouselGL } from "./businessCarouselGL";

const instances = new WeakMap<HTMLElement, () => void>();

export function initBusinessCarousel(root: HTMLElement): () => void {
  const existing = instances.get(root);
  if (existing) return existing;
  const track = root.querySelector<HTMLElement>("[data-home-bc-track]");
  const viewport = root.querySelector<HTMLElement>("[data-home-bc-viewport]");
  if (!track || !viewport) return () => {};
  const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-home-bc-card]"));
  if (cards.length < 2) return () => {};

  const controller = new AbortController();
  const { signal } = controller;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 767px)");
  let copies: HTMLElement[] = [];
  let geometry: { card: HTMLElement; center: number; width: number; shown: boolean }[] = [];
  let viewportWidth = 0, tileWidth = 0, tileHeight = 0;
  let gl: ReturnType<typeof initBusinessCarouselGL> = null;
  let lastGl: ReturnType<typeof initBusinessCarouselGL> = null;
  let cycle = 0, position = 0, frame = 0, last = 0, velocity = 0;
  let visible = false, hovering = false, dragging = false;
  let pointer = -1, startX = 0, previousX = 0, previousTime = 0, moved = false;
  let resetMoved: ReturnType<typeof setTimeout> | undefined;
  let mobileTimer: ReturnType<typeof setTimeout> | undefined;
  let resumeAt = 0, touching = false;
  let preloadGeneration = 0;
  let preloadFrame = 0;
  let idleId: number | undefined;
  let idleTimer: ReturnType<typeof setTimeout> | undefined;
  const idleWindow = window as Window & {
    requestIdleCallback?: (callback: () => void) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  const cancelPreload = () => {
    preloadGeneration++;
    if (preloadFrame) cancelAnimationFrame(preloadFrame);
    preloadFrame = 0;
    if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
    idleId = undefined;
    clearTimeout(idleTimer);
  };
  const startPreload = () => {
    cancelPreload();
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || ['2g', 'slow-2g'].includes(connection?.effectiveType ?? '')) return;
    const generation = preloadGeneration;
    const run = async () => {
      idleId = undefined;
      for (const card of cards.slice(2)) {
        if (signal.aborted || generation !== preloadGeneration || !gl || mobile.matches || reduced.matches) return;
        const currentConnection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
        if (currentConnection?.saveData || ['2g', 'slow-2g'].includes(currentConnection?.effectiveType ?? '')) return;
        const image = card.querySelector<HTMLImageElement>('img');
        if (!image) continue;
        // Promote the original Picture's selected source, avoiding a second request path.
        image.loading = 'eager';
        try { await image.decode(); } catch { /* A failed image must not stop the queue. */ }
      }
    };
    preloadFrame = requestAnimationFrame(() => {
      preloadFrame = 0;
      if (idleWindow.requestIdleCallback) idleId = idleWindow.requestIdleCallback(() => { void run(); });
      else idleTimer = setTimeout(() => { void run(); }, 1200);
    });
  };
  const scheduleMobile = () => {
    clearTimeout(mobileTimer);
    if (!mobile.matches || reduced.matches || !visible || document.hidden || touching || hovering || root.matches(":focus-within")) return;
    const delay = Math.max(4000, resumeAt - Date.now());
    mobileTimer = setTimeout(() => {
      const center = track.scrollLeft + track.clientWidth / 2;
      const nearest = cards.reduce((best, card, i) => Math.abs(card.offsetLeft + card.offsetWidth / 2 - center) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - center) ? i : best, 0);
      const next = cards[(nearest + 1) % cards.length];
      track.scrollTo({ left: next.offsetLeft + next.offsetWidth / 2 - track.clientWidth / 2, behavior: "smooth" });
      scheduleMobile();
    }, delay);
  };
  const interacted = () => { resumeAt = Date.now() + 6000; scheduleMobile(); };

  const render = (wrap = true) => {
    if (!copies.length) return;
    if (!cycle) return;
    if (wrap) position = ((position % cycle) + cycle) % cycle;
    const shift = -cycle - position;
    track.style.transform = `translate3d(${shift}px, 0, 0)`;
    for (const item of geometry) {
      const x = item.center + shift;
      const inRange = x + item.width / 2 > -item.width && x - item.width / 2 < viewportWidth + item.width;
      if (!inRange) {
        if (item.shown) { item.card.style.opacity = "0"; item.card.style.willChange = "auto"; item.shown = false; }
        continue;
      }
      const distance = Math.max(-1, Math.min(1, (x - viewportWidth / 2) / (viewportWidth / 2)));
      const curvature = Math.abs(distance) ** 3;
      if (root.hasAttribute("data-gl")) {
        item.card.style.transform = `translateY(${.025 * tileHeight * distance * distance}px) scaleY(${1 + .9 * curvature})`;
        item.card.style.opacity = String(1 - .85 * curvature);
        item.card.style.removeProperty("filter");
      } else {
        item.card.style.transform = `scaleY(${1 + .55 * curvature}) rotateY(${-28 * distance}deg)`;
        item.card.style.opacity = String(1 - .55 * curvature);
        item.card.style.filter = `blur(${6 * curvature}px)`;
      }
      item.card.style.willChange = "transform, opacity";
      item.shown = true;
    }
    if (visible && !document.hidden && gl) gl.draw(viewportWidth, tileHeight * 2.2, tileWidth, tileHeight, cycle / cards.length, position);
  };
  const measure = () => {
    if (!copies.length) return;
    const oldCycle = cycle;
    cycle = copies[cards.length].offsetLeft - cards[0].offsetLeft;
    if (oldCycle && cycle) position = position / oldCycle * cycle;
    viewportWidth = viewport.clientWidth;
    tileWidth = cards[0].offsetWidth; tileHeight = cards[0].offsetHeight;
    geometry = Array.from(track.querySelectorAll<HTMLElement>("[data-home-bc-card]"), (card) => ({
      card, center: card.offsetLeft + card.offsetWidth / 2, width: card.offsetWidth, shown: true
    }));
    render();
  };
  const active = () => visible && !document.hidden && !reduced.matches && !mobile.matches && !dragging && !root.querySelector(":focus-visible") && (!hovering || Math.abs(velocity) >= .1);
  const tick = (time: number) => {
    frame = 0;
    if (!active()) { last = 0; return; }
    if (last) {
      const dt = Math.min((time - last) / 1000, .05);
      position += ((hovering ? 0 : 45) + velocity) * dt;
      velocity *= Math.exp(-4 * dt);
      render();
    }
    last = time;
    if (active()) frame = requestAnimationFrame(tick);
    else last = 0;
  };
  const update = () => {
    scheduleMobile();
    if (active() && !frame) frame = requestAnimationFrame(tick);
    else if (!active() && frame) { cancelAnimationFrame(frame); frame = 0; last = 0; }
  };
  const createCopies = () => cards.map((card) => {
    const copy = card.cloneNode(true) as HTMLElement;
    copy.setAttribute("aria-hidden", "true");
    copy.querySelectorAll<HTMLElement>("a, button, [tabindex]").forEach((el) => { el.tabIndex = -1; });
    copy.querySelectorAll<HTMLImageElement>("img").forEach((image) => { image.alt = ""; image.loading = "lazy"; });
    return copy;
  });
  const configure = () => {
    if (frame) cancelAnimationFrame(frame);
    cancelPreload();
    gl?.destroy(false); gl = null; delete root.dataset.gl;
    frame = 0; last = 0; velocity = 0; dragging = false;
    copies.forEach((copy) => copy.remove()); copies = [];
    geometry.forEach(({ card }) => { card.style.removeProperty("transform"); card.style.removeProperty("opacity"); card.style.removeProperty("filter"); card.style.removeProperty("will-change"); });
    geometry = []; cycle = 0; position = 0;
    track.style.removeProperty("transform"); root.classList.remove("is-enhanced", "is-dragging");
    clearTimeout(mobileTimer); touching = false; resumeAt = 0;
    if (!mobile.matches && !reduced.matches) {
      const before = createCopies(), after = createCopies();
      track.prepend(...before); track.append(...after); copies = [...before, ...after];
      root.classList.add("is-enhanced");
      track.scrollLeft = 0; cycle = 0; position = 0; measure();
      gl = initBusinessCarouselGL(root, cards.map(card => card.querySelector<HTMLImageElement>("img")!).filter(Boolean));
      if (gl) { lastGl = gl; startPreload(); }
      if (!gl) root.dispatchEvent(new Event("tira-gl-error"));
      if (visible) render();
    }
    update();
  };
  const observer = new IntersectionObserver((entries) => { visible = entries.some((entry) => entry.isIntersecting); if (visible) render(); update(); }, { threshold: .1 });
  observer.observe(root);
  const resize = new ResizeObserver(measure); resize.observe(viewport); resize.observe(cards[0]);
  reduced.addEventListener("change", configure, { signal });
  mobile.addEventListener("change", configure, { signal });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible) render(); update(); }, { signal });
  root.addEventListener("tira-gl-lista", () => { root.dataset.gl = ""; if (visible && !document.hidden) render(); }, { signal });
  root.addEventListener("tira-gl-error", () => { cancelPreload(); delete root.dataset.gl; gl = null; if (visible && !document.hidden) render(); }, { signal });
  root.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") { hovering = true; update(); } }, { signal });
  root.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse") { hovering = false; update(); } }, { signal });
  root.addEventListener("focusin", (event) => {
    update();
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-home-bc-card]");
    if (!mobile.matches && !reduced.matches && (event.target as HTMLElement).matches(":focus-visible") && card && cards.includes(card)) {
      position = card.offsetLeft - cycle - (viewportWidth - card.offsetWidth) / 2;
      render(false); root.scrollLeft = 0;
    }
  }, { signal });
  root.addEventListener("focusout", () => { if (mobile.matches) interacted(); queueMicrotask(update); }, { signal });
  track.addEventListener("keydown", (event) => {
    if (event.target !== track || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    if (mobile.matches || reduced.matches) { track.scrollBy({ left: direction * step, behavior: reduced.matches ? "auto" : "smooth" }); if (mobile.matches) interacted(); }
    else { position += direction * step; velocity = 0; render(); }
  }, { signal });
  track.addEventListener("dragstart", (event) => event.preventDefault(), { signal });
  track.addEventListener("pointerdown", (event) => {
    if (mobile.matches) { touching = true; interacted(); return; }
    if (reduced.matches || !event.isPrimary || event.button !== 0) return;
    clearTimeout(resetMoved);
    dragging = true; pointer = event.pointerId; startX = previousX = event.clientX; previousTime = event.timeStamp; moved = false; velocity = 0; update();
  }, { signal });
  window.addEventListener("pointermove", (event) => {
    if (!dragging || event.pointerId !== pointer) return;
    const delta = event.clientX - previousX;
    if (Math.abs(event.clientX - startX) > 6) moved = true;
    if (moved) {
      root.classList.add("is-dragging");
      position -= delta;
      const dt = Math.max(event.timeStamp - previousTime, 1);
      velocity = Math.max(-500, Math.min(500, -delta / dt * 1000));
      render();
    }
    previousX = event.clientX; previousTime = event.timeStamp;
  }, { signal });
  const end = (event: PointerEvent) => {
    if (mobile.matches && touching) { touching = false; interacted(); }
    if (!dragging || event.pointerId !== pointer) return;
    dragging = false; root.classList.remove("is-dragging");
    if (event.timeStamp - previousTime > 100) velocity = 0;
    update();
    resetMoved = setTimeout(() => { moved = false; }, 0);
  };
  window.addEventListener("pointerup", end, { signal });
  window.addEventListener("pointercancel", end, { signal });
  viewport.addEventListener("wheel", (event) => {
    if (mobile.matches) { interacted(); return; }
    if (reduced.matches || !copies.length) return;
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (!horizontal && !event.shiftKey) return;
    const delta = horizontal ? event.deltaX : event.deltaY;
    if (!delta) return;
    if (horizontal && event.cancelable) event.preventDefault();
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? viewportWidth : 1;
    velocity = Math.max(-900, Math.min(900, velocity + delta * unit * 5));
    update();
  }, { signal, passive: false });
  track.addEventListener("click", (event) => { if (moved) { event.preventDefault(); event.stopPropagation(); moved = false; } }, { signal, capture: true });
  configure();
  const cleanup = () => {
    if (instances.get(root) !== cleanup) return;
    instances.delete(root); cancelPreload();
    clearTimeout(resetMoved); clearTimeout(mobileTimer); controller.abort(); observer.disconnect(); resize.disconnect(); lastGl?.destroy(); delete root.dataset.gl;
    if (frame) cancelAnimationFrame(frame);
    copies.forEach((copy) => copy.remove());
    geometry.forEach(({ card }) => { card.style.removeProperty("transform"); card.style.removeProperty("opacity"); card.style.removeProperty("filter"); card.style.removeProperty("will-change"); });
    track.style.removeProperty("transform"); root.classList.remove("is-enhanced", "is-dragging");
  };
  instances.set(root, cleanup);
  return cleanup;
}

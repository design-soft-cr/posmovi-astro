type OfferBannerCleanup = () => void;
const globalState = globalThis as typeof globalThis & { __offerBannerCleanups?: WeakMap<Element, OfferBannerCleanup> };
const cleanupMap = globalState.__offerBannerCleanups ??= new WeakMap();

export const initOfferBanners = (): void => {
  document.querySelectorAll<HTMLElement>("[data-offer-banner]").forEach((root) => {
    if (cleanupMap.has(root)) return;
    const end = Date.parse(root.dataset.deadline ?? "");
    const units = ["days", "hours", "minutes", "seconds"].map((unit) => root.querySelector<HTMLElement>(`[data-offer-${unit}]`));
    if (!Number.isFinite(end) || units.some((unit) => !unit)) return;
    const update = () => {
      const distance = Math.max(0, end - Date.now());
      if (distance === 0) {
        if (root.hasAttribute("data-keep-expired")) {
          const clock = root.querySelector<HTMLElement>(".navidad-hero__clock");
          if (clock) clock.textContent = "Promoción finalizada";
        } else root.hidden = true;
        return;
      }
      const seconds = Math.floor(distance / 1000);
      const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
      units.forEach((unit, index) => { if (unit) unit.textContent = String(values[index]).padStart(2, "0"); });
    };
    update();
    const interval = window.setInterval(update, 1000);
    cleanupMap.set(root, () => { window.clearInterval(interval); cleanupMap.delete(root); });
  });
};
document.addEventListener("astro:before-swap", () => {
  document.querySelectorAll("[data-offer-banner]").forEach((root) => cleanupMap.get(root)?.());
});

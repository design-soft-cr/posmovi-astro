type WhatsappBubbleCleanup = () => void;

const globalState = globalThis as typeof globalThis & {
  __whatsappFloatingCleanups?: WeakMap<Element, WhatsappBubbleCleanup>;
};

const cleanupMap = globalState.__whatsappFloatingCleanups ??= new WeakMap();

export const initWhatsappFloatingBubble = (): void => {
  document.querySelectorAll<HTMLElement>("[data-whatsapp-floating]").forEach((root) => {
    if (cleanupMap.has(root)) return;

    const bubble = root.querySelector<HTMLElement>("[data-whatsapp-bubble]");
    const closeButton = root.querySelector<HTMLButtonElement>("[data-whatsapp-bubble-close]");

    if (!bubble || !closeButton) return;

    const controller = new AbortController();

    closeButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      bubble.hidden = true;
    }, { signal: controller.signal });

    cleanupMap.set(root, () => {
      controller.abort();
      cleanupMap.delete(root);
    });
  });
};

document.addEventListener("astro:before-swap", () => {
  document.querySelectorAll("[data-whatsapp-floating]").forEach((root) => {
    cleanupMap.get(root)?.();
  });
});

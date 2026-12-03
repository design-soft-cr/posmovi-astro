type AnalyticsParams = Record<string, string | number | boolean | null | undefined | Array<Record<string, unknown>>>;

type AnalyticsCleanup = () => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const globalState = globalThis as typeof globalThis & {
  __posmoviAnalyticsCleanup?: AnalyticsCleanup;
};

const cleanParams = (params: AnalyticsParams = {}): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== "")
  );

export const trackEvent = (eventName: string, params: AnalyticsParams = {}): void => {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, cleanParams(params));
};

export const trackMetaPixelEvent = (eventName: string, params: AnalyticsParams = {}): void => {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  window.fbq("track", eventName, cleanParams(params));
};

const buildClickTrackingPayload = (element: HTMLElement): AnalyticsParams => {
  const anchor = element as HTMLAnchorElement;
  const href = typeof anchor.href === "string" ? anchor.href : undefined;
  const value = element.dataset.trackValue ? Number(element.dataset.trackValue) : undefined;

  return {
    event_category: element.dataset.trackCategory,
    event_label: element.dataset.trackLabel,
    location: element.dataset.trackLocation,
    cta_text: element.dataset.trackText || element.textContent?.replace(/\s+/g, " ").trim().slice(0, 120),
    plan_id: element.dataset.trackPlan,
    link_url: href,
    value: Number.isFinite(value) ? value : undefined
  };
};

const buildMetaClickTrackingPayload = (element: HTMLElement): AnalyticsParams => {
  const value = element.dataset.trackValue ? Number(element.dataset.trackValue) : undefined;

  return {
    content_name: element.dataset.trackLabel || element.dataset.trackText,
    content_category: element.dataset.trackCategory,
    value: Number.isFinite(value) ? value : undefined,
    currency: Number.isFinite(value) ? "USD" : undefined
  };
};

export const initTrackedClicks = (): void => {
  globalState.__posmoviAnalyticsCleanup?.();

  const controller = new AbortController();
  const { signal } = controller;

  document.querySelectorAll<HTMLElement>("[data-track-event]").forEach((element) => {
    element.addEventListener(
      "click",
      () => {
        const eventName = element.dataset.trackEvent;
        if (!eventName) return;

        trackEvent(eventName, buildClickTrackingPayload(element));

        const metaEventName = element.dataset.trackMetaEvent;
        if (metaEventName) {
          trackMetaPixelEvent(metaEventName, buildMetaClickTrackingPayload(element));
        }
      },
      { signal }
    );
  });

  globalState.__posmoviAnalyticsCleanup = () => {
    controller.abort();
    globalState.__posmoviAnalyticsCleanup = undefined;
  };
};

document.addEventListener("astro:before-swap", () => {
  globalState.__posmoviAnalyticsCleanup?.();
});

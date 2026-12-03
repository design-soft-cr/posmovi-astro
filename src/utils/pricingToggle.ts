type BillingPeriod = "mensual" | "anual";

type PricingCleanup = () => void;

const globalState = globalThis as typeof globalThis & {
  __pricingToggleCleanups?: WeakMap<Element, PricingCleanup>;
};

const cleanupMap = globalState.__pricingToggleCleanups ??= new WeakMap();

const formatPrice = (price: string | undefined): string => {
  if (!price) return "Cotizar";
  return price;
};

const buildReturnPath = (root: HTMLElement): string => {
  const explicitReturnPath = root.dataset.returnPath?.trim();
  if (explicitReturnPath) return explicitReturnPath;

  const path = window.location.pathname || "/";
  const hash = root.id ? `#${root.id}` : "";
  return `${path}${hash}`;
};

const formatPlanUrl = (url: string, period: BillingPeriod, root: HTMLElement): string => {
  const nextUrl = new URL(url, window.location.origin);
  nextUrl.searchParams.set("periodo", period);
  nextUrl.searchParams.set("returnTo", buildReturnPath(root));

  return `${nextUrl.pathname}${nextUrl.search}`;
};

const syncMobileSubmit = (root: HTMLElement): void => {
  const selected = root.querySelector<HTMLInputElement>("[data-mobile-plan-option]:checked");
  const submit = root.querySelector<HTMLAnchorElement>("[data-mobile-plan-submit]");

  if (!selected || !submit) return;

  submit.href = selected.dataset.planUrl ?? "#";
  submit.textContent = selected.dataset.planLabel ?? "Obtener Plan";
  submit.dataset.trackLabel = selected.dataset.planName ?? selected.value;
  submit.dataset.trackPlan = selected.value;
  submit.dataset.trackText = selected.dataset.planLabel ?? "Obtener Plan";
  if (selected.dataset.customPlan === "true") {
    submit.setAttribute("target", "_blank");
    submit.setAttribute("rel", "noopener noreferrer");
    return;
  }

  submit.removeAttribute("target");
  submit.removeAttribute("rel");
};

const updatePeriod = (root: HTMLElement, period: BillingPeriod): void => {
  root.dataset.billingPeriod = period;

  const switchEl = root.querySelector<HTMLElement>("[data-billing-switch]");
  const indicator = root.querySelector<HTMLElement>("[data-billing-indicator]");
  const activeButton = root.querySelector<HTMLButtonElement>(`[data-billing-option="${period}"]`);

  if (switchEl && indicator && activeButton) {
    indicator.style.width = `${activeButton.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeButton.offsetLeft}px)`;
  }

  root.querySelectorAll<HTMLButtonElement>("[data-billing-option]").forEach((button) => {
    const active = button.dataset.billingOption === period;
    button.setAttribute("aria-pressed", active ? "true" : "false");
    if (root.dataset.pricingTheme !== "light") {
      button.classList.toggle("text-white", active);
      button.classList.toggle("text-slate-200", !active);
      button.classList.toggle("pricing-toggle-annual-active", active && button.dataset.billingOption === "anual");
    }
    button.classList.toggle("pricing-toggle-active", active);
    button.classList.toggle("billing-toggle-active", active);
  });

  root.querySelectorAll<HTMLElement>("[data-plan-card]").forEach((card) => {
    if (card.dataset.customPlan === "true") return;

    const price = period === "mensual" ? card.dataset.monthlyPrice : card.dataset.annualPrice;
    const pricePeriod = period === "mensual" ? card.dataset.monthlyPeriod : card.dataset.annualPeriod;
    const priceEl = card.querySelector<HTMLElement>("[data-plan-price]");
    const pricePeriodEl = card.querySelector<HTMLElement>("[data-plan-price-period]");
    const cta = card.querySelector<HTMLAnchorElement>("[data-plan-cta]");

    if (priceEl) {
      priceEl.textContent = formatPrice(price);
    }

    if (pricePeriodEl) {
      pricePeriodEl.textContent = pricePeriod ?? (period === "mensual" ? "USD / mes" : "USD / año");
    }

    if (cta && cta.dataset.checkoutBase) {
      cta.href = formatPlanUrl(cta.dataset.checkoutBase, period, root);
    }
  });

  root.querySelectorAll<HTMLInputElement>("[data-mobile-plan-option]").forEach((option) => {
    if (option.dataset.customPlan === "true" || !option.dataset.checkoutBase) return;

    option.dataset.planUrl = formatPlanUrl(option.dataset.checkoutBase, period, root);
  });

  syncMobileSubmit(root);
};

export const initPricingToggle = (): void => {
  document.querySelectorAll<HTMLElement>("[data-pricing-plans]").forEach((root) => {
    if (cleanupMap.has(root)) return;

    const controller = new AbortController();
    const { signal } = controller;

    root.querySelectorAll<HTMLButtonElement>("[data-billing-option]").forEach((button) => {
      button.addEventListener("click", () => {
        const period = button.dataset.billingOption === "anual" ? "anual" : "mensual";
        updatePeriod(root, period);
      }, { signal });
    });

    root.querySelectorAll<HTMLInputElement>("[data-mobile-plan-option]").forEach((option) => {
      option.addEventListener("change", () => syncMobileSubmit(root), { signal });
    });

    root.querySelectorAll<HTMLButtonElement>("[data-mobile-plan-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const row = button.closest<HTMLElement>("[data-mobile-plan-row]");
        if (!row) return;

        const isOpen = row.classList.toggle("is-open");
        button.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }, { signal });
    });

    updatePeriod(root, root.dataset.billingPeriod === "anual" ? "anual" : "mensual");

    cleanupMap.set(root, () => {
      controller.abort();
      cleanupMap.delete(root);
    });
  });
};

document.addEventListener("astro:before-swap", () => {
  document.querySelectorAll("[data-pricing-plans]").forEach((root) => {
    cleanupMap.get(root)?.();
  });
});

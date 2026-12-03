import intlTelInput from "intl-tel-input";
import { trackEvent, trackMetaPixelEvent } from "./analytics";

type BillingPeriod = "mensual" | "anual";

type CheckoutPlanId = "basico" | "pro" | "premium" | "empresarial";
type CheckoutOfferId = "blackfriday" | "oferta" | "elsalvador_dte";

type CheckoutPlanConfig = {
  id: CheckoutPlanId;
  name: string;
  platform: string;
  monthlyPrice?: number;
  annualPrice?: number;
  monthlyPayPalPlanId?: string;
  annualPayPalPlanId?: string;
  whatsappUrl?: string;
};

type CheckoutOfferOverride = {
  offerId: CheckoutOfferId;
  label: string;
  monthlyPrice?: number;
  annualPrice?: number;
  monthlyPayPalPlanId?: string;
  annualPayPalPlanId?: string;
};

type PhoneInputInstance = ReturnType<typeof intlTelInput>;

type PayPalSubscriptionData = {
  subscriptionID?: string;
};

type PayPalActions = {
  subscription: {
    create: (options: { plan_id: string }) => Promise<string>;
  };
};

type PayPalNamespace = {
  Buttons: (options: {
    style: Record<string, string>;
    createSubscription: (_data: unknown, actions: PayPalActions) => Promise<string>;
    onApprove: (data: PayPalSubscriptionData) => Promise<void>;
    onError: () => void;
  }) => {
    render: (selector: string) => Promise<void>;
  };
};

declare global {
  interface Window {
    paypal?: PayPalNamespace;
  }
}

const whatsappNumber = "50670243401";
const supportWhatsappNumber = "50683041303";
const salesWhatsappUrl = `https://wa.me/${whatsappNumber}`;
const supportWhatsappMessage = "Hola, necesito ayuda con el pago en Posmovi.";
const supportWhatsappUrl = `https://api.whatsapp.com/send/?phone=${supportWhatsappNumber}&text=${encodeURIComponent(supportWhatsappMessage)}`;
const demoWhatsappUrl = `${salesWhatsappUrl}?text=${encodeURIComponent(
  "Hola, estoy interesado en Posmovi y quisiera agendar una demo."
)}`;
const zoomMeetingUrl = "https://scheduler.zoom.us/design-soft-s-a";
const enterpriseWhatsappUrl = `${salesWhatsappUrl}?text=${encodeURIComponent(
  "Hola, vengo del sitio web de Posmovi y quiero información del plan Empresarial."
)}`;
const youtubePlaylistUrl = "https://www.youtube.com/playlist?list=PLRWZ0MKyqGrfHtd5S86O06G2-AjMqjzHv";
const leadImageUrls = [
  "https://posmovi.com/Agendar-Capacitacion.webp",
  "https://posmovi.com/AgendaCapa-Posmovi.webp",
  "https://posmovi.com/CorreoLead03-scaled.webp"
];

const planConfigs: Record<CheckoutPlanId, CheckoutPlanConfig> = {
  basico: {
    id: "basico",
    name: "Plan Básico",
    platform: "App móvil + sistema web",
    monthlyPrice: 45,
    annualPrice: 450,
    monthlyPayPalPlanId: "P-1VG08003CL932414VMR6RY2Y",
    annualPayPalPlanId: "P-10M91095PV185943MMR2M4PA"
  },
  pro: {
    id: "pro",
    name: "Plan Pro",
    platform: "App móvil + sistema web",
    monthlyPrice: 65,
    annualPrice: 650,
    monthlyPayPalPlanId: "P-4SE78952AW792441FMSTTX5Y",
    annualPayPalPlanId: "P-6CA69431AS007001YM5FDQRQ"
  },
  premium: {
    id: "premium",
    name: "Plan Premium",
    platform: "App móvil + sistema web",
    monthlyPrice: 80,
    annualPrice: 800,
    monthlyPayPalPlanId: "P-94G678046E185684LMUOEIHA",
    annualPayPalPlanId: "P-45H71404GV472073VNAZEXPY"
  },
  empresarial: {
    id: "empresarial",
    name: "Plan Empresarial",
    platform: "App móvil + sistema web",
    whatsappUrl: enterpriseWhatsappUrl
  }
};

const defaultCheckoutPlan = planConfigs.basico;
const planAliases: Record<string, CheckoutPlanId> = {
  basic: "basico",
  enterprise: "empresarial"
};

const offerOverrides: Partial<Record<CheckoutOfferId, Partial<Record<CheckoutPlanId, CheckoutOfferOverride>>>> = {
  blackfriday: {
    basico: {
      offerId: "blackfriday",
      label: "Black Friday",
      monthlyPrice: 42.75,
      annualPrice: 382.5,
      monthlyPayPalPlanId: "P-256496395K295633VNEPSKBA",
      annualPayPalPlanId: "P-9U235225U0420391KNEPS5IQ"
    },
    pro: {
      offerId: "blackfriday",
      label: "Black Friday",
      monthlyPrice: 58.5,
      annualPrice: 520,
      monthlyPayPalPlanId: "P-5FB88304F1973264RNETSX2Y",
      annualPayPalPlanId: "P-2MH492469W4237353NETS2NQ"
    },
    premium: {
      offerId: "blackfriday",
      label: "Black Friday",
      monthlyPrice: 64,
      annualPrice: 560,
      monthlyPayPalPlanId: "P-23M62140JK495205MNEPSZZI",
      annualPayPalPlanId: "P-9HH061758D562230ENEPTC7Q"
    }
  },
  oferta: {
    basico: {
      offerId: "oferta",
      label: "Oferta",
      monthlyPrice: 42.75,
      annualPrice: 382.5,
      monthlyPayPalPlanId: "P-256496395K295633VNEPSKBA",
      annualPayPalPlanId: "P-9U235225U0420391KNEPS5IQ"
    },
    pro: {
      offerId: "oferta",
      label: "Oferta",
      monthlyPrice: 58.5,
      annualPrice: 520,
      monthlyPayPalPlanId: "P-5FB88304F1973264RNETSX2Y",
      annualPayPalPlanId: "P-2MH492469W4237353NETS2NQ"
    },
    premium: {
      offerId: "oferta",
      label: "Oferta",
      monthlyPrice: 64,
      annualPrice: 560,
      monthlyPayPalPlanId: "P-23M62140JK495205MNEPSZZI",
      annualPayPalPlanId: "P-9HH061758D562230ENEPTC7Q"
    }
  },
  elsalvador_dte: {
    basico: {
      offerId: "elsalvador_dte",
      label: "DTE El Salvador",
      monthlyPrice: 7.99,
      annualPrice: 86.3,
      monthlyPayPalPlanId: "P-2UE2869217108870ANFACOHY",
      annualPayPalPlanId: "P-4EJ02183SK418562HNFACZWQ"
    },
    pro: {
      offerId: "elsalvador_dte",
      label: "DTE El Salvador",
      monthlyPrice: 12.99,
      annualPrice: 140.3,
      monthlyPayPalPlanId: "P-84M30192WB447105WNFACQBI",
      annualPayPalPlanId: "P-8AA64826JN856794DNFACYWQ"
    },
    premium: {
      offerId: "elsalvador_dte",
      label: "DTE El Salvador",
      monthlyPrice: 19.99,
      annualPrice: 215.9,
      monthlyPayPalPlanId: "P-5RP89787HW108603TNFACRVQ",
      annualPayPalPlanId: "P-07R28194F4495345BNFACXQA"
    }
  }
};

const mailApi = import.meta.env.PUBLIC_MAIL_API || "";
const genericMailApi = import.meta.env.PUBLIC_GENERIC_MAIL_API || "";
const presaleTokenApiUrl = import.meta.env.PUBLIC_PRESALE_TOKEN_API_URL || "";
const paypalClientId = import.meta.env.PUBLIC_PAYPAL_CLIENT_ID || "";
const registerUrl = import.meta.env.PUBLIC_REGISTER_URL || "https://posmovi.com/register/";
const paypalScriptId = "posmovi-paypal-sdk";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value: FormDataEntryValue | string | null): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const getWhatsappLinkHtml = (phone: string): string => {
  const sanitizedPhone = phone.replace(/[^+\d\s()-]/g, "").trim();
  const waPhone = sanitizedPhone.replace(/\D/g, "");

  if (!waPhone) {
    return escapeHtml(phone || "No proporcionado");
  }

  return `<a href="https://wa.me/${waPhone}" target="_blank" rel="noopener noreferrer">${escapeHtml(sanitizedPhone)}</a>`;
};

const getCheckoutPlan = (planId: string | null | undefined): CheckoutPlanConfig => {
  if (!planId) return defaultCheckoutPlan;

  const normalizedPlanId = planAliases[planId] ?? planId;
  if (!(normalizedPlanId in planConfigs)) return defaultCheckoutPlan;

  return planConfigs[normalizedPlanId as CheckoutPlanId];
};

const normalizeOffer = (value: string | null): CheckoutOfferId | null =>
  value === "blackfriday" || value === "oferta" || value === "elsalvador_dte" ? value : null;

const normalizePeriod = (value: string | null): BillingPeriod =>
  value === "anual" || value === "annual" ? "anual" : "mensual";

const normalizeDisplayLabel = (value: string | null): string | null => {
  if (!value) return null;
  const cleaned = value.replace(/[<>]/g, "").trim().slice(0, 60);
  return cleaned || null;
};

const getOfferOverride = (offerId: CheckoutOfferId | null, planId: CheckoutPlanId): CheckoutOfferOverride | undefined =>
  offerId ? offerOverrides[offerId]?.[planId] : undefined;

const getPlanPrice = (plan: CheckoutPlanConfig, period: BillingPeriod, offerOverride?: CheckoutOfferOverride): number | undefined => {
  if (offerOverride) {
    return period === "anual" ? offerOverride.annualPrice : offerOverride.monthlyPrice;
  }

  return period === "anual" ? plan.annualPrice : plan.monthlyPrice;
};

const getPlanPriceLabel = (plan: CheckoutPlanConfig, period: BillingPeriod, offerOverride?: CheckoutOfferOverride): string => {
  const price = getPlanPrice(plan, period, offerOverride);
  if (typeof price !== "number") return "Cotizar";

  return `$${price.toFixed(2)} USD`;
};

const getPayPalPlanId = (plan: CheckoutPlanConfig, period: BillingPeriod, offerOverride?: CheckoutOfferOverride): string | undefined => {
  if (offerOverride) {
    return period === "anual" ? offerOverride.annualPayPalPlanId : offerOverride.monthlyPayPalPlanId;
  }

  return period === "anual" ? plan.annualPayPalPlanId : plan.monthlyPayPalPlanId;
};

const getPeriodLabel = (period: BillingPeriod): string => (period === "anual" ? "Anual" : "Mensual");

const getPlanDescription = (
  plan: CheckoutPlanConfig,
  period: BillingPeriod,
  offerOverride?: CheckoutOfferOverride,
  customLabel?: string | null
): string => {
  const baseLabel = customLabel?.trim() || plan.name;
  return `${baseLabel}${offerOverride ? ` ${offerOverride.label}` : ""} - ${getPeriodLabel(period)}`;
};

const checkoutReturnFallbacks: Partial<Record<CheckoutOfferId, string>> = {
  blackfriday: "/blackfriday#black-friday-pricing",
  oferta: "/oferta#oferta2026",
  elsalvador_dte: "/facturacion-electronica-dte-el-salvador#sv-pricing-section"
};

const getSafeReturnPath = (value: string | null, offerId: CheckoutOfferId | null): string => {
  const fallbackPath = checkoutReturnFallbacks[offerId ?? "blackfriday"] ?? "/precios#planes";
  if (!value) return offerId ? fallbackPath : "/precios#planes";

  try {
    const nextUrl = new URL(value, window.location.origin);
    if (nextUrl.origin !== window.location.origin) {
      return offerId ? fallbackPath : "/precios#planes";
    }

    return `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`;
  } catch {
    return offerId ? fallbackPath : "/precios#planes";
  }
};

const getTokenPaymentType = (period: BillingPeriod): string => (period === "anual" ? "1" : "2");

const generatePresaleToken = async ({
  fullName,
  totalPayment,
  period
}: {
  fullName: string;
  totalPayment: number;
  period: BillingPeriod;
}): Promise<string> => {
  if (!presaleTokenApiUrl || !Number.isFinite(totalPayment)) return "";

  const url = new URL(presaleTokenApiUrl);
  url.searchParams.set("user_id", "50");
  url.searchParams.set("due_token", "24");
  url.searchParams.set("presale_name", fullName);
  url.searchParams.set("coin", "2");
  url.searchParams.set("payment_type", getTokenPaymentType(period));
  url.searchParams.set("total_payment", String(totalPayment));
  url.searchParams.set("payment_type_system", "2");

  try {
    const response = await fetch(url.toString(), { method: "GET" });
    if (!response.ok) return "";

    const payload = await response.json();
    return String(payload?.token || "").trim().slice(0, 120);
  } catch {
    return "";
  }
};

const postToApi = async (apiUrl: string, data: Record<string, string>): Promise<void> => {
  if (!apiUrl) return;

  try {
    await fetch(apiUrl, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams(data)
    });
  } catch {}
};

const withTimeout = <T>(promise: Promise<T>, timeoutMs = 18000): Promise<T> =>
  new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("Tiempo de espera agotado.")), timeoutMs);

    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      }
    );
  });

const setFormControlsDisabled = (form: HTMLFormElement, disabled: boolean): void => {
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input, textarea, select").forEach((field) => {
    if (field instanceof HTMLSelectElement) {
      field.disabled = disabled;
      return;
    }

    if (field.name === "_honey" || field.type === "hidden") return;
    field.readOnly = disabled;
  });
};

const loadPayPal = (): Promise<void> =>
  new Promise((resolve, reject) => {
    if (window.paypal) {
      resolve();
      return;
    }

    if (!paypalClientId) {
      reject(new Error("Falta configurar PayPal."));
      return;
    }

    const existingScript = document.getElementById(paypalScriptId) as HTMLScriptElement | null;
    if (existingScript) {
      if (existingScript.dataset.loaded === "true") {
        resolve();
        return;
      }

      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener("error", () => reject(new Error("No se pudo cargar PayPal.")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = paypalScriptId;
    script.src = `https://www.paypal.com/sdk/js?client-id=${paypalClientId}&vault=true&intent=subscription`;
    script.setAttribute("data-sdk-integration-source", "button-factory");
    script.addEventListener(
      "load",
      () => {
        script.dataset.loaded = "true";
        resolve();
      },
      { once: true }
    );
    script.addEventListener("error", () => reject(new Error("No se pudo cargar PayPal.")), { once: true });
    document.head.appendChild(script);
  });

export const initCheckout = (): void => {
  const form = document.querySelector<HTMLFormElement>("[data-checkout-form]");
  if (!form || form.dataset.checkoutBound === "true") return;
  form.dataset.checkoutBound = "true";

  let isSubmittingCheckout = false;
  let hasSentLeadEmail = false;

  const params = new URLSearchParams(window.location.search);
  const activePlan = getCheckoutPlan(params.get("plan"));
  const activeOffer = normalizeOffer(params.get("offer"));
  const activeOfferOverride = getOfferOverride(activeOffer, activePlan.id);
  const activePeriod = normalizePeriod(params.get("periodo") ?? params.get("period"));
  const customPlanLabel = normalizeDisplayLabel(params.get("label"));
  const returnPath = getSafeReturnPath(params.get("returnTo"), activeOffer);
  const activePrice = getPlanPrice(activePlan, activePeriod, activeOfferOverride);
  const activePayPalPlanId = getPayPalPlanId(activePlan, activePeriod, activeOfferOverride);
  const activePlanDescription = getPlanDescription(activePlan, activePeriod, activeOfferOverride, customPlanLabel);
  const priceLabel = getPlanPriceLabel(activePlan, activePeriod, activeOfferOverride);
  const isCustomPlan = typeof activePrice !== "number" || !activePayPalPlanId || activePlan.id === "empresarial";

  trackEvent("begin_checkout", {
    currency: "USD",
    value: activePrice,
    plan_id: activePlan.id,
    plan_name: activePlan.name,
    billing_period: activePeriod,
    items: typeof activePrice === "number"
      ? [
          {
            item_id: activePlan.id,
            item_name: activePlan.name,
            item_category: "subscription",
            price: activePrice,
            quantity: 1
          }
        ]
      : undefined
  });

  const summaryPlanName = document.querySelector<HTMLElement>("[data-summary-plan-name]");
  const summaryPlanMeta = document.querySelector<HTMLElement>("[data-summary-plan-meta]");
  const summarySubtotal = document.querySelector<HTMLElement>("[data-summary-subtotal]");
  const summaryTotal = document.querySelector<HTMLElement>("[data-summary-total]");
  const selectedPlanInput = document.querySelector<HTMLInputElement>("[data-selected-plan]");
  const selectedPeriodInput = document.querySelector<HTMLInputElement>("[data-selected-period]");
  const selectedPriceInput = document.querySelector<HTMLInputElement>("[data-selected-price]");
  const continueButton = document.querySelector<HTMLButtonElement>("[data-checkout-continue]");
  const continueButtonText = continueButton?.querySelector<HTMLElement>("[data-button-text]");
  const continueButtonLoader = continueButton?.querySelector<HTMLElement>("[data-button-loader]");
  const paypalSection = document.querySelector<HTMLElement>("[data-paypal-section]");
  const paypalContainer = document.querySelector<HTMLElement>("[data-paypal-container]");
  const editButton = document.querySelector<HTMLButtonElement>("[data-checkout-edit]");
  const formCard = document.querySelector<HTMLElement>("[data-checkout-form-card]");
  const sinpeButton = document.querySelector<HTMLAnchorElement>("[data-checkout-sinpe]");
  const customPlanNotice = document.querySelector<HTMLElement>("[data-custom-plan-notice]");
  const backLink = document.querySelector<HTMLAnchorElement>("[data-checkout-back-link]");
  const primaryPhoneInput = form.elements.namedItem("primaryPhone") as HTMLInputElement | null;
  const whatsappRequestButton = document.querySelector<HTMLButtonElement>("[data-whatsapp-request]");
  const whatsappVerificationControls = document.querySelector<HTMLElement>("[data-whatsapp-verification-controls]");
  const whatsappVerificationStatus = document.querySelector<HTMLElement>("[data-whatsapp-verification-status]");
  const otpModal = document.querySelector<HTMLElement>("[data-whatsapp-otp-modal]");
  const otpCodeInput = document.querySelector<HTMLInputElement>("[data-whatsapp-otp-code]");
  const otpVerifyButton = document.querySelector<HTMLButtonElement>("[data-whatsapp-otp-verify]");
  const otpResendButton = document.querySelector<HTMLButtonElement>("[data-whatsapp-otp-resend]");
  const otpMessage = document.querySelector<HTMLElement>("[data-whatsapp-otp-message]");
  const otpPhone = document.querySelector<HTMLElement>("[data-whatsapp-otp-phone]");
  const otpCloseButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-whatsapp-otp-close]"));

  if (backLink) {
    backLink.href = returnPath;
  }

  if (summaryPlanName) summaryPlanName.textContent = activePlanDescription;
  if (summaryPlanMeta) summaryPlanMeta.textContent = activePlan.platform;
  if (summarySubtotal) summarySubtotal.textContent = priceLabel;
  if (summaryTotal) summaryTotal.textContent = priceLabel;
  if (selectedPlanInput) selectedPlanInput.value = activePlanDescription;
  if (selectedPeriodInput) selectedPeriodInput.value = activePeriod;
  if (selectedPriceInput) selectedPriceInput.value = priceLabel;

  if (sinpeButton) {
    sinpeButton.href = `https://api.whatsapp.com/send/?phone=${supportWhatsappNumber}&text=${encodeURIComponent(
      `Hola, quiero pagar el ${activePlanDescription} de Posmovi por SINPE o transferencia.`
    )}`;
  }

  if (customPlanNotice) {
    customPlanNotice.classList.toggle("hidden", !isCustomPlan);
  }

  if (isCustomPlan && continueButtonText) {
    continueButtonText.textContent = "Contactar Ventas";
  }

  const phoneInputs = Array.from(document.querySelectorAll<HTMLInputElement>("[data-phone-input]"));
  const phoneInstances = new Map<string, PhoneInputInstance>();
  const loadPhoneUtils = () => import("intl-tel-input/utils");

  phoneInputs.forEach((input) => {
    const instance = intlTelInput(input, {
      initialCountry: "cr",
      separateDialCode: true,
      autoPlaceholder: "off",
      formatOnDisplay: true,
      loadUtils: loadPhoneUtils
    } as Parameters<typeof intlTelInput>[1]);

    phoneInstances.set(input.name, instance);

    input.addEventListener("keydown", (event) => {
      if (
        ["Backspace", "Tab", "Enter", "ArrowLeft", "ArrowRight", "Delete", "Home", "End"].includes(event.key) ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }

      if (!/^[0-9]$/.test(event.key)) {
        event.preventDefault();
      }
    });

    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(0, 16);
      if (input.name === "primaryPhone") {
        invalidateWhatsappVerification();
      }
      validateForm();
    });

    if (input.name === "primaryPhone") {
      input.addEventListener("countrychange", () => {
        invalidateWhatsappVerification();
        validateForm();
      });
    }
  });

  const getFullPhone = (name: string): string => {
    const input = form.elements.namedItem(name) as HTMLInputElement | null;
    const rawValue = input?.value.trim() ?? "";
    if (!rawValue) return "";

    const instance = phoneInstances.get(name);
    if (!instance) return rawValue;

    const fullNumber = instance.getNumber();
    if (fullNumber) return fullNumber;

    const countryData = (instance as typeof instance & { getSelectedCountryData?: () => { dialCode?: string } }).getSelectedCountryData?.();
    return countryData?.dialCode ? `+${countryData.dialCode} ${rawValue}` : rawValue;
  };

  type VerificationPayload = {
    success?: boolean;
    verified?: boolean;
    message?: string;
    attempts_remaining?: number;
    retry_after?: number;
    resend_after?: number;
    expires_in?: number;
    pending?: boolean;
    reused?: boolean;
  };

  const normalizePhone = (value: string): string => value.replace(/\D/g, "");

  const getResponsePayload = async (response: Response): Promise<VerificationPayload> => {
    try {
      return await response.json() as VerificationPayload;
    } catch {
      return { success: false, message: "El servidor no devolvió una respuesta válida." };
    }
  };

  const isDisplayedWhatsappVerificationCurrent = (): boolean => {
    if (!whatsappVerificationStatus) return false;
    const currentPhone = normalizePhone(getFullPhone("primaryPhone"));
    return currentPhone !== ""
      && whatsappVerificationStatus.dataset.verified === "true"
      && whatsappVerificationStatus.dataset.verifiedPhone === currentPhone;
  };

  const setWhatsappVerificationUi = (verified: boolean, message?: string, verifiedPhone = ""): void => {
    if (!whatsappVerificationStatus) return;

    const indicator = whatsappVerificationStatus.querySelector<HTMLElement>("[data-whatsapp-verification-dot]");
    const checkIcon = whatsappVerificationStatus.querySelector<HTMLElement>("[data-whatsapp-verification-check]");
    const statusText = whatsappVerificationStatus.querySelector<HTMLElement>("[data-whatsapp-verification-text]");
    whatsappVerificationStatus.dataset.verified = verified ? "true" : "false";
    whatsappVerificationStatus.dataset.verifiedPhone = verified
      ? normalizePhone(verifiedPhone)
      : "";
    whatsappVerificationStatus.classList.toggle("tone-success", verified);
    whatsappVerificationStatus.classList.toggle("tone-warning", !verified);
    indicator?.classList.toggle("dot-success", verified);
    indicator?.classList.toggle("dot-warning", !verified);
    indicator?.classList.toggle("hidden", verified);
    checkIcon?.classList.toggle("hidden", !verified);
    checkIcon?.classList.toggle("flex", verified);
    primaryPhoneInput?.classList.toggle("field-valid", verified);
    const statusMessage = verified ? message ?? "WhatsApp verificado" : message ?? "";
    whatsappVerificationStatus.classList.toggle("hidden", statusMessage === "");
    whatsappVerificationStatus.classList.toggle("flex", statusMessage !== "");
    if (statusText) statusText.textContent = statusMessage;

    if (whatsappRequestButton) {
      whatsappRequestButton.textContent = verified ? "WhatsApp verificado" : "Verificar WhatsApp";
      whatsappRequestButton.disabled = verified || whatsappRequestButton.dataset.busy === "true";
    }
  };

  const invalidateWhatsappVerification = (message = ""): void => {
    setWhatsappVerificationUi(false, message);
  };

  const checkWhatsappVerification = async (phone = getFullPhone("primaryPhone")): Promise<boolean> => {
    const requestedPhone = normalizePhone(phone);

    if (requestedPhone.length < 5) {
      invalidateWhatsappVerification();
      return false;
    }

    try {
      const response = await fetch("/api/verification-status.php", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, context: "checkout" })
      });
      const data = await getResponsePayload(response);
      const currentPhone = normalizePhone(getFullPhone("primaryPhone"));
      const verified = response.ok
        && data.verified === true
        && currentPhone === requestedPhone;
      setWhatsappVerificationUi(
        verified,
        verified ? "WhatsApp verificado" : undefined,
        requestedPhone
      );
      return verified;
    } catch {
      invalidateWhatsappVerification("No pudimos confirmar tu WhatsApp");
      return false;
    }
  };

  const getFieldError = (field: HTMLInputElement | HTMLTextAreaElement): HTMLElement | null =>
    field.closest("[data-field]")?.querySelector<HTMLElement>("[data-field-error]") ?? null;

  const setFieldState = (field: HTMLInputElement | HTMLTextAreaElement, valid: boolean, message = "Campo obligatorio"): void => {
    const error = getFieldError(field);

    field.classList.toggle("field-error", !valid);

    if (!error) return;
    error.textContent = valid ? "" : message;
    error.classList.toggle("hidden", valid);
  };

  const validateField = (field: HTMLInputElement | HTMLTextAreaElement): boolean => {
    const value = field.value.trim();
    let valid = true;
    let message = "Campo obligatorio";

    if (field.required && !value) {
      valid = false;
    } else if (field.type === "email" && value && !emailRegex.test(value)) {
      valid = false;
      message = "Formato inválido";
    } else if (field.dataset.phoneInput === "primary" && value.replace(/\D/g, "").length < 5) {
      valid = false;
      message = "Mínimo 5 dígitos";
    }

    if (field.dataset.touched === "true") {
      setFieldState(field, valid, message);
    }

    return valid;
  };

  const validateForm = (): boolean => {
    const requiredFields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]"));
    const valid = requiredFields.every(validateField);
    const whatsappVerified = isCustomPlan || isDisplayedWhatsappVerificationCurrent();

    if (whatsappRequestButton && !isCustomPlan) {
      const phoneReady = normalizePhone(getFullPhone("primaryPhone")).length >= 5;
      const requestBusy = whatsappRequestButton.dataset.busy === "true";
      whatsappVerificationControls?.classList.toggle("hidden", !phoneReady);
      whatsappVerificationControls?.classList.toggle("flex", phoneReady);
      whatsappRequestButton.disabled = requestBusy || !phoneReady || whatsappVerified;
    }

    if (continueButton) {
      const disabled = isCustomPlan ? false : !valid || !whatsappVerified;
      continueButton.disabled = disabled;
      continueButton.classList.toggle("opacity-50", disabled);
      continueButton.classList.toggle("cursor-not-allowed", disabled);
    }

    return valid;
  };

  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea").forEach((field) => {
    field.addEventListener("input", validateForm);
    field.addEventListener("blur", () => {
      field.dataset.touched = "true";
      validateField(field);
      validateForm();
    });
  });

  let otpModalPreviousFocus: HTMLElement | null = null;
  let otpResendTimer: number | undefined;
  let otpRequestedPhone = "";

  const setOtpMessage = (message: string, tone: "neutral" | "error" | "success" = "neutral"): void => {
    if (!otpMessage) return;
    otpMessage.textContent = message;
    otpMessage.classList.toggle("tone-danger", tone === "error");
    otpMessage.classList.toggle("tone-success", tone === "success");
    otpMessage.classList.toggle("tone-muted", tone === "neutral");
  };

  const startOtpResendCooldown = (seconds = 30): void => {
    if (!otpResendButton) return;
    if (otpResendTimer !== undefined) window.clearInterval(otpResendTimer);

    if (seconds <= 0) {
      otpResendTimer = undefined;
      otpResendButton.dataset.cooldown = "false";
      otpResendButton.disabled = false;
      otpResendButton.textContent = "Reenviar código";
      return;
    }

    let remaining = Math.max(1, Math.ceil(seconds));
    otpResendButton.dataset.cooldown = "true";
    otpResendButton.disabled = true;
    otpResendButton.textContent = `Reenviar en ${remaining} s`;

    otpResendTimer = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        window.clearInterval(otpResendTimer);
        otpResendTimer = undefined;
        otpResendButton.dataset.cooldown = "false";
        otpResendButton.disabled = false;
        otpResendButton.textContent = "Reenviar código";
        return;
      }
      otpResendButton.textContent = `Reenviar en ${remaining} s`;
    }, 1000);
  };

  const openOtpModal = (phone: string): void => {
    if (!otpModal || !otpCodeInput) return;
    otpRequestedPhone = normalizePhone(phone);
    otpModalPreviousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    otpModal.classList.remove("hidden");
    otpModal.classList.add("flex");
    if (otpPhone) {
      otpPhone.textContent = phone;
    }
    otpCodeInput.value = "";
    setOtpMessage("Revisa tu WhatsApp e ingresa el código recibido.");
    window.requestAnimationFrame(() => otpCodeInput.focus());
  };

  const closeOtpModal = (): void => {
    if (!otpModal) return;
    otpModal.classList.add("hidden");
    otpModal.classList.remove("flex");
    otpModalPreviousFocus?.focus();
    otpModalPreviousFocus = null;
  };

  const setWhatsappRequestBusy = (busy: boolean): void => {
    if (!whatsappRequestButton) return;
    whatsappRequestButton.dataset.busy = busy ? "true" : "false";
    const verified = isDisplayedWhatsappVerificationCurrent();
    const hasPendingCode = otpRequestedPhone !== ""
      && otpRequestedPhone === normalizePhone(getFullPhone("primaryPhone"));
    whatsappRequestButton.disabled = busy || verified;
    whatsappRequestButton.textContent = busy
      ? "Enviando código..."
      : verified
        ? "WhatsApp verificado"
        : hasPendingCode
          ? "Ingresar código"
          : "Verificar WhatsApp";
  };

  const requestWhatsappCode = async (): Promise<void> => {
    if (!primaryPhoneInput || !whatsappRequestButton) return;
    primaryPhoneInput.dataset.touched = "true";

    if (!validateField(primaryPhoneInput)) {
      validateForm();
      primaryPhoneInput.focus();
      return;
    }

    const phone = getFullPhone("primaryPhone");
    setWhatsappRequestBusy(true);
    invalidateWhatsappVerification("Comprobando tu WhatsApp...");

    if (await checkWhatsappVerification(phone)) {
      setWhatsappRequestBusy(false);
      validateForm();
      return;
    }

    invalidateWhatsappVerification("Enviando código por WhatsApp...");

    try {
      const response = await fetch("/api/request-code.php", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, context: "checkout" })
      });
      const data = await getResponsePayload(response);

      if (!response.ok || data.success !== true) {
        throw new Error(data.message ?? "No se pudo enviar el código.");
      }

      if (normalizePhone(getFullPhone("primaryPhone")) !== normalizePhone(phone)) {
        invalidateWhatsappVerification("El número cambió. Verifica el número actual para solicitar otro código.");
        return;
      }

      invalidateWhatsappVerification(
        data.reused === true
          ? "Ingresa el código que ya enviamos a tu WhatsApp."
          : "Código enviado. Completa la verificación."
      );
      openOtpModal(phone);
      startOtpResendCooldown(data.resend_after ?? 30);
    } catch (error) {
      invalidateWhatsappVerification(error instanceof Error ? error.message : "No se pudo enviar el código.");
    } finally {
      setWhatsappRequestBusy(false);
      validateForm();
    }
  };

  const verifyWhatsappCode = async (): Promise<void> => {
    if (!otpCodeInput || !otpVerifyButton) return;
    const code = otpCodeInput.value.replace(/\D/g, "");
    const phone = getFullPhone("primaryPhone");
    const currentPhone = normalizePhone(phone);

    if (!currentPhone || currentPhone !== otpRequestedPhone) {
      invalidateWhatsappVerification();
      setOtpMessage("El número de WhatsApp cambió. Solicita un código nuevo para el número actual.", "error");
      validateForm();
      return;
    }

    if (code.length !== 6) {
      setOtpMessage("Ingresa los seis dígitos del código.", "error");
      otpCodeInput.focus();
      return;
    }

    otpVerifyButton.disabled = true;
    otpVerifyButton.textContent = "Validando...";
    setOtpMessage("Comprobando el código con el servidor...");

    try {
      const response = await fetch("/api/verify-code.php", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code, context: "checkout" })
      });
      const data = await getResponsePayload(response);

      if (!response.ok || data.verified !== true) {
        const remaining = typeof data.attempts_remaining === "number"
          ? ` Intentos restantes: ${data.attempts_remaining}.`
          : "";
        setOtpMessage(`${data.message ?? "No pudimos validar el código."}${remaining}`, "error");
        return;
      }

      const serverConfirmed = await checkWhatsappVerification(phone);
      if (!serverConfirmed) {
        setOtpMessage("El código fue aceptado, pero no pudimos confirmar la sesión. Intenta nuevamente.", "error");
        return;
      }

      setOtpMessage("WhatsApp verificado correctamente.", "success");
      validateForm();
      closeOtpModal();
    } catch (error) {
      setOtpMessage(error instanceof Error ? error.message : "No se pudo verificar el código.", "error");
    } finally {
      otpVerifyButton.disabled = false;
      otpVerifyButton.textContent = "Validar código";
    }
  };

  const resendWhatsappCode = async (): Promise<void> => {
    if (!otpResendButton || otpResendButton.dataset.cooldown === "true") return;
    const phone = getFullPhone("primaryPhone");
    if (!phone) return;

    otpResendButton.disabled = true;
    otpResendButton.textContent = "Reenviando...";
    setOtpMessage("Enviando un código nuevo por WhatsApp...");

    try {
      const response = await fetch("/api/request-code.php", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, resend: true, context: "checkout" })
      });
      const data = await getResponsePayload(response);

      if (response.status === 429) {
        startOtpResendCooldown(data.retry_after ?? 30);
        setOtpMessage(data.message ?? "Espera antes de solicitar otro código.", "error");
        return;
      }
      if (!response.ok || data.success !== true) {
        throw new Error(data.message ?? "No se pudo reenviar el código.");
      }

      if (otpCodeInput) otpCodeInput.value = "";
      otpRequestedPhone = normalizePhone(phone);
      setOtpMessage("Te enviamos un código nuevo. Revisa tu WhatsApp.", "success");
      startOtpResendCooldown();
      otpCodeInput?.focus();
    } catch (error) {
      setOtpMessage(error instanceof Error ? error.message : "No se pudo reenviar el código.", "error");
      otpResendButton.disabled = false;
      otpResendButton.textContent = "Reenviar código";
    }
  };

  whatsappRequestButton?.addEventListener("click", requestWhatsappCode);
  otpVerifyButton?.addEventListener("click", verifyWhatsappCode);
  otpResendButton?.addEventListener("click", resendWhatsappCode);
  otpCloseButtons.forEach((button) => button.addEventListener("click", closeOtpModal));
  otpCodeInput?.addEventListener("input", () => {
    otpCodeInput.value = otpCodeInput.value.replace(/\D/g, "").slice(0, 6);
    if (otpMessage?.classList.contains("tone-danger")) setOtpMessage("");
  });
  otpCodeInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void verifyWhatsappCode();
    }
  });
  otpModal?.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && otpModal && !otpModal.classList.contains("hidden")) closeOtpModal();
  });

  const buildFormPayload = () => {
    const formData = new FormData(form);

    return {
      businessName: String(formData.get("businessName") ?? "").trim(),
      businessEmail: String(formData.get("businessEmail") ?? "").trim(),
      businessId: String(formData.get("businessId") ?? "").trim(),
      businessAddress: String(formData.get("businessAddress") ?? "").trim(),
      fullName: String(formData.get("fullName") ?? "").trim(),
      contactEmail: String(formData.get("contactEmail") ?? "").trim(),
      primaryPhone: getFullPhone("primaryPhone"),
      secondaryPhone: getFullPhone("secondaryPhone") || "No proporcionado",
      dateSent: new Date().toLocaleString("es-CR"),
      planDescription: activePlanDescription,
      planPrice: priceLabel,
      periodLabel: getPeriodLabel(activePeriod)
    };
  };

  const getLeadClientTemplate = (data: ReturnType<typeof buildFormPayload>): string => `
    <!DOCTYPE html>
    <html>
      <body style="margin:0; padding:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; background-color:#f4f4f5; color:#333;">
        <div style="width:100%; padding:40px 0;">
          <div style="max-width:600px; margin:0 auto; background-color:#ffffff; padding:40px; border-radius:4px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">
            <div style="text-align:center; margin-bottom:30px;">
              <h2 style="color:#111; margin:0; font-size:32px; font-weight:700;">Posmovi</h2>
              <p style="color:#007AFF; margin:8px 0 0 0; font-size:16px;">Estás a un paso de comenzar</p>
            </div>

            <hr style="border:0; border-top:1px solid #f0f0f0; margin:25px 0;">

            <p style="font-size:16px; line-height:1.6; color:#444;">Hola <strong>${escapeHtml(data.fullName)}</strong>,</p>
            <p style="font-size:16px; line-height:1.6; color:#444;">
              Hemos registrado tus datos para continuar con <strong>${escapeHtml(data.planDescription)}</strong> por un valor de <strong>${escapeHtml(data.planPrice)}</strong>.
            </p>
            <p style="font-size:16px; line-height:1.6; color:#444;">
              Mientras completas el pago, puedes ver nuestros videos de ayuda para conocer mejor el software POS, inventario, facturación electrónica, reportes y operación diaria de Posmovi.
            </p>

            <div style="text-align:left; margin:35px 0 20px 0;">
              <a href="${youtubePlaylistUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none; display:inline-block;">
                <img src="${leadImageUrls[0]}" alt="Videos de Posmovi" style="width:100%; max-width:500px; display:block; border-radius:8px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">
              </a>
            </div>

            <div style="background-color:#fbfbfb; padding:25px; border-radius:8px; border:1px solid #f0f0f0;">
              <h3 style="margin-top:0; color:#333; font-size:18px; text-align:left; font-weight:600;">¿Quieres una demostración en vivo?</h3>
              <p style="font-size:15px; line-height:1.6; text-align:left; color:#666; margin-bottom:20px;">
                Si tienes dudas o quieres ver Posmovi en acción antes de comprar, puedes agendar una demo gratuita con nuestro equipo.
              </p>

              <div style="text-align:left; margin-bottom:25px;">
                <a href="${demoWhatsappUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none; display:inline-block;">
                  <img src="${leadImageUrls[1]}" alt="Agendar demo Posmovi" style="width:100%; max-width:500px; display:block; border-radius:8px; box-shadow:0 4px 10px rgba(0,0,0,0.1);">
                </a>
              </div>

              <table width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="left" style="padding-bottom:10px;">
                    <span style="font-size:14px; color:#666;">También puedes:</span>
                  </td>
                </tr>
                <tr>
                  <td align="left">
                    <a href="${zoomMeetingUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none; color:#333; font-weight:600;">
                      <span style="color:#2D8CFF; font-size:20px; margin-right:10px;">&bull;</span> Agendar reunión en Zoom
                    </a>
                  </td>
                </tr>
              </table>
            </div>

            <div style="text-align:center; font-size:13px; color:#888; margin-top:40px; border-top:1px solid #f0f0f0; padding-top:20px;">
              <p style="margin:0 0 5px 0;">Posmovi &copy; Todos los derechos reservados.</p>
              <p style="margin:0;">
                <a href="mailto:soporte@posmovi.com" target="_blank" style="color:#007AFF; text-decoration:none;">soporte@posmovi.com</a>
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  const sendLeadEmails = async (): Promise<void> => {
    const data = buildFormPayload();

    await Promise.allSettled([
      postToApi(mailApi, {
        business_name: `[Posmovi] ${data.businessName}`,
        email_subject: `Intento de compra - ${data.businessName}`,
        html_template: `
          <html lang="es">
            <body style="font-family:Arial,sans-serif;color:#1f2937;line-height:1.6;">
              <h2 style="color:#0ea5e9;">Intento de compra registrado en Posmovi</h2>
              <p>Un cliente completó sus datos para continuar con el pago.</p>
              <hr>
              <p><strong>Plan:</strong> ${escapeHtml(data.planDescription)}</p>
              <p><strong>Monto:</strong> ${escapeHtml(data.planPrice)}</p>
              <p><strong>Negocio:</strong> ${escapeHtml(data.businessName)}</p>
              <p><strong>Correo empresarial:</strong> ${escapeHtml(data.businessEmail)}</p>
              <p><strong>Identificación:</strong> ${escapeHtml(data.businessId)}</p>
              <p><strong>Dirección:</strong> ${escapeHtml(data.businessAddress)}</p>
              <p><strong>Contacto:</strong> ${escapeHtml(data.fullName)}</p>
              <p><strong>Correo del contacto:</strong> ${escapeHtml(data.contactEmail)}</p>
              <p><strong>WhatsApp:</strong> ${getWhatsappLinkHtml(data.primaryPhone)}</p>
              <p><strong>Teléfono adicional:</strong> ${getWhatsappLinkHtml(data.secondaryPhone)}</p>
              <p><strong>Fecha:</strong> ${escapeHtml(data.dateSent)}</p>
            </body>
          </html>
        `
      }),
      postToApi(genericMailApi, {
        name: data.fullName,
        email: data.contactEmail,
        phone: data.primaryPhone,
        subject: "Información sobre tu interés en Posmovi",
        html_template: getLeadClientTemplate(data)
      })
    ]);
  };

  const sendSuccessEmails = async (subscriptionId: string): Promise<void> => {
    const data = buildFormPayload();
    const generatedToken =
      (typeof activePrice === "number"
        ? await generatePresaleToken({
            fullName: data.fullName,
            totalPayment: activePrice,
            period: activePeriod
          })
        : "") || "";

    await Promise.allSettled([
      postToApi(mailApi, {
        business_name: `[PAGO Posmovi] ${data.businessName}`,
        contact_email: data.contactEmail,
        email_subject: `Pago completado - ${data.businessName}`,
        html_template: `
          <html lang="es">
            <body style="font-family:Arial,sans-serif;color:#1f2937;line-height:1.6;">
              <h2 style="color:#16a34a;">Pago completado en Posmovi</h2>
              <p>Se confirmó el pago de una suscripción.</p>
              <hr>
              <p><strong>Plan:</strong> ${escapeHtml(data.planDescription)}</p>
              <p><strong>Monto:</strong> ${escapeHtml(data.planPrice)}</p>
              <p><strong>Suscripción PayPal:</strong> ${escapeHtml(subscriptionId)}</p>
              <p><strong>Token generado:</strong> ${generatedToken ? escapeHtml(generatedToken) : "No disponible"}</p>
              <p><strong>Negocio:</strong> ${escapeHtml(data.businessName)}</p>
              <p><strong>Contacto:</strong> ${escapeHtml(data.fullName)}</p>
              <p><strong>Correo:</strong> ${escapeHtml(data.contactEmail)}</p>
              <p><strong>WhatsApp:</strong> ${getWhatsappLinkHtml(data.primaryPhone)}</p>
            </body>
          </html>
        `
      }),
      postToApi(genericMailApi, {
        name: data.fullName,
        email: data.contactEmail,
        phone: data.primaryPhone,
        subject: "Recibo de su Orden - Posmovi",
        html_template: `
          <!DOCTYPE html>
          <html>
            <body style="margin:0; padding:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; background-color:#f4f4f5; color:#333;">
              <div style="width:100%; padding:40px 0;">
                <div style="max-width:600px; margin:0 auto; background-color:#ffffff; padding:40px; border-radius:4px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">
                  <div style="text-align:center; margin-bottom:30px;">
                    <h2 style="color:#111; margin:0; font-size:24px;">POSMOVI</h2>
                    <p style="color:#666; margin:5px 0 0 0;">Recibo de su Orden</p>
                  </div>
                  <hr style="border:0; border-top:1px solid #eaeaea; margin:20px 0;">

                  <p style="font-size:16px; line-height:1.6; margin-bottom:20px;">
                    Hola <strong>${escapeHtml(data.fullName)}</strong>,
                  </p>

                  <p style="font-size:16px; line-height:1.6; margin-bottom:20px;">
                    Hemos recibido correctamente tu pago. Gracias por confiar en <strong>POSMOVI</strong>.
                  </p>

                  <p style="font-size:16px; line-height:1.6; margin-bottom:20px;">
                    Estás a un paso de tener tu cuenta lista para gestionar ventas, inventario y facturación desde una sola plataforma.
                  </p>
                  ${
                    generatedToken
                      ? `
                        <p style="font-size:16px; line-height:1.6; margin-bottom:10px;">
                          Utiliza el siguiente <strong>Token de Activación</strong> para registrar tu licencia:
                        </p>

                        <div style="background-color:#f9fafb; border:1px solid #e5e7eb; border-radius:8px; padding:25px; text-align:center; margin-bottom:30px;">
                          <span style="display:block; font-size:12px; color:#6b7280; text-transform:uppercase; letter-spacing:1px; margin-bottom:8px; font-weight:600;">Token de Licencia</span>
                          <span style="display:block; font-size:24px; color:#111827; font-weight:700; letter-spacing:2px; font-family:monospace;">${escapeHtml(generatedToken)}</span>
                        </div>
                      `
                      : ""
                  }
                  <p style="font-size:16px; line-height:1.6; margin-bottom:10px;">
                    El siguiente paso es completar el registro de tu licencia:
                  </p>
                  <p style="font-size:16px; line-height:1.6; margin-bottom:30px;">
                    <a href="${registerUrl}" target="_blank" rel="noopener noreferrer" style="color:#007AFF; font-weight:bold; text-decoration:none; font-size:18px;">
                      Registrar mi Licencia &raquo;
                    </a>
                  </p>

                  <p style="font-size:16px; line-height:1.6; margin-bottom:10px;">
                    <strong>Para agendar tu capacitación, elige la opción que prefieras:</strong>
                  </p>

                  <ul style="font-size:16px; line-height:1.6; margin-bottom:30px; padding-left:20px; color:#444;">
                    <li style="margin-bottom:10px;">
                      Contáctanos por WhatsApp:
                      <a href="${demoWhatsappUrl}" target="_blank" rel="noopener noreferrer" style="color:#007AFF; text-decoration:none; font-weight:600;">${whatsappNumber}</a>
                    </li>
                    <li>
                      O agenda directamente en este enlace:<br>
                      <a href="${zoomMeetingUrl}" target="_blank" rel="noopener noreferrer" style="color:#007AFF; font-weight:600; text-decoration:underline;">${zoomMeetingUrl}</a>
                    </li>
                  </ul>
                  <div style="margin-bottom:30px;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                      <thead>
                        <tr>
                          <th align="left" style="border-bottom:2px solid #eee; padding-bottom:10px; color:#111;">Producto</th>
                          <th align="right" style="border-bottom:2px solid #eee; padding-bottom:10px; color:#111;">Monto</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style="padding:15px 0; border-bottom:1px solid #eee; color:#333;">
                            <strong style="font-size:15px;">${escapeHtml(data.planDescription)}</strong><br>
                            <span style="font-size:13px; color:#777;">ID Suscripción: ${escapeHtml(subscriptionId)}</span>
                          </td>
                          <td align="right" style="padding:15px 0; border-bottom:1px solid #eee; font-size:15px; color:#333;">
                            ${escapeHtml(data.planPrice)}
                          </td>
                        </tr>
                        <tr>
                          <td style="padding:15px 0; font-weight:bold; color:#111; font-size:16px;">Total pagado</td>
                          <td align="right" style="padding:15px 0; font-weight:bold; color:#111; font-size:16px;">${escapeHtml(data.planPrice)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div style="text-align:center; margin:30px 0;">
                    <a href="${zoomMeetingUrl}" target="_blank" rel="noopener noreferrer">
                      <img src="https://posmovi.com/CORREO-POST-COMPRA-POSMOVI.jpg" alt="Agendar capacitación POSMOVI" style="width:100%; max-width:600px; height:auto; display:block; margin:0 auto; border-radius:4px; border:0;">
                    </a>
                  </div>
                  <hr style="border:0; border-top:1px solid #eaeaea; margin:30px 0;">

                  <div style="text-align:center; font-size:14px; color:#666; line-height:1.8;">
                    <p style="margin:0;">
                      ¿Preguntas? Envíenos un mensaje por
                      <a href="${demoWhatsappUrl}" target="_blank" rel="noopener noreferrer" style="color:#007AFF; text-decoration:none;">${whatsappNumber}</a> |
                      <a href="${supportWhatsappUrl}" target="_blank" rel="noopener noreferrer" style="color:#007AFF; text-decoration:none;">${supportWhatsappNumber}</a>
                    </p>
                    <p style="margin:5px 0 0 0;">
                      Envíenos un email a <a href="mailto:soporte@posmovi.com" target="_blank" style="color:#007AFF; text-decoration:none;">soporte@posmovi.com</a>
                    </p>
                  </div>
                </div>
                <div style="text-align:center; padding-top:20px; font-size:12px; color:#999;">
                  &copy; POSMOVI
                </div>
              </div>
            </body>
          </html>
        `
      })
    ]);
  };

  continueButton?.addEventListener("click", async (event) => {
    event.preventDefault();

    if (isSubmittingCheckout) return;

    if (isCustomPlan) {
      trackEvent("click_contact_sales", {
        location: "checkout",
        plan_id: activePlan.id,
        plan_name: activePlan.name,
        billing_period: activePeriod
      });
      window.open(activePlan.whatsappUrl ?? enterpriseWhatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const honeyInput = form.querySelector<HTMLInputElement>('input[name="_honey"]');
    if (honeyInput?.value) return;

    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]").forEach((field) => {
      field.dataset.touched = "true";
      validateField(field);
    });

    if (!validateForm() || !activePayPalPlanId || typeof activePrice !== "number") return;
    isSubmittingCheckout = true;

    continueButton.disabled = true;
    continueButtonText?.classList.add("hidden");
    continueButtonLoader?.classList.remove("hidden");

    const whatsappVerified = await checkWhatsappVerification(getFullPhone("primaryPhone"));
    if (!whatsappVerified) {
      isSubmittingCheckout = false;
      continueButtonText?.classList.remove("hidden");
      continueButtonLoader?.classList.add("hidden");
      invalidateWhatsappVerification("Verifica tu WhatsApp antes de continuar");
      validateForm();
      whatsappRequestButton?.focus();
      return;
    }

    trackEvent("click_checkout_continue", {
      currency: "USD",
      value: activePrice,
      plan_id: activePlan.id,
      plan_name: activePlan.name,
      billing_period: activePeriod
    });

    trackEvent("add_payment_info", {
      currency: "USD",
      value: activePrice,
      plan_id: activePlan.id,
      plan_name: activePlan.name,
      billing_period: activePeriod,
      payment_type: "paypal_subscription",
      items: [
        {
          item_id: activePlan.id,
          item_name: activePlan.name,
          item_category: "subscription",
          price: activePrice,
          quantity: 1
        }
      ]
    });

    if (!hasSentLeadEmail) {
      await sendLeadEmails();
      hasSentLeadEmail = true;
    }

    setFormControlsDisabled(form, true);
    if (whatsappRequestButton) whatsappRequestButton.disabled = true;
    if (formCard) formCard.classList.add("opacity-50");
    paypalSection?.classList.remove("hidden");
    editButton?.classList.remove("hidden");

    const paypalAlreadyRendered = paypalContainer?.dataset.paypalRendered === "true"
      && paypalContainer.childElementCount > 0;

    if (paypalContainer?.dataset.paypalRendered === "true" && !paypalAlreadyRendered) {
      delete paypalContainer.dataset.paypalRendered;
    }

    if (paypalContainer && !paypalAlreadyRendered) {
      paypalContainer.innerHTML =
        '<div class="flex items-center justify-center py-5 text-sm font-bold text-cyan-300"><span class="mr-3 h-7 w-7 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent"></span>Cargando pago...</div>';
    }

    try {
      await withTimeout(loadPayPal());

      if (!paypalContainer || !window.paypal) {
        throw new Error("PayPal no está disponible.");
      }

      if (paypalAlreadyRendered) {
        isSubmittingCheckout = false;
        continueButton.classList.add("hidden");
        continueButtonText?.classList.remove("hidden");
        continueButtonLoader?.classList.add("hidden");
        return;
      }

      paypalContainer.innerHTML = "";
      paypalContainer.dataset.paypalRendered = "true";

      await withTimeout(
        window.paypal
          .Buttons({
            style: { shape: "pill", color: "blue", layout: "vertical", label: "paypal" },
            createSubscription: async (_data, actions) => {
              const verified = await checkWhatsappVerification(getFullPhone("primaryPhone"));
              if (!verified) {
                invalidateWhatsappVerification("Tu verificación venció. Verifica nuevamente tu WhatsApp.");
                throw new Error("WhatsApp no verificado");
              }

              return actions.subscription.create({ plan_id: activePayPalPlanId });
            },
            onApprove: async (data) => {
              const subscriptionId = data.subscriptionID ?? "Sin ID";

              if (paypalContainer) {
                paypalContainer.innerHTML =
                  '<div class="flex items-center justify-center py-5 text-sm font-bold text-emerald-300"><span class="mr-3 h-7 w-7 animate-spin rounded-full border-4 border-emerald-400 border-t-transparent"></span>Confirmando pago...</div>';
              }

              trackEvent("purchase", {
                transaction_id: subscriptionId,
                currency: "USD",
                value: activePrice,
                plan_id: activePlan.id,
                plan_name: activePlan.name,
                billing_period: activePeriod,
                payment_type: "paypal_subscription",
                items: [
                  {
                    item_id: activePlan.id,
                    item_name: activePlan.name,
                    item_category: "subscription",
                    price: activePrice,
                    quantity: 1
                  }
                ]
              });

              trackMetaPixelEvent("Purchase", {
                value: activePrice,
                currency: "USD",
                content_name: activePlan.name,
                content_ids: activePlan.id,
                content_type: "product"
              });

              await sendSuccessEmails(subscriptionId);
              window.location.href = registerUrl;
            },
            onError: () => {
              if (paypalContainer) {
                paypalContainer.innerHTML =
                  '<p class="rounded-xl border border-red-500/25 bg-red-500/10 p-4 text-center text-sm font-bold text-red-300">Ocurrió un error con PayPal. Intentá de nuevo.</p>';
                delete paypalContainer.dataset.paypalRendered;
              }

              isSubmittingCheckout = false;
              continueButton.classList.remove("hidden");
              continueButton.disabled = false;
              continueButtonText?.classList.remove("hidden");
              continueButtonLoader?.classList.add("hidden");
              setFormControlsDisabled(form, false);
              if (formCard) formCard.classList.remove("opacity-50");
              validateForm();
            }
          })
          .render("[data-paypal-container]")
      );

      isSubmittingCheckout = false;
      continueButton.classList.add("hidden");
      continueButtonText?.classList.remove("hidden");
      continueButtonLoader?.classList.add("hidden");
    } catch {
      isSubmittingCheckout = false;

      if (paypalContainer) {
        paypalContainer.innerHTML =
          '<p class="rounded-xl border border-red-500/25 bg-red-500/10 p-4 text-center text-sm font-bold text-red-300">No se pudo cargar PayPal. Intentá de nuevo o usá SINPE / transferencia.</p>';
        delete paypalContainer.dataset.paypalRendered;
      }

      continueButton.classList.remove("hidden");
      continueButton.disabled = false;
      continueButtonText?.classList.remove("hidden");
      continueButtonLoader?.classList.add("hidden");
      setFormControlsDisabled(form, false);
      if (formCard) formCard.classList.remove("opacity-50");
      validateForm();
    }
  });

  editButton?.addEventListener("click", () => {
    isSubmittingCheckout = false;
    setFormControlsDisabled(form, false);
    formCard?.classList.remove("opacity-50");
    paypalSection?.classList.add("hidden");
    editButton.classList.add("hidden");

    if (continueButton) {
      continueButton.classList.remove("hidden");
      continueButton.disabled = false;
      continueButtonText?.classList.remove("hidden");
      continueButtonLoader?.classList.add("hidden");
      validateForm();
    }
  });

  validateForm();
};

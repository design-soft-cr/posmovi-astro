export type RegionSlug = "pa" | "mx" | "co" | "pe" | "ve" | "sv" | "ar";

/** Todo lo propio de un país. Lo que comparten las portadas vive en shared.ts. */
export type RegionHome = {
  slug: RegionSlug;
  country: string;
  /** Sigla de la autoridad tributaria. */
  authority: string;
  reviewedDate: string;
  meta: { title: string; description: string; keywords: string; ogImageAlt: string };
  hero: {
    h1: string;
  };
  definition: { opening: string; closing: string };
  intros: {
    pointOfSale: string;
    inventory: string;
    onlineStore: string;
    crm: string;
    accounting: string;
    hr: string;
    attendance: string;
    apps: string;
    warehouses: string;
    sales: string;
    routing: string;
    reports: string;
    dashboard: string;
    dashboardText?: string;
  };
  terms: {
    vocabulary: readonly (readonly [string, string])[];
    payroll: string;
    warehouses: { heading: string; name: string };
    attendanceHeading: string;
    cashClose: string;
    laborReview: string;
  };
  faqDescription: string;
  faq: { question: string; answer: string }[];
};

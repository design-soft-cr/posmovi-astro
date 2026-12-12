import type { SectionAdapt } from "../../utils/regionalCopy";
import type { RegionHome } from "./types";

// Enlace sin país: la App Store abre la tienda de quien visita.
export const appStoreUrl = "https://apps.apple.com/app/id1348795307";

// Mensaje precargado de WhatsApp para cada país.
export const whatsappMessage = (region: RegionHome) =>
  `Hola, escribo desde ${region.country}. Vengo del sitio web de Posmovi y necesito información sobre su software.`;

export const regionSections = (region: RegionHome) => {
  const { country, authority, terms } = region;
  const vocabulary = terms.vocabulary;
  const base: SectionAdapt = { vocabulary };
  const cashCloseLower = terms.cashClose.toLowerCase();

  return {
    base,
    pointOfSale: { vocabulary, appStoreUrl } satisfies SectionAdapt,
    hr: {
      vocabulary,
      slides: {
        1: { text: `Organiza salarios, horas extras, deducciones y comisiones. Valida con tu contador los parámetros de ${terms.payroll} que correspondan en ${country}.` },
        4: {
          badge: "Liquidaciones",
          title: "Ordena el cálculo de",
          titleAccent: "liquidaciones",
          text: `${terms.laborReview} Revisa los conceptos y fórmulas con un especialista laboral antes de pagar.`
        }
      }
    } satisfies SectionAdapt,
    warehouses: {
      vocabulary,
      heading: ["Software de ", terms.warehouses.heading],
      name: terms.warehouses.name
    } satisfies SectionAdapt,
    attendance: { vocabulary, heading: ["Software de ", terms.attendanceHeading] } satisfies SectionAdapt,
    apps: { vocabulary, appStoreUrl } satisfies SectionAdapt,
    sales: {
      vocabulary,
      appStoreUrl,
      slides: {
        0: { text: ["ve", "sv", "ar"].includes(region.slug)
          ? `Organiza los datos de venta y consulta con el equipo la disponibilidad de facturación electrónica para ${country} y los requisitos de ${authority}.`
          : `Genera facturas y comprobantes electrónicos ante ${authority} a partir de los datos de la venta, sin digitarlos dos veces.` },
        4: { badge: terms.cashClose, alt: `Módulo de ${cashCloseLower} y control de turnos en Posmovi` }
      }
    } satisfies SectionAdapt,
    reports: base
  };
};

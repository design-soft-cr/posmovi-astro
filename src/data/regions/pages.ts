import type { RegionHome } from "./types";

export const regionalPageCopy = (region: RegionHome) => ({
  pos: {
    title: `Sistema POS y Punto de Venta para Negocios en ${region.country}`,
    description: `Sistema POS para negocios en ${region.country} con ventas, factura electrónica, inventario, caja y reportes.`,
    keywords: `sistema POS ${region.country}, punto de venta ${region.country}, ventas, inventario, caja`
  },
  inventory: {
    title: `Software de Control de Inventario para Negocios en ${region.country}`,
    description: `Control de inventario en ${region.country} para administrar existencias, costos y ventas desde una sola plataforma.`,
    keywords: `inventario ${region.country}, control de stock, sistema de inventario, ventas`
  },
  christmas: {
    title: `Navidad Posmovi en ${region.country}`,
    description: `Promoción de Navidad en ${region.country} para negocios que buscan software POS, factura electrónica, inventario y reportes.`,
    keywords: `Navidad Posmovi ${region.country}, promoción navideña, sistema POS, inventario`
  }
});

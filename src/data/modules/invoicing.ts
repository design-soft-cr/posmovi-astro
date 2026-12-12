import type { ImageMetadata } from "astro";
import cierreAppImg from "@images/FacturacionElectronica/CierreCajaApp.png";
import cierreTabletImg from "@images/FacturacionElectronica/CierreCajaTablet.png";
import cierreWebImg from "@images/FacturacionElectronica/CierreCajaWeb-scaled.webp";
import facturaWebImg from "@images/FacturacionElectronica/FacturacionElectronica-Posmovi-web.webp";
import facturaTabletImg from "@images/FacturacionElectronica/FacturacionElectronica-Tablet.png";
import facturaTelefonoImg from "@images/FacturacionElectronica/FacturacionElectronica-Telefono.png";
import facturaVideo from "@videos/Facturacion-Posmovi-1.mp4";

export type InvoiceSlide = {
  alt: string;
  badge: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  text: string;
  homeTitle?: string;
  homeText?: string;
  position: string;
} & (
  | { type: "image"; image: ImageMetadata }
  | { type: "video"; video: string }
);

export const invoiceSlides: InvoiceSlide[] = [
  {
    type: "image",
    image: facturaWebImg,
    alt: "Panel web de facturación electrónica Posmovi para computadoras y laptops",
    badge: "Comprobantes electrónicos",
    eyebrow: "Emisión de Comprobantes",
    title: "Facturación",
    titleAccent: "Electrónica",
    text: "Genera facturas, tiquetes electrónicos y notas de crédito de forma intuitiva, con la configuración fiscal propia de cada país.",
    position: "object-top"
  },
  {
    type: "image",
    image: facturaTabletImg,
    alt: "Interfaz táctil de Posmovi para facturación electrónica rápida",
    badge: "Venta táctil",
    eyebrow: "Punto de Venta Ágil",
    title: "Cobra de forma",
    titleAccent: "rápida y dinámica",
    text: "Aprovecha pantallas táctiles para un flujo de caja más fluido, seleccionando productos visualmente y emitiendo comprobantes al instante.",
    homeTitle: "Punto de venta táctil",
    homeText: "Selecciona productos en pantallas táctiles y emite comprobantes para agilizar el flujo de caja.",
    position: "object-top"
  },
  {
    type: "image",
    image: facturaTelefonoImg,
    alt: "App móvil Posmovi para emitir facturas electrónicas desde teléfono",
    badge: "Facturador móvil",
    eyebrow: "Facturación en Movimiento",
    title: "Lleva tu facturador",
    titleAccent: "en el bolsillo",
    text: "Emite facturas electrónicas desde tu smartphone. Ideal para ventas en ruta, eventos, entregas a domicilio y ferias comerciales.",
    homeTitle: "Facturación electrónica móvil",
    homeText: "Emite facturas electrónicas desde el celular para ventas en ruta, eventos, entregas y ferias comerciales.",
    position: "object-top"
  },
  {
    type: "video",
    video: facturaVideo,
    alt: "Video del proceso de venta y facturación electrónica en Posmovi",
    badge: "Proceso de Venta",
    eyebrow: "Rapidez Comprobada",
    title: "Completa ventas en",
    titleAccent: "tiempo récord",
    text: "Evita filas largas en tu mostrador. Posmovi procesa transacciones y emite documentos fiscales sin esperas.",
    homeTitle: "Venta y facturación electrónica",
    homeText: "Procesa transacciones y emite documentos fiscales con POSMOVI para reducir las filas en el mostrador.",
    position: "object-center"
  },
  {
    type: "image",
    image: cierreWebImg,
    alt: "Módulo de cierre de caja y control de turnos en Posmovi",
    badge: "Cierre de Caja",
    eyebrow: "Control Diario",
    title: "Control detallado",
    titleAccent: "de turnos",
    text: "Audita cada movimiento, registra pagos en efectivo o tarjeta y asegura que el dinero cuadre al final del día.",
    homeTitle: "Cierre de caja por turno",
    homeText: "Audita movimientos y registra pagos en efectivo o tarjeta para revisar el cierre de caja diario.",
    position: "object-top"
  },
  {
    type: "image",
    image: cierreTabletImg,
    alt: "Cuadre de caja y resumen de transacciones en punto de venta táctil",
    badge: "Cuadre Simplificado",
    eyebrow: "Resumen de Transacciones",
    title: "Finaliza tu jornada",
    titleAccent: "rápidamente",
    text: "Revisa el resumen exacto de transacciones y completa el cierre diario directamente desde tu punto de venta.",
    homeTitle: "Resumen para cierre de caja",
    homeText: "Revisa las transacciones desde el punto de venta para completar el cierre de caja diario.",
    position: "object-top"
  },
  {
    type: "image",
    image: cierreAppImg,
    alt: "Auditoría remota de cierres de caja desde app móvil Posmovi",
    badge: "Auditoría Remota",
    eyebrow: "Monitoreo a Distancia",
    title: "Supervisa tu dinero",
    titleAccent: "desde cualquier lugar",
    text: "Recibe notificaciones instantáneas y revisa resúmenes de caja de todas tus sucursales sin importar dónde estés.",
    homeTitle: "Auditoría remota de caja",
    homeText: "Recibe notificaciones y consulta resúmenes de caja de tus sucursales desde cualquier lugar.",
    position: "object-top"
  }
];

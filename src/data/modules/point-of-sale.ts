import type { ImageMetadata } from "astro";
import posAppImg from "@images/SoftwarePuntoVenta/SistemaPos-App.png";
import posTabletImg from "@images/SoftwarePuntoVenta/SistemaPos-Tablet.png";
import posWebImg from "@images/SoftwarePuntoVenta/SistemaPos.png";
import posVideo from "@videos/SoftwarePuntoVenta/Posmovi-Facturacion.mp4";

export type PosSlide = {
  alt: string;
  badge: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  text: string;
  homeTitle?: string;
  homeText?: string;
  position: string;
  showStores?: boolean;
} & (
  | { type: "image"; image: ImageMetadata }
  | { type: "video"; video: string }
);

export const posSlides: PosSlide[] = [
  {
    type: "image",
    image: posAppImg,
    alt: "App móvil Posmovi para vender y facturar desde el teléfono celular",
    badge: "Punto de venta móvil",
    eyebrow: "Aplicación móvil POS",
    title: "Tu negocio",
    titleAccent: "en tu bolsillo",
    text: "Vende desde tu teléfono celular en pasillos, eventos o entregas, con información sincronizada en tiempo real.",
    homeTitle: "Punto de venta móvil",
    homeText: "Vende desde el celular en eventos, entregas o pasillos con información sincronizada en tiempo real.",
    position: "object-center",
    showStores: true
  },
  {
    type: "image",
    image: posTabletImg,
    alt: "Software de punto de venta Posmovi adaptable para tablets",
    badge: "Experiencia táctil",
    eyebrow: "Punto de venta en tablets",
    title: "¿Mostrador",
    titleAccent: "lento y saturado?",
    text: "Ahorra espacio y agiliza la atención con un sistema fluido, moderno y adaptable a pantallas táctiles.",
    homeTitle: "Punto de venta en tablet",
    homeText: "Usa pantallas táctiles para ahorrar espacio en el mostrador y agilizar la atención.",
    position: "object-center",
    showStores: true
  },
  {
    type: "image",
    image: posWebImg,
    alt: "Módulo principal del sistema POS Posmovi para control de ventas y facturación",
    badge: "Módulo de punto de venta",
    eyebrow: "Ventas de mostrador",
    title: "Cobros rápidos y",
    titleAccent: "facturación sin errores",
    text: "Acelera tus ventas y gestiona tu negocio con seguridad, rapidez y respaldo automático en la nube.",
    homeTitle: "Punto de venta y facturación",
    homeText: "Gestiona ventas y facturación desde POSMOVI con respaldo automático de la información en la nube.",
    position: "object-center"
  },
  {
    type: "video",
    video: posVideo,
    alt: "Video del proceso de facturación y venta en Posmovi",
    badge: "Proceso de compra",
    eyebrow: "Facturación en segundos",
    title: "Completa ventas en",
    titleAccent: "tiempo récord",
    text: "Emite comprobantes en segundos, evita filas largas y mantiene tu operación siempre conectada.",
    homeTitle: "Comprobantes de venta",
    homeText: "Emite comprobantes para reducir filas y mantener conectada la operación de tu negocio.",
    position: "object-center"
  }
];

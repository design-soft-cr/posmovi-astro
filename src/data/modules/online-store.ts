import type { ImageMetadata } from "astro";
import tiendaTabletImg from "@images/TiendaLinea/TiendaLinea-WebTablet.png";
import tiendaDesktopImg from "@images/TiendaLinea/TiendaLinea.png";
import tiendaMovilImg from "@images/TiendaLinea/TiendaLineaWebMovil.png";

export type OnlineStoreSlide = { image: ImageMetadata; alt: string; eyebrow: string; text: string; position: string; badge: string; title: string; titleAccent: string; };

export const onlineStoreSlides: OnlineStoreSlide[] = [
  {
    image: tiendaDesktopImg,
    alt: "Software de tienda en línea Posmovi para vender por internet",
    badge: "Tienda en línea",
    eyebrow: "Software de tienda en línea",
    title: "Vende por internet",
    titleAccent: "sin duplicar trabajo",
    text: "Conecta tus productos, precios e inventario para vender en línea desde una operación más ordenada.",
    position: "object-center"
  },
  {
    image: tiendaTabletImg,
    alt: "Tienda en línea Posmovi adaptable para tablet y escritorio",
    badge: "Catálogo digital",
    eyebrow: "Catálogo online",
    title: "Muestra tus productos",
    titleAccent: "con una experiencia clara",
    text: "Presenta categorías, imágenes y detalles para que tus clientes encuentren rápido lo que necesitan.",
    position: "object-center"
  },
  {
    image: tiendaMovilImg,
    alt: "Tienda en línea Posmovi para comprar desde celular",
    badge: "Ventas online",
    eyebrow: "Pedidos desde el celular",
    title: "Recibe pedidos",
    titleAccent: "desde cualquier lugar",
    text: "Facilita compras desde móvil y mantén tu canal digital conectado con tu gestión comercial.",
    position: "object-center"
  }
];

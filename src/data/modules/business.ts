import type { ImageMetadata } from "astro";
import airesImg from "@images/GestionarNegocio/AiresAcondicionados-scaled.avif";
import boutiqueImg from "@images/GestionarNegocio/BoutiquePM.png";
import clinicaImg from "@images/GestionarNegocio/ClinicaPM.png";
import electronicaImg from "@images/GestionarNegocio/Electronica.png";
import tallerAutoImg from "@images/GestionarNegocio/Facturar-App-Tablet.avif";
import farmaciaImg from "@images/GestionarNegocio/Farmacia-scaled.avif";
import ferreteriaImg from "@images/GestionarNegocio/FerreteriaPM.png";
import soporteImg from "@images/GestionarNegocio/IT-PM.png";
import jugueteriaImg from "@images/GestionarNegocio/JugueteriaPM.png";
import libreriaImg from "@images/GestionarNegocio/LibreriaPM.png";
import muebleriaImg from "@images/GestionarNegocio/MuebleriaPM.png";
import odontologiaImg from "@images/GestionarNegocio/OdontologiaPM.png";
import opticaImg from "@images/GestionarNegocio/OpticasPM.png";
import bicicletaImg from "@images/GestionarNegocio/Posmovi-Bicicleta-facturacion.webp";
import saludImg from "@images/GestionarNegocio/SaludPM.png";
import supermercadoImg from "@images/GestionarNegocio/SupermercadoPM.png";
import tallerImg from "@images/GestionarNegocio/TallerMotoPM.png";
import abarrotesImg from "@images/GestionarNegocio/Tienda-Abarrotes-scaled.avif";
import veterinariaImg from "@images/GestionarNegocio/VeterinariaPM.png";
import zapateriaImg from "@images/GestionarNegocio/ZapateriaPM.png";
import barberiaImg from "@images/Barberia/Posmovi-BG-Barberia.webp";

export type BusinessSlide = { image: ImageMetadata; alt: string; eyebrow: string; text: string; position: string; href: string; };

export const businessSlides: BusinessSlide[] = [
  {
    image: barberiaImg,
    alt: "Software POS para barberías con ventas de servicios y productos",
    eyebrow: "Software para barberías",
    href: "/software-pos-barberias/",
    text: "Conecta servicios, productos, inventario y cobros en una sola operación.",
    position: "object-center"
  },
  {
    image: supermercadoImg,
    alt: "Software POS para supermercados con control de productos y ventas",
    eyebrow: "Software para supermercados",
    href: "/sistema-pos-supermercados/",
    text: "Agiliza cajas, controla productos de alta rotación y revisa ventas por sucursal.",
    position: "object-center"
  },
  {
    image: boutiqueImg,
    alt: "Sistema POS para tiendas de ropa y boutiques",
    eyebrow: "Software para tiendas de ropa",
    href: "/sistema-pos-tienda-ropa/",
    text: "Gestiona tallas, colores, inventario y ventas sin perder control.",
    position: "object-center"
  },
  {
    image: ferreteriaImg,
    alt: "Software POS para ferreterías con inventario amplio",
    eyebrow: "Software para ferreterías",
    href: "/software-pos-ferreterias/",
    text: "Controla miles de artículos y encuentra productos sin búsquedas lentas.",
    position: "object-center"
  },
  {
    image: electronicaImg,
    alt: "Sistema POS para tiendas de tecnología y electrónica",
    eyebrow: "Software para tiendas de tecnología",
    href: "/software-pos-tiendas-tecnologia/",
    text: "Ordena equipos, accesorios, ventas y existencias en un mismo flujo.",
    position: "object-center"
  },
  {
    image: libreriaImg,
    alt: "Software POS para librerías y papelerías",
    eyebrow: "Software para librerías",
    href: "/software-pos-librerias/",
    text: "Maneja códigos, categorías, inventario y ventas de forma más clara.",
    position: "object-center"
  },
  {
    image: jugueteriaImg,
    alt: "Sistema POS para jugueterías",
    eyebrow: "Software para jugueterías",
    href: "/software-para-jugueteria/",
    text: "Controla temporadas, productos y ventas para atender con más orden.",
    position: "object-center"
  },
  {
    image: muebleriaImg,
    alt: "Software POS para mueblerías",
    eyebrow: "Software para mueblerías",
    href: "/software-pos-muebleria/",
    text: "Gestiona inventario, ventas y seguimiento comercial sin hojas sueltas.",
    position: "object-center"
  },
  {
    image: abarrotesImg,
    alt: "Sistema POS para tiendas de abarrotes",
    eyebrow: "Software para tiendas de abarrotes",
    href: "/software-pos-tienda-abarrotes/",
    text: "Vende rápido, controla existencias y mantén visible cada movimiento.",
    position: "object-center"
  },
  {
    image: zapateriaImg,
    alt: "Software POS para zapaterías y fabricantes de calzado",
    eyebrow: "Software para zapaterías",
    href: "/software-pos-zapaterias-y-fabricantes/",
    text: "Organiza tallas, modelos, inventario y ventas por categoría.",
    position: "object-center"
  },
  {
    image: farmaciaImg,
    alt: "Software POS para farmacias con inventario y reportes",
    eyebrow: "Software para farmacias",
    href: "/software-pos-farmacias/",
    text: "Administra productos sensibles, existencias y ventas con una operación clara para tu equipo.",
    position: "object-center"
  },
  {
    image: opticaImg,
    alt: "Sistema POS para ópticas",
    eyebrow: "Software para ópticas",
    href: "/software-pos-opticas/",
    text: "Gestiona productos, clientes y ventas con información siempre disponible.",
    position: "object-center"
  },
  {
    image: clinicaImg,
    alt: "Software POS para clínicas",
    eyebrow: "Software para clínicas",
    href: "/software-pos-clinicas/",
    text: "Ordena servicios, ventas y operación diaria desde un sistema central.",
    position: "object-center"
  },
  {
    image: saludImg,
    alt: "Sistema POS para servicios de salud",
    eyebrow: "Software para servicios de salud",
    href: "/software-pos-servicios-salud/",
    text: "Controla procesos, clientes y reportes para operar con más claridad.",
    position: "object-center"
  },
  {
    image: odontologiaImg,
    alt: "Software POS para odontologías",
    eyebrow: "Software para odontologías",
    href: "/software-pos-odontologia/",
    text: "Centraliza servicios, cobros y seguimiento para una atención más ordenada.",
    position: "object-center"
  },
  {
    image: veterinariaImg,
    alt: "Sistema POS para veterinarias",
    eyebrow: "Software para veterinarias",
    href: "/software-pos-veterinarias/",
    text: "Gestiona productos, servicios y clientes desde una misma operación.",
    position: "object-center"
  },
  {
    image: airesImg,
    alt: "Software POS para servicios de aire acondicionado",
    eyebrow: "Software para aire acondicionado",
    href: "/software-pos-aire-acondicionado/",
    text: "Organiza servicios, ventas y seguimiento técnico sin perder información.",
    position: "object-center"
  },
  {
    image: soporteImg,
    alt: "Sistema POS para hardware y soporte informático",
    eyebrow: "Software para soporte TI",
    href: "/software-para-hardware-y-soporte-informatico/",
    text: "Controla ventas, servicios, repuestos y clientes desde un solo panel.",
    position: "object-center"
  },
  {
    image: tallerImg,
    alt: "Sistema POS para talleres de motos",
    eyebrow: "Software para taller de motos",
    href: "/software-taller-motos/",
    text: "Da seguimiento a servicios, ventas y clientes sin perder detalle.",
    position: "object-center"
  },
  {
    image: tallerAutoImg,
    alt: "Software POS para taller automotriz",
    eyebrow: "Software para taller automotriz",
    href: "/software-taller-automotriz/",
    text: "Gestiona trabajos, repuestos y cobros en una operación más simple.",
    position: "object-center"
  },
  {
    image: bicicletaImg,
    alt: "Sistema POS para talleres de bicicletas",
    eyebrow: "Software para taller de bicicletas",
    href: "/software-talleres-bicicletas/",
    text: "Administra servicios, productos y clientes con seguimiento claro.",
    position: "object-center"
  }
];

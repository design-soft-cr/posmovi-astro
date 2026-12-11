import bodegasImg from "@images/Bodega/Bodegas.png";
import historicoImg from "@images/Bodega/HistoricoPedidos.png";
import pedidoAceptadoImg from "@images/Bodega/TranferenciaProducto-PedidoAceptado.png";
import pedidoRealizadoImg from "@images/Bodega/TranferenciaProducto-PedidoRealizado.png";
import solicitudesImg from "@images/Bodega/TranferenciaProducto-SolicitudesRecibidas.png";

export const warehouseSlides = [
  {
    image: pedidoRealizadoImg,
    alt: "Gestión de transferencia de productos y pedidos entre sucursales en Posmovi",
    badge: "Pedidos Realizados",
    eyebrow: "Control de Traslados",
    title: "Transferencia de",
    titleAccent: "productos",
    text: "Gestiona traslados de mercadería. Controla pedidos en espera, en trámite, aprobados y rechazados fácilmente.",
    position: "object-top"
  },
  {
    image: pedidoAceptadoImg,
    alt: "Visualización de pedidos de inventario aceptados de otras bodegas",
    badge: "Pedidos Aceptados",
    eyebrow: "Mercadería Entrante",
    title: "Recepción de",
    titleAccent: "mercadería",
    text: "Revisa los traslados aprobados por otras bodegas que están listos para ingresar a tu inventario físico.",
    position: "object-top"
  },
  {
    image: solicitudesImg,
    alt: "Panel de solicitudes de inventario recibidas de otras tiendas o sucursales",
    badge: "Solicitudes Recibidas",
    eyebrow: "Gestión de Aprobaciones",
    title: "Peticiones de",
    titleAccent: "otras sucursales",
    text: "Revisa las solicitudes de productos enviadas por otras tiendas y aprueba o rechaza los envíos rápidamente.",
    position: "object-top"
  },
  {
    image: historicoImg,
    alt: "Historial completo de pedidos de traslado de mercadería enviados y rechazados",
    badge: "Histórico de Pedidos",
    eyebrow: "Auditoría de Movimientos",
    title: "Registro histórico",
    titleAccent: "detallado",
    text: "Mantén una auditoría completa de envíos exitosos y traslados rechazados entre todos tus locales comerciales.",
    position: "object-top"
  },
  {
    image: bodegasImg,
    alt: "Administración y listado de múltiples bodegas y sucursales en sistema de inventario",
    badge: "Múltiples Ubicaciones",
    eyebrow: "Red de Almacenamiento",
    title: "Gestión central de",
    titleAccent: "bodegas",
    text: "Administra todas las ubicaciones de almacenamiento de tu empresa y controla el inventario de cada una por separado.",
    position: "object-top"
  }
];

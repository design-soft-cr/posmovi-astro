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
    homeTitle: "Transferencia de productos",
    homeText: "Gestiona traslados de mercadería y consulta pedidos en espera, en trámite, aprobados o rechazados.",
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
    homeTitle: "Recepción de mercadería",
    homeText: "Revisa los traslados aprobados por otras bodegas para preparar su ingreso al inventario físico.",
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
    homeTitle: "Solicitudes entre sucursales",
    homeText: "Revisa pedidos de productos de otras tiendas y aprueba o rechaza los envíos entre sucursales.",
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
    homeTitle: "Histórico de traslados",
    homeText: "Consulta envíos exitosos y traslados rechazados entre locales para auditar los movimientos de mercadería.",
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
    homeTitle: "Gestión de bodegas",
    homeText: "Administra las ubicaciones de almacenamiento y controla el inventario de cada bodega por separado.",
    position: "object-top"
  }
];

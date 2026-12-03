// Contenido de la portada para Costa Rica (versión raíz). Las futuras versiones regionales deben
// crear su propio archivo con contenido adaptado, sin reutilizar datos fiscales ni precios de CR.
// Precios y alcance por plan: deben coincidir con PricingPlans.astro y PricingComparison.astro.
export const homeMeta = {
  lang: "es-CR",
  title: "POSMOVI: Software POS y Facturación en Costa Rica",
  description:
    "Software POS en Costa Rica con factura electrónica 4.4, inventario, caja y POS móvil. Planes desde $45 USD al mes. Prueba la demo de POSMOVI.",
  reviewedDate: "2026-12-03"
};

export const homeModuleIntros = {
  pointOfSale:
    "Cobra en mostrador, tablet o celular. Con el POS móvil registras ventas y medios de pago como efectivo, tarjeta o SINPE Móvil, y cada venta actualiza la caja y el inventario.",
  inventory:
    "Cada venta descuenta existencias. Revisa entradas, salidas y movimientos por producto para saber qué reponer antes de quedarte sin mercadería.",
  onlineStore:
    "Publica tus productos y conecta el canal en línea con la operación del local. La tienda en línea es un módulo adicional en los planes Básico, Pro y Premium, y viene incluida en el plan Empresarial.",
  crm:
    "Da seguimiento a clientes y oportunidades desde la primera consulta hasta la venta. Consulta con ventas la disponibilidad del CRM para tu plan.",
  accounting:
    "Lleva catálogo de cuentas, tipos de diario, centros de costo, balanza de comprobación y periodos fiscales. Es un módulo adicional en Básico, Pro y Premium, incluido en el plan Empresarial.",
  hr:
    "Administra expedientes, planillas, vacaciones, aguinaldo, préstamos y liquidaciones de tu equipo. Es un módulo adicional en Básico, Pro y Premium, incluido en el plan Empresarial.",
  attendance:
    "Registra entradas y salidas con reconocimiento facial y revisa tardanzas, ausencias y horas extra para preparar la planilla. El módulo de marcadas viene incluido en el plan Empresarial.",
  apps:
    "Usa POSMOVI desde el navegador o con las apps para iPhone y Android, en el local, en bodega o en ruta.",
  warehouses:
    "Solicita, aprueba y recibe traslados entre bodegas y sucursales, con el historial de cada envío para saber dónde está la mercadería.",
  invoicing:
    "Vende y emite el comprobante en el mismo flujo: facturas, tiquetes y notas electrónicas conectadas con clientes, productos, caja e inventario.",
  invoicingSlide:
    "Genera facturas, tiquetes y notas electrónicas para Costa Rica a partir de los datos de la venta, sin digitarlos dos veces.",
  routing:
    "Organiza direcciones, órdenes y entregas para equipos que venden o atienden fuera del local. El ruteo está disponible desde el plan Premium.",
  reports:
    "Revisa ventas, cierres de caja, cuentas por cobrar, utilidad y rotación de productos. La cantidad de reportes disponibles aumenta según el plan.",
  dashboard:
    "Consulta en un mismo panel las ventas, la rotación de productos y el rendimiento del equipo para decidir con la información de tu negocio, desde la web o el celular."
};

export const homePlans = [
  { name: "Básico", monthly: "$45", annual: "$450", users: "1 usuario", scope: "POS, factura electrónica, cotizaciones, compras, gastos y contactos." },
  { name: "Pro", monthly: "$65", annual: "$650", users: "5 usuarios", scope: "Lo del Básico, más facturación offline en la app, bancos, comisiones y fidelidad de clientes." },
  { name: "Premium", monthly: "$80", annual: "$800", users: "Usuarios ilimitados", scope: "Lo del Pro, más facturación masiva, despacho de bodega, ruteo, membresías y marketing." },
  { name: "Empresarial", monthly: "Cotizar", annual: "Cotizar", users: "A la medida", scope: "Incluye marcadas, Recursos Humanos, contabilidad, tienda en línea y soporte dedicado." }
];

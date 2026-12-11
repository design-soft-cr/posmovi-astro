export type NavbarLink = {
  label: string;
  href: string;
  icon?: string;
};

export type NavbarGroup = {
  title: string;
  links: NavbarLink[];
};

export type NavbarItem =
  | {
      label: string;
      href: string;
      icon?: string;
      type?: "link" | "whatsapp" | "demo";
    }
  | {
      label: string;
      type: "submenu";
      icon: string;
      groups: NavbarGroup[];
      promoTitle: string;
    };

export const navbarItems: NavbarItem[] = [
  { label: "Inicio", href: "/", icon: "home" },
  {
    label: "Módulos",
    type: "submenu",
    icon: "modules",
    promoTitle: "Solución integral POSMOVI",
    groups: [
      {
        title: "Sistemas de Venta",
        links: [
          { label: "Software POS para Negocios", href: "/sistema-pos-para-negocios/", icon: "pos-system" },
          { label: "Software de Facturación Electrónica", href: "/software-facturacion-electronica/", icon: "electronic-invoicing" },
          { label: "Software de Tienda en Línea", href: "/tienda-en-linea/", icon: "online-store" }
        ]
      },
      {
        title: "Gestión Administrativa",
        links: [
          { label: "Software de Control de Inventario", href: "/control-de-inventario/", icon: "inventory" },
          { label: "Módulo Contable", href: "/contabilidad/", icon: "accounting" },
          { label: "Software de Reportes y Utilidades", href: "/reportes-y-utilidades/", icon: "reports" },
          { label: "Software para Recursos Humanos", href: "/rrhh/", icon: "human-resources" },
          { label: "Software de Control de Asistencia", href: "/control-asistencia/", icon: "time-attendance" }
        ]
      }
    ]
  },
  {
    label: "Tipos de Negocio",
    type: "submenu",
    icon: "business-types",
    promoTitle: "Adaptado a tu negocio",
    groups: [
      {
        title: "Venta Minorista",
        links: [
          { label: "Supermercados", href: "/sistema-pos-supermercados/", icon: "business-supermarket" },
          { label: "Tiendas de Ropa", href: "/sistema-pos-tienda-ropa/", icon: "business-clothing" },
          { label: "Ferreterías", href: "/software-pos-ferreterias/", icon: "business-hardware-store" },
          { label: "Tiendas de Tecnología", href: "/software-pos-tiendas-tecnologia/", icon: "business-technology-store" },
          { label: "Librerías", href: "/software-pos-librerias/", icon: "business-bookstore" },
          { label: "Jugueterías", href: "/software-para-jugueteria/", icon: "business-toy-store" },
          { label: "Mueblerías", href: "/software-pos-muebleria/", icon: "business-furniture-store" },
          { label: "Tiendas de Abarrotes", href: "/software-pos-tienda-abarrotes/", icon: "business-grocery-store" },
          { label: "Panaderías", href: "/software-pos-panaderias/", icon: "business-grocery-store" },
          { label: "Zapateros y fabricantes de calzado", href: "/software-pos-zapaterias-y-fabricantes/", icon: "business-footwear" }
        ]
      },
      {
        title: "Salud y Cuidado",
        links: [
          { label: "Farmacias", href: "/software-pos-farmacias/", icon: "business-pharmacy" },
          { label: "Ópticas", href: "/software-pos-opticas/", icon: "business-optical" },
          { label: "Clínicas", href: "/software-pos-clinicas/", icon: "business-clinic" },
          { label: "Servicios de Salud", href: "/software-pos-servicios-salud/", icon: "business-health-services" },
          { label: "Odontologías", href: "/software-pos-odontologia/", icon: "business-dentistry" },
          { label: "Veterinarias", href: "/software-pos-veterinarias/", icon: "business-veterinary" }
        ]
      },
      {
        title: "Servicios",
        links: [
          { label: "Barberías", href: "/software-pos-barberias/", icon: "business-types" },
          { label: "Calefacción, ventilación y aires acond.", href: "/software-pos-aire-acondicionado/", icon: "business-hvac" },
          { label: "Hardware y Soporte TI", href: "/software-para-hardware-y-soporte-informatico/", icon: "business-it-support" },
          { label: "Taller de motos", href: "/software-taller-motos/", icon: "business-motorcycle-workshop" },
          { label: "Taller automotriz", href: "/software-taller-automotriz/", icon: "business-automotive" },
          { label: "Taller de bicicletas", href: "/software-talleres-bicicletas/", icon: "business-bicycle-workshop" }
        ]
      }
    ]
  },
  { label: "Precios", href: "/precios/", icon: "pricing" },
  { label: "Contacto", href: "/contacto/", icon: "contact" },
  {
    label: "Consultas",
    href: "https://wa.me/50670243401?text=Hola%2C%20vengo%20del%20sitio%20web%20de%20Posmovi%20y%20necesito%20información%20sobre%20su%20software.",
    type: "whatsapp"
  },
  { label: "Demo Gratis", href: "https://demo.posmovi.com/", type: "demo" }
];

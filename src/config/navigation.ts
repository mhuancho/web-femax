import { products } from "../data/products";

export interface NavItem {
  label: string;
  href?: string;
  icon?: string;
  description?: string;
  badge?: string;
  external?: boolean;
  footer?: boolean;
}

export interface NavGroup {
  id: string;
  label: string;
  kind?: "access";
  items: NavItem[];
}

const productDescriptions: Record<string, string> = {
  crm: "Clientes, ventas, inventario y facturación",
  apis: "Consultas DNI, RUC y tipo de cambio",
  pse: "Emisión electrónica para empresas",
  yapago: "Validación de pagos y aviso por voz móvil",
};

const accessDescriptions: Record<string, string> = {
  crm: "Portal de gestión empresarial",
  apis: "Portal técnico y consumo de tokens",
  pse: "Acceso no habilitado todavía",
  yapago: "Aplicación móvil · Consultar acceso",
};

const legalDescriptions: Record<string, string> = {
  crm: "Términos vigentes y cuatro anexos",
  apis: "Condiciones, SLA y privacidad",
  pse: "Documentos preliminares en revisión",
  yapago: "Documentos preliminares en revisión",
};

export const navigation: NavGroup[] = [
  {
    id: "productos",
    label: "Productos",
    items: [
      ...products.map((p) => ({
        label: p.name,
        href: p.href,
        icon: p.icon,
        description: productDescriptions[p.id] ?? p.category,
        badge: p.status === "coming-soon" ? "Próximamente" : undefined,
      })),
      {
        label: "Todos los productos",
        href: "/productos",
        footer: true,
      },
    ],
  },
  {
    id: "empresa",
    label: "Empresa",
    items: [
      {
        label: "Nosotros",
        href: "/empresa/nosotros",
        description: "Quiénes somos y qué construimos",
      },
      {
        label: "Misión, visión y valores",
        href: "/empresa/nosotros#proposito",
        description: "Principios que guían nuestro trabajo",
      },
      {
        label: "Seguridad y tecnología",
        href: "/empresa/seguridad",
        description: "Responsabilidades, privacidad y acceso",
      },
      {
        label: "Contacto",
        href: "/contacto",
        description: "Habla con nuestro equipo comercial",
      },
    ],
  },
  {
    id: "recursos",
    label: "Recursos",
    items: [
      {
        label: "Documentación de APIs",
        href: "/recursos/documentacion",
        description: "Guía de acceso al portal técnico",
      },
      {
        label: "Preguntas frecuentes",
        href: "/recursos/preguntas-frecuentes",
        description: "Respuestas sobre productos y planes",
      },
      {
        label: "Centro de ayuda",
        href: "/recursos/ayuda",
        description: "Canales de soporte y horarios",
      },
    ],
  },
  {
    id: "legal",
    label: "Legal",
    items: [
      ...products.map((p) => ({
        label: p.name,
        href: p.legalSection,
        description: legalDescriptions[p.id],
        badge: p.status === "coming-soon" || p.id === "yapago" ? "Preliminar" : undefined,
      })),
      {
        label: "Política de privacidad",
        href: "/legal/privacidad",
        description: "Tratamiento de datos corporativos",
      },
      {
        label: "Libro de Reclamaciones",
        href: "/libro-de-reclamaciones",
        footer: true,
      },
    ],
  },
  {
    id: "acceder",
    label: "Acceder",
    kind: "access",
    items: products.map((product) => ({
      label: product.name,
      icon: product.icon,
      href: product.status === "available" ? (product.accessUrl ?? product.href) : undefined,
      description: accessDescriptions[product.id],
      badge:
        product.status === "coming-soon" ? "Próximamente" : product.id === "yapago" ? "App móvil" : undefined,
      external: Boolean(product.status === "available" && product.accessUrl),
    })),
  },
];

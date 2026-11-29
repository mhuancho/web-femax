import type { Product } from "../types/product";
import { externalLinks } from "../config/external-links";
export const products: Product[] = [
  {
    id: "crm",
    slug: "crm",
    name: "FEMAX CRM",
    icon: "CRM",
    category: "Gestión empresarial",
    status: "available",
    href: "/productos/crm",
    accessUrl: externalLinks.crm,
    legalSection: "/legal/crm",
    summary: "Clientes, equipos y operaciones en un mismo flujo.",
    description:
      "Organiza la gestión comercial y empresarial: desde el primer contacto hasta la venta, el inventario y la facturación electrónica.",
    features: [
      "Clientes, contactos y oportunidades",
      "Seguimiento comercial, actividades y tareas",
      "Usuarios, roles y permisos",
      "Inventario, compras y proveedores",
      "Ventas y punto de venta (POS)",
      "Facturación electrónica y sucursales",
    ],
  },
  {
    id: "apis",
    slug: "apis",
    name: "FEMAX APIs",
    icon: "API",
    category: "Integración de información",
    status: "available",
    href: "/productos/apis",
    accessUrl: externalLinks.apis,
    documentationUrl: "/recursos/documentacion",
    legalSection: "/legal/apis",
    summary: "Integra consultas individuales y masivas en tus sistemas.",
    description:
      "Automatiza consultas de documentos con una sola integración y un modelo de consumo por consultas exitosas.",
    features: [
      "Consultas de DNI y RUC",
      "Consultas individuales y lotes de hasta 100 documentos",
      "Tipo de cambio SUNAT y SBS",
      "Tokens de consulta por resultado exitoso",
      "Recuperación de resultados de un mismo lote sin consumo adicional",
    ],
  },
  {
    id: "pse",
    slug: "pse",
    name: "FEMAX PSE",
    icon: "PSE",
    category: "Emisión electrónica",
    status: "coming-soon",
    href: "/productos/pse",
    legalSection: "/legal/pse",
    summary: "Una próxima solución para la emisión electrónica.",
    description:
      "Producto en desarrollo orientado a servicios relacionados con la emisión electrónica. Su alcance final se comunicará antes del lanzamiento.",
    features: [
      "Previsto: acompañar los procesos de emisión electrónica",
      "Proyectado: conectar la emisión con la operación empresarial",
      "En desarrollo: alcance técnico y comercial",
    ],
  },
];
export const statusLabel = (status: Product["status"]) =>
  ({
    available: "Disponible",
    "coming-soon": "Próximamente · En desarrollo",
    maintenance: "En mantenimiento",
    discontinued: "Descontinuado",
  })[status];

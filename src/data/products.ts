export const products = [
  {
    slug: "femax-apis",
    name: "Femax APIs",
    category: "APIs para desarrolladores",
    status: "Disponible",
    statusKind: "available",
    summary: "Integra consultas de DNI, RUC y tipo de cambio desde tus aplicaciones.",
    description:
      "Una API REST para integrar consultas documentales y datos de tipo de cambio. Usa credenciales API, procesa consultas individuales o por lotes y paga créditos por resultados exitosos.",
    href: "/productos/femax-apis",
    cta: "Explorar Femax APIs",
    bullets: ["Consultas DNI y RUC", "Lotes con estado y resultados", "Tipo de cambio SUNAT y SBS", "Documentación disponible dentro del sistema", "Créditos por consulta exitosa"],
  },
  {
    slug: "femax-crm",
    name: "Femax CRM",
    category: "Gestión comercial y empresarial",
    status: "Próximamente · en pruebas",
    statusKind: "testing",
    summary: "Organiza clientes, oportunidades, ventas, inventario y facturación en un solo flujo.",
    description:
      "Una plataforma para ordenar la gestión comercial, conectar equipos y acompañar cada etapa desde el cliente hasta la venta y su comprobante.",
    href: "/productos/femax-crm",
    cta: "Solicitar demo de Femax CRM",
    bullets: ["Clientes y seguimiento comercial", "Oportunidades y tareas", "Ventas, inventario y sucursales", "Facturación electrónica integrada"],
  },
  {
    slug: "femax-pse",
    name: "Femax PSE",
    category: "Emisión electrónica",
    status: "En desarrollo · previsto para 2027",
    statusKind: "roadmap",
    summary: "La próxima solución Femax para emisión de comprobantes electrónicos.",
    description:
      "Femax PSE forma parte de la hoja de ruta de FEMAXX S.A.C. Su disponibilidad está prevista para 2027. Las características y condiciones se comunicarán cuando el producto esté listo.",
    href: "/productos/femax-pse",
    cta: "Consultar novedades",
    bullets: ["Producto en desarrollo", "Disponibilidad prevista para 2027", "Información de lanzamiento próximamente"],
  },
] as const;

export const crmPlans = [
  {
    name: "Trial",
    price: "Gratis",
    description: "Plan de evaluación para conocer Femax CRM antes de contratar.",
    features: ["Acceso limitado en el tiempo", "Funcionalidades básicas para evaluar", "Sin compromiso de pago"],
    featured: false,
  },
  {
    name: "PyME",
    price: "Consultar",
    description: "Para pequeñas y medianas empresas que necesitan crecer con orden.",
    features: ["Funcionalidades ampliadas", "Mayor cantidad de usuarios", "Más sucursales y volumen de comprobantes"],
    featured: true,
  },
  {
    name: "Pro",
    price: "Consultar",
    description: "Para empresas que requieren mayores capacidades y acompañamiento.",
    features: ["Acceso ampliado a la plataforma", "Mayores límites de uso", "Soporte prioritario"],
    featured: false,
  },
] as const;

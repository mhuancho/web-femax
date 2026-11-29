// Fuente: COSTOS_INFRAESTRUCTURA.xlsx → hoja "DEFINICIÓN DE PLANES" (bloque G:M, 6 planes).
// El orden de `values` en cada fila sigue el orden de `plans`:
// Trial, Emprendedor, Pyme, Corporativo Estándar, Corporativo Premium, Corporativo Gold.

export type Cell = boolean | string; // true = ✓ · false = ✗ · string = texto tal cual
export type Row = [Cell, Cell, Cell, Cell, Cell, Cell];

export interface Plan {
  id: string;
  name: string;
  tagline?: string;
  monthly: number | null;
  priceLabel?: string; // se muestra cuando no hay precio (Trial)
}

export interface Feature {
  key?: string; // las filas con `key` listadas en `cardKeys` aparecen en las tarjetas
  label: string;
  values: Row;
}

export interface FeatureGroup {
  id: string;
  title: string;
  features: Feature[];
}

export const plans: Plan[] = [
  { id: "trial", name: "Trial", monthly: null, priceLabel: "15 días de prueba" },
  {
    id: "emprendedor",
    name: "Emprendedor",
    tagline: "Negocios que recién empiezan",
    monthly: 49.9,
  },
  { id: "pyme", name: "Pyme", tagline: "Empresas en crecimiento", monthly: 89.9 },
  {
    id: "corporativo-estandar",
    name: "Corporativo Estándar",
    tagline: "Empresas con múltiples sedes y necesidades avanzadas",
    monthly: 159.9,
  },
  { id: "corporativo-premium", name: "Corporativo Premium", monthly: 249.9 },
  { id: "corporativo-gold", name: "Corporativo Gold", monthly: 349.9 },
];

// Filas que se resumen en cada tarjeta de plan.
export const cardKeys = ["comprobantes", "usuarios", "sucursales", "productos"];

export const featureGroups: FeatureGroup[] = [
  {
    id: "limites",
    title: "Límites",
    features: [
      {
        key: "comprobantes",
        label: "Comprobantes electrónicos",
        values: [
          "Hasta 20 de prueba",
          "Hasta 500/mes",
          "Hasta 1,000/mes",
          "Hasta 2,000/mes",
          "Hasta 5,000/mes",
          "Ilimitado",
        ],
      },
      {
        key: "usuarios",
        label: "Usuarios",
        values: ["1", "3", "9", "18", "Ilimitado", "Ilimitado"],
      },
      {
        key: "sucursales",
        label: "Sucursales",
        values: ["1", "1", "3", "6", "Ilimitado", "Ilimitado"],
      },
      {
        key: "productos",
        label: "Productos",
        values: ["Hasta 5", "Hasta 1,000", "Hasta 3,000", "Hasta 6,000", "Hasta 9,000", "Ilimitado"],
      },
      {
        label: "Carrito de ventas",
        values: [
          "Limitado (hasta 20 comprobantes de prueba)",
          "Limitado",
          "Limitado",
          "Limitado",
          "Ilimitado",
          "Ilimitado",
        ],
      },
    ],
  },
  {
    id: "facturacion",
    title: "Facturación electrónica",
    features: [
      {
        label: "Facturas, boletas, notas de crédito y débito",
        values: [true, true, true, true, true, true],
      },
      { label: "Guía de Remisión Electrónica", values: [true, true, true, true, true, true] },
      {
        label: "Configuración de series y correlativos",
        values: [true, true, true, true, true, true],
      },
      {
        label: "Configuración de credenciales PSE/OSE",
        values: [false, true, true, true, true, true],
      },
      {
        label: "Plantillas de impresión",
        values: [
          "Básica",
          "Personalizable",
          "Personalizable",
          "Personalizable",
          "Personalizable",
          "Personalizable",
        ],
      },
      { label: "Venta en soles y dólares", values: [true, true, true, true, true, true] },
      {
        label: "Impresión A4, TK 80 MM y TK 40 MM",
        values: [
          "Sin personalización",
          "Personalizada",
          "Personalizada",
          "Personalizada",
          "Personalizada",
          "Personalizada",
        ],
      },
    ],
  },
  {
    id: "envio",
    title: "Envío, consulta y reportes",
    features: [
      { label: "Envío por correo electrónico", values: [true, true, true, true, true, true] },
      { label: "Envío por WhatsApp", values: [false, false, false, true, true, true] },
      {
        label: "Consulta pública de comprobantes",
        values: [
          false,
          "Web",
          "Web + Telegram",
          "Web + Telegram",
          "Web + WhatsApp Ori (IA) + Telegram",
          "Web + WhatsApp Ori (IA) + Telegram",
        ],
      },
      {
        label: "Exportación de reportes (Excel/CSV)",
        values: [true, true, true, true, true, true],
      },
    ],
  },
  {
    id: "compras",
    title: "Compras e inventario",
    features: [
      {
        label: "Registro de compras a proveedores",
        values: [true, true, true, true, true, true],
      },
      { label: "Órdenes de compra", values: [false, false, true, true, true, true] },
      { label: "Inventario", values: [true, true, true, true, true, true] },
      {
        label: "Entradas y salidas de inventario",
        values: [true, true, true, true, true, true],
      },
      {
        label: "Cálculo automático de ganancias",
        values: [true, true, true, true, true, true],
      },
    ],
  },
  {
    id: "reportes",
    title: "Reportes y análisis",
    features: [
      { label: "Reportes", values: [true, true, true, true, true, true] },
      { label: "Dashboard y KPIs", values: [true, true, true, true, true, true] },
      {
        label: "Análisis y proyección de ventas",
        values: [false, false, false, true, true, true],
      },
    ],
  },
  {
    id: "plataformas",
    title: "Plataformas",
    features: [
      { label: "Plataforma Web", values: [false, true, true, true, true, true] },
      // Ocultas por ahora (aún no se publican). Descomentar para mostrarlas en la tabla:
      // { label: "Integración POS", values: [false, false, false, true, true, true] },
      // { label: "Catálogo Online", values: [false, false, true, true, true, true] },
    ],
  },
  {
    id: "soporte",
    title: "Capacitación y soporte",
    features: [
      {
        label: "Capacitación",
        values: [
          "Manual de usuario + capacitación básica",
          "Manual de usuario + capacitación estándar",
          "Manual de usuario + capacitación estándar",
          "Manual de usuario + capacitación personalizada",
          "Manual de usuario + capacitación prioritaria",
          "Manual de usuario + capacitación prioritaria",
        ],
      },
      {
        label: "Soporte",
        values: ["Básico", "Estándar", "Estándar", "Personalizado", "Prioritario", "Prioritario"],
      },
    ],
  },
];

export const formatPEN = (amount: number) =>
  "S/ " + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

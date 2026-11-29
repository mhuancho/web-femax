import { products } from "../data/products";
export interface NavItem {
  label: string;
  href?: string;
  icon?: string;
}
export const navigation: { label: string; kind?: "access"; items: NavItem[] }[] = [
  {
    label: "Productos",
    items: [
      { label: "Todos los productos", href: "/productos" },
      ...products.map((p) => ({
        label: p.name,
        href: p.href,
        icon: p.icon,
      })),
    ],
  },
  {
    label: "Empresa",
    items: [
      { label: "Nosotros", href: "/empresa/nosotros" },
      { label: "Misión, visión y valores", href: "/empresa/nosotros#proposito" },
      { label: "Seguridad y tecnología", href: "/empresa/seguridad" },
      { label: "Contacto", href: "/contacto" },
    ],
  },
  {
    label: "Recursos",
    items: [
      { label: "Documentación de APIs", href: "/recursos/documentacion" },
      { label: "Preguntas frecuentes", href: "/recursos/preguntas-frecuentes" },
      { label: "Centro de ayuda", href: "/recursos/ayuda" },
    ],
  },
  {
    label: "Legal",
    items: [
      ...products.map((p) => ({ label: p.name, href: p.legalSection })),
      { label: "Política de privacidad", href: "/legal/privacidad" },
      { label: "Libro de Reclamaciones", href: "/libro-de-reclamaciones" },
    ],
  },
  {
    label: "Acceder",
    kind: "access",
    items: products.map((product) => ({
      label: product.name,
      icon: product.icon,
      href: product.status === "available" ? product.accessUrl : undefined,
    })),
  },
];

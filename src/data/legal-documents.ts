import { getCollection } from "astro:content";
import { anexos, documento } from "./site";
export const crmSlugs = ["responsabilidad-compartida", "sla", "uso-aceptable", "respaldo-y-conservacion"];
export async function legalDocuments() {
  const entries = await getCollection("legal");
  return entries
    .map((entry) => ({
      title: entry.data.title,
      product: entry.data.product,
      href:
        entry.data.product === "general"
          ? "/legal/" + entry.data.slug
          : "/legal/" + entry.data.product + "/" + entry.data.slug,
      status: entry.data.status,
      order: entry.data.order,
    }))
    .concat(
      anexos.map((a, i) => ({
        title: a.nombre,
        product: "crm" as const,
        href: "/legal/crm/" + crmSlugs[i],
        status: "original" as const,
        order: i + 1,
      })),
    )
    .sort((a, b) => a.order - b.order);
}
export const crmMetadata = {
  version: documento.version,
  effectiveDate: "2026-12-01",
  status: "original" as const,
};

import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const anexos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/anexos" }),
  schema: z.object({
    badge: z.string(),
    titulo: z.string(),
    description: z.string(),
    seccionRelacionada: z.string(),
    notaReferencia: z.string(),
  }),
});

const legal = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/legal",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    product: z.enum(["crm", "apis", "pse", "yapago", "general"]),
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    status: z.enum(["draft", "preliminary", "original"]),
    version: z.string().optional(),
    effectiveDate: z.string().optional(),
    order: z.number(),
  }),
});
export const collections = { anexos, legal };

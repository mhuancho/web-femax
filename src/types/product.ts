export type ProductStatus = "available" | "coming-soon" | "maintenance" | "discontinued";
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  summary: string;
  status: ProductStatus;
  icon: string;
  href: string;
  accessUrl?: string;
  documentationUrl?: string;
  legalSection: string;
  features: string[];
}

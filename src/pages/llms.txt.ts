import type { APIRoute } from "astro";
import { products, statusLabel } from "../data/products";
import { empresa } from "../data/site";

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://femax.pe");
  const url = (path: string) => new URL(path, base).href;

  const productLines = products
    .map((p) => `- [${p.name}](${url(p.href)}): ${p.summary} (${statusLabel(p.status)})`)
    .join("\n");

  const body = `# FEMAX

> ${empresa.razonSocial} desarrolla soluciones digitales para la gestión empresarial, integración de información, validación móvil de pagos y automatización de procesos en Perú.

## Productos

${productLines}
- [Portafolio completo](${url("/productos")}): Resumen de todos los productos FEMAX.

## Empresa y contacto

- [Nosotros](${url("/empresa/nosotros")}): Propósito, misión, visión y valores de FEMAX.
- [Seguridad y tecnología](${url("/empresa/seguridad")}): Responsabilidades, privacidad e infraestructura.
- [Contacto](${url("/contacto")}): Canales de atención (${empresa.correo}, ${empresa.telefono}, ${empresa.horario}).

## Recursos

- [Documentación de APIs](${url("/recursos/documentacion")}): Guía de acceso al portal técnico y consumo por tokens.
- [Preguntas frecuentes](${url("/recursos/preguntas-frecuentes")}): Respuestas sobre productos, planes y soporte.
- [Centro de ayuda](${url("/recursos/ayuda")}): Canales de soporte y horarios de atención.

## Legal

- [Centro legal](${url("/legal")}): Términos, privacidad, SLA y anexos por producto.
- [Política de privacidad](${url("/legal/privacidad")}): Tratamiento de datos corporativos.
- [Libro de Reclamaciones](${url("/libro-de-reclamaciones")}): Registro oficial de quejas y reclamos.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

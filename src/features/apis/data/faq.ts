import { externalLinks } from "../../../config/external-links";

export const apiFaq = [
  {
    question: "¿Qué es FEMAX APIs?",
    answer:
      "Una plataforma de integración para consultas documentales individuales o por lotes, orientada a empresas y desarrolladores.",
  },
  {
    question: "¿Cómo funciona el consumo de tokens?",
    answer:
      "Una consulta exitosa consume un token de consulta. Son unidades de consumo comercial, diferentes de los tokens de autenticación.",
  },
  {
    question: "¿Qué ocurre cuando una consulta falla?",
    answer:
      "Si una consulta falla, no se descuentan tokens de tu saldo. Si envías varios documentos en un lote, solo se cobran los que se procesan con éxito. Por ejemplo: de 10 documentos, 8 son exitosos y 2 fallan; consumes únicamente 8 tokens. Puedes revisar el motivo del error y cómo resolverlo en la documentación del portal FEMAX APIs.",
  },
  {
    question: "¿Cuántos documentos puedo enviar en un lote?",
    answer: "Hasta 100 documentos por lote. Se consume un token por cada documento procesado exitosamente.",
  },
  {
    question: "¿Consultar nuevamente un lote consume tokens?",
    answer:
      "Recuperar el estado o resultado del mismo lote no genera consumo adicional. Enviar un nuevo lote constituye un nuevo procesamiento.",
  },
  {
    question: "¿Las consultas individuales y masivas tienen el mismo modelo de consumo?",
    answer:
      "Sí: un token por documento procesado exitosamente y cero por consulta fallida. Cada nueva consulta individual exitosa constituye un consumo independiente, salvo las reglas de idempotencia o recuperación indicadas en la documentación.",
  },
  {
    question: "¿Por qué algunas fuentes pueden presentar interrupciones?",
    answer:
      "Las fuentes externas pueden tener mantenimiento, restricciones, límites de solicitudes, cambios de interfaz o seguridad y tiempos de respuesta variables. FEMAX no controla su infraestructura ni garantiza que todas las consultas obtengan resultados.",
  },
  {
    question: "¿Cómo accedo a la documentación?",
    answer:
      "Ingresa al portal de FEMAX APIs, inicia sesión o crea una cuenta y revisa las condiciones requeridas por la plataforma. La documentación completa se consulta dentro de la cuenta.",
    links: [{ label: "Ingresar al portal FEMAX APIs", href: externalLinks.apis, external: true }],
  },
  {
    question: "¿FEMAX APIs pertenece a SUNAT o RENIEC?",
    answer:
      "No. FEMAX APIs es un servicio de FEMAXX S.A.C., una empresa privada e independiente. No pertenecemos a SUNAT ni a RENIEC. Nuestro servicio permite integrar consultas de diferentes fuentes de información pública en los sistemas de tu empresa.",
  },
  {
    question: "¿Qué condiciones debo aceptar para utilizar el servicio?",
    answer:
      "Para utilizar FEMAX APIs debes aceptar los Términos y Condiciones y la Política de Uso Aceptable, y leer la Política de Privacidad. Puedes consultarlos en el centro legal de FEMAX APIs de esta web para conocer las condiciones del servicio, tus responsabilidades y cómo se trata tu información.",
    links: [
      { label: "Términos y Condiciones", href: "/legal/apis/terminos-y-condiciones" },
      { label: "Política de Uso Aceptable", href: "/legal/apis/uso-aceptable" },
      { label: "Política de Privacidad", href: "/legal/apis/privacidad" },
    ],
  },
  {
    question: "¿Cuándo estarán disponibles las consultas de placas vehiculares?",
    answer: "Próximamente. No hay una fecha de disponibilidad confirmada.",
  },
];

---
product: apis
title: "Términos y condiciones"
description: "Términos y condiciones de FEMAX APIs. Vigencia desde el 20/11/2026."
slug: terminos-y-condiciones
status: original
version: "1.0"
effectiveDate: "2026-11-20"
order: 0
---

Los presentes Términos y Condiciones entran en vigencia desde el 20/11/2026.

## Alcance del servicio

FEMAX APIs es un servicio de FEMAXX S.A.C. que permite integrar consultas de DNI, RUC y tipo de cambio SUNAT y SBS en tus sistemas, de forma individual o por lotes. El catálogo de consultas está disponible en el portal FEMAX APIs. Las consultas de placas vehiculares estarán disponibles próximamente.

El servicio utiliza diferentes fuentes de consulta de información pública. La disponibilidad, actualización y contenido de los datos dependen de cada fuente. FEMAXX S.A.C. es una empresa privada e independiente y no pertenece a SUNAT ni a RENIEC.

## Registro y acceso

Para utilizar el servicio, debes crear una cuenta o iniciar sesión en el [portal FEMAX APIs](https://apis-femax.duckdns.org/login), aceptar los presentes Términos y Condiciones y la [Política de Uso Aceptable](/legal/apis/uso-aceptable), y leer la [Política de Privacidad](/legal/apis/privacidad). Estos documentos se encuentran en el [centro legal de FEMAX APIs](/legal/apis). La documentación técnica de integración se consulta dentro del portal.

El Cliente es responsable de proteger sus credenciales y claves API y de limitar el acceso a su cuenta a las personas autorizadas.

El [Anexo I — Responsabilidad compartida](/legal/apis/responsabilidad-compartida) detalla las responsabilidades de FEMAX, las tuyas y el alcance de las fuentes externas.

## Tokens de consulta y consultas individuales

Los tokens de consulta son el saldo utilizado para realizar consultas; son distintos de las credenciales de acceso a la API. Cada documento procesado exitosamente consume un (1) token. Las consultas fallidas no descuentan tokens del saldo.

Cada nueva consulta individual exitosa genera un consumo independiente, salvo las reglas de idempotencia o recuperación indicadas en la documentación. El detalle de los resultados y códigos de error se encuentra en la documentación del portal FEMAX APIs.

## Lotes y recuperación de resultados

Cada lote admite hasta 100 documentos. Se consume un token por documento procesado exitosamente; los fallidos no generan consumo. Por ejemplo, si un lote contiene 100 documentos y 80 son exitosos, se descuentan 80 tokens.

Consultar nuevamente el estado o los resultados del mismo lote no consume tokens adicionales. Enviar un lote nuevo inicia un nuevo procesamiento y se descuentan los tokens correspondientes a sus documentos exitosos. La documentación del portal explica cómo identificar los lotes, consultar sus estados y gestionar los reintentos.

## Dependencias y limitaciones

Las fuentes de información pública pueden presentar interrupciones, mantenimiento, restricciones de acceso, cambios y demoras. Estas circunstancias pueden afectar el resultado y el tiempo de respuesta, incluso cuando FEMAX APIs esté disponible.

FEMAX no controla la infraestructura de dichas fuentes ni garantiza que todas las consultas obtengan un resultado. El Cliente debe revisar el estado de cada solicitud antes de utilizar la información recibida. Las consultas fallidas no generan consumo de tokens.

El [Anexo II — Niveles de servicio](/legal/apis/sla) describe la disponibilidad, las limitaciones del servicio y los canales para reportar incidencias.

## Uso del servicio y protección de la información

El Cliente debe utilizar el servicio para fines legítimos, consultar únicamente la información necesaria para su operación y proteger los datos que reciba. Debe mantener sus claves API fuera del código público, controlar los accesos y respetar los límites de solicitudes indicados en la documentación.

El uso del servicio está sujeto al [Anexo III — Política de Uso Aceptable](/legal/apis/uso-aceptable). La [Política de Privacidad](/legal/apis/privacidad) explica cómo se trata tu información. Puedes consultar ambos documentos en el [centro legal de FEMAX APIs](/legal/apis) de esta web.

## Conservación de la información

La información registrada permanece en el portal y no se elimina automáticamente al dejar de usar el servicio o cerrar una cuenta. El cierre no implica mantener habilitado el acceso. El [Anexo IV — Respaldo y conservación](/legal/apis/respaldo-y-conservacion) describe la conservación, consulta de resultados y solicitudes sobre tu información, sin limitar los derechos indicados en la Política de Privacidad.

## Cuenta Free y paquetes de tokens

Todas las cuentas utilizan actualmente el plan Free y pueden comprar paquetes de tokens para realizar consultas. El plan Free no sustituye la compra de los tokens necesarios para el consumo del servicio. Los planes de suscripción estarán disponibles próximamente.

Los paquetes disponibles son: 1,000 tokens por S/ 10.00; 2,000 por S/ 20.00; 3,000 por S/ 30.00; 10,000 por S/ 50.00; 30,000 por S/ 100.00; 50,000 por S/ 150.00; 100,000 por S/ 250.00; 200,000 por S/ 500.00; y 300,000 por S/ 750.00.

La compra se realiza dentro del portal FEMAX APIs, donde el Cliente puede revisar el paquete seleccionado y su importe antes de confirmar la operación.

## Documentos complementarios

Los siguientes documentos complementan estos Términos y Condiciones:

- [Anexo I — Responsabilidad compartida](/legal/apis/responsabilidad-compartida).
- [Anexo II — Niveles de servicio (SLA)](/legal/apis/sla).
- [Anexo III — Política de Uso Aceptable](/legal/apis/uso-aceptable).
- [Anexo IV — Respaldo y conservación](/legal/apis/respaldo-y-conservacion).
- [Política de Privacidad](/legal/apis/privacidad).

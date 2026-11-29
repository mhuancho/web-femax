# FEMAX — Web corporativa multiproducto

Sitio estático en Astro, TypeScript estricto y Tailwind CSS 4. Presenta CRM y APIs como disponibles y PSE como producto próximo en desarrollo. No contiene el backend de las plataformas externas. La reestructuración se implementó localmente, sin desplegar.

## Ejecutar y validar

Usar Node compatible con la versión instalada de Astro (validado con Node 22).

```sh
npm ci
npm run dev
npm run check
npm run build
npm run validate:site
npm run format:check
npm run preview
```

`build` incluye Astro Check. `validate:site` audita las páginas generadas, enlaces, fragmentos y recursos, después del build. El formateador excluye imágenes y los anexos originales.

Antes de publicar, confirmar el dominio: `PUBLIC_SITE_URL` configura durante el build canónicas, Open Graph, sitemap y robots. Se conserva `https://femax.pe` como valor heredado pendiente de confirmación. El alojamiento debe servir `404.html` para direcciones inexistentes.

## Arquitectura final y patrones

```text
src/
├── assets/                   Logo e isotipo existentes
├── components/
│   ├── ui/                   Button, Accordion, SectionHeading
│   ├── navigation/           Header responsive con menús accesibles
│   ├── products/             ProductCard, ProductStatus
│   ├── sections/             ProductsSection, ContactSection
│   └── shared/               Footer, WhatsAppButton
├── config/                   Navegación y enlaces externos
├── data/                     Productos tipados, empresa e índice legal
├── features/
│   ├── crm/                  Detalle y planes comerciales conservados
│   ├── apis/                 Detalle, FAQ y simulador de tokens
│   └── pse/                  Alcance futuro y FAQ
├── content/
│   ├── anexos/               Cuatro anexos CRM originales sin cambios
│   └── legal/                Documentos de crm, apis, pse y general
├── layouts/                  BaseLayout y LegalLayout
├── pages/                    Rutas corporativas y compatibilidad
├── styles/                   Tokens semánticos y estilos globales
├── types/                    Contrato Product y estados tipados
└── content.config.ts         Colecciones con metadatos validados
scripts/                      Auditoría estática y QA de navegador
```

- **Component-Based Architecture y composición:** componentes con responsabilidades concretas y slots; no hay jerarquías de herencia.
- **Atomic Design pragmático:** controles, tarjetas, secciones y layouts; no se crean componentes vacíos por cada etiqueta HTML.
- **Feature-Based Architecture:** contenido específico de cada producto separado del inicio y de los componentes corporativos.
- **Data-Driven UI:** catálogo único para tarjetas, estados, rutas comerciales, accesos y menús; navegación compartida por escritorio, móvil y footer.
- **SRP, separación de responsabilidades, DRY y KISS:** datos, presentación, contenido documental e interacción separados; sin dependencias de producción nuevas.

El hero es estático. Los colores corporativos se conservan; los botones con texto blanco usan verde oscuro por contraste. JavaScript se limita a navegación y simulador; los acordeones son `details` nativos. Se incluyen enfoque visible, Escape, salto al contenido, movimiento reducido y estilos de impresión.

## Mapa de navegación

```text
/
/productos                     /productos/crm, /productos/apis, /productos/pse
/empresa                       /empresa/nosotros, /empresa/seguridad
/recursos                      /recursos/documentacion, /recursos/preguntas-frecuentes
                               /recursos/ayuda
/contacto
/legal                         /legal/privacidad
                               /legal/crm, /legal/apis, /legal/pse
```

Cada índice legal incluye `terminos-y-condiciones`, `responsabilidad-compartida`, `sla`, `uso-aceptable` y `respaldo-y-conservacion`. APIs y PSE también incluyen `privacidad`. CRM conserva su apartado original de protección de datos dentro del contrato.

Las rutas `/terminos-y-condiciones` y los cuatro `/anexo-*` siguen renderizando documentos, con canónicas a las nuevas direcciones. `/productos/femax-{crm,apis,pse}` conserva páginas estáticas de compatibilidad, enlace y redirección HTML. Para redirecciones HTTP 301 deben añadirse reglas específicas del alojamiento.

## Añadir productos y modificar navegación

1. Añadir un objeto `Product` a `src/data/products.ts`: identificador, slug, nombre, textos, estado, icono, funcionalidades y rutas. Estados: `available`, `coming-soon`, `maintenance`, `discontinued`.
2. Añadir únicamente enlaces de acceso verificados; omitir `accessUrl` cuando no exista. Un estado disponible no genera una URL de plataforma.
3. Crear su contenido específico en `features/` y componerlo en `pages/productos/[slug].astro`. Tarjetas y menús se actualizan automáticamente desde el catálogo.
4. Para un cuarto producto con documentos, ampliar el enum legal de `content.config.ts` y añadir sus archivos. No hace falta editar manualmente todos los menús.
5. Cambiar enlaces corporativos en `config/navigation.ts` y destinos externos en `config/external-links.ts`. Los datos empresariales existentes permanecen en `data/site.ts`.

## Documentación legal

Los nuevos documentos viven en `src/content/legal/<producto>/<slug>.md`:

```yaml
---
product: apis
title: Título
description: Descripción única
slug: identificador
status: draft
order: 0
---
```

La colección usa identificadores con carpeta para evitar colisiones entre productos. `version` y `effectiveDate` son opcionales: asignarlos solo cuando existan datos aprobados. Estados: `draft`, `preliminary`, `original` (reservado a contenido heredado).

`LegalLayout` muestra breadcrumb, producto, metadatos, estado, índice y navegación lateral. Los encabezados Markdown `##` generan el índice. Los términos CRM conservan HTML semántico dentro de Markdown para mantener tablas, texto y anclas `s1`–`s17`; los anexos se reutilizan desde su colección original sin duplicarlos.

**Conservados:** contrato CRM de 17 secciones y cuatro anexos originales. Mantienen versión 1.0 y fecha declarada **1 de enero de 2027**. No se adelanta su vigencia ni se alteran sus condiciones. Los campos pendientes originales se conservan.

**Creados:** seis borradores de APIs, seis documentos preliminares PSE y un borrador de privacidad corporativa. Todos son públicos, **no vigentes y pendientes de revisión legal**. Se muestran con `noindex` y se excluyen del sitemap. Los índices siguen siendo navegables.

Antes de aprobar documentos nuevos debe definirse un estado de publicación aplicable en el esquema, confirmar versión/fecha, indexación e integración con el portal. No convertir un borrador en `original` ni cambiar solo su etiqueta visual.

Investigación normativa: [Reglamento de la Ley N.º 29733, DS N.º 016-2024-JUS](https://www.gob.pe/institucion/anpd/normas-legales/6554453-n-016-2024-jus) y [entrada en vigencia informada por la ANPD](https://www.gob.pe/institucion/anpd/campa%C3%B1as/128319-nuevo-reglamento-de-proteccion-de-datos-personales). Los borradores no acreditan cumplimiento jurídico integral ni sustituyen la revisión del inventario real de tratamientos.

## Integraciones, aprobaciones y limitaciones

- **CRM:** el titular facilitó `https://portal-femax.duckdns.org` como acceso independiente. La web enlaza al dominio; no modifica la plataforma externa.
- **APIs:** se utiliza `https://apis-femax.duckdns.org/login`. Falta verificar el acceso externo y una ruta independiente de registro; ambos enlaces usan la pantalla facilitada.
- **Backend de APIs:** el modelo comercial sigue la especificación del titular: un token por éxito, cero por fallo, hasta 100 documentos por lote y recuperación del mismo lote sin consumo adicional. Contrastar con el backend la clasificación de sin coincidencias, documento inexistente, validación, timeout, error de proveedor, idempotencia, identificadores, estados y reintentos. No se inventaron endpoints.
- **Aceptaciones:** integrar en el repositorio autenticado términos y uso aceptable, lectura de privacidad y consentimiento separado cuando corresponda. Casillas sin preselección, enlaces públicos y validación obligatoria en backend. Registrar usuario, producto, documento, versión, fecha/hora y estado. Esta web no simula el registro ni las aceptaciones.
- **Fuentes:** verificar fundamento jurídico, condiciones y autorizaciones de cada mecanismo de acceso. No se afirma asociación con SUNAT/RENIEC ni autorización específica de scraping.
- **Privacidad y conservación:** confirmar datos tratados, roles, finalidades, destinatarios, transferencias, bancos, medidas y conservación real. No se fijan plazos, RPO, RTO ni respaldos no acreditados.
- **SLA:** los nuevos documentos no garantizan porcentajes, compensaciones ni plazos. El 99 % del contrato CRM se conserva en ese producto y no se aplica a APIs o PSE.
- **Comercial:** se mantienen los planes CRM existentes sin añadir precios; no se inventan paquetes, vencimientos o devoluciones de tokens.
- **PSE y placas:** próximos, sin fecha confirmada. PSE no tiene acceso ni contratación. No se atribuye habilitación PSE ante SUNAT.
- **Datos adicionales:** no hay fuente real de estado de servicios, redes sociales ni capturas verificadas de producto; no se añadieron enlaces o imágenes que aparenten esas capacidades.
- **Contrato CRM:** revisar con asesoría sus cláusulas y pendientes heredados. Conservar su texto no ratifica su exactitud normativa.

## Verificación de navegador

`scripts/browser-qa.mjs` utiliza herramientas instaladas fuera del proyecto:

```powershell
npm install --prefix "$env:TEMP/femax-browser-qa" --no-audit --no-fund playwright@1.56.1 @axe-core/playwright@4.11.0
# Con Chromium compatible instalado y npm run dev en 127.0.0.1:4321:
node scripts/browser-qa.mjs
```

Revisa seis páginas a 390, 768 y 1440 px: desbordamiento, errores JS, reglas automáticas de accesibilidad, teclado/Escape, salto al contenido, movimiento reducido y simulador. Resultados y capturas: `.astro/qa/`, excluido de Git. Esto no constituye certificación WCAG ni sustituye revisión manual con tecnologías de asistencia.

Si existe `.astro/crm-original-text.json`, `validate:site` contrasta las 17 secciones con el texto original normalizado de la migración. El archivo temporal no es necesario para construir.

## Resultados de la reestructuración

- Astro Check y build: 0 errores, 0 advertencias y 0 sugerencias; 44 páginas HTML generadas.
- Auditoría estática: 2.811 enlaces y recursos locales válidos, incluidos fragmentos internos.
- Conservación: las 17 secciones CRM mantienen su texto original normalizado; los cuatro archivos de anexos no tienen diferencias frente al original.
- Formato y revisión de espacios: correctos.
- Navegador: 18 revisiones de accesibilidad (seis páginas a tres resoluciones) sin incidencias automáticas ni desbordamientos. Menús, Escape, salto al contenido, movimiento reducido y simulador comprobados. La navegación del índice legal y el resaltado de sección también se verificaron en el build de producción.
- Portal externo: la petición a la pantalla de acceso de APIs agotó el tiempo de espera; su disponibilidad y registro no pudieron verificarse.

## Mejora visual del inicio

`BannerHero.astro` compone el banner din?mico desde el cat?logo existente; `ProductIcon.astro` centraliza los iconos vectoriales. `styles/home.css` define la composici?n responsive sin cambiar el orden de las secciones. Se refinaron tarjetas, botones y cabecera.

`node scripts/banner-qa.mjs` verifica cinco anchos (360, 390, 768, 1024 y 1440 px), accesibilidad autom?tica, selecci?n de productos, teclado, reproducci?n, pausa y movimiento reducido; usa la instalaci?n temporal de Playwright y axe descrita arriba.

## Spotlight y navegaci?n compartida

`src/styles/surfaces.css` concentra el dise?o del men? y las superficies oscuras. A?adir `data-spotlight="dark"` o `data-spotlight="green"` a una secci?n activa la luz y la trama. `SpotlightEffects.astro`, incluido en BaseLayout, sigue el puntero mediante variables CSS; en pantallas t?ctiles y con movimiento reducido mantiene una luz est?tica. El men? conserva teclado, Escape y navegaci?n m?vil; destaca la ruta activa.

`WhatsAppButton.astro` incluye el icono, la etiqueta Cont?ctanos y un pulso suave, pausado al interactuar y desactivado con movimiento reducido. `node scripts/theme-qa.mjs` verifica men?s abiertos, contraste y accesibilidad en inicio, producto y documento legal a tres resoluciones, adem?s del seguimiento de luz y la animaci?n de contacto.

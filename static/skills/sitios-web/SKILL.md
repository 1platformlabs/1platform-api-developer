---
name: sitios-web
description: Registrar sitios web propios, crear sitios de contenido y directorios servidos por la plataforma y monetizarlos con la One Platform API.
---

# Sitios web

## Consulta con el MCP

Antes de implementar, use el MCP de One Platform: busque el tema con `docs_search` y lea
`/docs/saas/1platform-api/sitios-web-y-contenido` mediante `docs_get_page`.
Use `api_get_operation` con cada `operationId` de la guía para comprobar el contrato vigente. Las consultas de
documentación no requieren claves. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md y consulte las fuentes públicas;
indique esa limitación. No invente herramientas operativas: compruebe cuáles lista el MCP y use REST para las demás.
Implemente en QA; ejecutar escrituras requiere un pedido explícito, aunque el código ya esté preparado.


Requiere la skill `1platform-hub`.

1. `GET /api/v1/users/websites/mine` (`listMyWebsites`) para los sitios del usuario y
   `GET /api/v1/users/websites/{website_id}` (`getWebsite`) para uno en particular.
2. `POST /api/v1/users/websites` para registrar un sitio propio y `PATCH /api/v1/users/websites/{website_id}` para
   actualizarlo.
3. Sitio servido por la plataforma con dominio: `POST /api/v1/provisioning/tenants` crea el trabajo y
   `GET /api/v1/provisioning/tenants/{job_id}` informa su avance.
4. Generar contenido tiene costo en el saldo: `POST /api/v1/posts/content/` sólo con confirmación del desarrollador;
   el resultado se consulta con `GET /api/v1/posts/content/jobs/{job_id}`.
   Envíe `X-Idempotency-Key` (una por artículo) y repita con la misma clave si la llamada se corta; `409` `content_idempotency_key_reused` significa que la clave ya nombró otro artículo.

5. Sitios de contenido (blog o directorio) servidos por la plataforma: `createSelfServiceBlog` (`POST /api/v1/users/websites/blogs`) los crea y los publica;
   `getWebsiteBlogProvisioning` lee la conexión del dominio y `checkWebsiteBlogProvisioning` la revisa. Si pide `delegate_nameservers` y el dominio
   está en la cuenta, `delegateWebsiteDomain` lo apunta a la plataforma: mueve todo su DNS, correo incluido, así que pida antes la confirmación del dueño.
   `getWebsiteModules` (`GET /api/v1/users/websites/{website_id}/modules`) lee anuncios, directorio, autores y tienda destacada.
   Para modificarlos use el panel o `patchWebsiteModules` por REST. Un módulo ausente se conserva y `null` lo quita. Los anuncios
   guardan sólo el identificador `pub-` y 16 dígitos del dueño; los ingresos son de su cuenta y nada los garantiza.
6. Referidos, páginas, tema y condiciones para publicar solo: `listWebsiteReferrals`, `getWebsiteReferralStats` (clics
   aproximados), `listWebsitePages`, `getWebsiteTheme` y `getWebsiteContentReadiness` sólo leen. Crear referidos, escribir
   páginas y aplicar un tema (`createWebsiteReferral`, `putWebsitePage`, `putWebsiteTheme`) se implementan por REST, no por MCP.
7. Directorio: `listWebsiteDirectoryListings`, `getWebsiteListing` y `listWebsiteDirectoryReports` leen fichas y reportes.
   Las solicitudes de alta (`kind: new`) se revisan en el panel. El MCP omite el correo y la propuesta privada.
   La solicitud pública `requestSiteDirectoryListing` corresponde al formulario del sitio. Déjela fuera de la automatización.
   Para importar fotos use las columnas `photo` (dirección HTTPS) y `photo_alt` (descripción).
   `updateWebsiteDirectoryStructure` cambia sólo categorías, campos, fuentes y secciones; una lista enviada reemplaza a la anterior completa.
   Las secciones opcionales (`sections`) son `open_now`, `quick_answers` y `distance`; `distance` necesita coordenadas en las fichas.
   `importWebsiteDirectoryListings` (`POST /api/v1/users/websites/{website_id}/directory/listings/import`, hasta 200 filas)
   escribe: envíela **siempre primero con `dry_run: true`** (omitirlo también sólo previsualiza; escribir exige `dry_run: false`), muestre al dueño el resumen y los rechazos con su `reason`, y
   repita con `dry_run: false` sólo con su confirmación. Repetirla no duplica fichas ni pisa lo que el dueño editó a mano, y una fila con problema se rechaza sola, sin tumbar el lote. Cambiar una ficha (`replaceWebsiteDirectoryListing` con `expected_updated_at`, o `updateWebsiteListingStatus` para sólo el estado) se implementa por REST, no por MCP.
8. Artículos que un agente escribió en el blog de una tienda: `listStoreBlogArticles`
   (`GET /api/v1/users/websites/{website_id}/store-blog/articles`) dice en `held_reason` cuáles quedaron en borrador por falta de
   dinero y en `publish_ready` si el dueño ya fue avisado y el dinero alcanza. La plataforma nunca los publica sola.
   `publishStoreBlogArticle` (`POST /api/v1/users/websites/{website_id}/store-blog/articles/{post_id}/publish`) **cobra** la
   publicación, una sola vez por artículo: muestre antes `publish_amount_cents` y ejecútela sólo con la confirmación del dueño.
   Las dos se implementan por REST, no por MCP.

Guía: https://developer.1platform.pro/docs/saas/1platform-api/sitios-web-y-contenido.md
Guías de sitios de contenido: https://developer.1platform.pro/docs/saas/1platform-api/sitios-web-y-contenido/sitios-de-contenido.md,
https://developer.1platform.pro/docs/saas/1platform-api/sitios-web-y-contenido/temas-y-palabras-derivadas.md y
https://developer.1platform.pro/docs/saas/1platform-api/sitios-web-y-contenido/directorio.md
Guía de artículos de tienda: https://developer.1platform.pro/docs/saas/1platform-api/sitios-web-y-contenido/articulos-de-tienda.md

El toolset `sites` consulta sitios, contenido, módulos, referidos, páginas, tema y fichas. Sus escrituras son crear el sitio,
revisar y delegar su dominio, cambiar la estructura del directorio e importar fichas, con prueba previa. No ejecuta generación.

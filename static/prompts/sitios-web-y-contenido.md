# Sitios web

## Antes de implementar con el MCP

Use el MCP de One Platform antes de escribir código. Busque el producto con `docs_search`; use `docs_get_page`
para leer `/docs/saas/1platform-api/sitios-web-y-contenido` y las skills `/skills/1platform-hub/SKILL`, `/skills/sitios-web/SKILL`, `/skills/contenido/SKILL`.
Consulte `api_get_operation` con el `operationId` de cada llamada que vaya a implementar: valide método, ruta,
campos, autenticación y errores. No invente operaciones cuando el contrato no las encuentre.

Para las herramientas operativas, seleccione el toolset `sites` y compruebe lo que su cliente lista.
Las tres herramientas de documentación funcionan sin claves. Leer el contrato no significa que esa operación
pueda ejecutarse como herramienta MCP: implemente por REST las operaciones que no estén disponibles.
Si el MCP no está conectado, siga https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md;
mientras tanto, consulte la guía en Markdown y el OpenAPI públicos e indique que no verificó el MCP.

Trabaje en QA por defecto. Mantenga claves y tokens en el servidor; canjee las claves por JWT según la skill común.
Implemente y pruebe el flujo sin ejecutar escrituras sobre cuentas reales. Una ejecución que cambie datos, envíe
mensajes o comprometa dinero requiere un pedido explícito; no confunda preparar código con operar la API.

## Implementación

Use la skill `1platform-hub`.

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

Para el flujo de generación e indexación, lea también la skill `contenido`; el MCP no ejecuta esas escrituras. En el toolset `sites`
las escrituras son crear el sitio, revisar y delegar su dominio, cambiar la estructura del directorio e importar fichas, siempre con prueba previa.


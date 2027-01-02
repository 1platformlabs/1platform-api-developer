# Changelog

All notable changes to the 1Platform API Developer Docs will be documented in this file.

## [Unreleased] — Enviar a Kindle en Atlas

- Entrega de contenido explica cómo mandar un libro al Kindle del miembro: el remitente que debe aprobar, la dirección, el tope diario y los códigos. La OpenAPI de Atlas se refresca cuando la versión esté en producción.

## [Unreleased] — Revisión de redes

- Redes sociales explica la revisión diaria: los tres estados por red, qué se corrige solo y qué termina en tarea, las decisiones del portafolio, revisar ahora (límite por minuto de escritura y 6 por hora y portafolio) y códigos. Prompt y skill al día.
- OpenAPI del Core refrescada a PRODv5.266.0: suma `/social/review`, la subida de medios por partes (`/social/media/uploads`, con `send_to`) y los correos de una red. OpenAPI de Atlas al día.

## [Unreleased] — Videos y Shorts en YouTube

- Redes sociales explica `network_options.youtube` (título, privacidad y las dos declaraciones), por qué un Short no se pide, `youtube_format`, `yt_privacy_actual`, el tope diario y la subida por partes de videos de más de 100 MB con sus errores. Prompt y skill al día.
- Nueva opción `send_to: storage`: cada parte va directa a una dirección firmada, sin claves. El servidor MCP sube videos con ella (`createSocialMediaUpload`, `completeSocialMediaUpload`, `abortSocialMediaUpload`); la guía también dice ya que sube imágenes y cambia el perfil de una página.

## [Unreleased] — Reintentos de contenido y despacho sin confirmar

- Generar contenido explica los reintentos con `X-Idempotency-Key`, la reserva del saldo y el error `content_idempotency_key_reused`; corrige la nota que decía que la operación no era idempotente.
- Envíos explica el despacho sin confirmar: `dispatch_in_doubt`, `dispatch_confirmable_at`, `dispatch_attempt_ref` y los `409`, entre ellos `dispatch_attempt_changed`. Prompt y skill de One Platform al día.
- OpenAPI del Core refrescada a PRODv5.260.1.
- OpenAPI de Atlas refrescada desde producción: 16 rutas de búsqueda y pedidos de libros, y los cambios de cuenta y control parental.

## [Unreleased] — Contratos al día y dependencias

- OpenAPI de Atlas con las 13 operaciones que faltaban; la del Core (PRODv5.258.0) ya llegó por #174 (#103).
- `overrides` de pnpm para las dependencias transitivas con avisos, entre ellas `cross-spawn` (#132). De 37 avisos quedan 24, en tres paquetes (`domutils`, `css-what`, `html-minifier-terser`): subir `domutils` rompe el build, `css-what` se retiró junto con él (no se probó solo) y `html-minifier-terser` no tiene versión corregida.
- Saldo y consumo explica los `status` de las tiendas (`creators`) y el crédito de bienvenida (1platform-api#1558, #1559).

## [Unreleased] — Cambiar el dominio de un sitio

- Publicar un sitio con su dominio explica cómo un sitio de contenido pasa a otro dominio: `domain_change_available`, `previous_hosts`, el estado en `domain_connection`, `site_connection` en el dominio y `WEBSITE_DOMAIN_CHANGE_UNAVAILABLE`. Dominios y correo, prompt y skill al día.

## [Unreleased] — Secciones de un directorio

- Directorio de negocios explica `sections` (`open_now`, `quick_answers`, `distance`), lo que agregan a la lectura pública (`timezone`, `distance_m`) y `fact_sources` en la importación. Prompt y skill al día.

## [Unreleased] — Contra entrega con saldo

- Envíos explica el cobro del envío al saldo retirable, el abono de lo cobrado contra entrega, `getDeliveryOptions`, `getDeliverySettlement` y los códigos `delivery_balance_insufficient`, `delivery_settlement_unavailable` y `delivery_settlement_store_conflict`; `cod_amount` sin ese cobro no mueve dinero. Prompt, skill, Retiros y Estado de cuenta al día.
- OpenAPI del Core refrescada a PRODv5.236.0: suma las dos operaciones y los errores nuevos del despacho.

## [Unreleased] — Autoridad

- Nueva sección «Autoridad»: marcas, comprobación del dominio, revisiones con `Idempotency-Key` obligatoria y precio confirmado, páginas que nombran o enlazan la marca, acciones que se aprueban sobre el texto leído y sus códigos `authority_*`.
- Sin toolset en el servidor MCP (las revisiones cobran saldo y las acciones escriben a terceros). Las rutas de máquina no se documentan.

## [Unreleased] — Guías editoriales en sitios de Atlas

- Atlas API: guías del sitio. Lectura pública `GET /public/pages/{slug}` y `GET /public/pages?placement=home|catalog|sitemap` en «Exploración del catálogo»; administración en `/admin/pages` (alta, edición con `version`, publicar, despublicar, slug fijo tras publicar, Markdown restringido, ajuste del modo de publicación del agente) en «Gestión de contenido».
- OpenAPI de atlas-api refrescada a PROD: suma las 7 operaciones de #153 y las 14 de guías.
- Agentes de IA: las directivas de un agente aceptan `effect` (`forbid` o `ask`).

## [Unreleased] — Consumo por moneda y dominios con saldo en otra moneda

- Saldo y consumo: nueva sección «Consumo por moneda» (`currency` en cada registro y `by_currency` en el resumen).
- Dominios y correo: `balance_price`, `expected_charge`, `expected_charge_currency` y `charged`; el prompt y la skill los nombran.
- OpenAPI de 1platform-api refrescada a PROD v5.228.1.

## [Unreleased] — Planes de contenido desde el MCP

- Servidor MCP: el toolset `agents` gana `listContentPlans` y `getContentPlan` (lectura) y `reviewContentKeyword`, que sólo descarta un tema; aprobarlo se hace en el panel. La tabla de «Integrar con IA» y el prompt y la skill `agentes-de-ia` nombran además las herramientas de `agents` y `sites` que ya existían (instalar un agente, sus sitios, su presupuesto, palabras objetivo, base de conocimiento y sitios de contenido).
- OpenAPI de 1platform-api refrescada a PROD v5.227.4.

## [Unreleased] — Artículos de tienda en espera de saldo

- Sitios web y contenido: nueva guía «Artículos de tienda en espera de saldo». `GET /users/websites/{website_id}/store-blog/articles` suma `held_reason`, `publish_ready`, `publish_amount_cents` y `publish_currency`, y `POST /users/websites/{website_id}/store-blog/articles/{post_id}/publish` (`publishStoreBlogArticle`) publica el borrador y cobra la publicación una sola vez. Actualiza prompt y skill `sitios-web`.
- Servidor MCP: la guía «Integrar con IA» y la skill `mcp` suman los toolsets `ads` (tres lecturas) y `data`; prompt y skill `publicidad` nombran las lecturas de `ads`. Publicar un borrador en espera queda fuera del MCP porque gasta saldo.
- OpenAPI de 1platform-api refrescada a PROD v5.227.0.

## [Unreleased] — Sitios de contenido desde el MCP

- Sitios de contenido: dos operaciones nuevas, `PATCH /users/websites/{website_id}/directory/structure` (`updateWebsiteDirectoryStructure`), que cambia sólo categorías, campos y fuentes, y `POST /users/websites/{website_id}/blog/delegation` (`delegateWebsiteDomain`), que apunta un dominio de la cuenta a la plataforma. Error nuevo `site_delegation_not_ready` (`409`).
- Servidor MCP: el toolset `sites` gana `createSelfServiceBlog`, `getWebsiteBlogProvisioning`, `checkWebsiteBlogProvisioning`, `delegateWebsiteDomain` y `updateWebsiteDirectoryStructure`; el toolset `agents` gana `installCatalogTemplate`, `setAgentBudget`, `getAgentWebsites`, `setAgentWebsites`, `listContentTargets` y `createContentTarget`. Actualiza prompt y skill `sitios-web`.

## [Unreleased] — Activación de facturación con prueba

- Facturación electrónica: tras validar el código, One Platform certifica una factura real de Q1.00 a Consumidor Final que se anula sola; el comercio queda activo cuando esa prueba se certifica. `ready_at` es `null` mientras se verifica y `GET /businesses/{businessId}/invoicing/activation` trae `verification` (`state` y `reason`). Las facturas ganan `is_activation_test`. Se retira el plazo fijo tras verificar el código. Actualiza prompt y skill `facturacion-electronica`.
- Webhooks: dos eventos nuevos, `on_invoicing_ready` y `on_invoicing_failed` (siempre `POST`, cuerpo fijo, `422` con plantilla), con `event_id`, motivos y hasta 10 reintentos. Las entregas ganan `subject_kind` y `subject_id`, y `transaction_id` puede ser `null`. Actualiza prompt y skill `webhooks`.
- Servidor MCP: nueva herramienta de sólo lectura `getInvoicingActivation` en el toolset `invoicing`; las operaciones de activación quedan fuera por manejar firma, contraseñas y códigos.

## [Unreleased] — Sugerencias de dominios y total multi-año

- Dominios: nueva operación `GET /domains/suggestions` (`suggestDomains`): disponibilidad y precio del nombre pedido y del mismo nombre en otras extensiones, con `register_totals` (total a cobrar por 1 a 10 años). `POST /domains` acepta `expected_total` opcional; si el total vigente es mayor responde `409` `DOMAIN_PRICE_CHANGED` sin cobrar, y un premium con más de 1 año responde `422` `DOMAIN_PREMIUM_YEARS_FIXED`.
- **Cambio de precio:** los registros por más de 1 año y las renovaciones ahora incluyen el cargo anual de ICANN por cada año; los integradores con `years` mayor que 1 pagan distinto que antes. Consulte el total en `register_totals` o `price_renew`.
- Servidor MCP: nueva herramienta de sólo lectura `suggestDomains` en el toolset `domains`. Actualiza prompt y skill `dominios-y-correo`.

## [Unreleased] — Redes sociales desde y hacia otras secciones

- Redes sociales: borradores desde otras secciones — `POST /social/posts/from-studio-asset`, `/from-site-blog-post` y `/from-sales-offer`, con `origin` en la publicación, `source_drafts_enabled` en `GET /social/config`, `media_note`, reutilización por fuente y sus códigos `social_source_*`.
- Redes sociales: `warnings` con `social_balance_short` al programar o aprobar, `POST /social/balance-outlook` (anticipo sin efectos), `POST /social/comments/{comment_id}/lead` con `comment_leads_enabled`, y `profile_url` en `GET /social/accounts`. Actualiza prompt y skill `redes-sociales`.
- Servidor MCP: estas cinco operaciones quedan fuera del toolset `social`; `profile_url` y `warnings` llegan a las herramientas existentes.
- OpenAPI de 1platform-api refrescada a PROD.

## [Unreleased] — Cobro embebido

- Nueva guía «Cobro embebido» (Plataforma, enlazada desde Links de pago): registrar el dominio donde se embebe la página de cobro (`GET/POST /payment-embed-domains`, `DELETE /payment-embed-domains/{entry_id}`), sus estados (`pending`, `active`, `rejected`, `removal_pending`), qué va en el `src` del iframe (la `payment_url` de la transacción), `allow="payment"` y que hasta que el estado sea `active` el cobro puede no cargar. Links de pago deja de decir «sin integrar nada en su sitio»; prompt y skill `links-de-pago` actualizados.
- OpenAPI de 1platform-api refrescada a PROD v5.203.0.

## [Unreleased] — Cobro por factura certificada

- Facturación electrónica: nueva sección «Costo por factura certificada» en la guía de emisión. Cada factura certificada (por `POST /businesses/{businessId}/invoices` o por la facturación automática de cobros) se cobra después de certificar a la cuenta pagadora del espacio; las rechazadas no se cobran, las anuladas sí, y el saldo nunca bloquea emitir (el cobro queda pendiente). Aparece en `getBalanceHistory` como `invoice_certified`. Sin cambios en el contrato de emisión. Actualiza prompt y skill `facturacion-electronica`.

## [Unreleased] — Redes sociales

- Nueva sección «Redes sociales»: conectar cuentas, subir medios, crear borradores, elegir Publicación, Reel o Historia por red (`network_options.instagram|facebook.format`, reglas en `format_rules` de `GET /social/config`), la combinación por clave del `PATCH`, programar con o sin aprobación, estados y retenciones de cada destino y cobro por destino confirmado. Incluye prompt y skill `redes-sociales`.
- OpenAPI de 1platform-api refrescada a PROD v5.189.0.

## [Unreleased] — Varias direcciones de correo por dominio

- Dominios y correo: un dominio admite varias direcciones, cada una se desactiva por
  separado. Nuevos desenlaces de `POST /domains/{domain_id}/mail/addresses`:
  `409` `mail_address_limit` (tope por dominio, en `data.limit`) y `409`
  `mail_provider_domain_limit` (el dominio no se pudo habilitar; no queda dirección).
- Bandeja por dirección: `GET /mail/threads` acepta `address_id` (sólo estrecha) y
  `folder` (`inbox`, `unread`, `starred`, `sent`, `archived`); nueva
  `GET /mail/threads/counts` con `{total, unread}` por carpeta; cada conversación
  trae `address_id` y `starred`, y `PATCH /mail/threads/{thread_id}` acepta `starred`.

## [Unreleased] — Crecimiento

- Nueva sección «Crecimiento»: catálogo de servicios de alcance, perfiles y sitios a verificar, cotización sin cobro, pedidos con `Idempotency-Key` obligatoria, estados, aceptación, cambios, reportes y reposiciones, con sus códigos `growth_*`. Incluye prompt y skill `crecimiento`.
- Sin toolset en el servidor MCP (pedir y operar mueven saldo). Las rutas de staff de Crecimiento no se documentan.

## [Unreleased] — Base de conocimiento

- Nueva sección «Base de conocimiento»: subir documentos (PDF, DOCX, TXT o Markdown) con audiencia pública o interna, seguir su indexación, sincronizar preguntas frecuentes y sitios, probar la búsqueda (se cobra), medir el uso de 30 días, reindexar y borrar, y encender la base en un agente (`knowledge_enabled`, `knowledge_audience`, con tope de gasto mensual). Incluye prompt y skill `base-de-conocimiento`.

## [Unreleased] — Cupones

- Nueva sección «Cupones»: crear cupones porcentuales o de monto fijo, listarlos, editarlos (pausar, reactivar, archivar), emitir lotes de hasta 500 códigos únicos con `Idempotency-Key`, exportarlos en CSV, comprobar qué descontaría un código sin efecto y administrar los cupones de sus tiendas. Incluye prompt y skill `cupones`, y el toolset `cupones` del servidor MCP.
- El canje de saldo y el protocolo de reserva y confirmación de las tiendas no se documentan aquí: son de la plataforma.

## [Unreleased] — Contenido con la marca One Platform

- Las guías, referencias, prompts, skills y `llms.txt` dicen «One Platform» y «One Platform API». Se conservan «1Platform Labs» (razón social), las cabeceras `X-1Platform-*`, los dominios, las rutas, los nombres de skill y el spec versionado.
- El encabezado «En qué se diferencia de la One Platform API» de Atlas conserva su ancla anterior.
- Nueva tarjeta para compartir enlaces (antes era la de Docusaurus) y favicon de One Platform; se retiran los recursos por defecto de Docusaurus sin uso.
- `check:brand-name` (y su self-test) impide que «1Platform» vuelva a las fuentes o al build.

## [Unreleased] — Tiendas en dirección de la plataforma

- «Sitios web y contenido» deja de decir que `POST /provisioning/tenants` es sólo para un dominio: una tienda puede crearse sin dominio, en una dirección de la plataforma. Nueva sección «Tienda sin dominio propio» en «Publicar un sitio con su dominio» con `GET /provisioning/platform-address`, el alta sin dominio y `PUT|DELETE /users/websites/{website_id}/custom-domain` (errores, estados de la conexión y nameservers de ejemplo). Disponible según la decisión de la plataforma (hoy no todas las cuentas la tienen habilitada; conectar un dominio propio requiere activación).

## [Unreleased] — One Platform

- La cabecera, el footer y la portada usan One Platform con el símbolo original. Se conserva la razón social y las rutas técnicas.
- El footer enlaza directamente a la guía MCP. El navbar reserva espacio para el nombre completo y la búsqueda en pantallas de laptop.
- El menú compacto mantiene su posición al salir de la búsqueda; la carga tardía del índice conserva el foco elegido por el visitante.

## [Unreleased] — Límites de uso de Atlas

- El `429 RATE_LIMITED` de la Atlas API trae ahora `Retry-After` (segundos hasta que
  se reinicia la ventana superada, al menos 1) y un cuerpo único
  `{"code": "RATE_LIMITED", "message": "Too many requests"}`. QA responde igual que
  producción, así que ya sirve para probar el manejo del `429`.
- `GET /tenants/by-host` y `POST /events` cuentan por la dirección real del cliente,
  tomada de `X-Forwarded-For` sólo cuando la solicitud llega desde un proxy de
  confianza; ya no comparten un único límite entre todos los clientes.
- Los contadores se comparten entre todas las instancias del servicio: el límite
  publicado es el efectivo, y un cliente que antes lo superaba sin recibir `429`
  puede verlo con hasta 4 veces menos solicitudes que las observadas hasta ahora.
  Guías actualizadas: Límites de uso, Entornos, Buenas prácticas y Errores (Refs #95).

## [Unreleased] — Índice móvil legible

- El índice de documentación usa tintas legibles sobre el fondo oscuro del menú
  móvil, también en texto secundario y código. Conserva el foco y el cierre con
  Escape; el guard de navegador mide contraste a 320/390 px y comprueba escritorio
  con un control negativo del color anterior (Refs #83).

## [Unreleased] — Acceso desde el portal

- «Acceder» en la navegación y «Acceder / Solicitar acceso» en el pie, coordinados
  con el website. En móvil se conserva el drawer nativo, su foco y cierre con Escape.
- Guards del HTML y del navegador verifican destinos, visibilidad y ausencia de
  solapamiento. La publicación depende de activar las rutas en el website;
  ver `docs-internal/infrastructure-access.md`.

## [Unreleased] — Lectura móvil y carga de guías

- El título de portada ajusta su tamaño al ancho móvil y conserva las palabras completas desde 320 px.
- Las guías pintan sin descargar el runtime de la referencia; sólo la ruta interactiva lo carga y retira sus solicitudes pendientes al abandonarla.

## [Unreleased] — Identidad digital de 1Platform

- Logo digital v2 en la cabecera, el menú móvil y el pie compartido, con la
  composición del prototipo: 180 px en escritorio, 160 px en cabeceras móviles
  y versión blanca sobre las superficies oscuras.
- Favicon de la misma identidad. Los archivos originales conservan sus bytes;
  el encuadre de los márgenes transparentes se resuelve con CSS.

## [Unreleased] — Textos y accesibilidad del portal

- Trato de usted en la documentación vigente de 1Platform y Atlas, las tarjetas
  y sus descripciones, conservando ejemplos de código y destinos técnicos.
- Nombre accesible «Buscar» en el input de búsqueda local mediante un parche
  pnpm versionado. CI comprueba el control concreto en docs y referencia API,
  tanto en HTML como tras hidratar e interactuar en escritorio y móvil.
- Saneamiento de credenciales ilustrativas cortas y abreviadas en OpenAPI;
  claves de aplicación, usuario, servicio e integración mantienen marcadores
  distintos. Los contratos y sus formatos estructurales se preservan.
- Guards de tono y credenciales con controles negativos, exclusiones de
  literales y comprobación del corpus generado, ejecutados en CI.

## [Unreleased] — Infraestructura de 1Platform

- Guía de primeros pasos con la composición aprobada, Manrope autoalojada,
  navbar navy opaco de 82 px y tokens compartidos con el website. Una identidad
  pública, sin resolución de tenants ni selector de marca.
- Navegación comercial y footer coordinados con el website, retorno en español,
  contacto vigente y orígenes públicos configurables por entorno.
- Raíz, `/docs`, quick-start y la vista general anterior abren Primeros pasos;
  `/api-docs` conserva su enlace a la referencia. Redirects HTML y HTTP 301
  empaquetados, con rutas técnicas y búsqueda local preservadas.
- Referencia alojada mediante los hooks del plugin oficial y la API pública de
  Scalar: catálogo, solicitudes, autenticación, esquemas, respuestas y búsqueda
  nativos. Ejemplos navy legibles; asistentes externos sin configurar desactivados.
- Accesos móviles al sidebar real de Docusaurus y al catálogo nativo de Scalar,
  foco dentro del menú y devolución al control que lo abrió. Servidores del banco
  por API y proxy directo configurables, con validación de URL y pruebas sin red.
- Contratos OpenAPI completos actualizados, con aliases derivados de cada
  operación y ejemplos de credenciales saneados. La guía distingue claves API
  de JWT y utiliza la ruta existente `/api/v1/users/profile`.
- Guards de anclas, credenciales ilustrativas y aliases, más contraste de sintaxis
  de código y revisión del HTML construido. Las capturas, CI y el banco E2E real
  se registran por separado; un guard verde no declara aprobación visual.
- Tablas nativas de Scalar desplazables dentro de la columna a 360 px, con
  navegación por teclado y sin desbordamiento de la página.
- Contrato nginx activo con redirecciones HTTP301, query preservada y health de
  índice explícito, probado en un contenedor local de su versión fijada.
- Probe QA con checksum, origen y versión terminal exacta del activador. Adaptador
  del docroot con backup verificado, sin alterar cron ni el core de activación;
  fallback público de 130 s con regresión de rollback tardío a 90 s.

## [Unreleased]

### Changed
- **`journeys/autenticacion` — Paso 2 (`POST /users`)**: aviso de que la `api_key` del alta se rota en el
  primer ingreso de la persona por enlace mágico (1platform-api#789). Todas las credenciales emitidas antes de
  verificar el correo dejan de funcionar y `POST /users/token` con la clave vieja responde `401`. Sólo afecta al
  flujo híbrido (alta servidor a servidor + la persona entra al panel con la misma cuenta).

### Added
- **Cinco filas nuevas en `saas/1platform-api/capacidades`**: Envíos, Publicidad, Enlaces de cobro, Terminales de pago y Suscripciones — las capacidades que llevaban tiempo en producción y no estaban en el mapa. Sólo filas que enlazan a la referencia generada, sin prosa de contrato: ninguna de las cinco tiene un orden obligatorio que la referencia no pueda expresar, y un recorrido escrito a mano se desincroniza.
- **`scripts/check-api-anchors.mjs`** — la tabla de capacidades es enteramente anclas a la referencia, y hasta ahora nada las verificaba. `onBrokenAnchors: 'throw'` era la respuesta obvia y se probó primero: sobre un árbol **sin una sola fila nueva** falla el build reportando **las 21 anclas existentes** como rotas, incluidas las que funcionan en el sitio en vivo. La causa es estructural — la referencia es un plugin de Scalar que renderiza en el navegador, así que en tiempo de build ninguno de sus `id` existe. Este chequeo mide en cambio la mitad que sí se rompe en silencio: que el slug nombre un tag que **existe en el mismo spec que la referencia renderiza**, que es lo que falla con un typo o con un renombre aguas arriba. Trae self-test (5 casos, dos de ellos negativos), un piso que revienta si el escáner deja de encontrar anclas, y queda cableado en `ci.yml` con su self-test delante. Medido: 70 anclas, todas válidas.

### Changed
- **Dropdown de Soluciones: de cinco a siete entradas** (Envíos y Publicidad, antes de Whitelabel). `CLAUDE.md` declara este dropdown espejo del `solutionsSubItems` del sitio, y el sitio creció a siete en la misma épica: dejarlo en cinco volvía falso el contrato el día que se escribió. Contrato actualizado con el orden y con el motivo (las cinco primeras son capacidades de comercio, las dos últimas de plataforma).
- **`scripts/check-tells.sh`** — la lista de nombres de proveedor incorpora la familia publicitaria, la misma que el sitio. La forma acotada de `meta` no es una preferencia: la palabra desnuda casa con los elementos `<meta>`. Medido sobre el chrome de este repo antes de escribirla: 0 hallazgos. Y queda dicho en el propio script qué **no** compra esa extensión — la regla cubre el chrome y no `docs/**`, que es justo donde vive la fila de publicidad que la motivó.
- **`flows/payments-and-subscriptions`**: `customer_email` documented in step 3 — the merchant hands us their BUYER's address at creation and 1Platform emails them the receipt when the payment is approved (the gateway sends the buyer nothing). Covers the optional 254-character format, the `400` raised before the gateway is contacted, the outcome table stating that only `approved` mails anybody, the fact that the value is never echoed back by any response, that a redelivered callback does not produce a second email, a warning that the receipt never substitutes the webhook as the thing that settles an order, and an explicit note not to use `metadata.userId` for this (that value is forwarded to the gateway as the payer identifier and triggers no email). Added to the request field table and the end-to-end example

### Changed
- **`webhooks/receiving-notifications`**: `status` documented as always concordant with `event`, plus a dated note on the defect corrected on 2026-08-18 (it used to carry the status the transaction had at CREATION time — normally `created` — next to the right `event`, so a handler routing on `status` recorded approved payments as pending). The status enum row for `created` now says outright that it never arrives in a notification
- **`webhooks/configuring-urls`**: two sections added — the registered URL is requested verbatim, **query string included** (only the host is matched against the allowlist), and `headers`, which are now delivered on every attempt with the rules verified at save time (20 max, valid HTTP field name, printable ASCII value, reserved names refused with `422`). Includes a dated note that before 2026-08-18 only six header names travelled and everything else was dropped without a word
- **`webhooks/retry-and-delivery`**: the custom-headers row no longer describes the retired six-name allowlist; `2xx` marked as the only response that counts as a delivery, `payment_webhook.rejected` documented as the log line for everything else, and a dated note that until 2026-08-18 any response below `500` was recorded as a success and the event discarded on the first attempt
- **`flows/payments-and-subscriptions`**: `return_url` documented in step 3 — HTTPS, host registered via `POST /webhooks/config/domains` (no DNS verification), the `{{transaction_id}}` / `{{merchant_reference}}` placeholders, the `400` when the host is not registered, and a warning that it is a browser redirect and never a substitute for the webhook
- **Solutions navbar item** converted from a single link to a Docusaurus `type: 'dropdown'` so the developer-docs navbar mirrors the website's new hybrid Solutions dropdown. Dropdown items (in order): Online Store, Website Builder, AI Content, Whitelabel Dashboard, Payments & Invoicing, View all solutions. All targets `_self` and point at `https://1platform.pro/...`. Parent `href` keeps Solutions itself navigable to `/solutions/`. Item list documented as source of truth in `CLAUDE.md` Navbar contract and paired with the website's `Header.astro` `solutionsSubItems` array.
- **`webhooks/configuring-urls`**: Update the example webhook receiver from `api.bowerbird.pro` to `api.bowerfans.com` to match the customer's settled product domain. Documentation example only — no contract change

## [0.18.0] - 2026-04-29

### Added
- **Webhook Integration section (6 new pages)** — Dedicated category covering the outbound webhook contract from end to end:
  - `webhooks/overview` — Mermaid sequence diagram of the buyer → merchant → 1Platform → upstream → merchant flow plus the canonical event list (`on_approved`, `on_denied`, `on_cancelled`, `on_expired`, `on_dismiss`)
  - `webhooks/security` — HMAC-SHA256 signing scheme: `X-Webhook-Signature: sha256=<hex>` + `X-Webhook-Timestamp` (epoch seconds), 5-minute replay window, body canonicalization rules, and verification snippets in Python / TypeScript / PHP. Includes a `:::danger` callout that secret rotation is irreversible
  - `webhooks/receiving-notifications` — Canonical outbound payload schema with the dual-currency contract (`amount` in provider currency vs `merchant_amount` for ledgering), echoed `metadata` and `merchant_reference`, and the FSM table for inbound statuses
  - `webhooks/configuring-urls` — How to register allowed domains, declare per-event handler URLs, remove domains, and rotate the signing secret
  - `webhooks/retry-and-delivery` — At-least-once delivery semantics, backoff schedule, dead-letter behaviour, and merchant idempotency requirements (`transaction_id + event`)
  - `webhooks/code-samples` — Multi-language verification + dispatch examples in Python (`httpx` + `hmac`), TypeScript/Node (`fetch` + `node:crypto`), PHP (`cURL` + `hash_hmac`)
- **Reference section (7 new pages)** — Canonical lookup tables that previously lived only in flow walkthroughs:
  - `reference/environments` — Production vs QA base URLs, key scoping rules, and runtime environment discovery via `GET /health` `data.environment`
  - `reference/glossary` — Authoritative names for every identifier in the API (`transaction_id`, `external_transaction_id`, `merchant_reference`, `metadata`, `payment_gateway_id`, `app_token`, `user_token`, `webhook_secret`) with deprecation note on `externalId`
  - `reference/error-codes` — Unified catalogue of every machine-readable `data.code` value (`PAYMENT_GATEWAY_NOT_CONFIGURED`, `CURRENCY_NOT_SUPPORTED`, `PAYMENT_PROVIDER_TIMEOUT`, `REFUND_NOT_SUPPORTED`, `DOMAIN_ALREADY_REGISTERED`, `URL_HOST_NOT_ALLOWED`) with HTTP status, meaning, and recommended client behaviour
  - `reference/rate-limits` — All `*_LIMIT` constants from `app/core/rate_limit.py` plus the SHA-256 key derivation rule
  - `reference/troubleshooting` — Catalogue of non-obvious failure modes (502 with HTML, 401-on-every-call, webhook signature mismatches) with concrete fixes
  - `reference/testing` — Sandbox tenant guidance, test card numbers, and webhook replay with `ngrok` / `smee`
  - `reference/response-format` — The two response wrappers (client-facing `{success, data, msg}` vs inbound webhook `{status, message}`) and how outbound webhooks are domain-specific

### Changed
- **`flows/payments-and-subscriptions`**: Step 3 rewritten with a `:::warning` prerequisite callout citing 422 / `PAYMENT_GATEWAY_NOT_CONFIGURED`; new explanation of `usd_amount` (merchant currency) vs `amount` (provider currency) vs `currency_provider`; new Refund section documenting the 501 stub; added Token Caching tip in Step 0/1; added Idempotency note in Step 3 recommending `merchant_reference` for reconciliation; added FSM table summarising inbound transaction statuses
- **Sidebar**: Added two new top-level categories — **Webhook Integration** (above Reference) and **Reference** (above Flows). Existing flows category and ordering unchanged
- **Theme**: Forced light mode permanently (`darkMode: false`, `forceDarkModeState: 'light'`, `hideDarkModeToggle: true`, navbar `colorMode.disableSwitch: true`) to match the 1Platform Design System and remove a UI toggle that contradicted the documented "light by default" policy

## [0.17.0] - 2026-04-27

### Added
- **Dashboard Overview flow** — End-to-end flow for bootstrapping a whitelabel dashboard via `GET /dashboard/bootstrap` (branding, theme, layout, modules, feature flags), `GET /dashboard/i18n` and `GET /dashboard/i18n/{lang}` for localized strings (with 304 Not Modified caching), and `GET /dashboard/summary` for home KPIs (balance, unread notifications, resource counters)
- **Dashboard Settings flow** — CRUD on app-level key/value settings: list (`GET /settings`), upsert (`PUT /settings`), read by key (`GET /settings/{key}`), and delete (`DELETE /settings/{key}`). `PUT` is idempotent for safe retries
- **Magic Link Authentication flow** — Passwordless email auth: request a magic link, exchange the single-use token for an access + refresh token pair (`POST /auth/user/magic-link/verify`), rotate refresh tokens (`POST /auth/user/refresh`), and revoke sessions (`POST /auth/user/logout`)
- **Notifications flow** — In-app notification feed with severity (`info`, `success`, `warning`), per-user or global broadcast targeting (`POST /notifications`), mark-as-read (`PATCH /notifications/{id}/read`), and a dedicated unread-count endpoint for navbar badges
- **Referrals flow** — Resolve a referral code to its destination payload (`code`, `valid`, `referrer_username`, `signup_url`) via `GET /referrals/{code}` for public landing pages
- **Support flow** — Embed a help center: list and create tickets with priority and status, append threaded user/agent replies (`POST /support/tickets/{id}/reply`), and serve a public FAQ catalog (with admin-only publishing)
- **Tasks flow** — Personal task list with `todo` / `in_progress` / `done` lifecycle, optional due dates, and automatic `completed_at` tracking when status moves to `done`
- **Webhook Configuration flow** — Configure outbound webhooks: register allowed domains (returns the initial signing secret), declare per-event handler URLs (`on_approved`, `on_denied`, `on_cancelled`, `on_expired`, `on_dismiss`), remove domains, and rotate the HMAC signing secret
- **List Plans step in Payments & Subscriptions flow** — Documents the new `GET /api/v1/plans` endpoint for enumerating active billing plans (`free`, `payg`, `subscription`) before initiating an upgrade

### Changed
- **Sidebar**: Added 8 new flow entries (alphabetical from position 14 onward); kept `generate-invoice` at position 1 and `user-onboarding` at position 2 per the canonical ordering
- **Homepage**: Added 8 new flow cards to the `quickLinks` array, reordered all flow cards by `sidebar_position` for visual alignment with the sidebar; total now 21 flows + API Reference + OpenAPI Spec
- **Payments & Subscriptions flow**: Renumbered consumption steps (history → 7, summary → 8) to accommodate the new "List Available Plans" step at position 6

## [0.14.0] - 2026-04-07

### Added
- **402 error codes**: Added `402 Insufficient balance` error responses to AI generations (comments, images, profiles), content generation, keyword research, indexing, Search Console, legal pages, and link-building endpoints
- **422 error codes**: Added missing `422 Validation error` responses to user onboarding, website management, and Search Console endpoints
- **Homepage quick links**: Added Google AdSense and Domain Management flow cards to the developer docs homepage
- **Link-building tip**: Added admonition documenting all marketplace actions (`orders`, `sync`, `accept_order`, etc.)

### Changed
- **Image provider values**: Changed `"pixabay"`/`"pexels"` to `"default"`/`"alternative"` in all content generation examples and validations
- **Keyword response field**: Renamed `domain` to `lookup_key` in keyword-by-domain response to match API
- **Topic keyword response**: Updated response example with fuller structure (`total`, `categories`, `country`, `title`, `url` fields)
- **Analytics response**: Added `"data": null` to MP event, disconnect, and deprovision responses
- **Website duplicate error**: Changed from `400` to `409` for duplicate website creation
- **User onboarding**: Added `401` error for invalid app token on user creation
- **OpenAPI spec**: Updated `ReportPeriod` schema references — Analytics uses `ReportPeriod` (with `12m`), AdSense uses `app__models__adsense__ReportPeriod` (without `12m`)

## [0.12.0] - 2026-04-06

### Added
- **Generate Invoice flow**: Added Step 2d — person lookup by CUI/DPI (`POST /api/v1/identify`) for pre-filling invoice receptor data
- **AI Agents flow**: Added Step 8b — get agent by ID (`GET /agents/{agent_id}`) and Step 11b — get action by ID (`GET /agent-actions/{action_id}`)

### Changed
- **Sidebar**: Cleaned up duplicate flow entries after upstream merge

## [0.10.0] - 2026-04-06

### Added

- **Google AdSense flow** (`docs/flows/google-adsense.mdx`) — 17-step guide covering the full AdSense integration: OAuth authorization, account connection, site management, earnings overview/by-page/custom reports, alerts, policy issues, disconnect, and repair.
- **Domain Management flow** (`docs/flows/domain-management.mdx`) — 17-step guide covering domain registration, DNS record management, nameserver configuration, WHOIS privacy, domain transfers, renewals, registrar locks, and operations history.
- **Consumption tracking** in Payments & Subscriptions flow — Step 6 (`GET /users/consumption`) for paginated consumption history and Step 7 (`GET /users/consumption/summary`) for aggregated cost breakdowns by operation type.
- Homepage cards for Google AdSense and Domain Management flows.

### Changed

- Updated `sidebars.ts` to include `google-adsense` and `domain-management` entries.
- Updated `payments-and-subscriptions.mdx` description, overview, end-to-end example, quick reference, and checklist with consumption endpoints.
- Refreshed OpenAPI spec from Production API.

## [0.8.0] - 2026-03-28

### Added

- **Google Analytics flow** (`docs/flows/google-analytics.mdx`) — 18-step guide covering the full GA4 integration lifecycle: OAuth authorization, property provisioning, tracking tag installation, custom dimensions, key events, site overview/realtime/per-page metrics, Measurement Protocol events, disconnect, and deprovision.
- **Revoke tokens step** in User Onboarding flow — Step 4 (`POST /users/revoke-tokens`) for invalidating all user JWT tokens.
- **Keywords by topic step** in Generate AI Content flow — Step 2b (`POST /posts/keywords/topic/`) for discovering SEO keywords by topic instead of domain.
- Homepage card for Google Analytics flow in `quickLinks` array.

### Changed

- Updated `sidebars.ts` to include `google-analytics` entry.
- Updated `generate-ai-content.mdx` quick endpoint reference and checklist with keywords/topic.
- Updated `user-onboarding.mdx` quick endpoint reference, checklist, and end-to-end example with token revocation.
- Refreshed OpenAPI spec from Production API (PRODv1.7.2 — includes 18 new Analytics endpoints).

## [0.6.0] - 2026-03-21

### Added

- **AI Agents flow** (`docs/flows/ai-agents.mdx`) — 19-step guide covering the full agent lifecycle: catalog browsing, wizard-based creation, direct API creation, run execution, human-in-the-loop actions, metrics, and CRUD operations.
- **Activity Logs flow** (`docs/flows/activity-logs.mdx`) — 6-step guide for listing, inspecting, registering client-side events, and clearing API activity logs.
- **Branch management** in Generate Invoice flow — Steps 2b (Create Branch) and 2c (Get Branch Details) for multi-establishment businesses using TribuTax.
- Homepage cards for Activity Logs and AI Agents in `quickLinks` array.

### Changed

- Updated `sidebars.ts` to include `activity-logs` and `ai-agents` entries.
- Updated homepage `quickLinks` — AI Generations icon changed from robot to masks to avoid conflict with AI Agents.
- Updated `generate-invoice.mdx` quick endpoint reference table with branch endpoints.
- Updated `generate-invoice.mdx` unimplemented endpoints section (split Business/Branch update items, added List Branches).

## [0.5.3] - 2026-03-19

### Changed

- Bumped version (patch).
- Updated OpenAPI spec from Production API.

## [0.5.0] - 2026-03-13

### Added

- Minor version bump.

## [0.3.0] - 2026-03-07

### Added

- 6 new integration flows: User Onboarding, AI Generations, External Integrations, Generate AI Content, Manage Websites, Payments & Subscriptions.

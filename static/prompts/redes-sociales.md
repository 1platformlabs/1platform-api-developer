# Redes sociales

## Antes de implementar con el MCP

Use el MCP de One Platform antes de escribir código. Busque el producto con `docs_search`; use `docs_get_page`
para leer `/docs/saas/1platform-api/redes-sociales` y las skills `/skills/1platform-hub/SKILL`, `/skills/redes-sociales/SKILL`.
Consulte `api_get_operation` con el `operationId` de cada llamada que vaya a implementar: valide método, ruta,
campos, autenticación y errores. No invente operaciones cuando el contrato no las encuentre.

Para las herramientas operativas, seleccione el toolset `social` y compruebe lo que su cliente lista.
Las tres herramientas de documentación funcionan sin claves. Leer el contrato no significa que esa operación
pueda ejecutarse como herramienta MCP: implemente por REST las operaciones que no estén disponibles.
Si el MCP no está conectado, siga https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md;
mientras tanto, consulte la guía en Markdown y el OpenAPI públicos e indique que no verificó el MCP.

Trabaje en QA por defecto. Mantenga claves y tokens en el servidor; canjee las claves por JWT según la skill común.
Implemente y pruebe el flujo sin ejecutar escrituras sobre cuentas reales. Una ejecución que cambie datos o
comprometa dinero requiere un pedido explícito; no confunda preparar código con operar la API.

## Implementación

Requiere la skill `1platform-hub`. Redes sociales se habilita por espacio de trabajo: consulte primero
`GET /api/v1/social/config` (`enabled`, redes disponibles, aprobación, precio, `formats_enabled` y `format_rules`).

1. Un administrador conecta las cuentas: `POST /api/v1/social/connection/{network}/authorize` (URL para una ventana
   emergente), `GET /api/v1/social/connection/{network}/pages` y `POST /api/v1/social/accounts`.
2. `POST /api/v1/social/media` sube cada imagen o video (`multipart/form-data`, parte `file`).
   Un video de más de 100 MB va por partes: `POST /api/v1/social/media/uploads` (`filename`, `bytes`), un `PUT` por parte
   en `/{upload_id}/parts/{part}` con el tamaño exacto de `part_bytes`, y `POST …/complete`. El `id` es el `upload_id`.
   Con `send_to: storage`, `part_urls` trae una dirección firmada por parte: un `PUT` simple, sin tokens; no la guarde.
   En `youtube` son obligatorios `title` y `privacy` (`public`, `unlisted`, `private`); no hay campo para pedir un Short:
   lo decide la red, y `youtube_format` lo informa.
3. `POST /api/v1/social/posts` crea un borrador con `text`, `media_ids` y `account_ids`. En `instagram` y `facebook`
   el formato va en `network_options.instagram|facebook.format`: `post` (predeterminado), `reel` (un video) o `story`
   (una imagen o un video de 3 a 60 s; la red no muestra el texto). Errores: `422` `social_format_media`,
   `social_video_too_short`, `social_video_too_long` y `409` `social_format_unavailable`.
4. `PATCH /api/v1/social/posts/{post_id}` combina `network_options` por clave: omitir `instagram`/`facebook` conserva
   el formato y `null` lo borra.
5. `POST /api/v1/social/posts/{post_id}/submit` con `publish_at` programa o envía a aprobación. Programar deja la
   publicación en cola para salir en la red, donde se cobra: no lo ejecute sin confirmación del desarrollador.
6. `GET /api/v1/social/posts/{post_id}` muestra cada destino (`targets`): estado, formato, `permalink`, `failure_code`
   y `hold_reason`. Un destino `uncertain` se resuelve con `POST /api/v1/social/targets/{target_id}/resolve`.
7. Borradores desde otras secciones (si `source_drafts_enabled`): `POST /api/v1/social/posts/from-studio-asset`
   (`asset_id`, `format`), `POST /api/v1/social/posts/from-site-blog-post` (`website_id`, `locale`, `slug`, `format`)
   y `POST /api/v1/social/posts/from-sales-offer` (`offer_id`, `link`, `format`, `locale`). Nacen sin cuentas de
   destino, con `origin`; repetir devuelve el mismo borrador (`reused: true`). Crear el borrador no se cobra.
8. `submit` y `approve` devuelven `warnings` (`social_balance_short` sólo para quien paga); `POST /api/v1/social/balance-outlook`
   lo anticipa sin efectos. `POST /api/v1/social/comments/{comment_id}/lead` (si `comment_leads_enabled`) crea un cliente
   potencial de Ventas que sólo referencia el comentario: no lo ejecute sin confirmación del desarrollador.
9. Perfil público de una página (cuentas con `page_profile_editable`, sólo administradores):
   `GET /api/v1/social/accounts/{account_id}/page-profile` lo lee y `PATCH` en la misma ruta cambia `about`, `website`,
   `picture_media_id` y `cover_media_id`. Un `200` no significa que todo cambió: revise `results` por campo. El cambio
   es público al instante y no se guarda el valor anterior: no lo ejecute sin confirmación del desarrollador.
10. Revisión diaria de las redes (si `review_enabled` de `GET /api/v1/social/config`; la enciende el equipo de la
    plataforma por espacio): `GET /api/v1/social/review` devuelve por sitio y red `connected`, `publishing` y `linked`.
    `x`, `tiktok` y `linkedin` no se leen (`platform_only`). `unreadable` o `unknown` significan que no se comprobó:
    no lo presente como falla. Un administrador puede usar `PATCH /api/v1/social/review/settings`
    (`auto_fix`, `assignee_user_id`), `PUT /api/v1/social/review/accounts/{account_id}` (`host` o `ignored`, uno solo),
    `PUT /api/v1/social/review/sites/{host}/networks/{network}` (`used`) y `POST /api/v1/social/review/run`
    (`202`; consulte hasta que `checking` sea `false`;
    además del límite por minuto de
    cualquier escritura, 6 por hora y portafolio; después `429` `social_review_too_many`). Con las acciones encendidas, una revisión puede corregir
    enlaces públicos y abrir tareas: no la lance ni cambie ajustes sin confirmación del desarrollador.

Con el servidor MCP (toolset `social`): leer configuración, cuentas, publicaciones, calendario, comentarios, analítica
y perfil de una página;
subir una imagen, o un video con `createSocialMediaUpload` y `completeSocialMediaUpload`; crear y editar un borrador con
su formato, programarlo, moverlo y cancelarlo; cambiar el perfil de una página; leer la revisión, lanzarla
y guardar sus ajustes y decisiones. Publicar al instante, aprobar,
responder comentarios, los borradores desde otras secciones, el anticipo de saldo y el comentario a cliente potencial
van por REST.

Guía: https://developer.1platform.pro/docs/saas/1platform-api/redes-sociales.md

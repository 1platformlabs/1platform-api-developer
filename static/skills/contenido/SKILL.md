---
name: contenido
description: Investigar keywords, generar artículos, seguir su trabajo y pedir la indexación de la página publicada con la One Platform API.
---

# Contenido

## Consulta con el MCP

Antes de implementar, use el MCP de One Platform: busque el tema con `docs_search` y lea
`/docs/saas/1platform-api/sitios-web-y-contenido/generar-contenido` mediante `docs_get_page`.
Use `api_get_operation` con cada `operationId` de la guía para comprobar el contrato vigente. Las consultas de
documentación no requieren claves. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md y consulte las fuentes públicas;
indique esa limitación. No invente herramientas operativas: compruebe cuáles lista el MCP y use REST para las demás.
Implemente en QA; ejecutar escrituras requiere un pedido explícito, aunque el código ya esté preparado.


Requiere la skill `1platform-hub` y un sitio registrado (skill `sitios-web`). Sin el módulo de sitios web, `403`
`module_disabled`.

1. Keywords: `POST /api/v1/posts/keywords/` para un dominio y `POST /api/v1/posts/keywords/topic/` para un tema.
2. `POST /api/v1/posts/content/` encola un artículo. Generar contenido cobra saldo: sólo con confirmación del
   desarrollador.
   Envíe `X-Idempotency-Key` (una por artículo) y repita con la misma clave si la llamada se corta; `409` `content_idempotency_key_reused` significa que la clave ya nombró otro artículo.
3. `GET /api/v1/posts/content/jobs/{job_id}` hasta que el trabajo termine; `GET /api/v1/users/categories` para
   clasificar.
4. `POST /api/v1/posts/indexing/` pide la indexación de la URL ya publicada.
5. `GET /api/v1/users/websites/{website_id}/searchconsole/performance` para el rendimiento de búsqueda de un sitio
   verificado.

Con el servidor MCP (toolset `sites`): artículos, trabajos de generación, categorías y rendimiento de búsqueda, sólo
lectura. El MCP no genera contenido ni pide indexaciones.

Guía: https://developer.1platform.pro/docs/saas/1platform-api/sitios-web-y-contenido/generar-contenido.md

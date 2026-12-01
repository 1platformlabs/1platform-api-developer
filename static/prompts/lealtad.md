# Lealtad

## Antes de implementar con el MCP

Use el MCP de One Platform antes de escribir código. Busque el producto con `docs_search`; use `docs_get_page`
para leer `/docs/saas/1platform-api/lealtad` y las skills `/skills/1platform-hub/SKILL`, `/skills/lealtad/SKILL`.
Consulte `api_get_operation` con el `operationId` de cada llamada que vaya a implementar: valide método, ruta,
campos, autenticación y errores. No invente operaciones cuando el contrato no las encuentre.

Lealtad no tiene herramientas operativas en el MCP: sólo funcionan sin claves las tres herramientas de documentación.
Implemente las operaciones por REST. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md; mientras tanto, consulte la guía en
Markdown y el OpenAPI públicos e indique que no verificó el MCP.

Trabaje en QA por defecto. Mantenga claves y tokens en el servidor; canjee las claves por JWT según la skill común.
Implemente y pruebe el flujo sin ejecutar escrituras sobre cuentas reales. Una ejecución que cambie datos o
comprometa dinero requiere un pedido explícito; no confunda preparar código con operar la API.

## Implementación

Use la skill `1platform-hub`. Lealtad se habilita por espacio de trabajo y depende de Cupones; apagado, `403` con
`LOYALTY_DISABLED`. Lealtad no está en el servidor MCP (mueve saldo): implemente todo por REST.

1. `POST /api/v1/loyalty/programs` crea el programa vivo del emisor: `goal` (2 a 20), `min_amount_minor`, `currency`,
   `max_per_day` (`1` o `null`) y `reward` (`type` `percentage` o `fixed`, `value_minor`, `valid_days`). Un segundo
   programa vivo responde `409` `LOYALTY_PROGRAM_EXISTS`. `GET /api/v1/loyalty/programs` lista y `GET|PATCH
   /api/v1/loyalty/programs/{id}` consulta y edita; `status` pausa, reactiva o archiva (archivar es final).
2. `POST /api/v1/loyalty/programs/{id}/events` registra una visita o compra con `identity` (`kind` `phone` en E.164
   con `+`, `email` o `external`), `amount_minor`, `currency` y `occurred_at`. La cabecera `Idempotency-Key` es el
   `event_ref` y es obligatoria: un reintento devuelve `200` con el mismo resultado; el mismo `event_ref` con otro
   cuerpo, `409` `LOYALTY_EVENT_CONFLICT`. Un evento bajo el mínimo, de otra moneda o sobre el tope diario queda
   `ignored` con su `reason`; al completar la tarjeta la respuesta trae `reward` (con `code` sólo si `state` es `issued`).
3. `POST /api/v1/loyalty/programs/{id}/events/{event_ref}/reverse` revierte un evento; es idempotente y responde `200`.
4. `GET /api/v1/loyalty/programs/{id}/member?identity=kind:value` devuelve el progreso y los premios del miembro, con la
   misma forma exista o no (sin oráculo). No lo use para sondear en un ciclo: tiene su propio límite.
5. La identidad la atestigua usted: el servidor no verifica a su cliente ni le envía mensajes; avíselos usted.
6. Una tienda usa la llave de servicio `Bearer ak-svc-…` con capacidad `loyalty.store` en
   `/api/v1/integrations/loyalty/stores/{slug}`: `GET|PUT /program`, `POST /events`, `POST /events/{event_ref}/reverse`
   y `GET /member`. Cada premio emitido se cobra a la tienda o al espacio: no ejecute eventos de prueba contra una
   cuenta real sin confirmación del desarrollador.
7. Errores: `LOYALTY_PROGRAM_PAUSED` (`409`, el evento no se guardó: reintente con la misma clave), `LOYALTY_RATE_LIMITED`
   (`429`), `LOYALTY_UNAVAILABLE` (`503`, no se pudo completar: reintente con la misma clave), `LOYALTY_INVALID` (`422`, con `data.reason`) y `LOYALTY_PROGRAM_NOT_FOUND` o `LOYALTY_STORE_NOT_ENABLED` (`404`).

Guía: https://developer.1platform.pro/docs/saas/1platform-api/lealtad.md

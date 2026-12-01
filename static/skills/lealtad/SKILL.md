---
name: lealtad
description: Contar visitas o compras de clientes en una tarjeta de sellos, premiar con un cupón de un solo uso, revertir eventos y consultar el progreso de un miembro con la One Platform API.
---

# Lealtad

## Consulta con el MCP

Antes de implementar, use el MCP de One Platform: busque el tema con `docs_search` y lea
`/docs/saas/1platform-api/lealtad` mediante `docs_get_page`.
Use `api_get_operation` con cada `operationId` de la guía para comprobar el contrato vigente. Las consultas de
documentación no requieren claves. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md y consulte las fuentes públicas;
indique esa limitación. Lealtad no tiene herramientas operativas en el MCP: use REST.
Implemente en QA; ejecutar escrituras requiere un pedido explícito, aunque el código ya esté preparado.


Requiere la skill `1platform-hub`. Lealtad se habilita por espacio de trabajo y depende de Cupones; apagado, `403` con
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

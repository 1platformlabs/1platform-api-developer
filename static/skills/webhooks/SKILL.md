---
name: webhooks
description: Recibir webhooks de la One Platform API con verificación de firma HMAC-SHA256, ventana de repetición e idempotencia.
---

# Webhooks

## Consulta con el MCP

Antes de implementar, use el MCP de One Platform: busque el tema con `docs_search` y lea
`/docs/saas/1platform-api/reference/webhooks-security` mediante `docs_get_page`.
Use `api_get_operation` con cada `operationId` de la guía para comprobar el contrato vigente. Las consultas de
documentación no requieren claves. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md y consulte las fuentes públicas;
indique esa limitación. No invente herramientas operativas: compruebe cuáles lista el MCP y use REST para las demás.
Implemente en QA; ejecutar escrituras requiere un pedido explícito, aunque el código ya esté preparado.


1. Endpoint HTTPS `POST` que lee el **cuerpo crudo** antes de parsearlo.
2. Firma: `X-Webhook-Signature` con formato `sha256=<hex>`. Calcule HMAC-SHA256 con el secreto del espacio de
   trabajo sobre `"{X-Webhook-Timestamp}." + cuerpo crudo` y compare en tiempo constante.
3. Rechace con `401` una firma inválida o un `X-Webhook-Timestamp` con más de 5 minutos de desfase.
4. Procese cada evento una sola vez: guarde el par (identificador del recurso, evento) y responda `200` a un
   duplicado sin reprocesarlo. En `on_invoicing_ready` y `on_invoicing_failed` (activación de facturación, sin transacción) la identidad es `event_id`; `ready` es definitivo y un `failed` posterior se ignora.
5. Responda `2xx` rápido y haga el trabajo en segundo plano; la plataforma reintenta lo que no recibe.
6. La configuración de las URL se consulta con `GET /api/v1/webhooks/config/` y se administra desde el Panel.

Seguridad y ejemplos: https://developer.1platform.pro/docs/saas/1platform-api/reference/webhooks-security.md

El MCP permite consultar la documentación de webhooks, pero no administra sus destinos ni sus secretos.

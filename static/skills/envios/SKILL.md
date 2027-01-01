---
name: envios
description: Registrar, cotizar, despachar, rastrear y cancelar envíos de un comercio con la One Platform API.
---

# Envíos

## Consulta con el MCP

Antes de implementar, use el MCP de One Platform: busque el tema con `docs_search` y lea
`/docs/saas/1platform-api/envios` mediante `docs_get_page`.
Use `api_get_operation` con cada `operationId` de la guía para comprobar el contrato vigente. Las consultas de
documentación no requieren claves. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md y consulte las fuentes públicas;
indique esa limitación. No invente herramientas operativas: compruebe cuáles lista el MCP y use REST para las demás.
Implemente en QA; ejecutar escrituras requiere un pedido explícito, aunque el código ya esté preparado.


Requiere la skill `1platform-hub`. El código de error de Envíos viaja en `data.code`.

1. `POST /api/v1/businesses/{businessId}/deliveries`: crea el envío en `draft` con la sucursal (`branch_id`), el
   punto de entrega (`dropoff`) y el paquete. Se puede editar con `PATCH` mientras está en `draft`.
2. Despacho con flota propia (`mode` `own_fleet`):
   `POST /api/v1/businesses/{businessId}/deliveries/{deliveryId}/dispatch` con el repartidor, y el avance con
   `POST /api/v1/businesses/{businessId}/deliveries/{deliveryId}/status` (`picked_up` antes de `delivered`).
3. Despacho con mensajería (`mode` `courier`): primero
   `POST /api/v1/businesses/{businessId}/deliveries/{deliveryId}/quote`, y al despachar envíe `expected_quoted_at`
   con el `quote.quoted_at` que vio. Despachar con mensajería pide un envío real: sólo con confirmación del
   desarrollador.
   Después de un error o corte al despachar, lea el envío antes de reintentar. Con `dispatch_in_doubt: true` no
   vuelva a despachar: una persona comprueba si la mensajería lo tiene y, sólo si no, desde `dispatch_confirmable_at`
   se envía `confirm_not_dispatched: true` con el `dispatch_attempt_ref` leído en `…/quote` o `…/return-to-draft`.
   Ante `409` `dispatch_attempt_changed`, lea otra vez y compruebe el intento nuevo; no lo reintente automáticamente.
4. Estado: `GET /api/v1/businesses/{businessId}/deliveries/{deliveryId}` (`getDelivery`) o
   `GET /api/v1/businesses/{businessId}/deliveries` (`listDeliveries`).
5. Cobro del envío: `GET /api/v1/businesses/{businessId}/deliveries/options` (`getDeliveryOptions`) dice si el espacio
   cobra los envíos (`shipping_charged`) y si puede ofrecer contra entrega (`cod_available`). Antes de despachar,
   muestre lo que responde `GET /api/v1/businesses/{businessId}/deliveries/{deliveryId}/settlement`
   (`getDeliverySettlement`); no calcule los montos. El envío sale del saldo retirable al despachar, se devuelve si
   se cancela, no se devuelve si la entrega falla, y lo cobrado (`cod_amount`, sólo al crear) se abona tras la
   entrega. Maneje `delivery_balance_insufficient` (422), `delivery_settlement_unavailable` y
   `delivery_settlement_store_conflict` (409). Si `shipping_charged` es `false`, `cod_amount` no mueve dinero en la
   cuenta.
6. Rastreo público para el destinatario: `GET /api/v1/deliveries/tracking/{handle}`, sin credenciales, con el
   `tracking_handle` del envío.
7. Cancelar: lea `can_cancel` y `cancel_mode` antes de ofrecerlo y llame a
   `POST /api/v1/businesses/{businessId}/deliveries/{deliveryId}/cancel`.

Guía: https://developer.1platform.pro/docs/saas/1platform-api/envios.md

El toolset `shipping` sólo consulta envíos; registrar, cotizar y despachar se implementa por REST.

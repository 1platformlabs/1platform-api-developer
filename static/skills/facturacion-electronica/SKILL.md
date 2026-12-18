---
name: facturacion-electronica
description: Emitir, consultar y anular facturas electrónicas FEL de Guatemala a nombre de un comercio con la One Platform API.
---

# Facturación electrónica (FEL, Guatemala)

## Consulta con el MCP

Antes de implementar, use el MCP de One Platform: busque el tema con `docs_search` y lea
`/docs/saas/1platform-api/facturacion-electronica/emitir-una-factura` mediante `docs_get_page`.
Use `api_get_operation` con cada `operationId` de la guía para comprobar el contrato vigente. Las consultas de
documentación no requieren claves. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md y consulte las fuentes públicas;
indique esa limitación. No invente herramientas operativas: compruebe cuáles lista el MCP y use REST para las demás.
Implemente en QA; ejecutar escrituras requiere un pedido explícito, aunque el código ya esté preparado.


Requiere la skill `1platform-hub`. Emitir y anular son actos fiscales: escriba ese código sólo con confirmación
explícita del desarrollador.

1. `GET /api/v1/businesses` (`listBusinessesForUser`) para el `businessId`.
2. `GET /api/v1/businesses/{businessId}/invoicing/activation`: sin activación, emitir responde `409`. La activación
   se hace una sola vez; el orden está en la guía. Tras validar el código, One Platform certifica una factura de prueba de Q1.00 a Consumidor Final que se anula sola; hasta entonces `ready` es `false`, `ready_at` es `null` y `verification` dice en qué va. Excluya de su conciliación las facturas con `is_activation_test` en `true`. No prometa plazos de activación.
3. `GET /api/v1/businesses/{businessId}/branches` para elegir la sucursal.
4. `POST /api/v1/businesses/{businessId}/invoices` (`createInvoice`) para emitir.
5. `GET /api/v1/businesses/{businessId}/invoices/{invoiceId}` (`getInvoice`) para el resultado certificado y
   `GET /api/v1/businesses/{businessId}/invoices/{invoiceId}/pdf` para el PDF.
6. `DELETE /api/v1/businesses/{businessId}/invoices/{invoiceId}` (`cancelInvoice`) para anular.
7. Costo: cada factura certificada tiene un costo por factura certificada, cobrado después de certificar a la cuenta pagadora del espacio (no a quien emitió). Rechazadas no se cobran; certificada y anulada sí, sin reembolso. El saldo nunca bloquea emitir: sin fondos el cobro queda pendiente. Aparece en `getBalanceHistory` como `invoice_certified` y en el estado de cuenta bajo `invoicing`. No hay campos nuevos ni precio publicado.

Guía: https://developer.1platform.pro/docs/saas/1platform-api/facturacion-electronica/emitir-una-factura.md

El toolset `invoicing` sólo consulta facturas; no emite ni anula documentos fiscales.

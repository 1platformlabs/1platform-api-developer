# Facturación electrónica con la One Platform API

## Antes de implementar con el MCP

Use el MCP de One Platform antes de escribir código. Busque el producto con `docs_search`; use `docs_get_page`
para leer `/docs/saas/1platform-api/facturacion-electronica` y las skills `/skills/1platform-hub/SKILL`, `/skills/facturacion-electronica/SKILL`.
Consulte `api_get_operation` con el `operationId` de cada llamada que vaya a implementar: valide método, ruta,
campos, autenticación y errores. No invente operaciones cuando el contrato no las encuentre.

Para las herramientas operativas, seleccione el toolset `invoicing` y compruebe lo que su cliente lista.
Las tres herramientas de documentación funcionan sin claves. Leer el contrato no significa que esa operación
pueda ejecutarse como herramienta MCP: implemente por REST las operaciones que no estén disponibles.
Si el MCP no está conectado, siga https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md;
mientras tanto, consulte la guía en Markdown y el OpenAPI públicos e indique que no verificó el MCP.

Trabaje en QA por defecto. Mantenga claves y tokens en el servidor; canjee las claves por JWT según la skill común.
Implemente y pruebe el flujo sin ejecutar escrituras sobre cuentas reales. Una ejecución que cambie datos, envíe
mensajes o comprometa dinero requiere un pedido explícito; no confunda preparar código con operar la API.

## Implementación

Implemente la emisión de facturas electrónicas FEL de Guatemala a nombre de un comercio (QA por defecto):

1. Obtenga el `businessId` con `GET /api/v1/businesses` (`listBusinessesForUser`).
2. Compruebe que la facturación del comercio está activa con
   `GET /api/v1/businesses/{businessId}/invoicing/activation`. Sin activación, emitir responde `409`; la activación
   se hace una sola vez y la guía explica el orden. Tras validar el código, One Platform certifica una factura de prueba de Q1.00 a Consumidor Final que se anula sola; hasta entonces `ready` es `false`, `ready_at` es `null` y `verification` dice en qué va. Excluya de su conciliación las facturas con `is_activation_test` en `true`. No prometa plazos de activación.
3. Elija la sucursal con `GET /api/v1/businesses/{businessId}/branches`.
4. Emita con `POST /api/v1/businesses/{businessId}/invoices` (`createInvoice`). Emitir es un acto fiscal: escríbalo
   sólo con la confirmación explícita del desarrollador.
5. Consulte el resultado certificado con `GET /api/v1/businesses/{businessId}/invoices/{invoiceId}` (`getInvoice`) y
   descargue el PDF con `GET /api/v1/businesses/{businessId}/invoices/{invoiceId}/pdf`.
6. Cada factura certificada tiene un costo por factura certificada, cobrado después de certificar a la cuenta pagadora del espacio (no a quien emitió). Rechazadas no se cobran; certificada y anulada sí. El saldo no bloquea emitir: sin fondos el cobro queda pendiente. Se ve en `getBalanceHistory` como `invoice_certified`. El contrato de emisión no cambió; no invente precios.
7. Anular (`DELETE /api/v1/businesses/{businessId}/invoices/{invoiceId}`, `cancelInvoice`) también es un acto fiscal.

Guía: https://developer.1platform.pro/docs/saas/1platform-api/facturacion-electronica/emitir-una-factura.md

El toolset `invoicing` sólo consulta facturas; no emite ni anula documentos fiscales.

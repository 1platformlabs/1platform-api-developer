# Autoridad

## Antes de implementar con el MCP

Use el MCP de One Platform antes de escribir código. Busque el producto con `docs_search`; use `docs_get_page`
para leer `/docs/saas/1platform-api/autoridad` y las skills `/skills/1platform-hub/SKILL`, `/skills/autoridad/SKILL`.
Consulte `api_get_operation` con el `operationId` de cada llamada que vaya a implementar: valide método, ruta,
campos, autenticación y errores. No invente operaciones cuando el contrato no las encuentre.

Autoridad no tiene toolset en el MCP: las tres herramientas de documentación funcionan sin claves, y todas las
operaciones se implementan por REST.
Si el MCP no está conectado, siga https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md;
mientras tanto, consulte la guía en Markdown y el OpenAPI públicos e indique que no verificó el MCP.

Trabaje en QA por defecto. Mantenga claves y tokens en el servidor; canjee las claves por JWT según la skill común.
Implemente y pruebe el flujo sin ejecutar escrituras sobre cuentas reales. Una ejecución que cambie datos o
comprometa dinero requiere un pedido explícito; no confunda preparar código con operar la API.

## Implementación

Use la skill `1platform-hub`. Autoridad se habilita por espacio de trabajo y por cuenta; apagada, `403` con
`module_disabled` o `authority_disabled`. Los montos van en USD como texto.

1. `GET /api/v1/authority/options` trae países, idiomas, precios, máximo de marcas y los objetivos que se pueden usar.
2. `POST /api/v1/authority/watches` crea la marca con `keyword`, `primary_url` y de uno a tres `markets`.
3. `POST /api/v1/authority/watches/{watch_id}/domains/verify` comprueba el TXT de `primary_proof.record`. Sin esa
   prueba no se escribe a nadie.
4. `POST /api/v1/authority/watches/{watch_id}/checks` pide una revisión con `Idempotency-Key` obligatoria (8 a 64
   caracteres) y `expected_price_usd` igual a `check_price_usd` de la marca. Responde `202`. Cobra saldo: no la
   ejecute sin confirmación del desarrollador.
5. `GET` sobre `checks`, `history`, `mentions` y `actions` de la marca siguen el resultado. En `own_best`, `null` es
   «medido y fuera de los primeros 30»; una clave ausente es «sin medir». No los muestre igual.
6. `PATCH /api/v1/authority/actions/{action_id}` edita un texto y `POST .../approve` lo aprueba, siempre con el
   `draft_hash` leído. Aprobar puede enviar un correo a un tercero o publicar en redes: exige la decisión de una
   persona, nunca la del agente.
7. Una acción `ready` con `reason` no salió por un ajuste: corríjalo y apruebe de nuevo. `needs_review` no se repite
   sola; una persona la cierra con `POST .../complete`.

Guía: https://developer.1platform.pro/docs/saas/1platform-api/autoridad.md

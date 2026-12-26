---
name: autoridad
description: Seguir una marca en el buscador, pedir revisiones con saldo, leer las páginas que la nombran o enlazan y aprobar acciones con la One Platform API.
---

# Autoridad

## Consulta con el MCP

Antes de implementar, use el MCP de One Platform: busque el tema con `docs_search` y lea
`/docs/saas/1platform-api/autoridad` mediante `docs_get_page`.
Use `api_get_operation` con cada `operationId` de la guía para comprobar el contrato vigente. Las consultas de
documentación no requieren claves. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md y consulte las fuentes públicas;
indique esa limitación. Autoridad no tiene herramientas operativas en el MCP: use REST.
Implemente en QA; ejecutar escrituras requiere un pedido explícito, aunque el código ya esté preparado.


Requiere la skill `1platform-hub`. Autoridad se habilita por espacio de trabajo y por cuenta; apagada, `403` con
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

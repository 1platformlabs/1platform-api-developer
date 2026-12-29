---
name: dominios-y-correo
description: Registrar o conectar dominios, administrar su DNS y usar el correo del negocio sobre ellos con la One Platform API.
---

# Dominios y correo

## Consulta con el MCP

Antes de implementar, use el MCP de One Platform: busque el tema con `docs_search` y lea
`/docs/saas/1platform-api/dominios-y-correo` mediante `docs_get_page`.
Use `api_get_operation` con cada `operationId` de la guía para comprobar el contrato vigente. Las consultas de
documentación no requieren claves. Si el MCP no está conectado, siga
https://developer.1platform.pro/docs/saas/1platform-api/integrar-con-ia.md y consulte las fuentes públicas;
indique esa limitación. No invente herramientas operativas: compruebe cuáles lista el MCP y use REST para las demás.
Implemente en QA; ejecutar escrituras requiere un pedido explícito, aunque el código ya esté preparado.


Requiere la skill `1platform-hub`. Sin los módulos de Dominios y Correo, la respuesta es `403` `module_disabled`.

1. `GET /api/v1/domains/check` para disponibilidad y precio, y `GET /api/v1/domains` para los dominios del usuario.
   `GET /api/v1/domains/suggestions?domain=<nombre>` (`suggestDomains`) devuelve el nombre y sus alternativas en otras
   extensiones, cada una con `register_totals`: el total a cobrar por 1 a 10 años (el total del registrador para ese
   plazo + el cargo anual de ICANN por año + el procesamiento). Muestre `register_totals[String(años)]` sin recalcular.
   Al registrar, envíe ese valor como `expected_total` en `POST /api/v1/domains`: si el total vigente es mayor responde
   `409` `DOMAIN_PRICE_CHANGED` sin cobrar (con el nuevo `data.total`; pida otra confirmación); si no, la `201` trae
   `price_paid_usd`. Premium o asistido con `years` > 1: `422` `DOMAIN_PREMIUM_YEARS_FIXED`.
   Los precios están en USD. Si el saldo está en otra moneda, `balance_price` trae lo que se descontará: muestre ese
   total y envíelo como `expected_charge` con `expected_charge_currency` al registrar, transferir o renovar. Si el cargo
   subió o cambió de moneda, responde `409` `DOMAIN_PRICE_CHANGED` sin cobrar. `charged` dice lo descontado.
2. Registrar (`POST /api/v1/domains`) y renovar (`POST /api/v1/domains/{domain_id}/renew`) se pagan con el saldo:
   sólo con confirmación del desarrollador. Un dominio comprado en otro lado se conecta con
   `POST /api/v1/domains/external` y se comprueba con `POST /api/v1/domains/{domain_id}/verify`.
   Para que un dominio de la cuenta pase a un sitio que ya existe: `PUT /api/v1/users/websites/{website_id}/custom-domain`
   (`connectWebsiteCustomDomain`), sólo si el sitio trae `domain_change_available: true` o es una tienda en la dirección
   de la plataforma. En un sitio de contenido, `previous_hosts` (`redirect` o `notice`) es obligatorio; en una tienda no
   se envía. Delegar mueve todo el DNS, correo incluido: pida confirmación al desarrollador.
3. `PUT /api/v1/domains/{domain_id}/dns` **reemplaza todos** los registros: envíe siempre la lista completa.
4. Correo: `POST /api/v1/domains/{domain_id}/mail/addresses` crea la dirección; un dominio admite varias, hasta su
   tope (`409` `mail_address_limit`, con el tope en `data.limit`). `GET /api/v1/mail/threads` y
   `GET /api/v1/mail/threads/{thread_id}` leen las conversaciones; para la bandeja de una sola dirección pase
   `address_id` y `folder` (`inbox`, `unread`, `starred`, `sent`, `archived`), y `GET /api/v1/mail/threads/counts`
   da los contadores de cada carpeta. Iniciar o responder envía correo real y exige
   `Idempotency-Key`: sólo con confirmación del desarrollador.

Con el servidor MCP (toolsets `domains` y `email`): dominios, disponibilidad, sugerencias, precios, transferencias, registros de
correo y conversaciones, sólo lectura, y comprar un dominio (`registerDomain`, con el precio confirmado). Transferir, renovar, cambiar DNS y enviar correo se hace por la API.

Guía: https://developer.1platform.pro/docs/saas/1platform-api/dominios-y-correo.md

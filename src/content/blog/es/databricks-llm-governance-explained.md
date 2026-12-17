---
title: 'Gobierno de LLMs en Databricks: Claude Code, costos y control con Unity Gateway'
description: 'Si tu equipo usa Claude o Claude Code, ¿puede trabajar con modelos alojados en Databricks? Sí, y no solo para agentes. Las tres formas de conectarlo, qué pasa por debajo con cada pedido, cuánto cuesta, cómo se monitorea y qué permisos y controles de seguridad hay.'
pubDate: '2026-12-17T12:00:00-05:00'
updatedDate: '2026-12-17T12:00:00-05:00'
heroImage: '../../../assets/llm-governance-explained.png'
heroAnimation: '/images/blog/databricks-llm-governance/llm-governance-explained.gif'
heroAlt: 'Diagrama animado: Claude Code, Claude desktop, otros agentes de código y apps envían pedidos a Unity Gateway, que identifica a la persona, revisa permisos de Unity Catalog, límites de uso, presupuesto y guardrails, y luego enruta al modelo alojado por Databricks, a una llave propia de Anthropic o a la suscripción de Claude del usuario. Cada pedido queda registrado en tablas de sistema. Un pedido sin presupuesto se bloquea.'
---

**Sí: puedes conectar el Claude Code y el Claude desktop de tu equipo a modelos gobernados por Databricks, no solo los agentes que despliegas en producción.** La pieza que lo hace posible es **Unity Gateway**: una sola puerta por la que pasa cada pedido a un modelo, con permisos de Unity Catalog, límites de uso, presupuestos, guardrails y registro de todo lo que se gasta.

*Fuentes oficiales revisadas el 17 de diciembre de 2026 (docs.databricks.com, Microsoft Learn y las páginas de precios de Databricks). Estados Beta y disponibilidad pueden variar por nube y región. Infografía conceptual en inglés. [English version](/en/blog/databricks-llm-governance-explained/) · [Descargar GIF](/images/blog/databricks-llm-governance/llm-governance-explained.gif).*

## La pregunta de fondo

Muchas empresas ya pagan licencias de Claude para su gente y, en paralelo, tienen Databricks. La duda es si esas dos cosas se pueden juntar o si los modelos de Databricks solo sirven para los agentes y aplicaciones que uno construye.

La respuesta corta: **Databricks documenta la conexión de agentes de código y de trabajo como un caso de uso propio.** Hay guías para Claude Code, Claude desktop (pestañas Code y Cowork), Codex, ChatGPT desktop, Gemini CLI, GitHub Copilot, OpenCode y Pi. Cursor se conecta solo para herramientas MCP. La misma documentación existe para Azure Databricks. [Agentes soportados](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-supported-agents).

Lo que **no** entra por esta vía es el chat web de claude.ai: ahí solo puedes agregar herramientas de Databricks como conector MCP, pero el modelo sigue siendo el de Anthropic.

## Qué es Unity Gateway

Antes se llamaba **AI Gateway** y en el anuncio del Data + AI Summit 2026 apareció como *Unity AI Gateway*. La documentación actual lo llama **Unity Gateway**, y la CLI todavía usa el grupo `databricks ai-gateway`. El núcleo está en **GA**. [Unity Gateway](https://docs.databricks.com/aws/en/ai-gateway/).

La idea es simple: en vez de que cada persona tenga su propia llave de API y hable directo con un proveedor, todos los pedidos pasan por el workspace de Databricks. Cada modelo es un **objeto de Unity Catalog** (un *model service*), con dueño, permisos y nombre de tres partes, igual que una tabla. Los modelos que aloja Databricks ya vienen listos en `system.ai`, por ejemplo `system.ai.claude-sonnet-5-5`.

## Tres formas de conectar el mismo Claude Code

Lo que cambia entre una y otra es **quién aloja el modelo y quién te cobra**. El control de Databricks sobre el pedido es parecido en las tres.

| Modo | Qué configura el admin | Quién cobra los tokens | Para qué sirve |
| --- | --- | --- | --- |
| **1. Modelo alojado por Databricks** | Nada: usa `system.ai.claude-*`, o crea un *model service* propio con sus reglas | **Databricks**, en DBU (SKU *Anthropic Model Serving*) | Una sola factura, sin contrato aparte con Anthropic. También permite usar GPT, Gemini, GLM, Kimi o DeepSeek desde Claude Code |
| **2. Tu llave de Anthropic** | Un *model provider service* que guarda la llave (o una credencial de servicio de Unity Catalog) | **Anthropic**, directo a tu cuenta de API | Ya tienes contrato con Anthropic y quieres gobernarlo desde Databricks. La llave nunca llega a la máquina del desarrollador |
| **3. La suscripción de Claude de cada persona** | Un *model provider service* de tipo "Claude Max / Enterprise", que **no guarda credenciales** | **La suscripción de Claude** (Pro, Max, Team o Enterprise), con sus propios límites | Ya pagas licencias de Claude y quieres visibilidad y control sin cambiar quién factura |

El tercer modo responde directo a la pregunta inicial. El Gateway reenvía el token de inicio de sesión de Claude de cada usuario a Anthropic, pedido por pedido, y en las tablas de uso queda marcado como `relayed`. Se configura con `ug claude --provider <catalogo>.<esquema>.<servicio>`. [Claude Max y Anthropic Enterprise](https://docs.databricks.com/aws/en/ai-gateway/claude-max-anthropic-enterprise-support).

## Cómo se conecta

Databricks recomienda **`ug`**, la CLI open source de Unity Gateway. Escribe la configuración de cada agente y levanta un proxy local que renueva el token de Databricks en cada pedido (un token OAuth dura cerca de una hora).

```bash
uv tool install unity-gateway   # requiere Python 3.12+ y uv
ug claude                       # elige workspace, inicia sesión y abre Claude Code
ug usage                        # cuánto llevas gastado de tus límites
```

`ug configure --agents claude,codex` deja listos a la vez Claude Code y el Claude desktop instalado. Si prefieres hacerlo a mano, Claude Code lee estas variables en el bloque `env` de `~/.claude/settings.json`:

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://<workspace>/ai-gateway/anthropic",
    "ANTHROPIC_AUTH_TOKEN": "<token de Databricks>",
    "ANTHROPIC_MODEL": "system.ai.claude-sonnet-5-5",
    "ANTHROPIC_CUSTOM_HEADERS": "x-databricks-use-coding-agent-mode: true",
    "CLAUDE_CODE_USE_GATEWAY": "1"
  }
}
```

El token sale de la identidad de la persona, así que todo lo que haga Claude Code queda atribuido a ella. [Conectar Claude Code](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-claude).

## Qué pasa por debajo con cada pedido

"Alojar un LLM en Databricks" no es tener los pesos del modelo dentro de tu workspace: es que **cada pedido pase por un plano de control que sabe quién lo hace, si puede, cuánto lleva y qué contiene**. El GIF sigue tres pedidos. Este es el recorrido:

1. **Identidad.** El pedido llega a `/ai-gateway/anthropic` con un token de Databricks (OAuth o token personal). El Gateway resuelve el usuario, el service principal o el grupo.
2. **Permiso.** Unity Catalog revisa `USE CATALOG`, `USE SCHEMA` y `EXECUTE` sobre el servicio del modelo. Sin `EXECUTE`, no hay respuesta.
3. **Límite de uso.** Si hay límite de pedidos o de tokens por minuto (QPM/TPM) para el servicio, el grupo o la persona, y se superó, responde `429`.
4. **Presupuesto.** Si la persona o el equipo agotó su presupuesto diario o mensual y la regla es de bloqueo, el pedido se detiene.
5. **Guardrails de entrada.** Políticas que bloquean intentos de jailbreak, contenido inseguro o datos sensibles (tarjetas, documentos de identidad), o que los enmascaran.
6. **Ruteo.** El servicio decide el destino: el modelo alojado por Databricks, la llave de Anthropic o la suscripción del usuario. Puede repartir tráfico entre modelos y tener modelos de respaldo si el primero falla.
7. **Guardrails de salida.** Por ejemplo, detección de alucinaciones o de datos sensibles en la respuesta.
8. **Registro.** Cada pedido deja una fila en las tablas de sistema con quién, qué modelo, cuántos tokens y cuánto costó. Si activas *inference tables*, también se guarda el texto completo del pedido y la respuesta.

Sobre los datos: en cuentas pagas, Databricks **no entrena modelos** con lo que entra y sale de Model Serving o Foundation Model APIs; puede retenerlo **hasta 30 días** en la región del workspace solo para detectar abuso. Para modelos de socios como Claude, el proveedor puede retener datos por seguridad según sus propios términos. [Cumplimiento de Foundation Model APIs](https://docs.databricks.com/aws/en/machine-learning/foundation-model-apis/compliance).

## Permisos

| Quién | Qué necesita |
| --- | --- |
| **Quien usa el modelo** | `USE CATALOG` + `USE SCHEMA` + `EXECUTE` sobre el servicio, y el entitlement *Workspace access* o *Consumer access* |
| **Quien crea un servicio** | `CREATE SERVICE` en el esquema. Si guarda una llave en línea, además `CREATE CONNECTION` |
| **Quien administra un servicio** | Ser dueño o tener `MANAGE`: cambia límites, guardrails, ruteo y permisos |
| **Presupuestos** | Admins de cuenta, o admins de workspace desde Governance Hub. Se pueden delegar roles de *Budget Manager* y *Budget Viewer* |

Dos detalles que ahorran horas: los permisos se dan a **grupos de cuenta** (no a grupos locales del workspace), y el permiso `CAN_QUERY` de un endpoint de Model Serving **no** da acceso a un servicio del Gateway: son planos de gobierno distintos. [Permisos](https://docs.databricks.com/aws/en/ai-gateway/create-model-services).

## Cuánto cuesta

**Modelos alojados por Databricks.** Se cobran por millón de tokens, expresado en DBU. En la página de precios, el DBU de pago por token para Anthropic figura en **US$0,070** (plan y nube por defecto de la página). Haciendo la cuenta:

| Modelo | DBU por 1M tokens (entrada / salida) | Equivale a (US$, entrada / salida) | Lectura de caché |
| --- | --- | --- | --- |
| Claude Haiku 5.5 (contexto corto) | 1,429 / 7,143 | 0,10 / 0,50 | 0,01 |
| Claude Sonnet 5.5 | 28,571 / 142,857 | 2 / 10 | 0,10 |
| Claude Opus 5.5 | 57,143 / 285,714 | 4 / 20 | 0,20 |
| Claude Fable 5.2 | 114,286 / 571,429 | 8 / 40 | 0,20 |

[Precios de modelos propietarios](https://www.databricks.com/product/pricing/proprietary-foundation-model-serving). La lectura de caché importa porque un agente de código reenvía mucho contexto en cada turno. Un ejemplo hipotético para dimensionar: 10 millones de tokens de entrada (la mitad desde caché) y 1 millón de salida con Sonnet 5.5 dan 5 × 2 + 5 × 0,10 + 1 × 10 ≈ **US$20,50**.

**Llave propia o suscripción.** Pagas a Anthropic como siempre. Databricks no agrega un cargo por el modelo.

**El Gateway mismo.** Administrar modelos y MCP no se cobra. Lo único que cobra son dos funciones que tú activas: **usage tracking** e **inference tables**, a **US$0,10 por GB** registrado (AWS, US East; se mide en bloques de 1 KB). [Precios de Unity Gateway](https://www.databricks.com/product/pricing/ai-gateway).

**Residencia de datos.** En EE. UU. y la UE hay endpoints dentro de la región por un **10 % más**. Fuera de esas regiones (Latinoamérica, por ejemplo) hay que usar endpoints **globales** activando el procesamiento entre regiones. Es una decisión que conviene llevar a legal antes de empezar.

## Cómo se monitorea

| Dónde | Qué ves | Cada cuánto se actualiza |
| --- | --- | --- |
| `system.ai_gateway.usage` | Cada pedido: quién, qué servicio y modelo, tokens (incluido caché), latencia, `auth_mode`, si fue `relayed`, datos de la sesión del agente de código | Normalmente en menos de una hora |
| `system.ai_gateway.cost` | Costo por pedido en USD | Minutos |
| `system.ai_gateway.external_model_spend` | Gasto estimado en proveedores externos | Cada hora |
| `system.billing.usage` | Lo facturado por Databricks en DBU | Cada pocas horas |
| **Usage Dashboard** | Pestañas de gasto, MCP, skills y una de **Coding Agents** con adopción, sesiones, tokens por sesión y las sesiones más caras | Cada seis horas |
| `ug usage` | Cada desarrollador ve su propio consumo y cuánto le queda | Al momento |

Una consulta para ver quién gasta más en la última semana:

```sql
SELECT requester,
       destination_model,
       SUM(input_tokens)  AS tokens_entrada,
       SUM(output_tokens) AS tokens_salida,
       COUNT(*)           AS pedidos
FROM system.ai_gateway.usage
WHERE event_time >= current_timestamp() - INTERVAL 7 DAYS
GROUP BY ALL
ORDER BY tokens_salida DESC;
```

Los admins de cuenta ven todas las filas. El resto de usuarios consulta `system.ai_gateway_by_principal.usage`, que solo muestra los servicios sobre los que tienen `MANAGE`. [Usage tracking](https://docs.databricks.com/aws/en/ai-gateway/usage-tracking), [observabilidad de costos](https://docs.databricks.com/aws/en/ai-gateway/cost-observability).

## Controles de costo y seguridad

**Límites de uso.** Pedidos o tokens por minuto (QPM/TPM) para todo el servicio, un valor por defecto por usuario, o valores específicos para una persona, un service principal o un grupo. Hasta 20 límites por servicio. El usuario que se pasa recibe `429`. [Rate limits](https://docs.databricks.com/aws/en/ai-gateway/rate-limits).

**Presupuestos.** Se definen para todo el Gateway o para toda la cuenta, con umbrales compartidos y umbrales **por usuario diarios y mensuales**. Puedes dar más margen a un grupo con *overrides*. Cada umbral puede avisar por correo, **bloquear** o disparar un webhook (este último en Beta). Ojo con un matiz: la propia documentación dice que el bloqueo es **aproximado** y que no debe usarse como tope absoluto de facturación. [Presupuestos](https://docs.databricks.com/aws/en/ai-gateway/budgets).

**Guardrails integrados (Beta).** `system.ai.block_unsafe_content`, `system.ai.block_jailbreak`, `system.ai.block_hallucination` y `system.ai.detect_sensitive_data`. Se aplican a un servicio o a todos los de un catálogo, en modo solo registro o en modo bloqueo. [Guardrails](https://docs.databricks.com/aws/en/data-governance/unity-catalog/service-policies/built-in-guardrails).

**Auditoría del contenido.** Las *inference tables* guardan el texto completo de cada pedido y respuesta en una tabla Delta de tu catálogo. Útil para auditoría o para evaluar calidad, pero es información sensible: decide quién puede leer esa tabla.

## Llevarlo a toda la empresa

Para que nadie se salte el Gateway, Databricks documenta un despliegue por **MDM** (Jamf en macOS, Intune en Windows), hoy en **Beta**. El MDM corre `ug configure --global --mdm` en cada equipo y escribe la configuración administrada de Claude Code, que tiene prioridad sobre la del usuario:

- Fija `ANTHROPIC_BASE_URL` al Gateway y deja en blanco `ANTHROPIC_API_KEY` y `ANTHROPIC_AUTH_TOKEN`, para que una llave en la terminal no reemplace el inicio de sesión de Databricks.
- Deja en blanco `CLAUDE_CODE_USE_BEDROCK` y `CLAUDE_CODE_USE_VERTEX`, para que no haya rutas alternativas.
- Agrega reglas tuyas, como prohibir leer archivos `.env`, y define el modelo por defecto.
- Se vuelve a aplicar una vez al día, así los cambios publicados en el workspace llegan solos.

[Despliegue a la organización](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-rollout), [configuración de Claude Code](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-claude-code-settings).

## Lo que conviene saber antes

- **La búsqueda web integrada de Claude Code no pasa por el Gateway**, y `ug` la desactiva. La alternativa es el servidor MCP `system.ai.web_search`, en Beta.
- **Con la suscripción, mandan sus límites.** El modo *relayed* da visibilidad, pero el tope de uso sigue siendo el del plan de Claude de cada persona.
- **Modelos que no son Claude:** Claude Code funciona con GPT, Gemini, GLM, Kimi o DeepSeek, pero el Gateway ignora parámetros como `top_k` y `stop_sequences`, y el modelo tiene que soportar el formato de Anthropic.
- **Disponibilidad por región.** Un modelo puede verse en Unity Catalog y no responder desde tu región. Valida en tu workspace antes de anunciarlo al equipo.
- **Partes en Beta:** configuración administrada por MDM, guardrails integrados, gasto externo dentro de presupuestos, webhooks y los MCP `dbsql`, `sandbox` y `web_search`. El núcleo del Gateway es GA.

## Cómo lo plantearía

Empezaría con un piloto de cinco a diez desarrolladores en un solo workspace, usando el modo 1 (modelo alojado por Databricks) con `ug claude`. Crearía un *model service* propio sobre `system.ai.claude-sonnet-5-5`, con un respaldo en Haiku, un límite de tokens por usuario y un presupuesto diario por persona que primero avise y luego bloquee. Activaría usage tracking desde el día uno. Después de dos semanas miraría la pestaña **Coding Agents** del dashboard: costo por sesión, quién usa qué modelo y cuántas veces saltó el límite. Si la empresa ya paga licencias de Claude, compararía ese costo con el del modo 3 antes de decidir. Solo con esos números pasaría al despliegue por MDM.

Puedes seguir con [Databricks AI Search: cómo funciona y cuánto cuesta](/es/blog/databricks-ai-search-explained/) y compartir tu experiencia en [Data Wizard](https://www.datawizard.tech/).

*Infografía original de Daniel DataShow ([LinkedIn](https://www.linkedin.com/in/danielportugalr)). Flujos conceptuales: no representan una promesa de latencia ni de costo. Fuentes y generador reproducible en `scripts/blog/llm-governance/`.*

*Íconos oficiales de [Databricks](https://www.databricks.com/company/newsroom/press-kit) y de Anthropic. Los logos identifican tecnologías y no implican patrocinio.*

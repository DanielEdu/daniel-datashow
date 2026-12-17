---
title: 'LLM governance on Databricks: Claude Code, costs and control with Unity Gateway'
description: 'If your team uses Claude or Claude Code, can it work with models hosted on Databricks? Yes, and not only for agents. The three ways to connect it, what happens under the hood on every request, what it costs, how it is monitored, and which permissions and security controls exist.'
pubDate: '2026-12-17T12:00:00-05:00'
updatedDate: '2026-12-17T12:00:00-05:00'
heroImage: '../../../assets/llm-governance-explained.png'
heroAnimation: '/images/blog/databricks-llm-governance/llm-governance-explained.gif'
heroAlt: 'Animated diagram: Claude Code, Claude desktop, other coding agents and apps send requests to Unity Gateway, which identifies the person, checks Unity Catalog permissions, rate limits, budget and guardrails, then routes to the Databricks-hosted model, to your own Anthropic key or to the user''s Claude subscription. Every request is logged in system tables. A request with no budget left is blocked.'
---

**Yes: you can connect your team's Claude Code and Claude desktop to models governed by Databricks, not only the agents you deploy to production.** The piece that makes it possible is **Unity Gateway**: a single door every model request goes through, with Unity Catalog permissions, rate limits, budgets, guardrails and a record of everything spent.

*Official references checked December 17, 2026 (docs.databricks.com, Microsoft Learn and Databricks pricing pages). Beta status and availability can vary by cloud and region. Conceptual English infographic. [Versión en español](/es/blog/databricks-llm-governance-explained/) · [Download GIF](/images/blog/databricks-llm-governance/llm-governance-explained.gif).*

## The real question

Many companies already pay for Claude licenses for their people and, separately, run Databricks. The question is whether those two can be joined, or whether Databricks models are only for the agents and apps you build.

The short answer: **Databricks documents connecting coding and work agents as a use case of its own.** There are guides for Claude Code, Claude desktop (Code and Cowork tabs), Codex, ChatGPT desktop, Gemini CLI, GitHub Copilot, OpenCode and Pi. Cursor connects for MCP tools only. The same documentation exists for Azure Databricks. [Supported agents](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-supported-agents).

What does **not** go through this path is the claude.ai web chat: there you can add Databricks tools as an MCP connector, but the model is still Anthropic's.

## What Unity Gateway is

It used to be called **AI Gateway**, and at the Data + AI Summit 2026 it was announced as *Unity AI Gateway*. Current docs call it **Unity Gateway**, and the CLI still uses the `databricks ai-gateway` command group. The core is **GA**. [Unity Gateway](https://docs.databricks.com/aws/en/ai-gateway/).

The idea is simple: instead of each person holding their own API key and talking straight to a provider, every request goes through the Databricks workspace. Each model is a **Unity Catalog object** (a *model service*), with an owner, permissions and a three-part name, just like a table. Databricks-hosted models come ready in `system.ai`, for example `system.ai.claude-sonnet-5-5`.

## Three ways to connect the same Claude Code

What changes between them is **who hosts the model and who bills you**. Databricks' control over the request is similar in all three.

| Mode | What the admin sets up | Who bills the tokens | What it is for |
| --- | --- | --- | --- |
| **1. Databricks-hosted model** | Nothing: use `system.ai.claude-*`, or create your own *model service* with its rules | **Databricks**, in DBUs (*Anthropic Model Serving* SKU) | One bill, no separate contract with Anthropic. It also lets Claude Code use GPT, Gemini, GLM, Kimi or DeepSeek |
| **2. Your Anthropic key** | A *model provider service* holding the key (or a Unity Catalog service credential) | **Anthropic**, straight to your API account | You already have an Anthropic contract and want to govern it from Databricks. The key never reaches the developer's machine |
| **3. Each person's Claude subscription** | A "Claude Max / Enterprise" *model provider service*, which **stores no credential** | **The Claude subscription** (Pro, Max, Team or Enterprise), with its own limits | You already pay for Claude licenses and want visibility and control without changing who bills |

The third mode answers the opening question directly. The Gateway forwards each user's Claude sign-in token to Anthropic, request by request, and the usage tables flag it as `relayed`. It is set up with `ug claude --provider <catalog>.<schema>.<service>`. [Claude Max and Anthropic Enterprise](https://docs.databricks.com/aws/en/ai-gateway/claude-max-anthropic-enterprise-support).

## How to connect

Databricks recommends **`ug`**, the open-source Unity Gateway CLI. It writes each agent's configuration and starts a local proxy that refreshes the Databricks token on every request (an OAuth token lasts about an hour).

```bash
uv tool install unity-gateway   # needs Python 3.12+ and uv
ug claude                       # pick a workspace, sign in, open Claude Code
ug usage                        # how much of your limits you have used
```

`ug configure --agents claude,codex` sets up Claude Code and the installed Claude desktop at once. If you prefer to do it by hand, Claude Code reads these variables from the `env` block of `~/.claude/settings.json`:

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://<workspace>/ai-gateway/anthropic",
    "ANTHROPIC_AUTH_TOKEN": "<Databricks token>",
    "ANTHROPIC_MODEL": "system.ai.claude-sonnet-5-5",
    "ANTHROPIC_CUSTOM_HEADERS": "x-databricks-use-coding-agent-mode: true",
    "CLAUDE_CODE_USE_GATEWAY": "1"
  }
}
```

The token comes from the person's identity, so everything Claude Code does is attributed to them. [Connect Claude Code](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-claude).

## What happens under the hood on every request

"Hosting an LLM on Databricks" does not mean the model weights live in your workspace: it means **every request goes through a control plane that knows who sent it, whether they may, how much they have used and what it contains**. The GIF follows three requests. This is the path:

1. **Identity.** The request reaches `/ai-gateway/anthropic` with a Databricks token (OAuth or personal access token). The Gateway resolves the user, service principal or group.
2. **Permission.** Unity Catalog checks `USE CATALOG`, `USE SCHEMA` and `EXECUTE` on the model service. Without `EXECUTE`, there is no answer.
3. **Rate limit.** If there is a requests- or tokens-per-minute limit (QPM/TPM) for the service, the group or the person, and it was exceeded, the answer is `429`.
4. **Budget.** If the person or team used up their daily or monthly budget and the rule is set to block, the request stops.
5. **Input guardrails.** Policies that block jailbreak attempts, unsafe content or sensitive data (card numbers, ID numbers), or mask them.
6. **Routing.** The service picks the destination: the Databricks-hosted model, the Anthropic key or the user's subscription. It can split traffic across models and fall back to another model if the first one fails.
7. **Output guardrails.** For example, hallucination or sensitive-data detection on the answer.
8. **Logging.** Every request leaves a row in system tables with who, which model, how many tokens and what it cost. If you turn on *inference tables*, the full request and response text is stored too.

About the data: on paid accounts, Databricks **does not train models** on what goes in and out of Model Serving or Foundation Model APIs; it may keep it **up to 30 days** in the workspace region, only for abuse detection. For partner models such as Claude, the provider may retain data for safety under its own terms. [Foundation Model APIs compliance](https://docs.databricks.com/aws/en/machine-learning/foundation-model-apis/compliance).

## Permissions

| Who | What they need |
| --- | --- |
| **Whoever uses the model** | `USE CATALOG` + `USE SCHEMA` + `EXECUTE` on the service, plus the *Workspace access* or *Consumer access* entitlement |
| **Whoever creates a service** | `CREATE SERVICE` on the schema. If it stores an inline key, also `CREATE CONNECTION` |
| **Whoever administers a service** | Ownership or `MANAGE`: changes limits, guardrails, routing and permissions |
| **Budgets** | Account admins, or workspace admins from Governance Hub. *Budget Manager* and *Budget Viewer* roles can be delegated |

Two details that save hours: grant permissions to **account groups** (not workspace-local groups), and the `CAN_QUERY` permission on a Model Serving endpoint does **not** give access to a Gateway service: they are separate governance planes. [Permissions](https://docs.databricks.com/aws/en/ai-gateway/create-model-services).

## What it costs

**Databricks-hosted models.** Billed per million tokens, expressed in DBUs. On the pricing page, the pay-per-token DBU for Anthropic is listed at **US$0.070** (the page's default plan and cloud). Doing the math:

| Model | DBU per 1M tokens (input / output) | Equals (US$, input / output) | Cache read |
| --- | --- | --- | --- |
| Claude Haiku 5.5 (short context) | 1.429 / 7.143 | 0.10 / 0.50 | 0.01 |
| Claude Sonnet 5.5 | 28.571 / 142.857 | 2 / 10 | 0.10 |
| Claude Opus 5.5 | 57.143 / 285.714 | 4 / 20 | 0.20 |
| Claude Fable 5.2 | 114.286 / 571.429 | 8 / 40 | 0.20 |

[Proprietary model pricing](https://www.databricks.com/product/pricing/proprietary-foundation-model-serving). Cache reads matter because a coding agent resends a lot of context on every turn. A hypothetical example for sizing: 10 million input tokens (half from cache) and 1 million output tokens on Sonnet 5.5 come to 5 × 2 + 5 × 0.10 + 1 × 10 ≈ **US$20.50**.

**Your own key or a subscription.** You pay Anthropic as usual. Databricks adds no charge for the model.

**The Gateway itself.** Managing models and MCPs is free. It only charges for two features you turn on: **usage tracking** and **inference tables**, at **US$0.10 per GB** logged (AWS, US East; measured in 1 KB increments). [Unity Gateway pricing](https://www.databricks.com/product/pricing/ai-gateway).

**Data residency.** The US and EU offer in-region endpoints for **10% more**. Outside those regions (Latin America, for example), you must use **global** endpoints by enabling cross-region processing. That is a decision worth taking to legal before you start.

## How it is monitored

| Where | What you see | How fresh |
| --- | --- | --- |
| `system.ai_gateway.usage` | Every request: who, which service and model, tokens (cache included), latency, `auth_mode`, whether it was `relayed`, coding agent session data | Usually within an hour |
| `system.ai_gateway.cost` | Cost per request in USD | Minutes |
| `system.ai_gateway.external_model_spend` | Estimated spend on external providers | Hourly |
| `system.billing.usage` | What Databricks billed, in DBUs | Every few hours |
| **Usage Dashboard** | Spend, MCP and skills tabs, plus a **Coding Agents** tab with adoption, sessions, tokens per session and the most expensive sessions | Every six hours |
| `ug usage` | Each developer sees their own usage and what is left | Live |

A query to see who spent the most last week:

```sql
SELECT requester,
       destination_model,
       SUM(input_tokens)  AS input_tokens,
       SUM(output_tokens) AS output_tokens,
       COUNT(*)           AS requests
FROM system.ai_gateway.usage
WHERE event_time >= current_timestamp() - INTERVAL 7 DAYS
GROUP BY ALL
ORDER BY output_tokens DESC;
```

Account admins see every row. Other users query `system.ai_gateway_by_principal.usage`, which only shows services they have `MANAGE` on. [Usage tracking](https://docs.databricks.com/aws/en/ai-gateway/usage-tracking), [cost observability](https://docs.databricks.com/aws/en/ai-gateway/cost-observability).

## Cost and security controls

**Rate limits.** Requests or tokens per minute (QPM/TPM) for the whole service, a default per user, or specific values for a person, a service principal or a group. Up to 20 limits per service. A user who goes over gets `429`. [Rate limits](https://docs.databricks.com/aws/en/ai-gateway/rate-limits).

**Budgets.** Set for the whole Gateway or the whole account, with shared thresholds and **daily and monthly per-user** thresholds. You can give a group more room with *overrides*. Each threshold can email, **block** or fire a webhook (the last one in Beta). One caveat: the docs themselves say blocking is **approximate** and should not be used as an absolute billing cap. [Budgets](https://docs.databricks.com/aws/en/ai-gateway/budgets).

**Built-in guardrails (Beta).** `system.ai.block_unsafe_content`, `system.ai.block_jailbreak`, `system.ai.block_hallucination` and `system.ai.detect_sensitive_data`. They apply to one service or to every service in a catalog, in log-only or enforce mode. [Guardrails](https://docs.databricks.com/aws/en/data-governance/unity-catalog/service-policies/built-in-guardrails).

**Content audit.** *Inference tables* store the full text of every request and response in a Delta table in your catalog. Useful for audit or quality evaluation, but it is sensitive information: decide who can read that table.

## Rolling it out to the whole company

So nobody bypasses the Gateway, Databricks documents a rollout through **MDM** (Jamf on macOS, Intune on Windows), currently in **Beta**. The MDM runs `ug configure --global --mdm` on every device and writes Claude Code's managed settings, which take precedence over the user's:

- Points `ANTHROPIC_BASE_URL` at the Gateway and blanks `ANTHROPIC_API_KEY` and `ANTHROPIC_AUTH_TOKEN`, so a key in the shell cannot replace the Databricks sign-in.
- Blanks `CLAUDE_CODE_USE_BEDROCK` and `CLAUDE_CODE_USE_VERTEX`, so there are no alternative routes.
- Adds your own rules, such as denying reads of `.env` files, and sets the default model.
- Re-applies once a day, so changes published in the workspace arrive on their own.

[Organization rollout](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-rollout), [Claude Code settings](https://docs.databricks.com/aws/en/ai-gateway/coding-agent-claude-code-settings).

## Worth knowing first

- **Claude Code's built-in web search does not go through the Gateway**, and `ug` turns it off. The alternative is the `system.ai.web_search` MCP server, in Beta.
- **With a subscription, its limits rule.** Relayed mode gives visibility, but the usage cap is still each person's Claude plan.
- **Non-Claude models:** Claude Code works with GPT, Gemini, GLM, Kimi or DeepSeek, but the Gateway ignores parameters such as `top_k` and `stop_sequences`, and the model must support the Anthropic format.
- **Regional availability.** A model can show up in Unity Catalog and still not answer from your region. Validate in your workspace before announcing it to the team.
- **Beta parts:** MDM-managed configuration, built-in guardrails, external spend in budgets, webhooks and the `dbsql`, `sandbox` and `web_search` MCPs. The Gateway core is GA.

## How I would approach it

I would start with a pilot of five to ten developers in a single workspace, using mode 1 (Databricks-hosted model) with `ug claude`. I would create my own *model service* on top of `system.ai.claude-sonnet-5-5`, with a Haiku fallback, a per-user token limit and a daily per-person budget that first warns and then blocks. I would turn on usage tracking from day one. After two weeks I would look at the dashboard's **Coding Agents** tab: cost per session, who uses which model and how often the limit kicked in. If the company already pays for Claude licenses, I would compare that cost with mode 3 before deciding. Only with those numbers would I move to the MDM rollout.

You can continue with [Databricks AI Search: how it works and what it costs](/en/blog/databricks-ai-search-explained/) and share your experience at [Data Wizard](https://www.datawizard.tech/).

*Original infographic by Daniel DataShow ([LinkedIn](https://www.linkedin.com/in/danielportugalr)). Conceptual flows: they do not promise latency or cost. Sources and reproducible generator in `scripts/blog/llm-governance/`.*

*Official icons from [Databricks](https://www.databricks.com/company/newsroom/press-kit) and Anthropic. Logos identify technologies and do not imply sponsorship.*

# LLM governance on Databricks infographic and article source notes

Version 1.0 · Created and updated 2026-12-17.

Original English infographic, 1280 × 960, 150 frames × 80 ms, 12-second infinite loop. Same palette, typography and signature as the AI Search, Genie, LTAP and Lakehouse Federation graphics. Timeline: three requests cross Unity Gateway, one per third of the loop. (1) Claude Code → Databricks-hosted Claude: the seven checks tick in order, the request is routed to mode 1, the answer returns and is logged. (2) Claude desktop → the caller's own Claude subscription (mode 3, relayed): same path. (3) Codex → the daily budget of an illustrative user (dev-3) reaches 100 % during the loop, so the request passes identity, permission and rate limit and is stopped at the budget check without a model call. Generated from code, no reference GIF frames reused.

## Official references checked 2026-12-17

- Unity Gateway overview (core GA): https://docs.databricks.com/aws/en/ai-gateway/
- Supported coding and work agents, capability matrix and models: https://docs.databricks.com/aws/en/ai-gateway/coding-agent-supported-agents
- Connect Claude Code (ug, manual settings, subscription, limitations): https://docs.databricks.com/aws/en/ai-gateway/coding-agent-claude · Azure: https://learn.microsoft.com/en-us/azure/databricks/ai-gateway/coding-agent-claude
- Claude Max and Anthropic Enterprise support (relayed caller OAuth, billing to the subscription): https://docs.databricks.com/aws/en/ai-gateway/claude-max-anthropic-enterprise-support
- Quickstart and ug install: https://docs.databricks.com/aws/en/ai-gateway/coding-agent-quickstart
- Claude desktop: https://docs.databricks.com/aws/en/ai-gateway/coding-agent-claude-desktop
- Rollout via MDM (Beta) and Claude Code managed settings: https://docs.databricks.com/aws/en/ai-gateway/coding-agent-rollout · https://docs.databricks.com/aws/en/ai-gateway/coding-agent-claude-code-settings
- Permissions and model services: https://docs.databricks.com/aws/en/ai-gateway/create-model-services
- Rate limits: https://docs.databricks.com/aws/en/ai-gateway/rate-limits
- Budgets (per-user thresholds, approximate blocking): https://docs.databricks.com/aws/en/ai-gateway/budgets
- Usage tracking and cost observability (system tables, dashboard): https://docs.databricks.com/aws/en/ai-gateway/usage-tracking · https://docs.databricks.com/aws/en/ai-gateway/cost-observability
- Inference tables: https://docs.databricks.com/aws/en/ai-gateway/inference-tables
- Built-in guardrails (Beta): https://docs.databricks.com/aws/en/data-governance/unity-catalog/service-policies/built-in-guardrails
- Data handling: https://docs.databricks.com/aws/en/machine-learning/foundation-model-apis/compliance
- Pricing, rendered in a browser on 2026-12-17: Anthropic pay-per-token US$0.070/DBU and Claude DBU rates, in-geo +10 % and global endpoints outside US/EU: https://www.databricks.com/product/pricing/proprietary-foundation-model-serving · Unity Gateway usage tracking and inference tables US$0.10/GB (AWS US East, 1 KB increments): https://www.databricks.com/product/pricing/ai-gateway

## Interpretation boundaries

- Stage order is a teaching sequence. The docs describe each control (identity, UC privileges, rate limits, budgets, service policies, routing, logging) but do not publish the internal evaluation order.
- A budget block is not an HTTP 429 in the docs (429 is the rate-limit answer); the card says "blocked · budget exhausted". Blocking is approximate per the budgets page.
- Users dev-1/2/3, the budget percentage and which agent hits the budget are illustrative.
- The "Other coding agents" caller uses a `</>` text monogram; no third-party agent logos are drawn.
- Dollar figures in the articles are DBU rates × US$0.070; the page's default plan and cloud were used.

## Artwork

Only official artwork, copied from the Data + AI Platform deck in this repository (`public/slides/databricks-ai-platform/assets/`):

| File | Official source |
| --- | --- |
| `databricks.svg`, `unity-catalog.svg`, `model-serving.svg`, `system-tables.svg`, `databricks-apps.svg` | Same files as `public/images/blog/databricks-ai-search/icons/` (databricks.com URLs listed in `scripts/blog/ai-search/SOURCES.md`) |
| `unity-ai-gateway.svg` | Original SVG from databricks.com, downloaded 2026-12-15 for the Data + AI Platform deck |
| `anthropic.svg` | Anthropic glyph, Simple Icons v13 vector of the original mark; drawn in ivory on dark cards |

Signature: Daniel DataShow · linkedin.com/in/danielportugalr.

## Rebuild

From repository root: `node scripts/blog/llm-governance/render.mjs` (Python with Pillow; select it with `PYTHON`). On other operating systems set `LLMG_FONT_REGULAR`, `LLMG_FONT_BOLD` and `LLMG_FONT_MONO`.

Outputs: `src/assets/llm-governance-explained.png`, `public/images/blog/databricks-llm-governance/llm-governance-explained.png` and `.gif`.

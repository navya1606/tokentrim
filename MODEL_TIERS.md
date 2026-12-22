# Model Quality Tiers

Last reviewed: 2026-12-22

## Classification Method

TokenTrim uses task-specific model suitability heuristics
based on published provider documentation.

- 3: Frontier
- 2: Balanced
- 1: Economy
- 0: Not recommended for this task

These are recommendation heuristics, not measured benchmark scores.

## Task Suitability Matrix

| Model | Chat | Extraction | Summary | Code | RAG | Agentic | Rationale |
|---|---:|---:|---:|---:|---:|---:|---|
| GPT-6.3 Astra | 3 | 3 | 3 | 3 | 3 | 3 | Advanced general reasoning |
| GPT-6.2 Sol | 2 | 2 | 2 | 2 | 2 | 2 | Everyday reasoning and coding |
| GPT-6.1 Terra | 2 | 2 | 2 | 2 | 2 | 1 | Scoped tasks and summarisation |
| GPT-6 Luna | 1 | 2 | 1 | 0 | 1 | 0 | Routine bounded tasks |
| Claude Fable 5.2 | 3 | 3 | 3 | 3 | 3 | 3 | Advanced reasoning |
| Claude Opus 5.5 | 2 | 2 | 2 | 3 | 2 | 3 | Complex coding and agents |
| Claude Sonnet 5.5 | 2 | 2 | 2 | 2 | 2 | 2 | Balanced general workloads |
| Claude Haiku 5.5 | 1 | 2 | 1 | 0 | 1 | 0 | High-volume extraction |
| Gemini 4 Carbon | 3 | 3 | 3 | 3 | 3 | 3 | Advanced reasoning |
| Gemini 4 Hydrogen | 2 | 2 | 2 | 2 | 2 | 2 | Everyday coding and agents |
| Gemini 3.5 Flash-Lite | 1 | 2 | 2 | 0 | 1 | 0 | Efficient high-volume processing |
| Mistral Large 4 | 2 | 2 | 2 | 2 | 2 | 2 | General reasoning and coding |
| Mistral 5 Flash | 2 | 2 | 2 | 2 | 2 | 2 | Balanced speed and capability |
| Mistral 5 Nano | 1 | 1 | 1 | 0 | 1 | 0 | Lightweight workloads |
| Ministral 3 (3B) | 1 | 1 | 1 | 0 | 0 | 0 | Small, bounded tasks |
| DeepSeek V4 Pro | 2 | 2 | 2 | 2 | 2 | 2 | Reasoning and coding |
| DeepSeek V4.1 Flash | 2 | 2 | 2 | 2 | 2 | 2 | Efficient reasoning and agent tasks |
| Kimi K3.1 Pro | 2 | 2 | 2 | 2 | 2 | 2 | Long-horizon coding and research |
| GLM-5.3 Flash | 2 | 2 | 2 | 2 | 2 | 2 | Reasoning and agentic coding |
| Qwen3.5 9B | 1 | 1 | 1 | 0 | 1 | 0 | Compact general-purpose model |

## Official Evidence Sources

### OpenAI
https://developers.openai.com/api/docs/guides/model-selection

### Anthropic
https://platform.claude.com/docs/en/models/overview

### Google Gemini
https://aistudio.google.com/docs/choosing-a-model

https://aistudio.google.com/docs/models/gemini-4-hydrogen

### Mistral
https://docs.mistral.ai/models

### DeepSeek
https://api-docs.deepseek.com/news/news260813/

https://api-docs.deepseek.com/news/news261214/

### Together AI
https://www.together.ai/blog/kimi-k3-1-pro-api

https://www.together.ai/models/glm-5-3-flash

https://www.together.ai/models/qwen3-5-9b

## Quality Requirements

- Must stay frontier: minimum tier 3.
- Good enough is fine: minimum tier 2.
- Cheapest that works: minimum tier 1 for simpler tasks.
- Coding, RAG and agentic tasks require at least tier 2.

## Limitations

- Models with identical tiers are not necessarily equivalent.
- Real-world accuracy depends on prompts, data and domain.
- Provider model availability and capabilities can change.
- Customers should evaluate recommendations on their own workloads
  before migrating production traffic.
- Model quality and pricing are maintained separately.
- No independent model benchmark testing was performed.


## Model Availability Review — 2026-12-22

GLM-5.3 Flash was included after checking Together AI's
serverless model catalogue.

Its published coding and agentic capabilities informed its
placement in the balanced tier. Tier assignments for other
workloads remain conservative engineering judgments and
require workload-specific evaluation.

Model availability is checked separately from pricing and
quality because a previously supported model may become
unavailable through a particular hosting provider.

Source: https://www.together.ai/models/glm-5-3-flash

## Frontier Requirement Enforcement

When "Must stay frontier" is selected, the current model
must have a Tier 3 rating for the selected task.

For example, GPT-6.2 Sol is rated Tier 2 for Chat and
therefore fails this validation. GPT-6.3 Astra is rated
Tier 3 for Chat and passes.

Users receive a validation message explaining the conflict.
They can review their current model or quality requirement.

Partial routing is disabled for frontier workloads.

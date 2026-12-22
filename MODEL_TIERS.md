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

| Model | Chat | Extraction | Summary | Code | RAG | Agentic | Rationale | Source |
|---|---:|---:|---:|---:|---:|---:|---| --- |
| GPT-6.3 Astra | 3 | 3 | 3 | 3 | 3 | 3 | Advanced general reasoning | [Provider](https://developers.openai.com/api/docs/guides/model-selection) |
| GPT-6.2 Sol | 2 | 2 | 2 | 2 | 2 | 2 | Everyday reasoning and coding | [Provider](https://developers.openai.com/api/docs/guides/model-selection) |
| GPT-6.1 Terra | 2 | 2 | 2 | 2 | 2 | 1 | Scoped tasks and summarisation | [Provider](https://developers.openai.com/api/docs/guides/model-selection) |
| GPT-6 Luna | 1 | 2 | 1 | 0 | 1 | 0 | Routine bounded tasks | [Provider](https://developers.openai.com/api/docs/guides/model-selection) |
| Claude Fable 5.2 | 3 | 3 | 3 | 3 | 3 | 3 | Advanced reasoning | [Provider](https://platform.claude.com/docs/en/models/overview) |
| Claude Opus 5.5 | 2 | 2 | 2 | 3 | 2 | 3 | Complex coding and agents | [Provider](https://platform.claude.com/docs/en/models/opus-5-5/overview) |
| Claude Sonnet 5.5 | 2 | 2 | 2 | 2 | 2 | 2 | Balanced general workloads | [Provider](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) |
| Claude Haiku 5.5 | 1 | 2 | 1 | 0 | 1 | 0 | High-volume extraction | [Provider](https://platform.claude.com/docs/en/models/overview) |
| Gemini 4 Carbon | 3 | 3 | 3 | 3 | 3 | 3 | Advanced reasoning | [Provider](https://aistudio.google.com/docs/models/gemini-4-carbon) |
| Gemini 4 Hydrogen | 2 | 2 | 2 | 2 | 2 | 2 | Everyday coding and agents | [Provider](https://aistudio.google.com/docs/models/gemini-4-hydrogen) |
| Gemini 3.5 Flash-Lite | 1 | 2 | 2 | 0 | 1 | 0 | Efficient high-volume processing | [Provider](https://aistudio.google.com/docs/models/gemini-3.5-flash-lite) |
| Mistral Large 4 | 2 | 2 | 2 | 2 | 2 | 2 | General reasoning and coding | [Provider](https://docs.mistral.ai/models/mistral-large-4-0) |
| Mistral 5 Flash | 2 | 2 | 2 | 2 | 2 | 2 | Balanced speed and capability | [Provider](https://docs.mistral.ai/models/mistral-5-flash) |
| Mistral 5 Nano | 1 | 1 | 1 | 0 | 1 | 0 | Lightweight workloads | [Provider](https://docs.mistral.ai/models/mistral-5-nano) |
| Ministral 3 (3B) | 1 | 1 | 1 | 0 | 0 | 0 | Small, bounded tasks | [Provider](https://docs.mistral.ai/models/ministral-3-3b-25-12) |
| DeepSeek V4 Pro | 2 | 2 | 2 | 2 | 2 | 2 | Reasoning and coding | [Provider](https://api-docs.deepseek.com/news/news260813/) |
| DeepSeek V4.1 Flash | 2 | 2 | 2 | 2 | 2 | 2 | Efficient reasoning and agent tasks | [Provider](https://api-docs.deepseek.com/news/news261214/) |
| Kimi K3.1 Pro | 2 | 2 | 2 | 2 | 2 | 2 | Long-horizon coding and research | [Provider](https://www.together.ai/blog/kimi-k3-1-pro-api) |
| GLM-5.3 Flash | 2 | 2 | 2 | 2 | 2 | 2 | Reasoning and agentic coding | [Provider](https://www.together.ai/models/glm-5-3-flash) |
| Qwen3.5 9B | 1 | 1 | 1 | 0 | 1 | 0 | Compact general-purpose model | [Provider](https://www.together.ai/models/qwen3-5-9b) |

## How to read the ratings

The linked pages describe model capabilities. I assigned the six task
ratings using the following rules. Each row links to the evidence for
the model as a whole. The numbers are my judgment, and I have not
run a controlled comparison on customer data.

- For chat and summaries, I use tier 2 for general-purpose language
  work. I reserve tier 3 for models positioned for demanding reasoning.
- Extraction can be narrow and easy to check against a schema. I rate
  some smaller models higher here than on open-ended chat.
- For code and multi-step tasks, I look for evidence of coding,
  tool use and sustained reasoning. This explains the higher scores
  for Opus 5.5 on those tasks.
- For RAG, I consider whether the model can answer from supplied
  context. Retrieval quality and citation accuracy need separate tests.
- A zero means I excluded that model from recommendations for the task.
  It does not establish that the model cannot perform the task.

## Quality Requirements

- Must stay frontier: minimum tier 3.
- Good enough is fine: minimum tier 2.
- Cheapest that works: minimum tier 1 for simpler tasks.
- For the cheapest option, coding, RAG and agentic tasks require at least tier 2.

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

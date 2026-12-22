# Customer Conversations

I reached out to developers and AI practitioners through LinkedIn
to understand how they estimate API expenses, select models and
respond to increasing usage costs.

## Conversation 1 — Sundev

- Role — Professional working with serverless AI applications. Exact designation undisclosed.
- Company stage — Undisclosed.
- Approximate monthly AI spend — $2,000–$3,000.
- Interview channel — LinkedIn messaging.

Sundev described working with multiple frontier models and building
serverless applications designed for scale. He preferred to keep
individual project details confidential, so I focused on model
selection and cost management.

### Direct quotes

> "Of course yes … as we tend to build things serverless and work for scale"

> "I use almost all the frontier models with various weights … on an average my AI spend is approximately 2000 to 3000 USD"

> "Each model has its own set of capabilities and benchmarking is available publicly, based on usecase and cost factor model is used"

> "Rate limiting"

### Most surprising insight

I expected someone spending thousands of dollars every month to
mention switching models or negotiating discounts first. Instead,
his immediate response to reducing expenses was rate limiting.
This highlighted how controlling request volume can be as important
as reducing the price of individual requests.

### Product implications

His feedback reinforced the importance of showing model capabilities
alongside pricing. TokenTrim uses task-specific quality tiers and
allows users to preserve frontier quality. His experience also
highlighted a limitation of the calculator. It assumes a supplied
request volume and does not currently simulate rate limiting or
the business impact of rejecting requests. I would explore request
volume scenarios in a future version.

## Conversation 2 — Aleem Pasha

- Role — AI Automation Engineer.
- Company stage — Undisclosed. Builds automation solutions for founders and small businesses.
- Approximate monthly API spend — Described usage as low. Exact amount undisclosed.
- Interview channel — LinkedIn messaging.
- Date — December 22, 2026.
- Publication permission — Explicitly granted for his name and feedback.

Aleem builds AI automation workflows using n8n and OpenAI APIs.
He uses GPT-4o-mini for chat and extraction, text-embedding-3-small
for retrieval workflows and free Groq options for practice.

He estimates expenses by running a task once, measuring its token
usage and multiplying it by expected monthly activity. His example
of processing 300 invoices at 2,000 tokens each illustrated how
he estimates 600,000 monthly tokens before scaling a workflow.

### Direct quotes

> "I first run the task once and check how many tokens it uses."

> "Small runs add up without you noticing."

> "I start with the cheapest model that can do the job, usually gpt-4o-mini for chat and extraction."

> "That is the number I actually need when pricing a system for a client."

### Most surprising insight

Aleem was particularly interested in the cost of an individual
workflow execution. Monthly totals alone do not answer the
question he faces when preparing a quotation for a client.
Scheduled automations can also accumulate expenses through
frequent executions even when each execution is inexpensive.

### Product implications

His feedback identified a gap in TokenTrim's monthly cost reporting.
The calculator currently estimates expenses from request volumes
and average token usage. I would extend it with workflow frequency,
requests per execution and cost per execution. This would help
automation engineers estimate client project costs more directly.
These improvements are proposed for future development.

## Conversation 3 — Adarsh

- Role — LLM Engineer.
- Company stage — Early-stage startup.
- Approximate monthly API spend — $300–$800 across development and production.
- Interview channel — Text messaging.
- Publication permission — Granted.

Adarsh builds chatbots and document-processing solutions using
OpenAI and Anthropic APIs. His team uses smaller models for
classification and extraction, larger models for complex reasoning
and coding, and embedding models for retrieval-based applications.

He explained that his team evaluates economical models against
real examples before considering more expensive alternatives.
Their existing optimization practices include shortening prompts,
limiting output length, caching repeated content and batching
non-urgent requests.

### Direct quotes

> "A retry loop once repeatedly resent a large prompt overnight and caused an unexpected increase in costs."

> "We have since introduced spending alerts and retry limits."

> "I test the most economical model on real examples first and upgrade only if it doesn't meet our quality standards."

> "It would be valuable, especially with a per-workflow cost breakdown, cheaper model recommendations and side-by-side quality comparisons."

### Most surprising insight

An unexpected API bill could result from a software defect even
when normal customer demand remained unchanged. The overnight
retry loop demonstrated how quickly repeated requests can
accumulate expenses without providing additional customer value.

### Product implications

Adarsh's experience reinforced the importance of bounded retries
and spending safeguards already implemented in TokenTrim's AI
intake endpoint. His feedback also highlighted the importance
of explaining model trade-offs alongside estimated savings.

A future improvement would allow users to evaluate the financial
impact of repeated requests and compare model outputs on their
own representative examples. This would help distinguish estimated
financial savings from actual workload suitability.

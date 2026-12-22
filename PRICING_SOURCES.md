# Pricing Sources

Verified: 2026-12-22

Token prices are in USD per million tokens. Each indented cache line
belongs to the model immediately above it. Where the registry has no
separate cache write rate, the engine charges a miss at the ordinary
input rate. This is an estimation assumption. A missing cache read
rate disables cache savings. Batch and cache discounts apply to
separate requests.

## OpenAI

Cache writes use the 30-minute rate.

- GPT-6.3 Astra: input $8 / output $40 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
  - Prompt caching: write $10 / read $0.40 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- GPT-6.2 Sol: input $2 / output $10 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
  - Prompt caching: write $2.50 / read $0.10 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- GPT-6.1 Terra: input $1 / output $5 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
  - Prompt caching: write $1.25 / read $0.05 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
- GPT-6 Luna: input $0.10 / output $0.50 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22
  - Prompt caching: write $0.125 / read $0.01 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-22

- Batch pricing: 50% of standard token rates for eligible traffic — https://developers.openai.com/api/docs/pricing — checked 2026-12-22

The registry uses standard short-context prices for inputs
up to 272,000 tokens.

## Anthropic

Cache writes use the 5-minute rate.

- Claude Fable 5.2: input $8 / output $40 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
  - Prompt caching: write $10 / read $0.20 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
- Claude Opus 5.5: input $4 / output $20 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
  - Prompt caching: write $5 / read $0.20 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
- Claude Sonnet 5.5: input $2 / output $10 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
  - Prompt caching: write $2.50 / read $0.10 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
- Claude Haiku 5.5: input $0.10 / output $0.50 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22
  - Prompt caching: write $0.125 / read $0.01 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22

- Batch pricing: 50% of standard token rates for eligible traffic — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-22

Haiku 5.5 rates listed here apply to prompts up to 100,000 tokens.

## Google Gemini


- Gemini 4 Carbon: input $4 / output $20 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.20 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Gemini 4 Hydrogen: input $1.50 / output $7.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.075 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
- Gemini 3.5 Flash-Lite: input $0.30 / output $2.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.03 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22

- Batch pricing: 50% of standard token rates for eligible traffic — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-22

Prices refer to paid text token usage.
Gemini 3.5 Flash-Lite explicit cache storage costs
$1 per million tokens per hour. Explicit cache storage
is not included in the initial estimation scope.

## Mistral

Batch source: https://docs.mistral.ai/inference/batch-processing

- Mistral Large 4: input $0.70 / output $2.10 per 1M tokens — https://docs.mistral.ai/inference/pricing?currency=usd — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.07 per 1M tokens — https://docs.mistral.ai/inference/pricing?currency=usd — checked 2026-12-22
- Mistral 5 Flash: input $0.21 / output $0.60 per 1M tokens — https://docs.mistral.ai/inference/pricing?currency=usd — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.025 per 1M tokens — https://docs.mistral.ai/inference/pricing?currency=usd — checked 2026-12-22
- Mistral 5 Nano: input $0.105 / output $0.30 per 1M tokens — https://docs.mistral.ai/inference/pricing?currency=usd — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.0125 per 1M tokens — https://docs.mistral.ai/inference/pricing?currency=usd — checked 2026-12-22
- Ministral 3 (3B): input $0.10 / output $0.10 per 1M tokens — https://docs.mistral.ai/inference/pricing?currency=usd — checked 2026-12-22
  - TokenTrim applies no cache discount for this model.

- Batch pricing: 50% of standard token rates for eligible traffic — https://docs.mistral.ai/inference/batch-processing — checked 2026-12-22


## DeepSeek


- DeepSeek V4 Pro: input $1.32 / output $3.96 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.044 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22
- DeepSeek V4.1 Flash: input $0.30 / output $1.20 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.006 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing/ — checked 2026-12-22

Peak-hour pricing is used as a conservative baseline.
Off-peak discounts and unverified batch discounts are excluded.

Only two direct API models are listed in the official pricing
documentation. This leaves a gap against the three-model target.

## Together AI


Serverless model catalogue: https://docs.together.ai/docs/serverless/models

- Kimi K3.1 Pro: input $2 / output $10 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.20 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- GLM-5.3 Flash: input $0.15 / output $0.50 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
  - Prompt caching: write at input rate in this estimate / read $0.03 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
- Qwen3.5 9B: input $0.17 / output $0.25 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-22
  - TokenTrim applies no cache discount for this model.

Unverified model-specific batch discounts are excluded.

## Assumptions and Limitations

- All sources above were checked on 2026-12-22.
- Prices are estimates based on published API rates.
- Actual token usage varies across models.
- Cache savings depend on eligible prefixes and actual cache hits.
- Unknown discounts are not treated as free usage.
- Long-context, regional, tool-call and storage charges require
  separate consideration.
- Meterline's hypothetical 20% committed-capacity discount
  is an assignment assumption, not a provider-published offer.
- Provider pricing and serverless model availability should be reviewed regularly.

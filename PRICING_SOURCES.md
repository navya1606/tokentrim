# Pricing Sources

Verified: 2026-12-22

All rates are in USD per one million tokens.

## OpenAI

Source: https://developers.openai.com/api/docs/pricing

| Model | Input | Output | Cache read | 30m cache write |
|---|---:|---:|---:|---:|
| GPT-6.3 Astra | $8 | $40 | $0.40 | $10 |
| GPT-6.2 Sol | $2 | $10 | $0.10 | $2.50 |
| GPT-6.1 Terra | $1 | $5 | $0.05 | $1.25 |
| GPT-6 Luna | $0.10 | $0.50 | $0.01 | $0.125 |

Batch multiplier: 0.5.
The registry uses standard short-context prices for inputs
up to 272,000 tokens.

## Anthropic

Source: https://platform.claude.com/docs/en/about-claude/pricing

| Model | Input | Output | Cache read | 5m cache write |
|---|---:|---:|---:|---:|
| Claude Fable 5.2 | $8 | $40 | $0.20 | $10 |
| Claude Opus 5.5 | $4 | $20 | $0.20 | $5 |
| Claude Sonnet 5.5 | $2 | $10 | $0.10 | $2.50 |
| Claude Haiku 5.5 | $0.10 | $0.50 | $0.01 | $0.125 |

Batch multiplier: 0.5.
Haiku 5.5 rates listed here apply to prompts up to 100,000 tokens.

## Google Gemini

Source: https://ai.google.dev/gemini-api/docs/pricing

| Model | Input | Output | Cache read |
|---|---:|---:|---:|
| Gemini 4 Carbon | $4 | $20 | $0.20 |
| Gemini 4 Hydrogen | $1.50 | $7.50 | $0.075 |
| Gemini 3.5 Flash-Lite | $0.30 | $2.50 | $0.03 |

Batch multiplier: 0.5.
Prices refer to paid text token usage.
Gemini 3.5 Flash-Lite explicit cache storage costs
$1 per million tokens per hour. Explicit cache storage
is not included in the initial estimation scope.

## Mistral

Source: https://docs.mistral.ai/inference/pricing?currency=usd
Batch source: https://docs.mistral.ai/inference/batch-processing

| Model | Input | Output | Cache read |
|---|---:|---:|---:|
| Mistral Large 4 | $0.70 | $2.10 | $0.07 |
| Mistral 5 Flash | $0.21 | $0.60 | $0.025 |
| Mistral 5 Nano | $0.105 | $0.30 | $0.0125 |
| Ministral 3 (3B) | $0.10 | $0.10 | Not modelled |

Batch multiplier: 0.5.

## DeepSeek

Source: https://api-docs.deepseek.com/quick_start/pricing/

| Model | Input | Output | Cache read |
|---|---:|---:|---:|
| DeepSeek V4 Pro | $1.32 | $3.96 | $0.044 |
| DeepSeek V4.1 Flash | $0.30 | $1.20 | $0.006 |

Peak-hour pricing is used as a conservative baseline.
Off-peak discounts and unverified batch discounts are excluded.

Only two direct API models are listed in the official pricing
documentation. Rather than invent a third model, TokenTrim
documents this provider-specific exception.

## Together AI

Source: https://www.together.ai/pricing

Serverless model catalogue: https://docs.together.ai/docs/serverless/models

| Model | Input | Output | Cache read |
|---|---:|---:|---:|
| Kimi K3.1 Pro | $2 | $10 | $0.20 |
| GLM-5.3 Flash | $0.15 | $0.50 | $0.03 |
| Qwen3.5 9B | $0.17 | $0.25 | Not modelled |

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

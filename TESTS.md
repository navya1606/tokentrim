# Testing Strategy

## Run locally

npm run lint
npm run typecheck
npm test

## Cost Engine Tests

File: tests/costEngine.test.ts

| Test | Purpose | Result |
|---|---|---|
| Baseline cost | Verify token pricing | Pass |
| Model selection | Find cheapest eligible alternative | Pass |
| Batch pricing | Verify batch calculation | Pass |
| Prompt caching | Include cache write prices | Pass |
| No double counting | Prevent overlapping discounts | Pass |
| Unsupported batch | Avoid invented discounts | Pass |
| Quality filtering | Preserve frontier requirement | Pass |
| Optimization strategy | Select lowest estimated cost | Pass |
| Routing | Evaluate partial model switching | Pass |
| Input validation | Reject percentages above 100 | Pass |

## LLM Intake Tests

File: tests/intake.test.ts

| Test | Purpose | Result |
|---|---|---|
| Valid response | Accept correctly structured workloads | Pass |
| Invented model ID | Reject hallucinated model identifiers | Pass |
| Provider mismatch | Enforce model-provider consistency | Pass |
| Invalid percentages | Reject values outside 0-100 | Pass |
| Invalid inference | Reject null values marked as inferred | Pass |
| Oversized inputs | Enforce description length limit | Pass |

## Latest Local Test Run

Date: 2026-12-20

- Total tests: 16
- Passed: 16
- Failed: 0
- Duration: approximately 1.36 seconds

## Manual Browser Tests

A GPT-6.2 Sol chat workload costing $520 per month
was optimized to approximately $29.83 per month.

Estimated annual savings: $5,882.09.

Gemini successfully extracted workload information
from a plain-English description. The response
identified the provider as inferred and returned
null for unknown fields.

## Remaining Verification

Production rate limiting, email delivery, report
sharing and deployed application checks remain pending.

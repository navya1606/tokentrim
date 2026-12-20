# Testing Strategy

## Run locally

npm run lint
npx tsc --noEmit
npm test

## Automated Tests

| Test | Purpose | Result |
|---|---|---|
| Baseline cost | Verify token pricing formula | Pass |
| Model selection | Find cheapest suitable model | Pass |
| Batch discount | Verify batch calculation | Pass |
| Prompt caching | Include cache write costs | Pass |
| No double counting | Prevent overlapping discounts | Pass |
| Unsupported batch | Prevent invented discounts | Pass |
| Quality filtering | Preserve frontier requirement | Pass |
| Strategy optimization | Select lowest estimated cost | Pass |
| Intelligent routing | Evaluate partial model switching | Pass |
| Input validation | Reject percentages above 100 | Pass |

## Test Run

Date: 2026-12-20

- Total tests: 10
- Passed: 10
- Failed: 0
- Duration: approximately 558 ms

## Manual Browser Test

A GPT-6.2 Sol chat workload costing $520 per month
was optimized to approximately $29.83 per month.

Estimated annual savings: $5,882.09.

The calculation was verified against the automated test.

## Remaining Coverage

LLM intake validation and deployment checks will be
added as their corresponding features are implemented.

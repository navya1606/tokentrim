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

| Metric | Result |
|---|---|
| Total automated tests | 16 |
| Passed | 16 |
| Failed | 0 |
| Skipped | 0 |
| ESLint | Pass |
| TypeScript | Pass |

## Continuous Integration

GitHub Actions runs the following checks on pushes
and pull requests targeting the main branch.

- Dependency installation using npm ci
- ESLint
- Next.js route type generation
- TypeScript validation
- Automated test suite

The latest verified workflow passed on commit 81631be.

## Manual Integration Tests

| Feature | Verification | Result |
|---|---|---|
| Workload persistence | Refresh browser and retain values | Pass |
| AI extraction | Convert natural language into workload fields | Pass |
| Missing information | Return null for unknown fields | Pass |
| Input validation | Reject batch percentage above 100 | Pass |
| Report storage | Verify saved report in Supabase | Pass |
| Report sharing | Generate and open unique report URL locally | Pass |
| Lead capture | Verify contact record in Supabase | Pass |
| Email delivery | Previously tested with an authorized Resend address | Currently disabled |
| Rate limiting | Fourth lead request returns HTTP 429 | Pass |
| High savings CTA | Display Meterline consultation option | Pass |
| Low savings CTA | Display price-drop registration option | Pass |
| Open Graph preview | Render dynamic savings image locally | Pass |
| Mobile layout | Inspect calculator and results at 400px | Pass |

## Reference Calculation

The following workload provides a reproducible
example of the optimization engine.

| Input | Value |
|---|---|
| Provider | OpenAI |
| Model | GPT-6.2 Sol |
| Monthly requests | 40,000 |
| Average input tokens | 4,000 |
| Average output tokens | 500 |
| Repeated prompt | 60% |
| Batch eligibility | 20% |
| Task | Chat |
| Quality | Good enough is fine |

### Expected results

| Metric | Expected value |
|---|---|
| Current monthly cost | $520.00 |
| Current annual cost | $6,240.00 |
| Recommended model | Mistral 5 Flash |
| Optimized monthly cost | $29.83 |
| Estimated annual savings | $5,882.09 |
| Estimated reduction | 94.3% |

Calculations retain full precision internally.
Currency values are rounded for display.

These results are estimates based on the project's
pricing registry and optimization assumptions.

## Additional Scenario Testing

Changing repeated prompt usage from 60% to 40%
produced a different recommendation.

In the earlier pricing snapshot, the optimizer selected Qwen3.8 Flash at $33.40
per month, demonstrating that recommendations depend
on workload characteristics.

## Rate Limiting Verification

Four consecutive requests containing an empty JSON
object were submitted to the local leads endpoint.

| Request | HTTP status |
|---|---|
| 1 | 400 |
| 2 | 400 |
| 3 | 400 |
| 4 | 429 |

The first three requests failed input validation.
The fourth was blocked by the Supabase-backed limiter.

## Mobile Verification

Chrome DevTools responsive mode was used at a
400-pixel viewport width.

The landing page, workload inputs, savings cards
and model alternatives table were visually inspected.

## Remaining Verification

- Production deployment and live API testing
- External transactional email delivery (currently disabled)
- Production IP-based rate limiting
- AI extraction daily budget enforcement
- Lighthouse performance and accessibility scores
- Social previews on deployed report URLs
- Additional device and browser compatibility checks


## Lead Capture Regression Testing

**Date:** 2026-12-22

**Environment:** Local Next.js application with Supabase backend.

Manual integration testing was performed after restoring
lead registration independently of email delivery.

| Test case | Expected behaviour | Result |
|---|---|---|
| Standard registration | Store report intent | Pass |
| Low monthly savings | Display price-drop registration | Pass |
| Price-drop signup | Store price_alert intent | Pass |
| High monthly savings | Display Meterline consultation | Pass |
| Consultation request | Store call intent | Pass |
| Duplicate submission | Retain one matching record | Pass |
| Email status | Store not_requested | Pass |
| PDF download option | Remain visible after registration | Pass |

### Database verification

Registration records were inspected directly in Supabase
using read-only SQL queries.

The duplicate registration test confirmed that submitting
the same consultation request again for the same report
and email retained a single matching record.

### Automated verification

- ESLint passed.
- TypeScript validation passed.
- All 16 existing automated tests passed.
- The production build completed successfully.

Lead registration was verified through manual integration
testing. The existing automated suite covers the cost engine
and AI intake validation.

### Known limitation

Transactional email delivery remains disabled. The application
acknowledges stored requests without claiming that an email
was delivered or a consultation was scheduled.

## Pricing Registry Update — 2026-12-22

The Together AI registry was updated to replace an unavailable
serverless model with GLM-5.3 Flash.

Updated pricing per million tokens:

- Input: $0.15
- Output: $0.50
- Cached input: $0.03

Historical calculations remain associated with their original
pricing snapshots. New calculations use the updated registry.

The automated test suite passed all 16 tests after the pricing
update. GLM-5.3 Flash was verified as the cheapest eligible
list-price alternative at $34.00 per month for the sample workload.

Mistral 5 Flash remained the best optimized strategy at
approximately $29.83 per month after eligible optimizations.

ESLint, TypeScript validation and the production build also passed.

## Frontier Quality Regression Tests

Verified on December 22, 2026.

Two additional automated tests were introduced after
identifying a quality validation gap in the optimizer.

| Test | Expected behaviour | Result |
|---|---|---|
| Non-frontier current model | Reject GPT-6.2 Sol for frontier Chat workloads | Pass |
| Eligible frontier current model | Accept GPT-6.3 Astra, preserve eligible plans and disable routing | Pass |

### Latest automated verification

| Category | Tests | Passed |
|---|---:|---:|
| Cost engine and workload validation | 12 | 12 |
| AI intake validation | 6 | 6 |
| Total | 18 | 18 |

- ESLint passed.
- TypeScript validation passed.
- All 18 automated tests passed.
- Production build passed.

Earlier verification records reflect the automated test
suite available at the time of each verification.

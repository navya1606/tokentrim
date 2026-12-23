# TokenTrim - Technical Development Log

This document records the implementation milestones, engineering
decisions and debugging experiences behind TokenTrim. Daily working
hours and progress are recorded separately in [BUILD_LOG.md](BUILD_LOG.md).

## December 18, 2026 - Project foundation

Initialized the application using Next.js, TypeScript and Tailwind CSS.
Implemented the landing page, persistent workload form, model pricing
registry, workload validation and baseline cost calculator.

Separated pricing data from calculation logic to simplify future
pricing updates and automated testing.

Related commits: e161cf1, baa3886.

## December 19, 2026 - Planning

Reviewed assignment requirements and planned the optimization
strategies, AI extraction workflow and remaining implementation.
No code changes were made on this date.

## December 20, 2026 - Core implementation

Implemented cost optimization strategies including model switching,
prompt caching, batch processing and partial routing.

Integrated Gemini for structured workload extraction and Supabase
for persistent reports, lead capture and rate limiting.

Added dynamic social previews, responsive interface improvements,
16 automated tests and GitHub Actions.

### Debugging

CI initially failed because generated Next.js route types were
missing. I resolved this by generating route types before running
the TypeScript validation step.

Related commits: 01eb64a, 351eb2d, ef3d52b, 3a73b97, 5b2aaf4.

## December 21, 2026 - Deployment and reliability

Deployed TokenTrim to Vercel and configured production environment
variables.

Intermittent Gemini 503 responses led to timeout improvements,
budget-protected retries and a secondary model fallback.

I also implemented local extraction for common numeric patterns
so users could continue during external service outages.

Resend testing-domain restrictions prevented external email delivery.
I introduced browser-generated PDF reports and disabled automatic
email delivery.

Related commits: ebea6d1, 6275fc5, c3a636e, a2d7ece.

## December 22, 2026 - Optimization and verification

Restored Supabase lead capture independently of email delivery.
Verified report registrations, consultation requests and price-drop
registrations against stored database records.

### Pricing corrections

Updated the pricing registry after identifying an unavailable model.
Recalculated the expected alternative cost and updated the regression
test accordingly.

The sample workload demonstrated an important optimization result.

| Model | Monthly list cost | Estimated optimized cost |
|---|---:|---:|
| GLM-5.3 Flash | $34.00 | $34.00 |
| Mistral 5 Flash | $45.60 | $29.83 |

Caching and batch processing made Mistral the cheaper optimized
strategy despite its higher list price.

### Quality validation

Identified an issue where filtering alternative models alone could
still allow an incompatible current model to be retained.

Added workload validation and two regression tests to enforce
frontier quality requirements, bringing the suite to 18 tests.

### Product improvements

- Added model trade-offs and estimated optimized costs.
- Improved percentage interpretation during AI extraction.
- Documented Gemini usage safeguards.
- Verified PDF downloads and public report sharing.
- Reviewed mobile performance and accessibility.
- Documented customer conversations and business assumptions.

Related commits: 637d61a, 51fb851, a44d971, e3c128c.

## December 23, 2026 - Final verification

Completed the final engineering checks and prepared the product
demonstration.

| Verification | Result |
|---|---|
| ESLint | Passed |
| TypeScript validation | Passed |
| Automated tests | 18/18 passed |
| Production build | Passed |
| Vercel deployment | Ready |

Recorded the deployed application and prepared an AI-narrated
demonstration covering workload extraction, cost estimation,
optimization recommendations, PDF generation and report sharing.

Added the demonstration link to the README and completed the
six-day build log.

Related commit: 654b3c1.

## Supporting documentation

- [Architecture](ARCHITECTURE.md)
- [Daily build log](BUILD_LOG.md)
- [Testing and verification](TESTS.md)
- [Pricing sources](PRICING_SOURCES.md)
- [Model quality tiers](MODEL_TIERS.md)
- [Development retrospective](RETRO.md)

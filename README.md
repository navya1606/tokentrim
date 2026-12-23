# TokenTrim

## Demo Video

[Watch the TokenTrim demo on Google Drive](https://drive.google.com/file/d/17aJI7zWr3SahuA1hEYfy-PMGZ3uP_B4R/view?usp=sharing)

The walkthrough demonstrates AI-assisted workload extraction,
cost estimation, model comparisons, optimization strategies,
PDF downloads and public report sharing.

The demo uses an AI-generated voiceover.


### Spend less on AI. Make every token count.

[Live Application](https://tokentrim-red.vercel.app/) |
[Architecture](ARCHITECTURE.md) |
[Testing](TESTS.md) |
[Build Log](BUILD_LOG.md)

TokenTrim is a free LLM cost optimization tool for developers,
founders and engineering teams managing AI-powered applications.

It analyzes token consumption, compares model pricing and identifies
potential savings through model selection, prompt caching, batch
processing and workload routing.

Users can explore recommendations, download personalized PDF
dashboards and share their results without creating an account.

## Live Demo

**Website:** https://tokentrim-red.vercel.app/

**Repository:** https://github.com/navya1606/tokentrim

## The Problem

Teams building AI-powered applications often choose models during
prototyping and continue using them as traffic grows.

This can create unnecessary expenditure when:

- Simple tasks use expensive reasoning models.
- Repeated system instructions are billed at standard input rates.
- Background processing uses real-time pricing.
- Every request is routed to the same model regardless of complexity.

TokenTrim helps teams explore these opportunities before changing
their production infrastructure.

## Features

### Flexible workload configuration

- Multiple workloads in a single calculation
- Six supported provider categories
- Monthly request volume and token consumption
- Task-specific quality requirements
- Repeated prompt and batch eligibility percentages
- Persistent browser form state

### AI-assisted workload extraction

Describe an application in plain English and extract editable
workload information using Gemini.

Example:

> We operate a customer support chatbot handling 40,000 requests
> every month. Each request contains 4,000 input tokens and
> generates 500 output tokens. Half of our prompt is repeated.

The application validates extracted values and identifies inferred
fields for user review.

A secondary Gemini model handles eligible temporary failures.
Local rule-based extraction and manual entry remain available
when AI services are unavailable.

### Deterministic cost optimization

| Strategy | Purpose |
|---|---|
| Model comparison | Identify lower-cost eligible alternatives |
| Prompt caching | Evaluate repeated input cost reductions |
| Batch processing | Evaluate delayed processing discounts |
| Model routing | Estimate savings from partial model switching |
| Committed capacity | Explore Meterline's hypothetical 20% discount |

The calculation engine uses published pricing and explicit
assumptions instead of asking an LLM to perform financial arithmetic.

### Personalized reports

- Current and optimized monthly expenditure
- Estimated annual savings
- Potential cost reduction percentage
- Individual workload recommendations
- Alternative model comparisons
- Downloadable PDF dashboard
- Shareable public report URLs
- Dynamic Open Graph and Twitter preview images

## Example Savings Calculation

The following example comes from a historical TokenTrim report generated before the December 22 pricing registry update.

| Metric | Value |
|---|---:|
| Monthly requests | 40,000 |
| Average input tokens | 4,000 |
| Average output tokens | 500 |
| Current monthly cost | $520.00 |
| Optimized monthly cost | $33.40 |
| Estimated monthly savings | $486.60 |
| Estimated annual savings | $5,839.20 |
| Potential cost reduction | 93.6% |

These figures illustrate a specific workload and pricing snapshot.
Actual savings depend on request characteristics, model quality,
provider availability and implementation decisions.

## Supported Providers

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Together AI

Pricing references are maintained in
[PRICING_SOURCES.md](PRICING_SOURCES.md).

Model suitability assumptions are documented in
[MODEL_TIERS.md](MODEL_TIERS.md).

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js API routes |
| Database | Supabase PostgreSQL |
| AI intake | Google Gemini API |
| Validation | Zod |
| PDF generation | jsPDF |
| Deployment | Vercel |
| Continuous integration | GitHub Actions |
| Testing | Node.js test runner and tsx |

## Getting Started

### Prerequisites

- Node.js 24, the version used during development
- npm
- Git
- A configured Supabase project for backend features
- A Gemini API key for AI-assisted extraction

### 1. Clone the repository

```bash
git clone https://github.com/navya1606/tokentrim.git
cd tokentrim
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a file named `.env.local` in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

| Variable | Purpose |
|---|---|
| GEMINI_API_KEY | Server-side workload extraction |
| SUPABASE_URL | Supabase project endpoint |
| SUPABASE_SECRET_KEY | Server-side database access |
| NEXT_PUBLIC_APP_URL | Public application base URL |

Never commit real credentials to version control.

The database-backed features require the reports and rate_limits
tables and the check_rate_limit database function.

Manual workload entry, deterministic calculations and local PDF
generation do not require Gemini API calls.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Run quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

On Windows PowerShell, use `npm.cmd` if script execution policies
prevent `npm` from running.

## Deployment

TokenTrim is deployed on Vercel.

To deploy a separate instance:

1. Import the GitHub repository into Vercel.
2. Select the Next.js framework preset.
3. Configure the required environment variables.
4. Configure the Supabase database and rate-limit function.
5. Deploy the application.
6. Set NEXT_PUBLIC_APP_URL to the production URL.
7. Redeploy and verify application behaviour.

## Decisions

### 1. Deterministic calculations over LLM-generated estimates

I implemented financial calculations using TypeScript functions.
This makes pricing assumptions reproducible and allows individual
calculation strategies to be tested automatically.

The trade-off is that pricing data and calculation rules require
ongoing maintenance.

### 2. Task-specific quality tiers

I filtered recommendations according to workload type and quality
requirements.

This reduces the likelihood of recommending an unsuitable model
solely because it has a lower price. The trade-off is that quality
tiers involve judgment and cannot guarantee equivalent performance.

### 3. Supabase-backed rate limiting

I used PostgreSQL counters to share request limits across serverless
instances.

This avoided maintaining a separate rate-limit service, although it
introduces database operations on protected requests.

### 4. Multiple extraction paths

Production testing exposed intermittent Gemini availability failures.

I introduced a secondary Gemini model, bounded retries, local numeric
extraction and manual input.

This improves resilience while introducing additional validation
and maintenance requirements.

### 5. Client-side PDF generation

I implemented PDF generation in the browser so users could retain
their results without creating an account or waiting for email
delivery.

This reduces server-side processing and avoids sending additional
contact information. The trade-off is that PDF rendering depends
on browser capabilities and does not provide transactional email
delivery.

## Security and Privacy

- No account is required to calculate savings.
- AI API credentials are accessed on the server.
- Incoming AI descriptions are validated.
- Request limits protect backend endpoints.
- Public reports exclude email and company information.
- Anyone possessing a public report link can view its usage data.
- PDF reports are generated in the browser.

Users should avoid entering API keys, confidential prompts or
sensitive customer information into workload descriptions.

## Testing

The current automated test suite contains 18 tests.

| Category | Tests |
|---|---:|
| Cost engine | 12 |
| AI intake validation | 6 |
| Total | 18 |

See [TESTS.md](TESTS.md) for individual test cases and execution
instructions.

## Known Limitations

- Model pricing requires periodic updates.
- Quality recommendations use documented heuristics.
- AI extraction depends on external provider availability.
- Local extraction supports a limited set of workload descriptions.
- Automatic transactional email delivery remains disabled due to sender-domain restrictions. Lead registration is operational.
- AI extraction uses an unbilled Gemini project with application-level usage limits. Enabling paid billing would require an additional monetary budget guard.

## Project Documentation

| Document | Purpose |
|---|---|
| [Architecture](ARCHITECTURE.md) | System design and scaling |
| [Build Log](BUILD_LOG.md) | Daily development progress |
| [Model Tiers](MODEL_TIERS.md) | Model suitability assumptions |
| [Pricing Sources](PRICING_SOURCES.md) | Pricing references |
| [Prompts](PROMPTS.md) | AI extraction instructions |
| [Tests](TESTS.md) | Automated and manual verification |

## Author

Navyasri Yarlagadda

B.Tech - Computer Science and Business Systems

R.V.R. & J.C. College of Engineering

[GitHub](https://github.com/navya1606)


## Product Screenshots

### 1. Landing Page

An overview of TokenTrim with an interactive entry point
and an illustrative AI cost savings comparison.

![TokenTrim homepage](docs/screenshots/homepage.png)

### 2. AI-Powered Workload Extraction

Users can describe their AI usage in plain English.
Gemini extracts structured workload information for review.

![AI extraction](docs/screenshots/ai-extraction.png)

### 3. Structured Workload Review

Extracted values remain editable, and inferred fields are
highlighted for user verification.

![Extracted workload](docs/screenshots/extracted-workload.png)

### 4. Cost Optimization Results

Compare current spending, optimized monthly costs,
estimated annual savings and percentage reductions.

![Optimization results](docs/screenshots/optimization-results.png)

### 5. Savings Breakdown

Explore the contribution of model switching, intelligent
routing, prompt caching and batch processing.

![Savings breakdown](docs/screenshots/savings-breakdown.png)

### 6. Report Export and Sharing

Users can download a personalized PDF dashboard or
generate a shareable report link.

![Report options](docs/screenshots/report-options.png)

### 7. Shareable Savings Report

A dedicated report page displays estimated savings,
monthly cost comparisons and workload recommendations.

![Shared report](docs/screenshots/shared-report.png)

### 8. Downloadable PDF Dashboard

A locally generated PDF summarizes spending, savings,
cost comparisons and recommended optimization strategies.

![PDF dashboard](docs/screenshots/pdf-dashboard.png)

### 9. Lead Registration

Users can optionally register their report details after
reviewing their estimated savings. Contact information
is stored separately from publicly accessible reports.

![Lead registration](docs/screenshots/lead-registration.png)

### 10. Price-Drop Registration

Users with estimated savings below $50 per month can
register their interest in future price reductions.

![Price-drop registration](docs/screenshots/price-drop-registration.png)

### 11. Meterline Consultation

Users with estimated savings exceeding $1,000 per month
can request a consultation with Meterline to explore
committed API capacity and potential volume discounts.

![Meterline consultation](docs/screenshots/meterline-consultation.png)

## Lighthouse Performance Audit

TokenTrim was tested on the production deployment using
Google PageSpeed Insights in mobile mode on December 22, 2026.

| Category | Score |
|---|---:|
| Performance | 100/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

![TokenTrim mobile Lighthouse audit](docs/screenshots/lighthouse-mobile.png)

[View the original PageSpeed Insights report](https://pagespeed.web.dev/analysis/https-tokentrim-red-vercel-app/6nhykmti2bq0lsu551tyvj?form_factor=mobile)



## Lead Capture and Follow-up

TokenTrim provides optional lead registration after users
have reviewed their optimization results.

| Estimated monthly savings | Available action |
|---|---|
| Below $50 | Register interest in price-drop alerts |
| $50 to $1,000 | Register report details |
| Above $1,000 | Request a consultation with Meterline |

### Implementation

- Persistent lead storage using Supabase PostgreSQL.
- Required email address with server-side validation.
- Optional company, role and monthly spending information.
- Duplicate prevention using a database uniqueness constraint.
- Per-IP request rate limiting.
- Contact information excluded from public reports.
- Independent PDF downloads and report sharing.

Consultation requests and price-drop registrations are
stored for follow-up. Automated notifications and transactional
email delivery are currently disabled.

### Database requirements

Lead registration requires the leads table alongside the
reports and rate_limits tables and the check_rate_limit
database function.

## Report Sharing Walkthrough

TokenTrim allows users to create and share persistent savings
reports without requiring an account.

### Create a shareable report

![Share report](docs/screenshots/share-report.png)

### Generated report link

Users can copy the generated link or open the saved report directly.

![Generated report link](docs/screenshots/report-link.png)

### Detailed workload recommendations

Shared reports include workload usage, model recommendations,
estimated monthly costs and potential savings.

![Shared report details](docs/screenshots/shared-report-details.png)

Public reports exclude contact information. Anyone with the
report link can view the saved workload and savings estimates.

## Model Comparison and Trade-offs

TokenTrim compares eligible models using their list prices,
task-specific quality tiers and estimated costs after applicable
caching and batch discounts.

Each alternative explains provider migration requirements and
potential optimization benefits. This helps users understand
why the model with the lowest list price may differ from the
lowest-cost optimized recommendation.

![Model comparison and trade-offs](docs/screenshots/model-comparison.png)

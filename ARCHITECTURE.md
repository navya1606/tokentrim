# TokenTrim Architecture

## 1. Overview

TokenTrim is a web-based AI cost optimization tool for developers,
engineering teams and founders who want to understand and reduce
their LLM API expenses.

The application combines AI-assisted workload extraction with a
deterministic cost calculation engine. Users can review recommendations,
download PDF reports and generate shareable report links without
creating an account.

## 2. System Architecture

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[Manual Workload Form]
    B --> D[Plain English Intake]
    B --> E[Local Rule-Based Extraction]

    D --> F[Server Intake API]
    F --> G[Supabase Rate Limiter]
    G --> H[Gemini Helium]
    H -->|Eligible 503 failure| I[Gemini Flash-Lite]
    H --> J[Zod Schema Validation]
    I --> J

    J --> K[Editable Workload Review]
    E --> K
    C --> K

    K --> L[Deterministic Cost Engine]
    M[Pricing Registry] --> L
    N[Task Quality Tiers] --> L

    L --> O[Optimization Dashboard]
    O --> P[Client-Side PDF Generation]
    O --> Q[Report API]
    Q --> R[Supabase PostgreSQL]
    R --> S[Public Report Page]
    S --> T[Dynamic Social Preview]
```

## 3. Technology Decisions

| Technology | Purpose | Reason for selection |
|---|---|---|
| Next.js | Frontend and API routes | Keeps the interface and server logic in one repository |
| TypeScript | Application development | Makes workload structures and calculation contracts explicit |
| Tailwind CSS | Styling | Supports responsive layouts and consistent visual design |
| Gemini API | Natural language extraction | Converts informal usage descriptions into structured fields |
| Zod | Runtime validation | Rejects malformed inputs and unsupported model references |
| Supabase | PostgreSQL storage | Provides persistent reports and shared rate-limit counters |
| jsPDF | PDF generation | Generates downloadable reports directly in the browser |
| Vercel | Deployment | Integrates with GitHub and supports Next.js server routes |
| GitHub Actions | Continuous integration | Runs automated checks on pushed changes |

I chose Next.js because the application needs both interactive
client-side calculations and secure server-side API access.
Maintaining a separate backend would have introduced additional
deployment and integration work during the six-day build.

## 4. Data Flow

### Workload collection

Users can enter multiple workloads manually or describe them
in plain English.

The form collects:

- AI provider and model
- Monthly request volume
- Average input and output token counts
- Task category
- Minimum quality requirement
- Repeated prompt percentage
- Batch-eligible request percentage

Browser storage preserves form state across page reloads.

### AI-assisted extraction

The frontend sends the description to /api/intake.

The server validates the input, checks request limits and submits
a structured extraction request to Gemini.

The extraction prompt instructs the model to use supported model
identifiers, preserve unknown values as null and identify inferred
fields.

The response is validated using Zod before being displayed.

Users review and edit the extracted values before calculating costs.

### Failure handling

During production testing, Gemini occasionally returned HTTP 503
responses. Increasing the timeout alone did not resolve those failures.

The application therefore supports:

1. A primary Gemini extraction request.
2. One conditional fallback request to Gemini Flash-Lite after a 503.
3. A separate local extraction option for common numeric patterns.
4. Manual workload entry when automated extraction is unavailable.

Local extraction handles one workload and leaves unsupported fields
for manual completion.

### Cost calculation

The cost engine uses the pricing registry and task-specific quality
tiers to calculate recommendations.

The baseline monthly cost is calculated as:

```
Monthly cost =
Monthly requests * (
    (Input tokens * Input price per million)
    + (Output tokens * Output price per million)
) / 1,000,000
```

The optimizer evaluates:

- Eligible alternative models
- Prompt caching
- Batch processing
- Partial model routing
- A separate hypothetical committed-capacity scenario

The supported strategies are compared using estimated monthly cost.
Overlapping discounts are excluded where they would double-count
the same savings.

Meterline's hypothetical committed-capacity discount is assumed
to be 20% off list price and is presented separately.

All financial calculations are performed by deterministic TypeScript
functions. The LLM is restricted to workload extraction.

### Results and sharing

The results dashboard displays baseline spending, optimized spending,
estimated savings and workload-level recommendations.

Users can download a PDF generated locally using jsPDF.

When a user requests a shareable report, the report API validates
the workloads and recalculates recommendations on the server.
A snapshot is persisted in Supabase and assigned a unique report ID.

The public report page renders the saved snapshot, preserving the
pricing assumptions used at the time of creation.

## 5. API Design

| Endpoint | Method | Responsibility |
|---|---|---|
| /api/intake | POST | Validate and extract workload information |
| /api/reports | POST | Create a persistent savings report |
| /api/leads | POST | Validate and store report registrations, consultation requests and price-drop interest |
| /report/[id] | GET | Display a saved report |
| /report/[id]/opengraph-image | GET | Generate a social preview |
| /report/[id]/twitter-image | GET | Generate a Twitter preview |

## 6. Database Design

Supabase provides the PostgreSQL backend.

### reports

Stores workload data, optimization snapshots, monthly costs,
annual savings and the pricing verification date.

### leads

Stores optional contact registrations associated with saved reports.

Each record contains:

- Unique lead identifier
- Associated report identifier
- Email address
- Optional company and role
- Optional monthly spending band
- Registration intent
- Email delivery status
- Creation timestamp

Supported registration intents:

| Intent | Purpose |
|---|---|
| report | General report registration |
| call | Meterline consultation request |
| price_alert | Interest in future pricing changes |

The database enforces uniqueness across report ID, email
and intent. Repeated submissions for the same combination
return a successful acknowledgement without creating
another record.

The API validates input using Zod, checks the associated
report, applies rate limiting and persists the registration
through a server-side Supabase client.

New registrations explicitly use the email status
not_requested because automatic delivery is disabled.

Contact information is excluded from public report views.

### rate_limits

Stores hashed request identities, request counters and expiration
timestamps.

A PostgreSQL function updates request counters atomically so that
multiple server instances share the same application-level limits.

## 7. Security and Abuse Protection

- Gemini and Supabase secret keys are accessed on the server.
- Environment variables are excluded from the intended Git workflow.
- Incoming workload descriptions are validated before processing.
- Model identifiers are checked against the pricing registry.
- IP-based identities are generated using HMAC-SHA256.
- Public reports exclude contact information.
- Report identifiers are validated before database lookup.
- Request limits are enforced through Supabase.
- Manual calculation remains available during AI service failures.

Public report URLs are accessible to anyone who possesses the link.
They should be shared only with intended recipients.

## 8. LLM Cost and Latency Controls

| Control | Configured limit |
|---|---|
| Description length | 4,000 characters |
| Intake request body | 20,000 UTF-8 bytes |
| Generated request payload | 24,000 UTF-8 bytes |
| Maximum extracted workloads | 5 |
| Maximum output tokens | 4,096 |
| Intake rate limit | 5 attempts per IP per minute |
| Report creation limit | 10 requests per IP per minute |
| Global daily intake limit | 50 reserved attempts per UTC day |
| Gemini request timeout | 40 seconds shared across attempts |
| Browser request timeout | 50 seconds |
| Maximum provider attempts | 2 per extraction |

Each fallback request requires a separate budget reservation.
When the budget is exhausted, the application stops issuing
additional Gemini requests and provides manual input options.

The global attempt limit bounds request volume. Proving compliance
with the assignment's $5 daily spending ceiling additionally requires
validating the maximum billable input and output cost of both models
against their current provider pricing.

The attempt limit alone does not establish a guaranteed dollar cap.

## 9. Scaling to 10,000 Reports per Day

At 10,000 reports per day, average traffic would be approximately
0.116 reports per second. A tenfold peak would reach approximately
1.16 reports per second.

I would make the following changes before supporting that volume.

### Database

- Review query plans and indexing for report retrieval.
- Configure connection pooling.
- Move expired rate-limit cleanup into a scheduled database job.
- Establish a report retention and deletion policy.

### AI extraction

- Monitor provider latency, cost per extraction and failure rates.
- Introduce provider health checks and temporary circuit breaking.
- Maintain strict cost reservations before every provider request.
- Keep local and manual extraction available when capacity is exhausted.

The current 50-attempt daily AI limit would support only a small
fraction of 10,000 daily reports. A larger AI budget would require
explicit approval and revised cost controls.

### Report delivery

- Cache immutable report snapshots where privacy requirements allow.
- Generate social previews on demand and cache repeat requests.
- Continue generating PDFs in the browser to reduce server workload.
- Introduce a durable queue for transactional email if restored.

### Observability

Track:

- Report creation success rate
- AI extraction success rate
- Fallback activation rate
- API response latency
- Database query latency
- Estimated LLM expenditure
- PDF generation failures

## 10. Testing and Deployment

The application is deployed through Vercel using the main GitHub
branch.

GitHub Actions runs automated checks for linting, TypeScript
validation and tests.

Local verification commands:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

The automated test suite currently contains 18 tests covering cost
calculations, optimization strategies and intake validation.

Manual testing supplements these checks for deployment behaviour,
responsive layouts, report sharing and extraction fallback handling.

## 11. Known Limitations

- External transactional email delivery is currently disabled because
  the configured Resend testing domain restricts recipients.
- Lead capture remains operational independently of email delivery. Consultation and alert requests require follow-up.
- PDF downloads provide an additional way to retain reports but do
  not satisfy the transactional email requirement.
- Gemini availability can affect automated extraction.
- Local extraction supports a limited set of numeric patterns.
- Quality tiers remain heuristic and require workload-specific
  evaluation.
- Pricing changes require periodic review of the model registry.
- The maximum daily monetary cost requires further verification.

## 12. Related Documentation

- [Pricing sources](PRICING_SOURCES.md)
- [Model quality tiers](MODEL_TIERS.md)
- [Extraction prompts](PROMPTS.md)
- [Testing documentation](TESTS.md)
- [Development log](BUILD_LOG.md)

## AI Spending Protection

TokenTrim uses a Gemini API project operating on the free tier,
with paid billing disabled as verified on December 22, 2026.

### Application-level safeguards

- Maximum 5 intake attempts per IP identity per minute.
- Maximum 50 globally reserved AI attempts per UTC day.
- Maximum 4,000 characters per workload description.
- Maximum 24,000 bytes per serialized AI request.
- Maximum 4,096 output tokens per generation.
- Fallback model attempts require a separate budget reservation.
- AI requests are blocked when the rate-limit service is unavailable.

### Daily spending ceiling

The current unbilled Gemini project prevents paid API expenditure,
keeping daily paid spending at $0, below the assignment's $5 limit.

The application additionally restricts usage through atomic
Supabase counters shared across serverless instances.

If the daily limit is exhausted, further AI extraction requests
are rejected. Users can continue through local extraction or
manual workload entry.

The request-count limit alone does not guarantee a dollar ceiling
on a paid project. Before enabling paid billing, a monetary budget
reservation mechanism would be required.

Reference: https://ai.google.dev/gemini-api/docs/billing

### Frontier quality validation

Workload validation checks whether the current model meets
the selected frontier quality requirement for its task.

When a user selects "Must stay frontier" with a model below
Tier 3, validation returns an actionable quality error before
the optimizer evaluates recommendations.

This prevents the optimizer from recommending retention of
an incompatible current model. Eligible frontier workloads
continue through normal optimization without partial routing.

The quality tiers remain documented heuristics and should
be validated against real workloads before deployment.

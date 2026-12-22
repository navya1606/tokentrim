# TokenTrim - Development Retrospective

## 1. What was the hardest bug you encountered, and how did you find it?

The hardest issue I encountered was the inconsistent behaviour
of the Gemini-powered workload extraction feature after production
deployment.

During local development, I successfully tested the extraction
of workload descriptions into structured fields. The application
also passed TypeScript checks, automated tests and production
builds. However, testing the deployed website revealed intermittent
failures.

Initially, users encountered timeout errors. I suspected that
the configured request deadlines were too short, so I increased
the backend timeout from 20 to 40 seconds and the frontend
timeout from 25 to 50 seconds.

The problem continued, which made me investigate the Vercel
runtime logs. The logs revealed HTTP 503 responses from Gemini.

I also inspected the Supabase rate-limiting function and checked
the daily request counter. At that point, only eight of the
fifty daily attempts had been reserved.

I introduced a conditional retry and later replaced the same-model
retry with a secondary Gemini Flash-Lite model.

Production logs eventually confirmed that both models could
return 503 responses during the same extraction attempt.

To maintain usability, I implemented an additional local extraction
option that recognizes common numeric patterns without requiring
an external AI request.

I verified this using a recruitment workload containing 35,000
monthly requests, 3,000 input tokens, 450 output tokens, 40%
repeated instructions and 75% batch eligibility. All five values
were populated correctly.

The external availability problem remains possible, but users
can continue through local extraction or manual entry.

This experience taught me to investigate runtime evidence,
distinguish application failures from provider failures and
design features that remain useful when dependencies fail.

## 2. Describe a decision you reversed during the week.

One decision I reversed was making email delivery the primary
way for users to retain their optimization reports.

Initially, I implemented a lead capture form that collected
an email address and optional company information, role and
monthly spending range.

The application stored these details in Supabase and attempted
to send a personalized report through Resend.

During testing, some email requests succeeded while others
returned HTTP 403 responses. I investigated the Resend dashboard
and inspected the failed request details.

The service explicitly identified a testing-domain restriction.
The default sender could deliver emails only to the registered
account address. External delivery required a verified sending
domain.

I considered alternative email providers and student domain
benefits. However, obtaining and verifying a domain within
the remaining development window was uncertain.

I decided to prioritize a working report retention experience.
I implemented client-side PDF generation using jsPDF and
preserved the existing shareable report links.

The PDF includes monthly expenditure, optimized expenditure,
annual savings, comparison charts and workload-level
recommendations.

This decision introduced an important trade-off. Users can
retain their reports immediately, but the current implementation
does not fulfill the original transactional email and lead
capture requirements.

With additional time, I would restore consent-based lead capture,
configure a verified transactional sender and retain PDF
downloads as an independent feature.

The main lesson was to validate third-party service restrictions
early, particularly when a feature depends on external account
approval or infrastructure that I do not control.

## 3. How did your intake prompt evolve?

The initial extraction prompt focused on identifying supported
models, converting monthly usage and returning structured JSON.
However, I discovered a significant weakness when testing
natural-language percentages across multiple workloads.

I tested a customer support chatbot and an invoice extraction
service together. The description included the following statements:

> Half of the input prompt is identical across requests.

> Four out of every five invoices can be processed overnight.

The original implementation returned 0.5 for the repeated prompt
percentage and 0.8 for batch eligibility.

The application expected percentages on a scale of 0 to 100,
so these values represented 0.5% and 0.8%, respectively.

The correct values were 50% and 80%.

Interestingly, both incorrect values passed schema validation
because they were valid numbers within the permitted range.
This exposed a semantic validation problem that ordinary
range checks could not detect.

I also noticed that the model selected frontier quality for both
workloads despite the user never explicitly requiring it.

I revised the system prompt to define the percentage scale,
include fraction conversion examples, preserve explicitly stated
fractional percentages and avoid unsupported quality assumptions.

I added instructions to keep workloads independent and distinguish
current usage from future projections.

After updating the prompt, I repeated the same test.

The revised extraction returned 50% repeated content and 80%
batch eligibility. Both quality fields remained unselected.
The application correctly retained 15,000 current monthly invoices
despite a future projection of 30,000.

It also converted 2,000 daily conversations into 60,000 monthly
requests and marked inferred fields for review.

This experience taught me that structured output guarantees
the shape of a response only when correctly enforced. It cannot
guarantee that numerical values have been interpreted in the
intended units.

I would extend this approach through a versioned evaluation
dataset containing fractions, ambiguous descriptions, multiple
workloads and explicitly stated decimal percentages.

## 4. How did you use AI coding tools during development?

I used ChatGPT extensively throughout the development of
TokenTrim as a coding assistant, debugging partner and
documentation assistant.

It helped me interpret the assignment, plan the application
structure, generate implementation code, understand terminal
errors and prepare automated tests.

I also used it to generate PowerShell commands for creating
and modifying project files, integrating external services
and preparing documentation.

My workflow involved implementing the suggested changes,
running them locally, sharing relevant terminal output and
checking the resulting application in the browser.

I used ESLint, TypeScript checks, automated tests, GitHub
Actions, deployment logs and manual testing to evaluate the
generated implementation.

One significant mistake involved transactional email delivery.
The initial AI-assisted implementation used Resend's testing
sender without first establishing whether external recipients
could receive reports.

Testing with different recipients exposed the problem.
I inspected the failed requests in Resend and confirmed
the actual restriction from the provider's error message.

Another example involved Gemini extraction. Increasing timeout
values was initially suggested as a potential solution. When
failures continued, examining the production logs revealed
HTTP 503 responses.

These experiences demonstrated that generated code can compile
successfully while still failing under real operating conditions.

I used deterministic calculations for financial estimates,
schema validation for generated workload data and runtime
verification for external integrations.

I would improve my workflow by independently checking
third-party documentation earlier, reviewing generated changes
more carefully before execution and maintaining more targeted
integration tests.

AI assistance accelerated development, but the decisions about
what to ship and the limitations of the submitted product remain
my responsibility.

## 5. How would you rate yourself?

These ratings are a provisional self-assessment based on the
current implementation and the remaining assignment requirements.

### Discipline - 8/10

I maintained a daily development record, used meaningful Git
commits and repeatedly ran quality checks, although I could
have distributed implementation work more evenly across the
development window.

### Code Quality - 7/10

I separated pricing, optimization logic, validation, server
operations and interface components, with 18 automated tests
covering important calculation and validation scenarios.
Additional integration tests and cleanup of unused email code
would improve maintainability.

### Design Sense - 8/10

I developed a consistent visual identity using emerald and
slate colours, responsive layouts, prominent savings figures
and downloadable report dashboards. Further accessibility
and performance measurements would strengthen this assessment.

### Problem-Solving - 8/10

I investigated production failures using application logs,
database counters and provider error responses, then implemented
alternative paths when external services were unreliable.

### Product Thinking - 7/10

I focused on helping users understand potential savings through
editable workloads, transparent calculations and shareable
reports. However, disabling lead capture weakened the product's
commercial objective, and genuine customer research remains
important for validating the proposed value.

### Overall Reflection

The most valuable lesson from this project was understanding
the difference between implementing a feature and delivering
a dependable product.

My next priorities would be restoring the lead generation
workflow, measuring real user behaviour, improving integration
testing and validating recommendation quality against actual
customer workloads.

I would also reserve more time for testing external dependencies
before committing to them as essential parts of the architecture.

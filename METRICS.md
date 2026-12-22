# TokenTrim - Product Metrics

## 1. North Star Metric

### Monthly Qualified Consultation Requests

My North Star metric is the number of unique companies requesting
a consultation after generating a report showing more than
$1,000 in estimated monthly savings.

TokenTrim is a lead-generation product for Meterline.
Its business value depends on identifying companies with meaningful
optimization opportunities and connecting them with Meterline.

Daily active users would be misleading because customers may
evaluate their AI expenditure only when bills increase, pricing
changes or new applications enter production.

A qualified consultation request represents both a demonstrated
financial opportunity and explicit customer interest.

This metric requires restoring consultation capture. Until then,
high-savings report completions provide a provisional indicator
of potential demand.

## 2. Three Supporting Input Metrics

### Report Completion Rate

Formula:

Completed calculations / unique visitors x 100

Initial target: 30%.

This measures whether visitors understand the product and can
successfully enter their workload information.

### High-Savings Report Rate

Formula:

Reports exceeding $1,000 monthly savings / completed reports x 100

Initial target: 20%.

This indicates whether distribution channels attract companies
with commercially meaningful optimization opportunities.

### Qualified Consultation Conversion Rate

Formula:

Qualified consultation requests / high-savings reports x 100

Initial target: 25%.

This measures whether users trust the recommendations enough
to discuss implementation with Meterline.

Together, these assumptions imply approximately five qualified
consultation requests per 100 completed reports, assuming one
report per company.

## 3. What I Would Instrument First

I would initially track the following events:

| Event | Purpose |
|---|---|
| landing_view | Measure acquisition |
| workload_started | Identify initial engagement |
| extraction_failed | Monitor AI reliability |
| calculation_completed | Measure activation |
| report_downloaded | Measure report usefulness |
| report_shared | Measure organic distribution |
| consultation_requested | Measure qualified interest |

I would associate events with anonymous session identifiers,
acquisition channels and savings bands.

Raw prompts, API credentials and personal contact details
would be excluded from analytics events.

These are proposed instrumentation events and have not yet
been implemented.

## 4. When I Would Change Direction

After at least 200 unique visitors, I would investigate the
following conditions:

- Completion below 15%: simplify workload entry and improve
  examples and token explanations.
- High-savings reports below 10%: reconsider acquisition channels
  and target customers with larger production workloads.
- Consultation conversion below 10% after at least 50 eligible
  reports: investigate recommendation credibility, savings
  transparency and customer trust.

If customers consistently download reports but decline consultations,
I would interview them to understand whether they prefer
self-service optimization over managed infrastructure.

All targets are initial hypotheses. Actual customer behaviour
should determine future product decisions.

# TokenTrim - Unit Economics

## 1. Business Model

Meterline sells discounted LLM capacity. TokenTrim attracts potential buyers.

All figures below are planning assumptions in USD. They have not
been validated through actual customer contracts.

## 2. Value of a Converted Customer

Assume a customer currently spends $2,500 per month on eligible
LLM API usage.

Meterline offers a 20% discount.

| Metric | Monthly | Annual |
|---|---:|---:|
| Customer's original spend | $2,500 | $30,000 |
| Meterline contract revenue | $2,000 | $24,000 |
| Capacity and servicing costs | $1,700 | $20,400 |
| Gross profit | $300 | $3,600 |
| Customer savings | $500 | $6,000 |

Gross margin = $300 / $2,000 = 15%.

The assumed $1,700 monthly cost includes wholesale capacity
and variable gateway infrastructure expenses.

Assuming an average customer relationship of 24 months:

Gross-profit lifetime value = $300 x 24 = $7,200.

This assumes stable usage and excludes fixed operating expenses.

## 3. Customer Acquisition Cost

I assume one completed report per newly activated user, attributed
to the first channel that brought them to TokenTrim.
Founder time is valued at $25/hour.

| Channel | Cost | Reports | Estimated CAC |
|---|---:|---:|---:|
| Direct outreach | $250 | 15 | $1,917 |
| Reddit | $150 | 15 | $1,250 |
| LangChain | $100 | 10 | $1,250 |
| Hacker News | $150 | 25 | $850 |
| LinkedIn demonstrations | $100 | 10 | $1,250 |
| Referrals and content | $250 | 25 | $1,250 |
| Total | $1,000 | 100 | |

Channel CAC = channel cost / (reports x 1%) + 5 x $50 per call.
For Hacker News, $150 / (25 x 0.01) + $250 = $850.

For a separate Meterline account-manager pilot, assume four hours
at $25 per hour for 10 prospect reports. At the same conversion
rate, CAC = $100 / 0.1 + $250 = $1,250. This pilot is outside
the first 100 organic reports.

Latent Space research is included in content costs.
Shared infrastructure expenses are added separately.

## 4. Conversion Funnel and Profitability

Supabase records requests. I would confirm bookings manually.
I assume 25% of reports exceed $1,000 in monthly savings,
25% of those lead to requests and 80% of requests become bookings.
Fractional counts represent averages across cohorts.

- 100 completed reports
- 25 high-savings reports
- 6.25 expected consultation requests
- 5 confirmed bookings
- 1 paying customer at a 20% close rate

Overall conversion = 5% x 20% = 1%.

Monthly acquisition costs:

- Distribution effort: $1,000
- Five consultations: $250
- Hosting and AI expenditure allowance: $50

Total CAC = $1,300 per customer.

First-year gross profit after acquisition = $3,600 - $1,300
= $2,300.

LTV/CAC = $7,200 / $1,300 = 5.54.

CAC payback period = $1,300 / $300 = 4.33 months.

At five booked calls, the first-year break-even closing rate is:

$1,300 / (5 x $3,600) = 7.22%.

At a 20% close rate, each booking contributes $720 in expected
first-year gross profit before its $50 call cost. Covering $1,050
requires $1,050 / $670 = 1.57 bookings per 100 reports, or about 1.57%.

## 5. Reaching $1 Million ARR in 18 Months

Assuming Meterline recognizes the full recurring contract value
as revenue:

Required customers = $1,000,000 / $24,000 = 41.67.

Meterline needs at least 42 active customers.

42 x $24,000 = $1,008,000 ARR.

At a 1% overall conversion rate, acquiring 42 customers requires
4,200 completed reports, assuming zero churn and conversion by month 18.

Monthly report targets:

- Months 1-3: 100/month, 300 total
- Months 4-6: 200/month, 600 total
- Months 7-12: 250/month, 1,500 total
- Months 13-18: 300/month, 1,800 total

Allowing for six customer losses during this period increases
the acquisition target to 48 customers and 4,800 reports.

At $1,300 CAC, acquiring 48 customers would require an estimated
$62,400 in acquisition resources.

## 6. Risks and Validation

If Meterline recognizes only its commission as revenue, the ARR
target requires substantially more customers.

I would validate the model using actual consultation outcomes,
customer interviews and signed contracts. I would track bookings and sales separately from saved requests.

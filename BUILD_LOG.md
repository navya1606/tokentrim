# TokenTrim - Build Log

## Day 1 — 2026-12-18

**Hours worked:** 1 hour 30 minutes

**Shipped today:** Set up Next.js, TypeScript and Tailwind CSS.
Built the landing page, persistent workload form, model pricing
registry, input validation and baseline cost calculator.

**Learned:** How React state, browser storage and token-based
pricing calculations work together.

**Stuck on:** Connecting the workload form to the landing page
and resolving GitHub authentication issues.

**Tomorrow:** Review requirements and plan optimization strategies.

## Day 2 — 2026-12-19

**Hours worked:** 45 minutes

**Shipped today:** Reviewed project requirements and spent
time planning the remaining implementation. No code changes.

**Learned:** Identified areas requiring further research
and implementation.

**Stuck on:** No technical blockers encountered.

**Tomorrow:** Implement the optimization engine and AI intake.

## Day 3 — 2026-12-20

**Hours worked:** 3 hours 15 minutes

**Shipped today:** Implemented the cost optimization engine,
AI-powered workload extraction, Supabase report storage,
lead capture, email integration, rate limiting, dynamic
social previews and responsive UI improvements.
Added 16 automated tests and configured GitHub Actions.

**Learned:** How server-side APIs, database persistence,
structured AI responses and automated testing work together.

**Stuck on:** Missing Next.js route types in CI, an incompatible
runtime configuration and Open Graph image rendering errors.
Resolved these issues through debugging and configuration changes.

**Tomorrow:** Prepare production deployment, verify environment
variables and test the deployed application.

## Day 4 — 2026-12-21

**Hours worked:** 3

**Shipped today:** Deployed TokenTrim to production on Vercel and configured production environment variables. Verified public report access. Improved Gemini timeout handling, added a secondary model fallback, and implemented local extraction for common workload descriptions. Replaced the email form with a downloadable PDF dashboard containing cost comparisons, savings estimates and workload recommendations.

**Learned:** A successful production build does not guarantee reliable external API behaviour. Vercel logs helped identify Gemini 503 responses, while Resend logs revealed testing-domain restrictions. I learned how to provide alternative functionality during service outages and generate PDF reports directly in the browser.

**Stuck on:** Both Gemini models occasionally returned 503 errors. Resend restricted external email delivery because I did not have a verified sending domain. I disabled email delivery and introduced PDF downloads as an alternative. The required transactional email and lead capture features remain unresolved.

**Tomorrow:** Verify production PDF downloads, conduct customer interviews, review remaining assignment requirements, audit deployment performance and complete engineering documentation.

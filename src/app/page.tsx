import WorkloadForm from "@/components/WorkloadForm";

const steps = [
  {
    number: "01",
    title: "Describe your workload",
    description:
      "Enter your usage details manually or describe your AI workload in plain English.",
  },
  {
    number: "02",
    title: "Compare alternatives",
    description:
      "Compare eligible models, prompt caching, batch processing and intelligent routing.",
  },
  {
    number: "03",
    title: "Discover your savings",
    description:
      "Review personalized recommendations and share your estimated savings report.",
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#workload"
        className="sr-only focus:not-sr-only focus:block focus:p-4"
      >
        Skip to calculator
      </a>

      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700">
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 5h18M12 5v14" />
                <path d="M6 13l6 6 6-6" />
              </svg>
            </span>

            <span className="text-xl font-bold tracking-tight sm:text-2xl">
              Token<span className="text-emerald-700">Trim</span>
            </span>
          </a>

          <div className="flex items-center gap-6">
            <a
              href="#how-it-works"
              className="hidden text-sm font-medium text-slate-600 hover:text-emerald-700 sm:block"
            >
              How it works
            </a>

            <a
              href="#workload"
              className="rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Get started
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section border-b border-emerald-100">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:py-24">

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                AI cost optimization
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Spend less on AI.
                <span className="mt-2 block text-emerald-700">
                  Make every token count.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Compare AI models, uncover hidden costs and
                estimate how much your team could save every month.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#workload"
                  className="inline-flex items-center gap-3 rounded-xl bg-emerald-700 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-emerald-800"
                >
                  Explore cost savings
                  <span aria-hidden="true">&rarr;</span>
                </a>

                <a
                  href="#how-it-works"
                  className="font-medium text-slate-700 hover:text-emerald-700"
                >
                  How it works
                </a>
              </div>

              <p className="mt-5 text-sm text-slate-600">
                Free to use. No account required.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-emerald-900/5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">
                  Savings preview
                </h2>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Example workload
                </span>
              </div>

              <div className="mt-7 rounded-2xl bg-emerald-50 p-5">
                <p className="text-sm font-medium text-emerald-800">
                  Estimated annual savings
                </p>

                <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-700 sm:text-4xl">
                  $5,882.09
                </p>

                <p className="mt-2 text-sm text-emerald-800">
                  94.3% potential cost reduction
                </p>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <div className="mb-2 flex justify-between gap-2 text-sm">
                    <span className="text-slate-600">
                      Current monthly cost
                    </span>
                    <strong>$520.00</strong>
                  </div>

                  <div className="h-3 rounded-full bg-slate-100">
                    <div className="h-3 w-full rounded-full bg-slate-400" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between gap-2 text-sm">
                    <span className="text-slate-600">
                      Optimized monthly cost
                    </span>
                    <strong className="text-emerald-700">
                      $29.83
                    </strong>
                  </div>

                  <div className="h-3 rounded-full bg-slate-100">
                    <div
                      className="h-3 rounded-full bg-emerald-600"
                      style={{ width: "5.74%" }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-7 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
                Illustrative calculation based on 40,000 monthly
                requests. Actual savings depend on your workload.
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              How it works
            </h2>

            <p className="mt-3 text-center text-slate-600">
              Three steps to understand your AI spending.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 font-bold text-emerald-700">
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-lg font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <WorkloadForm />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-600 sm:flex-row">
          <p>
            TokenTrim &mdash; AI Cost Optimizer
          </p>

          <a
            href="#top"
            className="font-medium text-emerald-700 hover:underline"
          >
            Back to top &uarr;
          </a>
        </div>
      </footer>
    </div>
  );
}

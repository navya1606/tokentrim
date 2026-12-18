import WorkloadForm from "@/components/WorkloadForm";


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold text-emerald-700">
            TokenTrim
          </h1>
          <a href="#how-it-works" className="text-sm font-medium">
            How it works
          </a>
        </div>
      </nav>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-5xl font-bold tracking-tight md:text-6xl">
          Spend less on AI.
          <span className="block text-emerald-600">
            Make every token count.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Analyze your LLM usage, compare model costs, and discover
          opportunities to reduce your AI expenses.
        </p>

        <a
          href="#workload"
          className="mt-8 inline-block rounded-xl bg-emerald-700 px-8 py-4 font-semibold text-white hover:bg-emerald-800"
        >
          Explore cost savings
        </a>

        <p className="mt-4 text-sm text-slate-500">
          Free to use. No account required.
        </p>
      </section>

      <WorkloadForm />
      <section id="how-it-works" className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-8 text-center text-3xl font-bold">
          How it works
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Describe your workload",
              description:
                "Enter your AI models, monthly requests and token usage.",
            },
            {
              title: "Compare alternatives",
              description:
                "Explore model pricing, prompt caching and batch processing.",
            },
            {
              title: "Discover your savings",
              description:
                "Understand your potential monthly and annual cost reductions.",
            },
          ].map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-8"
            >
              <h3 className="mb-3 text-xl font-semibold">
                {feature.title}
              </h3>
              <p className="text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        TokenTrim â€” LLM Cost Optimizer
      </footer>
    </main>
  );
}

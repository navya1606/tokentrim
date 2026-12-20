import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/server/supabase";

export const metadata = {
  title: "AI Savings Report | TokenTrim",
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ id: string }>;
};

const currency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

const reportSchema = z.object({
  workloads: z.array(z.object({
    task: z.string(),
    requests: z.number(),
    inputTokens: z.number(),
    outputTokens: z.number(),
  })),
  snapshot: z.array(z.object({
    recommendedPlan: z.object({
      currentModel: z.object({ name: z.string() }),
      targetModel: z.object({ name: z.string() }),
      strategy: z.enum(["keep", "switch", "route"]),
      targetShare: z.number(),
      baseline: z.number(),
      optimizedCost: z.number(),
      monthlySavings: z.number(),
    }),
  })),
  current_monthly: z.coerce.number(),
  optimized_monthly: z.coerce.number(),
  annual_savings: z.coerce.number(),
  pricing_checked: z.string(),
});

async function ReportContent({ params }: Props) {
  const { id } = await params;

  if (!z.string().uuid().safeParse(id).success) {
    notFound();
  }

  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("reports")
    .select(
      "workloads,snapshot,current_monthly,optimized_monthly,annual_savings,pricing_checked"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load report.");
  }

  if (!data) {
    notFound();
  }

  const report = reportSchema.parse(data);

  if (report.workloads.length !== report.snapshot.length) {
    throw new Error("Incomplete report.");
  }

  const reduction = report.current_monthly > 0
    ? ((report.current_monthly - report.optimized_monthly)
        / report.current_monthly) * 100
    : 0;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-2xl font-bold text-emerald-700"
        >
          TokenTrim
        </Link>

        <h1 className="mt-10 text-4xl font-bold">
          AI cost savings report
        </h1>

        <p className="mt-3 text-slate-600">
          Pricing checked on {report.pricing_checked}
        </p>

        <section className="mt-8 rounded-3xl bg-emerald-700 p-8 text-white">
          <p>Estimated annual savings</p>

          <p className="mt-3 break-words text-4xl font-bold md:text-5xl">
            {currency(report.annual_savings)}
          </p>

          <p className="mt-3">
            {reduction.toFixed(1)}% potential cost reduction
          </p>
        </section>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-slate-600">
              Current monthly cost
            </p>
            <p className="mt-2 text-3xl font-bold">
              {currency(report.current_monthly)}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-slate-600">
              Optimized monthly cost
            </p>
            <p className="mt-2 text-3xl font-bold text-emerald-700">
              {currency(report.optimized_monthly)}
            </p>
          </div>
        </div>

        <h2 className="mt-10 text-2xl font-bold">
          Workload recommendations
        </h2>

        {report.snapshot.map((item, index) => {
          const plan = item.recommendedPlan;
          const workload = report.workloads[index];

          return (
            <article
              key={index}
              className="mt-5 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-xl font-semibold">
                Workload {index + 1} — {workload.task}
              </h3>

              <p className="mt-3 text-slate-600">
                Current model: {plan.currentModel.name}
              </p>

              <p className="mt-2 font-semibold text-emerald-700">
                {plan.strategy === "route"
                  ? `Route ${Math.round(plan.targetShare * 100)}% to ${plan.targetModel.name}`
                  : plan.strategy === "switch"
                    ? `Switch to ${plan.targetModel.name}`
                    : `Keep ${plan.currentModel.name}`}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-slate-500">
                    Monthly requests
                  </p>
                  <strong>
                    {workload.requests.toLocaleString("en-US")}
                  </strong>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Average input tokens
                  </p>
                  <strong>{workload.inputTokens}</strong>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Average output tokens
                  </p>
                  <strong>{workload.outputTokens}</strong>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p>
                  Current: {currency(plan.baseline)}/month
                </p>
                <p>
                  Optimized: {currency(plan.optimizedCost)}/month
                </p>
                <p className="mt-2 font-bold text-emerald-700">
                  Monthly savings: {currency(plan.monthlySavings)}
                </p>
              </div>
            </article>
          );
        })}

        <p className="mt-8 text-sm text-slate-500">
          These estimates use saved pricing and heuristic quality
          tiers. Actual savings may vary. Validate model quality
          before migrating production workloads.
        </p>

        <Link
          href="/#workload"
          className="mt-8 inline-block rounded-xl bg-emerald-700 px-6 py-4 font-semibold text-white hover:bg-emerald-800"
        >
          Calculate your own savings
        </Link>
      </div>
    </main>
  );
}

export default function ReportPage({ params }: Props) {
  return (
    <Suspense fallback={
      <p className="p-10 text-center">Loading report...</p>
    }>
      <ReportContent params={params} />
    </Suspense>
  );
}

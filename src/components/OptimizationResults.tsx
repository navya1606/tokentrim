import type { ValidWorkload } from "@/lib/workload";
import { optimizeWorkload } from "@/lib/optimizer";

import { calculateDeliveryCosts } from "@/lib/costEngine";
import type { ModelPrice } from "@/lib/models";

function describeTradeOff(
  workload: ValidWorkload,
  model: ModelPrice
): string {
  const costs = calculateDeliveryCosts(workload, model);

  const migration =
    workload.provider === model.provider
      ? "Same provider. Validate model compatibility."
      : "Requires provider migration and integration testing.";

  const benefits: string[] = [];

  if (costs.cachingSavings > 0) {
    benefits.push("prompt caching");
  }

  if (costs.batchSavings > 0) {
    benefits.push("batch processing");
  }

  const delivery =
    benefits.length > 0
      ? `Estimated savings from ${benefits.join(" and ")}.`
      : "No estimated caching or batch savings for this workload.";

  return `${migration} ${delivery}`;
}

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default function OptimizationResults({
  workloads,
}: {
  workloads: ValidWorkload[];
}) {
  const results = workloads.map(optimizeWorkload);
  const plans = results.map((result) => result.recommendedPlan);

  const current = plans.reduce(
    (sum, plan) => sum + plan.baseline, 0
  );

  const optimized = plans.reduce(
    (sum, plan) => sum + plan.optimizedCost, 0
  );

  const savings = Math.max(0, current - optimized);

  const percent = current > 0
    ? savings / current * 100 : 0;

  const levers = [
    {
      label: "Model switching",
      value: plans.reduce(
        (sum, p) => sum + p.modelSwitchSavings, 0
      ),
    },
    {
      label: "Intelligent routing",
      value: plans.reduce(
        (sum, p) => sum + p.routingSavings, 0
      ),
    },
    {
      label: "Prompt caching",
      value: plans.reduce(
        (sum, p) => sum + p.cachingSavings, 0
      ),
    },
    {
      label: "Batch processing",
      value: plans.reduce(
        (sum, p) => sum + p.batchSavings, 0
      ),
    },
  ];

  return (
    <section className="mt-8 space-y-6">
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 md:p-8">
        <h2 className="text-2xl font-bold">
          Your optimization report
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              label: "Optimized monthly cost",
              value: money(optimized),
            },
            {
              label: "Estimated annual savings",
              value: money(savings * 12),
            },
            {
              label: "Potential cost reduction",
              value: percent.toFixed(1) + "%",
            },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-white p-5">
              <p className="text-sm text-slate-600">
                {item.label}
              </p>
              <p className="mt-2 text-3xl font-bold text-emerald-700">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <section className="rounded-2xl border bg-white p-6">
        <h3 className="text-xl font-bold">
          Where your savings come from
        </h3>

        <div className="mt-5 space-y-5">
          {levers.map((lever) => (
            <div key={lever.label}>
              <div className="mb-2 flex justify-between gap-4 text-sm">
                <span>{lever.label}</span>
                <strong>{money(lever.value)}/mo</strong>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-600"
                  style={{
                    width: savings > 0
                      ? `${Math.min(100, lever.value / savings * 100)}%`
                      : "0%",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {results.map((result, index) => {
        const plan = result.recommendedPlan;

        const recommendation =
          plan.strategy === "keep"
            ? `Keep ${plan.currentModel.name}`
            : plan.strategy === "switch"
              ? `Switch to ${plan.targetModel.name}`
              : `Route ${plan.targetShare * 100}% to ${plan.targetModel.name}`;

        return (
          <article
            key={index}
            className="rounded-2xl border bg-white p-6"
          >
            <h3 className="text-lg font-bold">
              Workload {index + 1}
            </h3>

            <p className="mt-3 text-sm text-slate-600">
              Current: {plan.currentModel.name}
            </p>

            <p className="mt-1 text-xl font-semibold text-emerald-700">
              {recommendation}
            </p>

            <p className="mt-2 text-sm text-slate-600">
              {plan.strategy === "keep"
                ? "Keeping your current model offers the best estimated cost among evaluated strategies."
                : "This recommendation satisfies the selected task quality tier and minimizes estimated cost among evaluated strategies."}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div>
                <p className="text-sm text-slate-500">Current</p>
                <strong>{money(plan.baseline)}</strong>
              </div>
              <div>
                <p className="text-sm text-slate-500">Optimized</p>
                <strong>{money(plan.optimizedCost)}</strong>
              </div>
              <div>
                <p className="text-sm text-slate-500">Monthly savings</p>
                <strong className="text-emerald-700">
                  {money(plan.monthlySavings)}
                </strong>
              </div>
            </div>

            <h4 className="mt-6 font-semibold">
              Top model alternatives
            </h4>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="p-3">Model</th>
                    <th className="p-3">Quality tier</th>
                    <th className="p-3">List cost/mo</th>
                    <th className="p-3">Estimated cost/mo</th>
                    <th className="p-3">Trade-off</th>
                  </tr>
                </thead>
                <tbody>
                  {result.topAlternatives.map((option) => (
                    <tr key={option.model.id} className="border-b">
                      <td className="p-3">
                        {option.model.name}
                      </td>
                      <td className="p-3">{option.tier}</td>
                      <td className="p-3">
                        {money(option.monthlyCost)}
                      </td>
                      <td className="p-3 font-semibold text-emerald-700">
                        {money(
                          calculateDeliveryCosts(
                            workloads[index],
                            option.model
                          ).optimizedCost
                        )}
                      </td>
                      <td className="min-w-56 max-w-sm p-3 text-slate-600">
                        {describeTradeOff(
                          workloads[index],
                          option.model
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {result.topAlternatives.length === 0 && (
                <p className="p-3 text-sm text-slate-500">
                  No suitable alternatives within the verified scope.
                </p>
              )}
            </div>

            {result.bestRoutingPlan && (
              <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm">
                Hybrid routing scenario: {money(
                  result.bestRoutingPlan.optimizedCost
                )}/month using {result.bestRoutingPlan.targetModel.name}
                {" "}for {result.bestRoutingPlan.targetShare * 100}%
                {" "}of requests.
              </p>
            )}

            <p className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
              Hypothetical committed-capacity scenario:
              {" "}{money(plan.commitmentOnlyCost)}/month.
              Calculated separately without caching or batch discounts.
            </p>
          </article>
        );
      })}

      <p className="text-xs leading-relaxed text-slate-500">
        Estimates are based on published pricing and heuristic model
        quality tiers. Actual savings depend on workload performance,
        cache hit rates, request eligibility and provider pricing.
        Validate model quality before migrating production traffic.
      </p>
    </section>
  );
}

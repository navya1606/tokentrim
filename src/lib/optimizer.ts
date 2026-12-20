import {
  calculateCurrentCost,
  calculateDeliveryCosts,
  getModelAlternatives,
} from "./costEngine";

import { getModelById, type ModelPrice } from "./models";
import { workloadSchema, type ValidWorkload } from "./workload";

const SMALL_MODELS = new Set([
  "gpt-6-luna",
  "claude-haiku-5.5",
  "gemini-3.5-flash-lite",
  "mistral-5-nano",
  "ministral-3-3b",
  "qwen3.5-9b",
]);

export const COMMITMENT_DISCOUNT = 0.2;

type Strategy = "keep" | "switch" | "route";

function evaluatePlan(
  workload: ValidWorkload,
  current: ModelPrice,
  target: ModelPrice,
  share: number,
  strategy: Strategy
) {
  const baseline = calculateCurrentCost(workload);

  const original = calculateDeliveryCosts(
    workload, current, 1 - share
  );

  const alternative = calculateDeliveryCosts(
    workload, target, share
  );

  const listCost =
    original.baseline + alternative.baseline;

  const modelSavings =
    Math.max(0, baseline - listCost);

  const cachingSavings =
    original.cachingSavings + alternative.cachingSavings;

  const batchSavings =
    original.batchSavings + alternative.batchSavings;

  const optimizedCost =
    original.optimizedCost + alternative.optimizedCost;

  // Separate committed-capacity scenario at list price.
  // Not stacked with batch or caching discounts.

  const commitmentOnlyCost =
    listCost * (1 - COMMITMENT_DISCOUNT);

  const monthlySavings =
    Math.max(0, baseline - optimizedCost);

  return {
    strategy,
    currentModel: current,
    targetModel: target,
    targetShare: share,
    baseline,
    modelSwitchSavings:
      strategy === "switch" ? modelSavings : 0,
    routingSavings:
      strategy === "route" ? modelSavings : 0,
    cachingSavings,
    batchSavings,
    commitmentOnlyCost,
    commitmentSavings: listCost * COMMITMENT_DISCOUNT,
    optimizedCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    savingsPercent:
      baseline > 0 ? monthlySavings / baseline * 100 : 0,
  };
}

export function optimizeWorkload(workload: ValidWorkload) {
  const valid = workloadSchema.parse(workload);
  const current = getModelById(valid.model);

  if (!current) {
    throw new Error("Unknown current model");
  }

  const alternatives = getModelAlternatives(valid);

  const cheaper = alternatives.filter(
    (option) => option.monthlySavings > 0
  );

  const plans = [
    evaluatePlan(valid, current, current, 0, "keep"),
  ];

  for (const option of cheaper) {
    plans.push(
      evaluatePlan(
        valid, current, option.model, 1, "switch"
      )
    );
  }

  const complex = [
    "Code generation",
    "RAG / Q&A",
    "Agentic / Multi-step",
  ].includes(valid.task);

  const routingShare = complex ? 0.15 : 0.3;

  if (valid.quality !== "Must stay frontier") {
    for (const option of cheaper) {
      if (SMALL_MODELS.has(option.model.id)) {
        plans.push(
          evaluatePlan(
            valid, current, option.model,
            routingShare, "route"
          )
        );
      }
    }
  }

  plans.sort(
    (a, b) => a.optimizedCost - b.optimizedCost
  );

  return {
    recommendedPlan: plans[0],
    bestRoutingPlan:
      plans.find((plan) => plan.strategy === "route") ?? null,
    cheapestAlternative: cheaper[0] ?? null,
    topAlternatives: alternatives.slice(0, 3),
    plans,
  };
}

import { MODELS, getModelById, type ModelPrice } from "./models";
import { workloadSchema, type ValidWorkload } from "./workload";
import { isModelEligible, getModelTier } from "./modelTiers";

export function estimateModelCost(
  workload: ValidWorkload,
  model: ModelPrice
): number {
  const inputCost =
    (workload.requests * workload.inputTokens / 1000000) *
    model.input;

  const outputCost =
    (workload.requests * workload.outputTokens / 1000000) *
    model.output;

  return inputCost + outputCost;
}

export function calculateCurrentCost(
  workload: ValidWorkload
): number {
  const valid = workloadSchema.parse(workload);
  const model = getModelById(valid.model);

  if (!model) {
    throw new Error("Unknown AI model");
  }

  return estimateModelCost(valid, model);
}

export type ModelAlternative = {
  model: ModelPrice;
  monthlyCost: number;
  monthlySavings: number;
  savingsPercent: number;
  tier: number;
};

export function getModelAlternatives(
  workload: ValidWorkload
): ModelAlternative[] {
  const valid = workloadSchema.parse(workload);
  const currentCost = calculateCurrentCost(valid);

  // Conservative scope until model-specific context limits
  // are fully represented.

  if (
    valid.inputTokens + valid.outputTokens > 32000 ||
    valid.outputTokens > 8000
  ) {
    return [];
  }

  return MODELS
    .filter((model) => model.id !== valid.model)
    .filter((model) =>
      isModelEligible(model.id, valid.task, valid.quality)
    )
    .filter((model) =>
      !model.pricedInputLimit ||
      valid.inputTokens <= model.pricedInputLimit
    )
    .map((model) => {
      const monthlyCost = estimateModelCost(valid, model);
      const monthlySavings = currentCost - monthlyCost;

      return {
        model,
        monthlyCost,
        monthlySavings,
        savingsPercent:
          currentCost > 0
            ? (monthlySavings / currentCost) * 100
            : 0,
        tier: getModelTier(model.id, valid.task),
      };
    })
    .sort((a, b) => a.monthlyCost - b.monthlyCost);
}

export function findCheapestAlternative(
  workload: ValidWorkload
): ModelAlternative | null {
  return getModelAlternatives(workload)
    .find((alternative) => alternative.monthlySavings > 0)
    ?? null;
}

export const ASSUMED_CACHE_HIT_RATE = 0.8;

function getCacheablePrefix(
  workload: ValidWorkload,
  model: ModelPrice
): number {
  const prefix = Math.floor(
    workload.inputTokens * workload.caching / 100
  );

  let minimum = 4096;

  if (model.provider === "OpenAI") {
    minimum = 1024;
  }

  if (model.provider === "Anthropic") {
    minimum = 512;
  }

  if (
    model.provider === "DeepSeek" ||
    model.provider === "Mistral"
  ) {
    minimum = 64;
  }

  let eligible = prefix;

  if (model.id.startsWith("gemini-4")) {
    eligible = Math.min(
      eligible,
      Math.max(0, workload.inputTokens - 2050)
    );
  }

  if (
    model.provider === "DeepSeek" ||
    model.provider === "Mistral"
  ) {
    eligible = Math.floor(eligible / 64) * 64;
  }

  return eligible >= minimum ? eligible : 0;
}

export function calculateDeliveryCosts(
  workload: ValidWorkload,
  model: ModelPrice,
  requestShare = 1
) {
  const valid = workloadSchema.parse(workload);

  if (
    !Number.isFinite(requestShare) ||
    requestShare < 0 ||
    requestShare > 1
  ) {
    throw new Error("Invalid request share");
  }

  const requests = valid.requests * requestShare;
  const baseline = estimateModelCost(valid, model) * requestShare;

  const batchFraction =
    model.batchMultiplier !== null
      ? valid.batch / 100
      : 0;

  const normalRequests =
    requests * (1 - batchFraction);

  const batchSavings =
    baseline *
    batchFraction *
    (1 - (model.batchMultiplier ?? 1));

  let cachingSavings = 0;

  const prefix = getCacheablePrefix(valid, model);

  if (
    model.cacheRead !== null &&
    prefix > 0 &&
    normalRequests > 1
  ) {
    const hits =
      (normalRequests - 1) * ASSUMED_CACHE_HIT_RATE;

    const misses = normalRequests - hits;

    const originalPrefixCost =
      normalRequests * prefix * model.input / 1000000;

    const cachedPrefixCost =
      (
        hits * prefix * model.cacheRead +
        misses * prefix * (model.cacheWrite ?? model.input)
      ) / 1000000;

    cachingSavings = Math.max(
      0,
      originalPrefixCost - cachedPrefixCost
    );
  }

  return {
    baseline,
    cachingSavings,
    batchSavings,
    optimizedCost: Math.max(
      0,
      baseline - cachingSavings - batchSavings
    ),
  };
}

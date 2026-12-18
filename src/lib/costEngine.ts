import { getModelById } from "./models";
import { workloadSchema, type ValidWorkload } from "./workload";

export function calculateCurrentCost(workload: ValidWorkload): number {
  const valid = workloadSchema.parse(workload);
  const model = getModelById(valid.model);

  if (!model) {
    throw new Error("Unknown AI model");
  }

  const monthlyInputTokens = valid.requests * valid.inputTokens;
  const monthlyOutputTokens = valid.requests * valid.outputTokens;

  const inputCost = (monthlyInputTokens / 1000000) * model.input;
  const outputCost = (monthlyOutputTokens / 1000000) * model.output;

  return inputCost + outputCost;
}

import { isModelEligible } from "./modelTiers";
import { z } from "zod";
import { getModelById } from "./models";

export const workloadSchema = z.object({
  provider: z.string().min(1, "Select a provider"),
  model: z.string().min(1, "Select an AI model"),

  requests: z.number().int().positive(
    "Monthly requests must be greater than zero"
  ).max(1000000000),

  inputTokens: z.number().int().positive(
    "Input tokens must be greater than zero"
  ).max(1000000),

  outputTokens: z.number().int().min(
    0, "Output tokens cannot be negative"
  ).max(1000000),

  task: z.enum([
    "Chat",
    "Classification / Extraction",
    "Summarisation",
    "Code generation",
    "RAG / Q&A",
    "Agentic / Multi-step",
  ]),

  quality: z.enum([
    "Must stay frontier",
    "Good enough is fine",
    "Cheapest that works",
  ]),

  caching: z.number().min(0).max(
    100, "Repeated prompt percentage cannot exceed 100"
  ),

  batch: z.number().min(0).max(
    100, "Batch eligibility cannot exceed 100"
  ),
}).superRefine((workload, ctx) => {
  const model = getModelById(workload.model);

  if (!model || model.provider !== workload.provider) {
    ctx.addIssue({
      code: "custom",
      path: ["model"],
      message: "Select a valid model for this provider",
    });

    return;
  }

  if (
    workload.quality === "Must stay frontier" &&
    !isModelEligible(
      model.id,
      workload.task,
      workload.quality
    )
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["quality"],
      message:
        "Your current model is below the frontier tier for this task. Review your current model or select a different quality requirement.",
    });
  }

  if (
    model.pricedInputLimit &&
    workload.inputTokens > model.pricedInputLimit
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["inputTokens"],
      message: "Input exceeds the supported pricing range",
    });
  }
});

export type ValidWorkload = z.infer<typeof workloadSchema>;

function parseNumber(value: string) {
  return value.trim() === "" ? NaN : Number(value);
}

export function validateWorkload(workload: {
  provider: string;
  model: string;
  requests: string;
  inputTokens: string;
  outputTokens: string;
  task: string;
  quality: string;
  caching: string;
  batch: string;
}) {
  return workloadSchema.safeParse({
    ...workload,
    requests: parseNumber(workload.requests),
    inputTokens: parseNumber(workload.inputTokens),
    outputTokens: parseNumber(workload.outputTokens),
    caching: parseNumber(workload.caching),
    batch: parseNumber(workload.batch),
  });
}

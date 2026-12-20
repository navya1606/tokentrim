import { z } from "zod";
import { getModelById } from "./models";

export const INTAKE_FIELDS = [
  "provider",
  "model",
  "requests",
  "inputTokens",
  "outputTokens",
  "task",
  "quality",
  "caching",
  "batch",
] as const;

export const intakeRequestSchema = z.object({
  description: z.string().trim().min(10).max(4000),
}).strict();

export const extractedWorkloadSchema = z.object({
  provider: z.enum([
    "OpenAI",
    "Anthropic",
    "Google Gemini",
    "Mistral",
    "DeepSeek",
    "Together AI",
  ]).nullable(),

  model: z.string().max(128).nullable(),

  requests: z.number().int().positive()
    .max(1000000000).nullable(),

  inputTokens: z.number().int().positive()
    .max(1000000).nullable(),

  outputTokens: z.number().int().min(0)
    .max(1000000).nullable(),

  task: z.enum([
    "Chat",
    "Classification / Extraction",
    "Summarisation",
    "Code generation",
    "RAG / Q&A",
    "Agentic / Multi-step",
  ]).nullable(),

  quality: z.enum([
    "Must stay frontier",
    "Good enough is fine",
    "Cheapest that works",
  ]).nullable(),

  caching: z.number().min(0).max(100).nullable(),

  batch: z.number().min(0).max(100).nullable(),

  inferred: z.array(z.enum(INTAKE_FIELDS)).max(9),

}).strict().superRefine((workload, ctx) => {
  if (workload.model !== null) {
    const model = getModelById(workload.model);

    if (!model || model.provider !== workload.provider) {
      ctx.addIssue({
        code: "custom",
        path: ["model"],
        message: "Model and provider must match the pricing registry",
      });
    }
  }

  for (const field of workload.inferred) {
    if (workload[field] === null) {
      ctx.addIssue({
        code: "custom",
        path: ["inferred"],
        message: "Unknown fields cannot be marked as inferred",
      });
    }
  }
});

export const intakeResponseSchema = z.object({
  workloads: z.array(extractedWorkloadSchema).min(1).max(5),
}).strict();

export type ExtractedWorkload =
  z.infer<typeof extractedWorkloadSchema>;

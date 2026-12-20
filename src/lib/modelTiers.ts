import type { ValidWorkload } from "./workload";

export type Tier = 0 | 1 | 2 | 3;

type Task = ValidWorkload["task"];
type Quality = ValidWorkload["quality"];

type TaskRatings = [Tier, Tier, Tier, Tier, Tier, Tier];

const taskIndex: Record<Task, number> = {
  "Chat": 0,
  "Classification / Extraction": 1,
  "Summarisation": 2,
  "Code generation": 3,
  "RAG / Q&A": 4,
  "Agentic / Multi-step": 5,
};

// Order: Chat, Classification, Summarisation,
// Coding, RAG, Agentic.

export const MODEL_TIERS: Record<string, TaskRatings> = {
  // OpenAI
  "gpt-6.3-astra": [3, 3, 3, 3, 3, 3],
  "gpt-6.2-sol": [2, 2, 2, 2, 2, 2],
  "gpt-6.1-terra": [2, 2, 2, 2, 2, 1],
  "gpt-6-luna": [1, 2, 1, 0, 1, 0],

  // Anthropic
  "claude-fable-5.2": [3, 3, 3, 3, 3, 3],
  "claude-opus-5.5": [2, 2, 2, 3, 2, 3],
  "claude-sonnet-5.5": [2, 2, 2, 2, 2, 2],
  "claude-haiku-5.5": [1, 2, 1, 0, 1, 0],

  // Google Gemini
  "gemini-4-carbon": [3, 3, 3, 3, 3, 3],
  "gemini-4-hydrogen": [2, 2, 2, 2, 2, 2],
  "gemini-3.5-flash-lite": [1, 2, 2, 0, 1, 0],

  // Mistral
  "mistral-large-4": [2, 2, 2, 2, 2, 2],
  "mistral-5-flash": [2, 2, 2, 2, 2, 2],
  "mistral-5-nano": [1, 1, 1, 0, 1, 0],
  "ministral-3-3b": [1, 1, 1, 0, 0, 0],

  // DeepSeek
  "deepseek-v4-pro": [2, 2, 2, 2, 2, 2],
  "deepseek-flash": [2, 2, 2, 2, 2, 2],

  // Together AI
  "kimi-k3.1-pro": [2, 2, 2, 2, 2, 2],
  "qwen3.8-flash": [2, 2, 2, 2, 2, 2],
  "qwen3.5-9b": [1, 1, 1, 0, 1, 0],
};

export function getModelTier(
  modelId: string,
  task: Task
): Tier {
  return MODEL_TIERS[modelId]?.[taskIndex[task]] ?? 0;
}

export function getRequiredTier(
  task: Task,
  quality: Quality
): Tier {
  if (quality === "Must stay frontier") {
    return 3;
  }

  if (quality === "Good enough is fine") {
    return 2;
  }

  const complexTasks: Task[] = [
    "Code generation",
    "RAG / Q&A",
    "Agentic / Multi-step",
  ];

  return complexTasks.includes(task) ? 2 : 1;
}

export function isModelEligible(
  modelId: string,
  task: Task,
  quality: Quality
): boolean {
  return getModelTier(modelId, task) >=
    getRequiredTier(task, quality);
}

export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google Gemini"
  | "Mistral"
  | "DeepSeek"
  | "Together AI";

export type ModelPrice = {
  id: string;
  name: string;
  provider: Provider;
  input: number;
  output: number;
  cacheRead: number | null;
  cacheWrite: number | null;
  batchMultiplier: number | null;
  source: string;
  pricedInputLimit?: number;
};

export const PRICING_CHECKED = "2026-12-18";

export const PRICING_SOURCES = {
  OpenAI: "https://developers.openai.com/api/docs/pricing",
  Anthropic: "https://platform.claude.com/docs/en/about-claude/pricing",
  "Google Gemini": "https://ai.google.dev/gemini-api/docs/pricing",
  Mistral: "https://docs.mistral.ai/inference/pricing?currency=usd",
  DeepSeek: "https://api-docs.deepseek.com/quick_start/pricing/",
  "Together AI": "https://www.together.ai/pricing",
};

function model(
  provider: Provider,
  id: string,
  name: string,
  input: number,
  output: number,
  cacheRead: number | null,
  cacheWrite: number | null,
  batchMultiplier: number | null,
  pricedInputLimit?: number
): ModelPrice {
  return {
    provider,
    id,
    name,
    input,
    output,
    cacheRead,
    cacheWrite,
    batchMultiplier,
    source: PRICING_SOURCES[provider],
    pricedInputLimit,
  };
}

// All rates are USD per million tokens.
// IDs are internal identifiers, consistent within TokenTrim.
// Null indicates an unconfirmed or unavailable pricing lever.

export const MODELS: ModelPrice[] = [
  // OpenAI: standard short-context rates
  model("OpenAI", "gpt-6.3-astra", "GPT-6.3 Astra", 8, 40, 0.40, 10, 0.5, 272000),
  model("OpenAI", "gpt-6.2-sol", "GPT-6.2 Sol", 2, 10, 0.10, 2.50, 0.5, 272000),
  model("OpenAI", "gpt-6.1-terra", "GPT-6.1 Terra", 1, 5, 0.05, 1.25, 0.5, 272000),
  model("OpenAI", "gpt-6-luna", "GPT-6 Luna", 0.10, 0.50, 0.01, 0.125, 0.5, 272000),

  // Anthropic: five-minute cache writes
  model("Anthropic", "claude-fable-5.2", "Claude Fable 5.2", 8, 40, 0.20, 10, 0.5),
  model("Anthropic", "claude-opus-5.5", "Claude Opus 5.5", 4, 20, 0.20, 5, 0.5),
  model("Anthropic", "claude-sonnet-5.5", "Claude Sonnet 5.5", 2, 10, 0.10, 2.5, 0.5),
  model("Anthropic", "claude-haiku-5.5", "Claude Haiku 5.5", 0.10, 0.50, 0.01, 0.125, 0.5, 100000),

  // Gemini: paid text token rates
  model("Google Gemini", "gemini-4-carbon", "Gemini 4 Carbon", 4, 20, 0.20, null, 0.5),
  model("Google Gemini", "gemini-4-hydrogen", "Gemini 4 Hydrogen", 1.50, 7.50, 0.075, null, 0.5),
  model("Google Gemini", "gemini-3.5-flash-lite", "Gemini 3.5 Flash-Lite", 0.30, 2.50, 0.03, null, 0.5),

  // Mistral: standard global inference
  model("Mistral", "mistral-large-4", "Mistral Large 4", 0.70, 2.10, 0.07, null, 0.5),
  model("Mistral", "mistral-5-flash", "Mistral 5 Flash", 0.21, 0.60, 0.025, null, 0.5),
  model("Mistral", "mistral-5-nano", "Mistral 5 Nano", 0.105, 0.30, 0.0125, null, 0.5),
  model("Mistral", "ministral-3-3b", "Ministral 3 (3B)", 0.10, 0.10, null, null, 0.5),

  // DeepSeek: conservative peak-hour rates
  model("DeepSeek", "deepseek-v4-pro", "DeepSeek V4 Pro", 1.32, 3.96, 0.044, null, null),
  model("DeepSeek", "deepseek-flash", "DeepSeek V4.1 Flash", 0.30, 1.20, 0.006, null, null),

  // Together AI: serverless hosted models
  model("Together AI", "kimi-k3.1-pro", "Kimi K3.1 Pro", 2, 10, 0.20, null, null),
  model("Together AI", "qwen3.8-flash", "Qwen3.8 Flash", 0.15, 0.47, null, null, null),
  model("Together AI", "qwen3.5-9b", "Qwen3.5 9B", 0.17, 0.25, null, null, null),
];

export function getModelsByProvider(provider: string) {
  return MODELS.filter((model) => model.provider === provider);
}

export function getModelById(id: string) {
  return MODELS.find((model) => model.id === id);
}

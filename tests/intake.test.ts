import assert from "node:assert/strict";
import { test } from "node:test";

import {
  intakeResponseSchema,
  intakeRequestSchema,
} from "../src/lib/intake";

const valid = {
  provider: "OpenAI",
  model: "gpt-6.2-sol",
  requests: 40000,
  inputTokens: 4000,
  outputTokens: 500,
  task: "Chat",
  quality: null,
  caching: null,
  batch: null,
  inferred: ["provider"],
};

test("Accepts a valid extracted workload", () => {
  assert.ok(
    intakeResponseSchema.safeParse({
      workloads: [valid],
    }).success
  );
});

test("Rejects an invented model ID", () => {
  assert.equal(
    intakeResponseSchema.safeParse({
      workloads: [{ ...valid, model: "invented-model" }],
    }).success,
    false
  );
});

test("Rejects mismatched provider and model", () => {
  assert.equal(
    intakeResponseSchema.safeParse({
      workloads: [{ ...valid, provider: "Anthropic" }],
    }).success,
    false
  );
});

test("Rejects invalid extracted percentages", () => {
  assert.equal(
    intakeResponseSchema.safeParse({
      workloads: [{ ...valid, caching: 200 }],
    }).success,
    false
  );
});

test("Rejects unknown values marked as inferred", () => {
  assert.equal(
    intakeResponseSchema.safeParse({
      workloads: [{ ...valid, inferred: ["quality"] }],
    }).success,
    false
  );
});

test("Rejects oversized AI intake descriptions", () => {
  assert.equal(
    intakeRequestSchema.safeParse({
      description: "a".repeat(4001),
    }).success,
    false
  );
});

import assert from "node:assert/strict";
import { test } from "node:test";

import {
  calculateCurrentCost,
  calculateDeliveryCosts,
  getModelAlternatives,
} from "../src/lib/costEngine";

import { optimizeWorkload } from "../src/lib/optimizer";
import { getModelById } from "../src/lib/models";
import {
  workloadSchema,
  type ValidWorkload,
} from "../src/lib/workload";

const sample: ValidWorkload = {
  provider: "OpenAI",
  model: "gpt-6.2-sol",
  requests: 40000,
  inputTokens: 4000,
  outputTokens: 500,
  caching: 60,
  batch: 20,
  task: "Chat",
  quality: "Good enough is fine",
};

function close(actual: number, expected: number) {
  assert.ok(
    Math.abs(actual - expected) < 0.000001,
    `Expected ${expected}, received ${actual}`
  );
}

test("Calculates the correct baseline cost", () => {
  close(calculateCurrentCost(sample), 520);
});

test("Finds the cheapest eligible alternative", () => {
  const alternatives = getModelAlternatives(sample);

  assert.equal(alternatives[0].model.id, "glm-5.3-flash");
  close(alternatives[0].monthlyCost, 34.00);
});

test("Calculates batch discounts correctly", () => {
  const model = getModelById(sample.model)!;

  const result = calculateDeliveryCosts(
    { ...sample, caching: 0, batch: 20 },
    model
  );

  close(result.batchSavings, 52);
  close(result.optimizedCost, 468);
});

test("Calculates caching including cache write costs", () => {
  const model = getModelById(sample.model)!;

  const result = calculateDeliveryCosts({
    ...sample,
    requests: 100,
    inputTokens: 2000,
    outputTokens: 0,
    caching: 100,
    batch: 0,
  }, model);

  close(result.baseline, 0.4);
  close(result.cachingSavings, 0.28016);
  close(result.optimizedCost, 0.11984);
});

test("Does not double count caching and batch discounts", () => {
  const model = getModelById(sample.model)!;

  const result = calculateDeliveryCosts(
    { ...sample, caching: 100, batch: 100 },
    model
  );

  close(result.cachingSavings, 0);
  close(result.optimizedCost, 260);
});

test("Does not invent unsupported batch discounts", () => {
  const model = getModelById("deepseek-v4-pro")!;

  const result = calculateDeliveryCosts({
    ...sample,
    provider: "DeepSeek",
    model: model.id,
    caching: 0,
    batch: 100,
  }, model);

  close(result.batchSavings, 0);
  close(result.optimizedCost, result.baseline);
});

test("Respects frontier quality requirements", () => {
  const alternatives = getModelAlternatives({
    ...sample,
    model: "gpt-6.3-astra",
    quality: "Must stay frontier",
  });

  assert.ok(alternatives.length > 0);
  assert.ok(alternatives.every((option) => option.tier === 3));
});

test("Selects the best optimized strategy", () => {
  const { recommendedPlan: plan } = optimizeWorkload(sample);

  assert.equal(plan.targetModel.id, "mistral-5-flash");

  close(plan.optimizedCost, 29.825502464);

  close(
    plan.modelSwitchSavings +
    plan.routingSavings +
    plan.cachingSavings +
    plan.batchSavings,
    plan.monthlySavings
  );
});

test("Evaluates partial routing for extraction tasks", () => {
  const result = optimizeWorkload({
    ...sample,
    task: "Classification / Extraction",
  });

  assert.ok(result.bestRoutingPlan);
  close(result.bestRoutingPlan.targetShare, 0.3);
});

test("Rejects percentages above 100", () => {
  assert.equal(
    workloadSchema.safeParse({
      ...sample,
      batch: 200,
    }).success,
    false
  );
});

test("Rejects a non-frontier current model when frontier quality is required", () => {
  const workload: ValidWorkload = {
    ...sample,
    model: "gpt-6.2-sol",
    quality: "Must stay frontier",
  };

  const result = workloadSchema.safeParse(workload);

  assert.equal(result.success, false);

  if (!result.success) {
    assert.ok(
      result.error.issues.some(
        (issue) => issue.path[0] === "quality"
      )
    );
  }

  assert.throws(() => optimizeWorkload(workload));
});

test("Allows frontier models and recommends only frontier plans", () => {
  const workload: ValidWorkload = {
    ...sample,
    model: "gpt-6.3-astra",
    quality: "Must stay frontier",
  };

  assert.equal(workloadSchema.safeParse(workload).success, true);

  const result = optimizeWorkload(workload);

  assert.ok(result.plans.length > 0);
  assert.equal(result.bestRoutingPlan, null);

  const eligibleIds = new Set([
    workload.model,
    ...getModelAlternatives(workload).map(
      (option) => option.model.id
    ),
  ]);

  assert.ok(
    result.plans.every(
      (plan) => eligibleIds.has(plan.targetModel.id)
    )
  );
});

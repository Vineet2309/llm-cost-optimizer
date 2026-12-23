
import { describe, it, expect } from "vitest";

import {
  calculateWorkloadCost,
  calculateCurrentTotal,
} from "./cost-engine";

import type { Workload } from "./types";
import type { ModelPricing } from "./pricing";

// Sample workload
const workload: Workload = {
  id: "test-1",
  provider: "OpenAI",
  model: "GPT-5.4",
  requestsPerMonth: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "frontier",
  repeatedPrefixPercentage: 0,
  batchEligiblePercentage: 0,
};

// Sample pricing
const pricing: ModelPricing = {
    provider: "OpenAI",
    model: "GPT-5.4",
    inputPricePerMillion: 2.5,
    outputPricePerMillion: 15,
    currency: "USD",
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-22",
    status: "active",
    tier: "small"
};

describe("calculateWorkloadCost", () => {

  it("should calculate input cost correctly", () => {
    const result = calculateWorkloadCost(workload, pricing);

    expect(result.inputCost).toBe(25);
  });

  it("should calculate output cost correctly", () => {
    const result = calculateWorkloadCost(workload, pricing);

    expect(result.outputCost).toBe(75);
  });

  it("should calculate total cost correctly", () => {
    const result = calculateWorkloadCost(workload, pricing);

    expect(result.totalCost).toBe(100);
  });

  it("should return zero cost when token usage is zero", () => {
    const zeroWorkload = {
      ...workload,
      inputTokens: 0,
      outputTokens: 0,
    };

    const result = calculateWorkloadCost(zeroWorkload, pricing);

    expect(result.totalCost).toBe(0);
  });

});

describe("calculateCurrentTotal", () => {

  it("should add costs of multiple workloads", () => {
    const secondWorkload = {
      ...workload,
      id: "test-2",
    };

    const result = calculateCurrentTotal(
      [workload, secondWorkload],
      [pricing]
    );

    expect(result.totalCost).toBe(200);
  });

  it("should report unknown model pricing as unmatched", () => {
    const unknownWorkload = {
      ...workload,
      model: "Unknown Model",
    };

    const result = calculateCurrentTotal(
      [unknownWorkload],
      [pricing]
    );

    expect(result.unmatchedWorkloads).toHaveLength(1);
  });

});

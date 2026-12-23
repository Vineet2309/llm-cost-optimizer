
import { describe, it, expect } from "vitest";

import type { Workload } from "@/lib/types";
import type { ModelPricing } from "@/lib/pricing";

import {
  getEligibleModels,
  calculateModelAlternatives
} from "@/lib/model-selector";

import { generateRecommendation } from "@/lib/recommendation-engine";

const workload: Workload = {
  id: "test-1",
  provider: "OpenAI",
  model: "GPT-5.4",
  requestsPerMonth: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  repeatedPrefixPercentage: 0,
  batchEligiblePercentage: 0
};

const pricing: ModelPricing[] = [
  {
    provider: "OpenAI",
    model: "GPT-5.4",
    inputPricePerMillion: 2.5,
    outputPricePerMillion: 15,
    currency: "USD",
    sourceUrl: "test",
    lastVerified: "2026-12-23",
    status: "active",
    tier: "flagship"
  },
  {
    provider: "OpenAI",
    model: "GPT-5.4 mini",
    inputPricePerMillion: 0.75,
    outputPricePerMillion: 4.5,
    currency: "USD",
    sourceUrl: "test",
    lastVerified: "2026-12-23",
    status: "active",
    tier: "mid"
  },
  {
    provider: "OpenAI",
    model: "GPT-5.4 nano",
    inputPricePerMillion: 0.2,
    outputPricePerMillion: 1.25,
    currency: "USD",
    sourceUrl: "test",
    lastVerified: "2026-12-23",
    status: "deprecated",
    tier: "small"
  }
];

describe("Model selector", () => {
  it("does not recommend mid-tier models for frontier requirements", () => {
    const result = getEligibleModels(
      { ...workload, qualityRequirement: "frontier" },
      pricing
    );

    expect(result.every((model) => model.model === "GPT-5.4"))
      .toBe(true);
  });

  it("allows mid-tier models for good-enough requirements", () => {
    const result = getEligibleModels(workload, pricing);

    expect(result.some((model) => model.model === "GPT-5.4 mini"))
      .toBe(true);
  });

  it("excludes deprecated models", () => {
    const result = getEligibleModels(
      { ...workload, qualityRequirement: "cheapest" },
      pricing
    );

    expect(result.some((model) => model.status === "deprecated"))
      .toBe(false);
  });

  it("calculates alternative model cost correctly", () => {
    const result = calculateModelAlternatives(workload, pricing);

    const mini = result.find(
      (model) => model.model === "GPT-5.4 mini"
    );

    expect(mini?.monthlyCost).toBeCloseTo(30);
    expect(mini?.savings).toBeCloseTo(70);
  });

  it("recommends the cheapest eligible model", () => {
    const result = generateRecommendation(workload, pricing);

    expect(result.recommended).toBe(true);
    expect(result.recommendedModel).toBe("GPT-5.4 mini");
    expect(result.monthlySavings).toBeCloseTo(70);
    expect(result.annualSavings).toBeCloseTo(840);
  });
});
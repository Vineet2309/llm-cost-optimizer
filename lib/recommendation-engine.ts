
import type { Workload } from "@/lib/types";
import type { ModelPricing } from "@/lib/pricing";
import {
  calculateWorkloadCost,
} from "@/lib/cost-engine";
import {
  calculateModelAlternatives,
} from "@/lib/model-selector";

export interface Recommendation {
  currentModel: string;
  currentProvider: string;
  currentMonthlyCost: number;

  recommendedModel: string | null;
  recommendedProvider: string | null;
  recommendedMonthlyCost: number | null;

  monthlySavings: number;
  annualSavings: number;

  alternatives: ReturnType<typeof calculateModelAlternatives>;

  message: string;
}

export function generateRecommendation(
  workload: Workload,
  pricingList: ModelPricing[]
): Recommendation {
  // Find the current model's active pricing.
  const currentPricing = pricingList.find(
    (pricing) =>
      pricing.provider === workload.provider &&
      pricing.model === workload.model &&
      pricing.status === "active"
  );

  // Handle missing pricing instead of assuming zero cost.
  if (!currentPricing) {
    return {
      currentModel: workload.model,
      currentProvider: workload.provider,
      currentMonthlyCost: 0,
      recommendedModel: null,
      recommendedProvider: null,
      recommendedMonthlyCost: null,
      monthlySavings: 0,
      annualSavings: 0,
      alternatives: [],
      message:
        "Current model pricing is unavailable. Verify its pricing before calculating savings.",
    };
  }

  // Calculate current monthly spending.
  const currentMonthlyCost = calculateWorkloadCost(
    workload,
    currentPricing
  ).totalCost;

  // Get eligible alternatives from the model selector.
  const alternatives = calculateModelAlternatives(
    workload,
    pricingList
  )
    .filter((alternative) => alternative.savings > 0)
    .sort((a, b) => a.monthlyCost - b.monthlyCost)
    .slice(0, 3);

  // No cheaper alternative satisfies the quality requirement.
  if (alternatives.length === 0) {
    return {
      currentModel: workload.model,
      currentProvider: workload.provider,
      currentMonthlyCost,
      recommendedModel: null,
      recommendedProvider: null,
      recommendedMonthlyCost: null,
      monthlySavings: 0,
      annualSavings: 0,
      alternatives: [],
      message:
        "No cheaper eligible model was found for this workload.",
    };
  }

  // Select the cheapest eligible alternative.
  const bestAlternative = alternatives[0];

  const monthlySavings = Math.max(
    0,
    currentMonthlyCost - bestAlternative.monthlyCost
  );

  return {
    currentModel: workload.model,
    currentProvider: workload.provider,
    currentMonthlyCost,

    recommendedModel: bestAlternative.model,
    recommendedProvider: bestAlternative.provider,
    recommendedMonthlyCost: bestAlternative.monthlyCost,

    monthlySavings,
    annualSavings: monthlySavings * 12,

    alternatives,

    message:
      "A cheaper model meeting your quality requirement is available.",
  };
}

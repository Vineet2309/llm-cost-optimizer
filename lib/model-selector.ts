
import type {
  Workload,
  QualityRequirement,
  TaskType
} from "@/lib/types";

import type { ModelPricing } from "@/lib/pricing";

import { MODEL_QUALITY } from "@/data/model-quality";
import { calculateWorkloadCost } from "@/lib/cost-engine";

type ModelTier = "flagship" | "mid" | "small";

export interface ModelAlternative {
  provider: string;
  model: string;
  tier: ModelTier;
  monthlyCost: number;
  savings: number;
  savingsPercentage: number;
  evidenceUrl: string;
  rationale: string;
}

const ALLOWED_TIERS: Record<QualityRequirement, ModelTier[]> = {
  frontier: ["flagship"],
  good_enough: ["flagship", "mid"],
  cheapest: ["flagship", "mid", "small"]
};

function isEligibleTier(
  tier: ModelTier,
  requirement: QualityRequirement
): boolean {
  return ALLOWED_TIERS[requirement].includes(tier);
}

function getTaskQuality(model: string, taskType: TaskType) {
  return MODEL_QUALITY[model]?.[taskType];
}

export function getEligibleModels(
  workload: Workload,
  pricingList: ModelPricing[]
): ModelPricing[] {
  return pricingList.filter((pricing) => {
    // Never recommend deprecated or discontinued models.
    if (pricing.status !== "active") {
      return false;
    }

    const quality = getTaskQuality(pricing.model, workload.taskType);

    // No evidence-backed placement means no recommendation.
    if (!quality) {
      return false;
    }

    return isEligibleTier(
      quality.tier,
      workload.qualityRequirement
    );
  });
}

export function calculateModelAlternatives(
  workload: Workload,
  pricingList: ModelPricing[]
): ModelAlternative[] {
  const currentPricing = pricingList.find(
    (item) =>
      item.provider === workload.provider &&
      item.model === workload.model
  );

  if (!currentPricing) {
    return [];
  }

  const currentCost = calculateWorkloadCost(
    workload,
    currentPricing
  ).totalCost;

  const eligibleModels = getEligibleModels(
    workload,
    pricingList
  );

  return eligibleModels
    .filter(
      (pricing) =>
        !(
          pricing.provider === workload.provider &&
          pricing.model === workload.model
        )
    )
    .map((pricing) => {
      const quality = getTaskQuality(
        pricing.model,
        workload.taskType
      )!;

      const monthlyCost = calculateWorkloadCost(
        workload,
        pricing
      ).totalCost;

      const savings = currentCost - monthlyCost;

      return {
        provider: pricing.provider,
        model: pricing.model,
        tier: quality.tier,
        monthlyCost,
        savings,
        savingsPercentage:
          currentCost > 0
            ? (savings / currentCost) * 100
            : 0,
        evidenceUrl: quality.evidenceUrl,
        rationale: quality.rationale
      };
    })
    // Only recommend actual cost reductions.
    .filter((alternative) => alternative.savings > 0)
    .sort((a, b) => a.monthlyCost - b.monthlyCost);
}

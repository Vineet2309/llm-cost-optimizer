import type { Workload } from "@/lib/types";
import type { ModelPricing } from "@/lib/pricing";

export interface CostBreakdown {
  workloadId: string;
  provider: string;
  model: string;
  totalInputTokens: number;
  totalOutputTokens: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
}

export function calculateWorkloadCost(
  workload: Workload,
  pricing: ModelPricing
): CostBreakdown {
  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const inputCost =
    (totalInputTokens / 1_000_000) *
    pricing.inputPricePerMillion;

  const outputCost =
    (totalOutputTokens / 1_000_000) *
    pricing.outputPricePerMillion;

  return {
    workloadId: workload.id,
    provider: workload.provider,
    model: workload.model,
    totalInputTokens,
    totalOutputTokens,
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost
  };
}
export function calculateCurrentTotal(
  workloads: Workload[],
  pricingList: ModelPricing[]
) {
  const breakdown: CostBreakdown[] = [];

  for (const workload of workloads) {
    const pricing = pricingList.find(
      (item) =>
        item.provider === workload.provider &&
        item.model === workload.model
    );

    if (!pricing) {
      continue;
    }

    breakdown.push(
      calculateWorkloadCost(workload, pricing)
    );
  }

  const totalCost = breakdown.reduce(
    (total, item) => total + item.totalCost,0
  );

  return {
    breakdown,
    totalCost,
    unmatchedWorkloads: workloads.filter(
      (workload) =>
        !pricingList.some(
          (item) =>
            item.provider === workload.provider &&
            item.model === workload.model
        )
    )
  };
}
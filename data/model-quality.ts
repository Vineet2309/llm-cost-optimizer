
import type { TaskType } from "@/lib/types";

export type ModelTier = "flagship" | "mid" | "small";

export interface TaskQuality {
  tier: ModelTier;
  evidenceUrl: string;
  rationale: string;
}

export type ModelQualityData = Record<
  string,
  Partial<Record<TaskType, TaskQuality>>
>;

/**
 * These are initial entries to demonstrate the structure.
 * Add a model/task placement only after reviewing its benchmark
 * or provider documentation and recording the supporting evidence.
 */
export const MODEL_QUALITY: ModelQualityData = {
  "GPT-5.4": {
    chat: {
      tier: "flagship",
      evidenceUrl: "https://developers.openai.com/api/docs/models",
      rationale: "Flagship model; verify against relevant chat benchmarks."
    },
    code: {
      tier: "flagship",
      evidenceUrl: "https://developers.openai.com/api/docs/models",
      rationale: "Flagship model; verify against relevant coding benchmarks."
    }
  },

  "GPT-5.4 mini": {
    chat: {
      tier: "mid",
      evidenceUrl: "https://developers.openai.com/api/docs/models",
      rationale: "Smaller model; validate chat quality before recommending."
    },
    code: {
      tier: "mid",
      evidenceUrl: "https://developers.openai.com/api/docs/models",
      rationale: "Smaller model; validate coding quality before recommending."
    }
  },

  "GPT-5.4 nano": {
    chat: {
      tier: "small",
      evidenceUrl: "https://developers.openai.com/api/docs/models",
      rationale: "Small model; deprecated, so excluded from recommendations."
    }
  }
};

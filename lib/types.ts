
export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Groq";

export type TaskType =
  | "chat"
  | "classification"
  | "summarization"
  | "code"
  | "rag"
  | "agentic";

export type QualityRequirement =
  | "frontier"
  | "good_enough"
  | "cheapest";

export interface Workload {
  id: string;

  provider: Provider;
  model: string;

  requestsPerMonth: number;

  inputTokens: number;
  outputTokens: number;

  taskType: TaskType;

  qualityRequirement: QualityRequirement;

  repeatedPrefixPercentage: number;

  batchEligiblePercentage: number;
}

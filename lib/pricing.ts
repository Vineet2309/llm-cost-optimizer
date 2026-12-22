export interface ModelPricing {
  provider: string;
  model: string;
  inputPricePerMillion: number;
  outputPricePerMillion: number;
  cachedInputPricePerMillion?: number;
  status: "active" | "preview" | "deprecated";
  tier: "flagship" | "mid" | "small";
  currency: "USD";
  sourceUrl: string;
  lastVerified: string;
}
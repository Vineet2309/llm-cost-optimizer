import type { ModelPricing } from "@/lib/pricing";
//here we can add multiple models with there priciing
export const MODEL_PRICING: ModelPricing[] = [
  // Add models only after verifying their prices
  // from the provider's official pricing page.
  {
    "provider": "OpenAI",
    "model": "GPT-5.4",
    "inputPricePerMillion": 2.5,
    "outputPricePerMillion": 15,
    "tier": "flagship",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://developers.openai.com/api/docs/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "OpenAI",
    "model": "GPT-5.4 mini",
    "inputPricePerMillion": 0.75,
    "outputPricePerMillion": 4.5,
    "tier": "mid",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://developers.openai.com/api/docs/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "OpenAI",
    "model": "GPT-5.4 nano",
    "inputPricePerMillion": 0.2,
    "outputPricePerMillion": 1.25,
    "tier": "small",
    "status": "deprecated",
    "currency": "USD",
    "sourceUrl": "https://developers.openai.com/api/docs/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Anthropic",
    "model": "Claude Opus 5.6",
    "inputPricePerMillion": 4,
    "outputPricePerMillion": 20,
    "tier": "flagship",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://platform.claude.com/docs/en/about-claude/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Anthropic",
    "model": "Claude Sonnet 5.6",
    "inputPricePerMillion": 2,
    "outputPricePerMillion": 10,
    "tier": "mid",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://platform.claude.com/docs/en/about-claude/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Anthropic",
    "model": "Claude Haiku 5.5",
    "inputPricePerMillion": 0.1,
    "outputPricePerMillion": 0.5,
    "tier": "small",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://platform.claude.com/docs/en/about-claude/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Google",
    "model": "Gemini 3.1 Pro",
    "inputPricePerMillion": 2,
    "outputPricePerMillion": 12,
    "tier": "flagship",
    "status": "preview",
    "currency": "USD",
    "sourceUrl": "https://cloud.google.com/model-garden/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Google",
    "model": "Gemini 3 Flash",
    "inputPricePerMillion": 0.9,
    "outputPricePerMillion": 5.4,
    "tier": "mid",
    "status": "preview",
    "currency": "USD",
    "sourceUrl": "https://cloud.google.com/model-garden/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Google",
    "model": "Gemini 3.1 Flash-Lite",
    "inputPricePerMillion": 0.45,
    "outputPricePerMillion": 2.7,
    "tier": "small",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://cloud.google.com/model-garden/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Mistral",
    "model": "Mistral Large 4",
    "inputPricePerMillion": 0.7,
    "outputPricePerMillion": 2.1,
    "tier": "flagship",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://docs.mistral.ai/inference/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Mistral",
    "model": "Mistral Small 4",
    "inputPricePerMillion": 0.15,
    "outputPricePerMillion": 0.6,
    "tier": "mid",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://docs.mistral.ai/inference/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Mistral",
    "model": "Ministral 3 3B",
    "inputPricePerMillion": 0.1,
    "outputPricePerMillion": 0.1,
    "tier": "small",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://docs.mistral.ai/inference/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "DeepSeek",
    "model": "DeepSeek V4 Pro",
    "inputPricePerMillion": 1.32,
    "outputPricePerMillion": 3.96,
    "tier": "flagship",
    "status": "active",
    "currency": "USD",
    //"pricingCondition": "Peak pricing",
    "sourceUrl": "https://api-docs.deepseek.com/quick_start/pricing/",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "DeepSeek",
    "model": "DeepSeek V4.1 Flash",
    "inputPricePerMillion": 0.3,
    "outputPricePerMillion": 1.2,
    "tier": "small",
    "status": "active",
    "currency": "USD",
    //"pricingCondition": "Peak pricing",
    "sourceUrl": "https://api-docs.deepseek.com/quick_start/pricing/",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Groq",
    "model": "GPT-OSS 120B",
    "inputPricePerMillion": 0.33,
    "outputPricePerMillion": 0.71,
    "tier": "flagship",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://console.groq.com/docs/pricing",
    "lastVerified": "2026-12-22"
  },
  {
    "provider": "Groq",
    "model": "GPT-OSS 20B",
    "inputPricePerMillion": 0.17,
    "outputPricePerMillion": 0.36,
    "tier": "small",
    "status": "active",
    "currency": "USD",
    "sourceUrl": "https://console.groq.com/docs/pricing",
    "lastVerified": "2026-12-22"
  }
];
# PRICING_SOURCES.md

All prices are in USD per 1 million tokens (MTok), unless stated otherwise.

**Pricing verification date:** 2026-12-22

**Pricing policy:**
- Use standard API input and output prices, not discounted batch prices, for the baseline calculation.
- Cached-input prices are recorded separately and must not be treated as ordinary input prices.
- Prices are provider-specific and can change. Recheck official pricing before deployment.
- Do not use deprecated models for new recommendations.
- Where pricing changes based on context length, cache status, or time of day, the cost engine must account for those conditions.
- All prices below are for text-token processing. Image, audio, video, tool-call, and other modality charges are excluded.

## 1. OpenAI

Official pricing: https://developers.openai.com/api/docs/pricing

| Model | Input / MTok | Output / MTok | Cached input / MTok |
|---|---:|---:|---:|
| GPT-5.4 | $2.50 | $15.00 | $0.25 |
| GPT-5.4 mini | $0.75 | $4.50 | $0.075 |
| GPT-5.4 nano | $0.20 | $1.25 | $0.02 |

**Notes:**
- GPT-5.4 is the flagship selection.
- GPT-5.4 mini is the mid-tier selection.
- GPT-5.4 nano is the smallest selection, but the model page currently marks it deprecated. Do not recommend it as an active production model without checking its availability.
- Cached-input rates are separate from standard input rates.

## 2. Anthropic

Official pricing: https://platform.claude.com/docs/en/about-claude/pricing

| Model | Input / MTok | Output / MTok | Cache read / MTok |
|---|---:|---:|---:|
| Claude Opus 5.6 | $4.00 | $20.00 | $0.20 |
| Claude Sonnet 5.6 | $2.00 | $10.00 | $0.10 |
| Claude Haiku 5.5 | $0.10 | $0.50 | $0.01 |

**Notes:**
- Opus is the flagship selection.
- Sonnet is the mid-tier selection.
- Haiku is the smallest selection.
- Haiku pricing increases for prompts above 100,000 tokens.
- Cache-write prices differ from cache-read prices. The engine must not treat them as the same rate.
- Batch pricing is separate from standard pricing.

## 3. Google Gemini

Official pricing: https://cloud.google.com/model-garden/pricing

| Model | Input / MTok | Output / MTok | Cached input / MTok |
|---|---:|---:|---:|
| Gemini 3.1 Pro Preview | $2.00 | $12.00 | $0.20 |
| Gemini 3 Flash Preview | $0.90 | $5.40 | $0.09 |
| Gemini 3.1 Flash-Lite | $0.45 | $2.70 | $0.045 |

**Notes:**
- Gemini 3.1 Pro Preview is the flagship selection.
- Gemini 3 Flash Preview is the mid-tier selection.
- Gemini 3.1 Flash-Lite is the smallest selection.
- Preview models may change or be discontinued.
- These figures use the listed global standard text-token rates. Long-context and regional pricing may differ.

## 4. Mistral AI

Official pricing: https://docs.mistral.ai/inference/pricing

| Model | Input / MTok | Output / MTok | Cached input / MTok |
|---|---:|---:|---:|
| Mistral Large 4 | $0.70 | $2.10 | $0.07 |
| Mistral Small 4 | $0.15 | $0.60 | $0.015 |
| Ministral 3 3B | $0.10 | $0.10 | $0.01 |

**Notes:**
- Mistral Large 4 is the flagship selection.
- Mistral Small 4 is the mid-tier selection.
- Ministral 3 3B is the smallest selection.
- Cached-input prices are recorded separately from standard input prices.

## 5. DeepSeek

Official pricing: https://api-docs.deepseek.com/quick_start/pricing/

| Model | Input cache miss / MTok | Output / MTok | Input cache hit / MTok |
|---|---:|---:|---:|
| DeepSeek V4 Pro | $1.32 peak / $0.66 off-peak | $3.96 peak / $1.98 off-peak | $0.044 peak / $0.022 off-peak |
| DeepSeek V4.1 Flash | $0.30 peak / $0.15 off-peak | $1.20 peak / $0.60 off-peak | $0.006 peak / $0.003 off-peak |

**Notes:**
- DeepSeek's pricing changes by peak and off-peak periods.
- The cost engine should use the applicable time-based rate, or explicitly state an assumed rate.
- The current official pricing page lists two model endpoints with these rates. Do not invent a third model tier to satisfy a catalogue requirement.
- Use the exact API model IDs documented by DeepSeek.

## 6. Hosted open-weight models — Groq

Official pricing and supported models:
- https://console.groq.com/docs/models
- https://console.groq.com/docs/pricing

| Model | Input / MTok | Output / MTok |
|---|---:|---:|
| OpenAI GPT-OSS 120B | $0.33 | $0.71 |
| OpenAI GPT-OSS 20B | $0.17 | $0.36 |

**Notes:**
- GPT-OSS 120B is the larger open-weight selection.
- GPT-OSS 20B is the smaller selection.
- Groq lists these as production models.
- Other hosted open-weight models may have different availability and pricing. Do not use contact-sales or preview models as if they had confirmed public prices.

## Pricing limitations and assumptions

1. The engine's baseline uses standard input and output prices.
2. Cached-input pricing must be calculated only for the eligible repeated-prefix tokens.
3. Batch pricing must be applied only to eligible requests.
4. DeepSeek rates require time-of-day handling.
5. Long-context pricing must be handled separately when applicable.
6. The catalogue must distinguish active, preview, deprecated, and unavailable models.
7. Pricing data should be checked again before the final submission.

**Last checked:** 2026-12-22

**Currency:** USD
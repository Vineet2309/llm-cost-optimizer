
# Model Quality Tiers

## Purpose

This document describes how TokenWise classifies models for different
workload task types.

The classification is used by the deterministic model selector to
identify potentially cheaper alternatives.

## Tier definitions

| Tier | Meaning |
|---|---|
| Flagship | Models intended for the most demanding tasks |
| Mid | Models intended to balance quality and cost |
| Small | Models intended for simpler, cost-sensitive tasks |

These are task-specific classifications, not universal quality rankings.

## Task-specific classification

| Task | Model | Tier | Evidence |
|---|---|---|---|
| Chat | GPT-5.4 | Flagship | [Provider model documentation](https://developers.openai.com/api/docs/models) |
| Chat | GPT-5.4 mini | Mid | [Provider model documentation](https://developers.openai.com/api/docs/models) |
| Chat | GPT-5.4 nano | Small | [Provider model documentation](https://developers.openai.com/api/docs/models) |

The entries above are initial classifications. Provider documentation
supports model identity and intended positioning; it does not by itself
prove comparative benchmark quality.

## Evidence requirements

Before enabling a placement for recommendations:

1. Identify a public benchmark or leaderboard relevant to the task.
2. Record the benchmark name and source URL.
3. Compare models using comparable benchmark versions and evaluation settings.
4. Record any limitations or missing comparisons.
5. Update the model metadata and tests.

Useful benchmark areas include:

- Chat: general instruction-following and reasoning benchmarks.
- Classification/extraction: task-specific accuracy and structured-output
  evaluations.
- Summarisation: summarisation quality evaluations.
- Code generation: coding benchmarks such as SWE-bench.
- RAG/Q&A: retrieval-augmented question-answering evaluations.
- Agentic/multi-step: tool-use and agent task benchmarks.

## Limitations

- Benchmark performance does not guarantee performance on every user's
  application.
- Results can vary by prompt, context length, and model version.
- Different providers may use different evaluation methods.
- A cheaper model should be tested against representative production
  examples before a real migration.

## Recommendation policy

- Frontier: only models classified as flagship for that task.
- Good enough: flagship and mid-tier models.
- Cheapest: flagship, mid-tier, and small models.
- Deprecated models are never recommended.
- Models without recorded task-specific evidence are not recommended.

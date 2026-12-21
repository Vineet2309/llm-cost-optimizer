
import { z } from "zod";

export const workloadSchema = z.object({
  id: z.string().min(1),

  provider: z.enum([
    "OpenAI",
    "Anthropic",
    "Google",
    "Mistral",
    "DeepSeek",
    "Groq"
  ]),

  model: z.string().trim().min(1, "Model name is required"),

  requestsPerMonth: z
    .number()
    .int()
    .min(1, "Requests must be at least 1"),

  inputTokens: z
    .number()
    .int()
    .min(0, "Input tokens cannot be negative"),

  outputTokens: z
    .number()
    .int()
    .min(0, "Output tokens cannot be negative"),

  taskType: z.enum([
    "chat",
    "classification",
    "summarization",
    "code",
    "rag",
    "agentic"
  ]),

  qualityRequirement: z.enum([
    "frontier",
    "good_enough",
    "cheapest"
  ]),

  repeatedPrefixPercentage: z
    .number()
    .min(0)
    .max(100),

  batchEligiblePercentage: z
    .number()
    .min(0)
    .max(100)
});

export const workloadsSchema = z
  .array(workloadSchema)
  .min(1, "Add at least one workload");

export type WorkloadInput = z.infer<
  typeof workloadSchema
>;

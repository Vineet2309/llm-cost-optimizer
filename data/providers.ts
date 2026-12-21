
import type { Provider } from "@/lib/types";

export const PROVIDERS: {
  value: Provider;
  label: string;
}[] = [
  { value: "OpenAI", label: "OpenAI" },
  { value: "Anthropic", label: "Anthropic" },
  { value: "Google", label: "Google Gemini" },
  { value: "Mistral", label: "Mistral AI" },
  { value: "DeepSeek", label: "DeepSeek" },
  { value: "Groq", label: "Groq (Hosted open-weight)" }
];

export const TASK_TYPES = [
  { value: "chat", label: "Chat / Conversation" },
  { value: "classification", label: "Classification / Extraction" },
  { value: "summarization", label: "Summarization" },
  { value: "code", label: "Code Generation" },
  { value: "rag", label: "RAG / Q&A" },
  { value: "agentic", label: "Agentic / Multi-step" }
] as const;

export const QUALITY_REQUIREMENTS = [
  {
    value: "frontier",
    label: "Must stay frontier"
  },
  {
    value: "good_enough",
    label: "Good enough is fine"
  },
  {
    value: "cheapest",
    label: "Cheapest that works"
  }
] as const;

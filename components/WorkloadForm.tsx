
"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import type {
  Workload,
  Provider,
  TaskType,
  QualityRequirement
} from "@/lib/types";

import { PROVIDERS, TASK_TYPES, QUALITY_REQUIREMENTS } from "@/data/providers";

import { workloadSchema } from "@/lib/workload-schema";

interface WorkloadFormProps {
  onSave: (workload: Workload) => void;
}

const initialWorkload: Omit<Workload, "id"> = {
  provider: "OpenAI",
  model: "",
  requestsPerMonth: 1000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  repeatedPrefixPercentage: 0,
  batchEligiblePercentage: 0
};

export default function WorkloadForm({
  onSave
}: WorkloadFormProps) {

  const [form, setForm] = useState(initialWorkload);
  const [error, setError] = useState("");

  
    function updateField<K extends keyof typeof initialWorkload>(
    field: K,
    value: (typeof initialWorkload)[K]
    ) {
    setForm((previous) => ({
        ...previous,
        [field]: value
    }));

    setError("");
    }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newWorkload: Workload = {
      ...form,
      id: crypto.randomUUID()
    };

    const validation = workloadSchema.safeParse(newWorkload);

    if (!validation.success) {
      setError(validation.error.issues[0].message);
      return;
    }

    onSave(validation.data);

    setForm(initialWorkload);
    setError("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Add LLM Workload
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Describe one of your existing LLM workloads.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Provider
          </label>

          <select
            value={form.provider}
            onChange={(e) =>
              updateField("provider", e.target.value as Provider)
            }
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
          >
            {PROVIDERS.map((provider) => (
              <option
                key={provider.value}
                value={provider.value}
              >
                {provider.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Current Model
          </label>

          <input
            value={form.model}
            onChange={(e) =>
              updateField("model", e.target.value)
            }
            placeholder="e.g. Enter your model ID"
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Requests per month
          </label>

          <input
            type="number"
            min="1"
            step="1"
            value={form.requestsPerMonth}
            onChange={(e) =>
              updateField("requestsPerMonth", Number(e.target.value))
            }
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Average input tokens
          </label>

          <input
            type="number"
            min="0"
            step="1"
            value={form.inputTokens}
            onChange={(e) =>
              updateField("inputTokens", Number(e.target.value))
            }
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Average output tokens
          </label>

          <input
            type="number"
            min="0"
            step="1"
            value={form.outputTokens}
            onChange={(e) =>
              updateField("outputTokens", Number(e.target.value))
            }
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Task type
          </label>

          <select
            value={form.taskType}
            onChange={(e) =>
              updateField("taskType", e.target.value as TaskType)
            }
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
          >
            {TASK_TYPES.map((task) => (
              <option
                key={task.value}
                value={task.value}
              >
                {task.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Quality requirement
          </label>

          <select
            value={form.qualityRequirement}
            onChange={(e) =>
              updateField(
                "qualityRequirement",
                e.target.value as QualityRequirement
              )
            }
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
          >
            {QUALITY_REQUIREMENTS.map((quality) => (
              <option
                key={quality.value}
                value={quality.value}
              >
                {quality.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Repeated input prefix (%)
          </label>

          <input
            type="number"
            min="0"
            max="100"
            value={form.repeatedPrefixPercentage}
            onChange={(e) =>
              updateField(
                "repeatedPrefixPercentage",
                Number(e.target.value)
              )
            }
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Batch eligible requests (%)
          </label>

          <input
            type="number"
            min="0"
            max="100"
            value={form.batchEligiblePercentage}
            onChange={(e) =>
              updateField(
                "batchEligiblePercentage",
                Number(e.target.value)
              )
            }
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            required
          />
        </div>

      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 p-3 font-semibold text-white hover:bg-teal-800"
      >
        <Plus size={18} />
        Add Workload
      </button>

    </form>
  );
}

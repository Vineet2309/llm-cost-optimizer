
"use client";

import { Trash2 } from "lucide-react";
import type { Workload } from "@/lib/types";

interface WorkloadCardProps {
  workload: Workload;
  onDelete: (id: string) => void;
}

export default function WorkloadCard({
  workload,
  onDelete
}: WorkloadCardProps) {

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="flex items-start justify-between gap-3">

        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {workload.model}
          </h3>

          <p className="text-sm text-slate-500">
            {workload.provider}
          </p>
        </div>

        <button
          onClick={() => onDelete(workload.id)}
          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
          aria-label={`Delete ${workload.model} workload`}
          title="Delete workload"
        >
          <Trash2 size={18} />
        </button>

      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">

        <div>
          <p className="text-xs text-slate-500">
            Monthly requests
          </p>

          <p className="font-semibold text-slate-800">
            {workload.requestsPerMonth.toLocaleString("en-US")}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Task type
          </p>

          <p className="font-semibold capitalize text-slate-800">
            {workload.taskType}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Input tokens / request
          </p>

          <p className="font-semibold text-slate-800">
            {workload.inputTokens.toLocaleString("en-US")}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Output tokens / request
          </p>

          <p className="font-semibold text-slate-800">
            {workload.outputTokens.toLocaleString("en-US")}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Repeated prefix
          </p>

          <p className="font-semibold text-slate-800">
            {workload.repeatedPrefixPercentage}%
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Batch eligible
          </p>

          <p className="font-semibold text-slate-800">
            {workload.batchEligiblePercentage}%
          </p>
        </div>

      </div>

    </div>
  );
}

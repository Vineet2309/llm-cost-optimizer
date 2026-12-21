
import type { Workload } from "@/lib/types";
import WorkloadCard from "./WorkloadCard";

interface WorkloadListProps {
  workloads: Workload[];
  onDelete: (id: string) => void;
}

export default function WorkloadList({
  workloads,
  onDelete
}: WorkloadListProps) {

  return (
    <section className="space-y-4">

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          Your Workloads
        </h2>

        <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">
          {workloads.length} added
        </span>
      </div>

      {workloads.length === 0 ? (

        <div className="rounded-xl border-2 border-dashed border-slate-300 p-10 text-center">

          <p className="font-medium text-slate-600">
            No workloads added yet.
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Add your first LLM workload using the form.
          </p>

        </div>

      ) : (

        <div className="grid gap-4 md:grid-cols-2">
          {workloads.map((workload) => (
            <WorkloadCard
              key={workload.id}
              workload={workload}
              onDelete={onDelete}
            />
          ))}
        </div>

      )}

    </section>
  );
}


"use client";

import { useEffect, useState } from "react";
import { Zap, Trash2 } from "lucide-react";

import type { Workload } from "@/lib/types";

import WorkloadForm from "@/components/WorkloadForm";
import WorkloadList from "@/components/WorkloadList";

import {
  loadWorkloads,
  saveWorkloads,
  clearWorkloads
} from "@/lib/storage";

export default function Home() {

  const [workloads, setWorkloads] = useState<Workload[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load saved data when the page first opens.
  useEffect(() => {
    const savedWorkloads = loadWorkloads();

    setWorkloads(savedWorkloads);
    setHydrated(true);
  }, []);

  // Save data whenever workloads change.
  useEffect(() => {
    if (!hydrated) return;

    saveWorkloads(workloads);
  }, [workloads, hydrated]);

  function handleAddWorkload(workload: Workload) {
    setWorkloads((previous) => [
      ...previous,
      workload
    ]);
  }

  function handleDeleteWorkload(id: string) {
    setWorkloads((previous) =>
      previous.filter((workload) => workload.id !== id)
    );
  }

  function handleClearAll() {
    if (!window.confirm("Delete all saved workloads?")) {
      return;
    }

    clearWorkloads();
    setWorkloads([]);
  }

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-slate-500">
          Loading your workloads...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Navigation */}

      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

          <div className="flex items-center gap-2">
            <Zap className="text-teal-700" size={25} />

            <span className="text-xl font-bold text-slate-900">
              TokenWise
            </span>
          </div>

          <span className="text-sm text-slate-500">
            LLM Cost Optimizer
          </span>

        </div>
      </nav>

      {/* Hero section */}

      <section className="mx-auto max-w-6xl px-6 py-12">

        <div className="max-w-3xl">

          <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">
            Optimize your AI spending
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Stop overpaying for your LLM APIs.
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Understand your LLM usage, discover cheaper
            model alternatives and identify opportunities
            to reduce your monthly AI expenses.
          </p>

        </div>

      </section>

      {/* Main content */}

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 lg:grid-cols-2">

        <div>
          <WorkloadForm onSave={handleAddWorkload} />
        </div>

        <div className="space-y-5">

          <WorkloadList
            workloads={workloads}
            onDelete={handleDeleteWorkload}
          />

          {workloads.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-800"
            >
              <Trash2 size={16} />
              Clear all workloads
            </button>
          )}

          <div className="rounded-xl border border-teal-100 bg-teal-50 p-5">

            <h3 className="font-bold text-teal-900">
              Next step
            </h3>

            <p className="mt-2 text-sm leading-6 text-teal-800">
              Once your workloads are configured, the next
              stage will analyze your usage and calculate
              potential cost optimizations.
            </p>

            <p className="mt-2 text-xs text-teal-700">
              Cost calculations will be implemented in the next development phase.
            </p>

          </div>

        </div>

      </section>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        TokenWise — Built to make LLM spending smarter.
      </footer>

    </main>
  );
}

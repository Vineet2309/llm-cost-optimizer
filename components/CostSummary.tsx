interface CostSummaryProps {
  totalCost: number;
  matchedWorkloads: number;
  unmatchedWorkloads: number;
}

export default function CostSummary({
  totalCost,
  matchedWorkloads,
  unmatchedWorkloads
}: CostSummaryProps) {
  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">
        Estimated monthly API cost
      </p>

      <h2 className="mt-2 text-4xl font-bold text-gray-900">
        ${totalCost.toFixed(2)}
      </h2>

      <p className="mt-3 text-sm text-gray-500">
        {matchedWorkloads} workload(s) successfully calculated.
      </p>

      {unmatchedWorkloads > 0 && (
        <p className="mt-2 text-sm text-amber-600">
          Pricing unavailable for {unmatchedWorkloads} workload(s).
          Add verified model pricing to calculate them.
        </p>
      )}
    </section>
  );
}
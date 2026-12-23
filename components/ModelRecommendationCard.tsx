
import type { ModelRecommendation } from "@/lib/recommendation-engine";

interface Props {
  recommendation: ModelRecommendation;
}

export default function ModelRecommendationCard({
  recommendation
}: Props) {
  return (
    <div className="rounded-xl border p-5 space-y-4">
      <div>
        <p className="text-sm text-gray-500">
          Current model
        </p>
        <h3 className="font-semibold">
          {recommendation.currentModel}
        </h3>
        <p className="text-sm">
          ${recommendation.currentMonthlyCost.toFixed(2)} / month
        </p>
      </div>

      {recommendation.recommended ? (
        <>
          <div className="border-t pt-4">
            <p className="text-sm text-gray-500">
              Recommended model
            </p>
            <h3 className="font-semibold text-green-700">
              {recommendation.recommendedModel}
            </h3>
            <p className="text-sm">
              ${recommendation.recommendedMonthlyCost?.toFixed(2)}
              {" / month"}
            </p>
          </div>

          <div className="rounded-lg bg-green-50 p-3">
            <p className="text-sm text-green-800">
              Estimated monthly savings
            </p>
            <p className="text-2xl font-bold text-green-800">
              ${recommendation.monthlySavings.toFixed(2)}
            </p>
            <p className="text-sm text-green-800">
              ${recommendation.annualSavings.toFixed(2)} annually
            </p>
          </div>
        </>
      ) : (
        <p className="text-sm text-gray-600">
          No eligible cheaper model was found.
        </p>
      )}

      <p className="text-sm text-gray-600">
        {recommendation.reason}
      </p>

      {recommendation.alternatives.length > 0 && (
        <div>
          <h4 className="font-medium mb-2">
            Other eligible alternatives
          </h4>

          {recommendation.alternatives.slice(0, 3).map((item) => (
            <div
              key={`${item.provider}-${item.model}`}
              className="border-t py-2 text-sm"
            >
              <div className="flex justify-between gap-2">
                <span>{item.model}</span>
                <span>${item.monthlyCost.toFixed(2)}</span>
              </div>
              <p className="text-gray-500">
                {item.provider} · {item.tier}
              </p>
              <a
                href={item.evidenceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline"
              >
                View supporting documentation
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

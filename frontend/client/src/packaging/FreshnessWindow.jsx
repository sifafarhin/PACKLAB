import {
  Clock3,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

export default function FreshnessWindow({
  predicted = 14,
  target = 14,
  unit = "days",
}) {
  const percentage = Math.min(
    100,
    Math.round((predicted / target) * 100)
  );

  const targetMet = predicted >= target;

  return (
    <div className="rounded-[28px] border border-[#E6E1D7] bg-white p-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8A928B]">
            <Clock3 size={14} />
            Freshness Window
          </div>

          <h3 className="mt-2 text-xl font-bold tracking-tight text-[#17231D]">
            Predicted shelf life
          </h3>

          <p className="mt-1 text-sm text-[#7A817B]">
            Estimated freshness under the selected storage conditions.
          </p>
        </div>

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
            targetMet
              ? "bg-[#EDF4E7] text-[#6D8D48]"
              : "bg-[#FFF0E8] text-[#B66B46]"
          }`}
        >
          {targetMet ? (
            <CheckCircle2 size={19} />
          ) : (
            <AlertTriangle size={19} />
          )}
        </div>
      </div>

      {/* Main value */}
      <div className="mt-7">
        <div className="flex items-end gap-2">
          <span className="text-5xl font-bold tracking-tight text-[#17231D]">
            {predicted}
          </span>

          <span className="mb-1.5 text-sm font-medium text-[#7A817B]">
            {unit}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2 text-sm">
          <span className="text-[#7A817B]">
            Target:
          </span>

          <span className="font-semibold text-[#39443D]">
            {target} {unit}
          </span>

          {targetMet && (
            <span className="ml-1 inline-flex items-center gap-1 text-[#668445]">
              <TrendingUp size={14} />
              Target met
            </span>
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-[#7A817B]">
            Freshness performance
          </span>

          <span className="font-semibold text-[#53604F]">
            {percentage}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-[#ECE9E0]">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              targetMet ? "bg-[#8FAF62]" : "bg-[#D99062]"
            }`}
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>
      </div>

      {/* Bottom information */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#F8F6F0] p-4">
          <div className="text-xs text-[#8A928B]">
            Predicted
          </div>

          <div className="mt-1 text-lg font-bold text-[#26322B]">
            {predicted} {unit}
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8F6F0] p-4">
          <div className="text-xs text-[#8A928B]">
            Required
          </div>

          <div className="mt-1 text-lg font-bold text-[#26322B]">
            {target} {unit}
          </div>
        </div>
      </div>

      {/* Status */}
      <div
        className={`mt-4 rounded-2xl px-4 py-3 text-sm ${
          targetMet
            ? "bg-[#EFF5E8] text-[#5D7D3B]"
            : "bg-[#FFF1E8] text-[#A7643F]"
        }`}
      >
        {targetMet
          ? "✓ This packaging design meets the requested freshness target."
          : "This packaging design needs further optimization to reach the target."}
      </div>
    </div>
  );
}
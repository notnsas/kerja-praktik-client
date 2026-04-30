import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const PriceTrendCard = ({
  thisYearPrice = 100,
  nextYearPrice = 105,
}) => {
  const diff = nextYearPrice - thisYearPrice;
  const percentChange = (diff / thisYearPrice) * 100;

  const isUp = diff > 0;
  const isDown = diff < 0;
  const isFlat = diff === 0;

  const Icon = isUp ? TrendingUp : isDown ? TrendingDown : Minus;

  const statusColor = isUp
    ? "text-emerald-500 bg-emerald-50"
    : isDown
    ? "text-red-500 bg-red-50"
    : "text-gray-500 bg-gray-100";

  return (
    <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-surface-container-low shadow-lg p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-500">
          Price Forecast
        </h2>

        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}>
          <Icon size={14} />
          {isUp && "Growth"}
          {isDown && "Drop"}
          {isFlat && "Stable"}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-3xl font-semibold text-gray-900">
          {new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
          }).format(nextYearPrice)}
        </p>

        <p className="text-sm text-gray-500 mt-1">
          from {new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
          }).format(thisYearPrice)} this year
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Predicted change
        </div>

        <div
          className={`text-sm font-semibold ${
            isUp ? "text-emerald-600" : isDown ? "text-red-600" : "text-gray-600"
          }`}
        >
          {isUp && "+"}
          {percentChange.toFixed(1)}%
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-2 w-full bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            isUp ? "bg-emerald-500" : isDown ? "bg-red-500" : "bg-gray-400"
          }`}
          style={{
            width: `${Math.min(Math.abs(percentChange), 100)}%`,
          }}
        />
      </div>
    </div>
  );
};

export default PriceTrendCard;
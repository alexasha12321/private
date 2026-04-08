"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { HistoricalDataPoint, Period } from "@/types/stock";
import { Loader } from "@/components/ui/Loader";
import { cn } from "@/lib/utils";

interface PriceChartProps {
  data: HistoricalDataPoint[];
  loading: boolean;
  period: Period;
  onPeriodChange: (p: Period) => void;
  change: number;
}

const PERIODS: { label: string; value: Period }[] = [
  { label: "5D", value: "5d" },
  { label: "1M", value: "1mo" },
  { label: "3M", value: "3mo" },
  { label: "6M", value: "6mo" },
  { label: "1Y", value: "1y" },
  { label: "2Y", value: "2y" },
];

interface TooltipPayload {
  value: number;
  payload: HistoricalDataPoint;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 shadow-xl">
      <p className="text-xs text-zinc-400">{label}</p>
      <p className="text-sm font-semibold text-white">
        ${payload[0].value.toFixed(2)}
      </p>
    </div>
  );
}

export function PriceChart({
  data,
  loading,
  period,
  onPeriodChange,
  change,
}: PriceChartProps) {
  const isPositive = change >= 0;
  const color = isPositive ? "#10b981" : "#ef4444";

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    if (period === "5d" || period === "1d") {
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
    if (period === "1y" || period === "2y") {
      return d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    }
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const minPrice = data.length
    ? Math.min(...data.map((d) => d.close)) * 0.995
    : 0;
  const maxPrice = data.length
    ? Math.max(...data.map((d) => d.close)) * 1.005
    : 0;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      {/* Period selector */}
      <div className="mb-4 flex items-center gap-1">
        {PERIODS.map((p) => (
          <button
            key={p.value}
            onClick={() => onPeriodChange(p.value)}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition",
              period === p.value
                ? "bg-blue-600 text-white"
                : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Chart area */}
      <div className="h-56 w-full sm:h-72">
        {loading ? (
          <Loader className="h-full" label="Loading chart…" />
        ) : data.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-zinc-500">No chart data available</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fontSize: 11, fill: "#71717a" }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={[minPrice, maxPrice]}
                tick={{ fontSize: 11, fill: "#71717a" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `$${v.toFixed(0)}`}
                width={55}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="close"
                stroke={color}
                strokeWidth={2}
                fill="url(#chartGradient)"
                dot={false}
                activeDot={{ r: 4, fill: color, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

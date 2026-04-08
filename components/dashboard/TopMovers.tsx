"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { useMovers } from "@/hooks/useMovers";
import { formatCurrency, formatPercent, isPositive } from "@/lib/utils";
import { Loader } from "@/components/ui/Loader";
import { ErrorState } from "@/components/ui/ErrorState";
import { cn } from "@/lib/utils";

interface TopMoversProps {
  onSelect: (symbol: string) => void;
}

export function TopMovers({ onSelect }: TopMoversProps) {
  const { movers, loading, error } = useMovers();

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900">
      <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
        <TrendingUp className="h-4 w-4 text-blue-400" />
        <h2 className="text-sm font-semibold text-white">Market Overview</h2>
      </div>

      {loading && <Loader className="py-8" size="sm" label="Loading market data…" />}

      {error && (
        <ErrorState message={error} className="m-3" />
      )}

      {!loading && !error && (
        <div className="divide-y divide-zinc-800">
          {movers.map((mover) => {
            const positive = isPositive(mover.regularMarketChangePercent);
            return (
              <button
                key={mover.symbol}
                onClick={() => onSelect(mover.symbol)}
                className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-zinc-800/60"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">
                    {mover.symbol}
                  </p>
                  <p className="truncate text-xs text-zinc-500 max-w-[140px]">
                    {mover.shortName}
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-sm font-semibold tabular-nums text-white">
                    {formatCurrency(mover.regularMarketPrice)}
                  </span>
                  <span
                    className={cn(
                      "flex items-center gap-0.5 text-xs font-medium",
                      positive ? "text-emerald-400" : "text-red-400"
                    )}
                  >
                    {positive ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {formatPercent(mover.regularMarketChangePercent)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

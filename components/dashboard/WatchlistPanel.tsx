"use client";

import { useEffect, useState } from "react";
import { Trash2, TrendingUp, TrendingDown, Star } from "lucide-react";
import type { StockQuote } from "@/types/stock";
import { formatCurrency, formatPercent, isPositive } from "@/lib/utils";
import { SkeletonCard } from "@/components/ui/Loader";
import { EmptyState } from "@/components/ui/ErrorState";
import { cn } from "@/lib/utils";

interface WatchlistPanelProps {
  symbols: string[];
  onSelect: (symbol: string) => void;
  onRemove: (symbol: string) => void;
}

function WatchlistItem({
  symbol,
  onSelect,
  onRemove,
}: {
  symbol: string;
  onSelect: (s: string) => void;
  onRemove: (s: string) => void;
}) {
  const [quote, setQuote] = useState<StockQuote | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/stock/${encodeURIComponent(symbol)}`);
        if (res.ok) setQuote(await res.json());
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [symbol]);

  if (loading) return <SkeletonCard />;

  const positive = quote ? isPositive(quote.regularMarketChangePercent) : false;

  return (
    <div className="group relative rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-zinc-700">
      <button
        onClick={() => onSelect(symbol)}
        className="absolute inset-0 rounded-xl"
        aria-label={`Open ${symbol}`}
      />
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{symbol}</span>
          </div>
          <p className="text-xs text-zinc-500 truncate max-w-[140px]">
            {quote?.shortName ?? "—"}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(symbol);
          }}
          className="relative z-10 rounded-md p-1 text-zinc-600 opacity-0 transition hover:text-red-400 group-hover:opacity-100"
          aria-label="Remove from watchlist"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-3 flex items-end justify-between">
        <span className="text-lg font-bold tabular-nums text-white">
          {quote ? formatCurrency(quote.regularMarketPrice, quote.currency) : "—"}
        </span>
        {quote && (
          <div
            className={cn(
              "flex items-center gap-0.5 text-xs font-semibold",
              positive ? "text-emerald-400" : "text-red-400"
            )}
          >
            {positive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {formatPercent(quote.regularMarketChangePercent)}
          </div>
        )}
      </div>
    </div>
  );
}

export function WatchlistPanel({ symbols, onSelect, onRemove }: WatchlistPanelProps) {
  if (symbols.length === 0) {
    return (
      <EmptyState
        title="Your watchlist is empty"
        description="Search for a ticker and click the star icon to add it here."
      />
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
        <h2 className="text-sm font-semibold text-white">
          Watchlist ({symbols.length})
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {symbols.map((s) => (
          <WatchlistItem
            key={s}
            symbol={s}
            onSelect={onSelect}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
}

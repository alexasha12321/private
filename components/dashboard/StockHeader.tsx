"use client";

import { Star, RefreshCw, TrendingUp, TrendingDown } from "lucide-react";
import type { StockQuote } from "@/types/stock";
import {
  formatCurrency,
  formatPercent,
  isPositive,
} from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface StockHeaderProps {
  quote: StockQuote;
  inWatchlist: boolean;
  onToggleWatchlist: () => void;
  onRefresh: () => void;
}

export function StockHeader({
  quote,
  inWatchlist,
  onToggleWatchlist,
  onRefresh,
}: StockHeaderProps) {
  const positive = isPositive(quote.regularMarketChangePercent);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
      {/* Left: name + price */}
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xl font-bold text-white">{quote.symbol}</span>
          {quote.quoteType && (
            <Badge variant="blue">{quote.quoteType}</Badge>
          )}
          {quote.exchange && (
            <Badge variant="neutral">{quote.exchange}</Badge>
          )}
        </div>
        <p className="mt-0.5 text-sm text-zinc-400">
          {quote.longName ?? quote.shortName}
        </p>

        <div className="mt-3 flex items-end gap-3">
          <span className="text-4xl font-bold tabular-nums text-white">
            {formatCurrency(quote.regularMarketPrice, quote.currency)}
          </span>
          <div
            className={cn(
              "flex items-center gap-1 pb-1 text-sm font-semibold",
              positive ? "text-emerald-400" : "text-red-400"
            )}
          >
            {positive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span>
              {positive ? "+" : ""}
              {quote.regularMarketChange.toFixed(2)}
            </span>
            <span>({formatPercent(quote.regularMarketChangePercent)})</span>
          </div>
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          Prev. close:{" "}
          {formatCurrency(quote.regularMarketPreviousClose, quote.currency)}
        </p>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2 self-start">
        <button
          onClick={onToggleWatchlist}
          title={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
          className={cn(
            "flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition",
            inWatchlist
              ? "border-yellow-500/40 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20"
              : "border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
          )}
        >
          <Star
            className={cn("h-4 w-4", inWatchlist && "fill-yellow-400")}
          />
          <span className="hidden sm:inline">
            {inWatchlist ? "Saved" : "Watchlist"}
          </span>
        </button>
        <button
          onClick={onRefresh}
          title="Refresh"
          className="flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-400 transition hover:bg-zinc-700 hover:text-white"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

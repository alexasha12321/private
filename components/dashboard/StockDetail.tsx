"use client";

import { useStock } from "@/hooks/useStock";
import { useWatchlist } from "@/hooks/useWatchlist";
import { StockHeader } from "@/components/dashboard/StockHeader";
import { PriceChart } from "@/components/dashboard/PriceChart";
import { StockInfo } from "@/components/dashboard/StockInfo";
import { Loader } from "@/components/ui/Loader";
import { ErrorState, EmptyState } from "@/components/ui/ErrorState";

interface StockDetailProps {
  symbol: string | null;
}

export function StockDetail({ symbol }: StockDetailProps) {
  const { quote, history, loading, historyLoading, error, period, setPeriod, refresh } =
    useStock(symbol);
  const { has, toggle } = useWatchlist();

  if (!symbol) {
    return (
      <EmptyState
        title="Select a stock to get started"
        description='Search for a ticker above (e.g. "AAPL", "TSLA", "SPY") or click a ticker from the market overview.'
        className="min-h-[320px]"
      />
    );
  }

  if (loading) {
    return <Loader className="min-h-[320px]" label={`Loading ${symbol}…`} />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={refresh}
        className="min-h-[320px]"
      />
    );
  }

  if (!quote) return null;

  return (
    <div className="space-y-4">
      <StockHeader
        quote={quote}
        inWatchlist={has(quote.symbol)}
        onToggleWatchlist={() => toggle(quote.symbol)}
        onRefresh={refresh}
      />
      <PriceChart
        data={history}
        loading={historyLoading}
        period={period}
        onPeriodChange={setPeriod}
        change={quote.regularMarketChangePercent}
      />
      <StockInfo quote={quote} />
    </div>
  );
}

import type { StockQuote } from "@/types/stock";
import {
  formatCurrency,
  formatLargeNumber,
  formatVolume,
} from "@/lib/utils";

interface InfoRowProps {
  label: string;
  value: string;
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-800 py-2.5 last:border-0">
      <span className="text-sm text-zinc-400">{label}</span>
      <span className="text-sm font-medium text-white tabular-nums">{value}</span>
    </div>
  );
}

interface StockInfoProps {
  quote: StockQuote;
}

export function StockInfo({ quote }: StockInfoProps) {
  const currency = quote.currency ?? "USD";

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-500">
        Key Statistics
      </h3>
      <InfoRow label="Market Cap" value={formatLargeNumber(quote.marketCap)} />
      <InfoRow
        label="P/E Ratio (TTM)"
        value={quote.trailingPE ? quote.trailingPE.toFixed(2) : "N/A"}
      />
      <InfoRow
        label="P/E Ratio (Fwd)"
        value={quote.forwardPE ? quote.forwardPE.toFixed(2) : "N/A"}
      />
      <InfoRow
        label="Dividend Yield"
        value={
          quote.dividendYield
            ? `${(quote.dividendYield * 100).toFixed(2)}%`
            : "N/A"
        }
      />
      <InfoRow
        label="52W High"
        value={formatCurrency(quote.fiftyTwoWeekHigh, currency)}
      />
      <InfoRow
        label="52W Low"
        value={formatCurrency(quote.fiftyTwoWeekLow, currency)}
      />
      <InfoRow
        label="Day High"
        value={formatCurrency(quote.regularMarketDayHigh, currency)}
      />
      <InfoRow
        label="Day Low"
        value={formatCurrency(quote.regularMarketDayLow, currency)}
      />
      <InfoRow
        label="Open"
        value={formatCurrency(quote.regularMarketOpen, currency)}
      />
      <InfoRow
        label="Volume"
        value={formatVolume(quote.regularMarketVolume)}
      />
    </div>
  );
}

/**
 * Yahoo Finance wrapper using yahoo-finance2.
 *
 * IMPORTANT: The default export from "yahoo-finance2" is the CLASS, not an
 * instance. Static methods are deprecated and typed as `never`. Always use
 * `new YahooFinance()` to get a properly-typed instance.
 *
 * Why server-only: yahoo-finance2 uses Node.js APIs (http, crypto, etc.)
 * and is not browser-compatible. All calls live in Next.js API routes.
 *
 * Data notes:
 *  - No API key required; Yahoo may rate-limit heavy usage.
 *  - Data is delayed ~15 min for most exchanges.
 */

import YahooFinance from "yahoo-finance2";
import type {
  StockQuote,
  HistoricalDataPoint,
  SearchResult,
  Mover,
  Period,
} from "@/types/stock";

// Singleton client instance
const yf = new YahooFinance();

// ─── Quote ────────────────────────────────────────────────────────────────────

export async function fetchQuote(symbol: string): Promise<StockQuote> {
  const raw = await yf.quote(symbol.toUpperCase());

  return {
    symbol: raw.symbol,
    shortName: raw.shortName ?? symbol.toUpperCase(),
    longName: raw.longName ?? undefined,
    regularMarketPrice: raw.regularMarketPrice ?? 0,
    regularMarketChange: raw.regularMarketChange ?? 0,
    regularMarketChangePercent: raw.regularMarketChangePercent ?? 0,
    regularMarketPreviousClose: raw.regularMarketPreviousClose ?? 0,
    regularMarketOpen: raw.regularMarketOpen ?? undefined,
    regularMarketDayHigh: raw.regularMarketDayHigh ?? undefined,
    regularMarketDayLow: raw.regularMarketDayLow ?? undefined,
    regularMarketVolume: raw.regularMarketVolume ?? undefined,
    marketCap: raw.marketCap ?? undefined,
    trailingPE: raw.trailingPE ?? undefined,
    forwardPE: raw.forwardPE ?? undefined,
    dividendYield: raw.trailingAnnualDividendYield ?? undefined,
    fiftyTwoWeekHigh: raw.fiftyTwoWeekHigh ?? undefined,
    fiftyTwoWeekLow: raw.fiftyTwoWeekLow ?? undefined,
    currency: raw.currency ?? "USD",
    exchange: raw.fullExchangeName ?? undefined,
    quoteType: raw.quoteType ?? undefined,
  };
}

// ─── Historical data ──────────────────────────────────────────────────────────

export async function fetchHistory(
  symbol: string,
  period: Period
): Promise<HistoricalDataPoint[]> {
  const end = new Date();
  const start = new Date();

  switch (period) {
    case "1d":
    case "5d":
      start.setDate(end.getDate() - 7);
      break;
    case "1mo":
      start.setMonth(end.getMonth() - 1);
      break;
    case "3mo":
      start.setMonth(end.getMonth() - 3);
      break;
    case "6mo":
      start.setMonth(end.getMonth() - 6);
      break;
    case "1y":
      start.setFullYear(end.getFullYear() - 1);
      break;
    case "2y":
      start.setFullYear(end.getFullYear() - 2);
      break;
  }

  const interval: "1d" | "1wk" =
    period === "1y" || period === "2y" ? "1wk" : "1d";

  // Pass `events: "history"` explicitly so TypeScript picks the correct
  // overload and returns `HistoricalHistoryResult` (not the union type).
  const raw = await yf.historical(symbol.toUpperCase(), {
    period1: start,
    period2: end,
    interval,
    events: "history",
  });

  return raw
    .filter((d) => d.close != null)
    .map((d) => ({
      date: d.date.toISOString().split("T")[0],
      open: d.open ?? 0,
      high: d.high ?? 0,
      low: d.low ?? 0,
      close: d.close ?? 0,
      volume: d.volume ?? 0,
    }));
}

// ─── Search ───────────────────────────────────────────────────────────────────

export async function searchTickers(query: string): Promise<SearchResult[]> {
  const result = await yf.search(query, { quotesCount: 8, newsCount: 0 });

  // yahoo-finance2 search returns a polymorphic quotes union; access via `as`
  const quotes = (result.quotes ?? []) as Array<Record<string, unknown>>;

  return quotes
    .filter((q) => q.isYahooFinance && q.symbol)
    .map((q) => ({
      symbol: q.symbol as string,
      shortname: (q.shortname as string) ?? (q.symbol as string),
      longname: q.longname as string | undefined,
      exchDisp: q.exchDisp as string | undefined,
      typeDisp: q.typeDisp as string | undefined,
    }));
}

// ─── Market movers ────────────────────────────────────────────────────────────

const MOVER_SYMBOLS = [
  "SPY", "QQQ", "DIA",
  "AAPL", "MSFT", "NVDA", "GOOGL", "AMZN", "META", "TSLA",
];

export async function fetchMovers(): Promise<Mover[]> {
  const raw = await yf.quote(MOVER_SYMBOLS);

  return raw
    .filter((q) => q.regularMarketPrice != null)
    .map((q) => ({
      symbol: q.symbol,
      shortName: q.shortName ?? q.symbol,
      regularMarketPrice: q.regularMarketPrice ?? 0,
      regularMarketChange: q.regularMarketChange ?? 0,
      regularMarketChangePercent: q.regularMarketChangePercent ?? 0,
    }))
    .sort(
      (a, b) =>
        Math.abs(b.regularMarketChangePercent) -
        Math.abs(a.regularMarketChangePercent)
    );
}

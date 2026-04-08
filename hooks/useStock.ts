"use client";

import { useState, useEffect, useCallback } from "react";
import type { StockQuote, HistoricalDataPoint, Period } from "@/types/stock";

interface UseStockReturn {
  quote: StockQuote | null;
  history: HistoricalDataPoint[];
  loading: boolean;
  historyLoading: boolean;
  error: string | null;
  period: Period;
  setPeriod: (p: Period) => void;
  refresh: () => void;
}

export function useStock(symbol: string | null): UseStockReturn {
  const [quote, setQuote] = useState<StockQuote | null>(null);
  const [history, setHistory] = useState<HistoricalDataPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [period, setPeriod] = useState<Period>("3mo");

  const fetchQuote = useCallback(async (sym: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/stock/${encodeURIComponent(sym)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to fetch quote");
      setQuote(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
      setQuote(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHistory = useCallback(async (sym: string, p: Period) => {
    setHistoryLoading(true);
    try {
      const res = await fetch(
        `/api/history/${encodeURIComponent(sym)}?period=${p}`
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to fetch history");
      setHistory(data);
    } catch {
      setHistory([]);
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!symbol) {
      setQuote(null);
      setHistory([]);
      setError(null);
      return;
    }
    fetchQuote(symbol);
    fetchHistory(symbol, period);
  }, [symbol, fetchQuote, fetchHistory, period]);

  const refresh = useCallback(() => {
    if (symbol) {
      fetchQuote(symbol);
      fetchHistory(symbol, period);
    }
  }, [symbol, period, fetchQuote, fetchHistory]);

  return {
    quote,
    history,
    loading,
    historyLoading,
    error,
    period,
    setPeriod,
    refresh,
  };
}

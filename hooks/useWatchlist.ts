"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "finscope_watchlist";

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setWatchlist(JSON.parse(stored));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  // Persist on every change
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
    } catch {
      // ignore
    }
  }, [watchlist, hydrated]);

  const add = (symbol: string) => {
    const sym = symbol.toUpperCase();
    setWatchlist((prev) => (prev.includes(sym) ? prev : [...prev, sym]));
  };

  const remove = (symbol: string) => {
    const sym = symbol.toUpperCase();
    setWatchlist((prev) => prev.filter((s) => s !== sym));
  };

  const toggle = (symbol: string) => {
    const sym = symbol.toUpperCase();
    setWatchlist((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const has = (symbol: string) => watchlist.includes(symbol.toUpperCase());

  return { watchlist, add, remove, toggle, has, hydrated };
}

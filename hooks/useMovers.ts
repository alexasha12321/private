"use client";

import { useState, useEffect } from "react";
import type { Mover } from "@/types/stock";

export function useMovers() {
  const [movers, setMovers] = useState<Mover[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/movers");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Failed");
        setMovers(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load movers");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return { movers, loading, error };
}

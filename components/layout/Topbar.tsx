"use client";

import { useRef, useEffect } from "react";
import { Search, X, Menu, Loader2 } from "lucide-react";
import { useSearch } from "@/hooks/useSearch";
import { cn } from "@/lib/utils";
import type { SearchResult } from "@/types/stock";

interface TopbarProps {
  onSelect: (symbol: string) => void;
  setMobileOpen: (v: boolean) => void;
}

export function Topbar({ onSelect, setMobileOpen }: TopbarProps) {
  const { query, setQuery, results, loading, open, setOpen, clear } =
    useSearch();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [setOpen]);

  function handleSelect(result: SearchResult) {
    onSelect(result.symbol);
    clear();
    inputRef.current?.blur();
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-zinc-800 bg-zinc-950/80 px-4 backdrop-blur-md lg:px-6">
      {/* Mobile hamburger */}
      <button
        className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white lg:hidden"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length > 0 && setOpen(true)}
            placeholder="Search ticker or company…"
            className="h-9 w-full rounded-lg border border-zinc-700 bg-zinc-900 pl-9 pr-8 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50"
          />
          {(query || loading) && (
            <button
              className="absolute right-2 text-zinc-400 hover:text-white"
              onClick={clear}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <X className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Dropdown */}
        {open && results.length > 0 && (
          <div
            ref={dropdownRef}
            className="absolute top-full mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-900 shadow-xl"
          >
            {results.map((r) => (
              <button
                key={r.symbol}
                onClick={() => handleSelect(r)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left transition hover:bg-zinc-800 first:rounded-t-xl last:rounded-b-xl"
              >
                <div>
                  <span className="text-sm font-semibold text-white">
                    {r.symbol}
                  </span>
                  <p className="text-xs text-zinc-400 truncate max-w-[220px]">
                    {r.shortname ?? r.longname}
                  </p>
                </div>
                <div className="text-right">
                  {r.exchDisp && (
                    <span className="text-[10px] text-zinc-500">{r.exchDisp}</span>
                  )}
                  {r.typeDisp && (
                    <p
                      className={cn(
                        "text-[10px] font-medium",
                        r.typeDisp === "Equity"
                          ? "text-blue-400"
                          : r.typeDisp === "ETF"
                          ? "text-purple-400"
                          : "text-zinc-400"
                      )}
                    >
                      {r.typeDisp}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right side */}
      <div className="ml-auto hidden items-center gap-2 sm:flex">
        <div className="text-right">
          <p className="text-xs font-medium text-white">FinScope</p>
          <p className="text-[10px] text-zinc-500">Investor Dashboard</p>
        </div>
      </div>
    </header>
  );
}

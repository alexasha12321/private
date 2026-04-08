"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { StockDetail } from "@/components/dashboard/StockDetail";
import { TopMovers } from "@/components/dashboard/TopMovers";
import { WatchlistPanel } from "@/components/dashboard/WatchlistPanel";
import { useWatchlist } from "@/hooks/useWatchlist";

type Tab = "dashboard" | "watchlist" | "movers";

export default function Page() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { watchlist, remove } = useWatchlist();

  function handleSelectSymbol(symbol: string) {
    setSelectedSymbol(symbol);
    setActiveTab("dashboard");
  }

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar with search */}
        <Topbar
          onSelect={handleSelectSymbol}
          setMobileOpen={setMobileOpen}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
            {activeTab === "dashboard" && (
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_300px]">
                {/* Stock detail — takes most of the space */}
                <div className="min-w-0">
                  <StockDetail symbol={selectedSymbol} />
                </div>

                {/* Market Overview sidebar */}
                <div className="xl:sticky xl:top-6 xl:self-start">
                  <TopMovers onSelect={handleSelectSymbol} />
                </div>
              </div>
            )}

            {activeTab === "watchlist" && (
              <WatchlistPanel
                symbols={watchlist}
                onSelect={handleSelectSymbol}
                onRemove={remove}
              />
            )}

            {activeTab === "movers" && (
              <div className="max-w-lg">
                <h1 className="mb-4 text-lg font-semibold text-white">
                  Market Overview
                </h1>
                <TopMovers onSelect={handleSelectSymbol} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

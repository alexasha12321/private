import { NextRequest, NextResponse } from "next/server";
import { fetchHistory } from "@/lib/yahoo-finance";
import type { Period } from "@/types/stock";

const VALID_PERIODS: Period[] = ["1d", "5d", "1mo", "3mo", "6mo", "1y", "2y"];

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ symbol: string }> }
) {
  const { symbol } = await params;
  const period = (req.nextUrl.searchParams.get("period") ?? "1mo") as Period;

  if (!VALID_PERIODS.includes(period)) {
    return NextResponse.json({ error: "Invalid period" }, { status: 400 });
  }

  try {
    const data = await fetchHistory(symbol, period);
    return NextResponse.json(data, {
      headers: { "Cache-Control": "s-maxage=300, stale-while-revalidate=600" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error(`[/api/history/${symbol}]`, message);
    return NextResponse.json(
      { error: `Could not fetch history for "${symbol.toUpperCase()}".` },
      { status: 500 }
    );
  }
}

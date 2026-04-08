import { NextRequest, NextResponse } from "next/server";
import { fetchQuote } from "@/lib/yahoo-finance";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ symbol: string }> }
) {
  const { symbol } = await params;

  if (!symbol || symbol.trim().length === 0) {
    return NextResponse.json({ error: "Symbol is required" }, { status: 400 });
  }

  try {
    const data = await fetchQuote(symbol);
    return NextResponse.json(data, {
      headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=120" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error(`[/api/stock/${symbol}]`, message);
    return NextResponse.json(
      { error: `Could not fetch data for "${symbol.toUpperCase()}". Check the symbol and try again.` },
      { status: 404 }
    );
  }
}

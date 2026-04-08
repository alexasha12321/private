import { NextRequest, NextResponse } from "next/server";
import { searchTickers } from "@/lib/yahoo-finance";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q") ?? "";

  if (query.trim().length < 1) {
    return NextResponse.json([]);
  }

  try {
    const results = await searchTickers(query);
    return NextResponse.json(results);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/search]", message);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { fetchMovers } from "@/lib/yahoo-finance";

export async function GET() {
  try {
    const data = await fetchMovers();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "s-maxage=120, stale-while-revalidate=300" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/movers]", message);
    return NextResponse.json({ error: "Could not fetch movers" }, { status: 500 });
  }
}

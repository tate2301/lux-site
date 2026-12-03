import { NextResponse } from "next/server";
import { fetchLiveCatalog } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export async function GET() {
  const snapshot = await fetchLiveCatalog({ noStore: true });
  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": "public, s-maxage=15, stale-while-revalidate=60",
    },
  });
}

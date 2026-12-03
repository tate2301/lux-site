import { NextRequest, NextResponse } from "next/server";
import { evaluateSupabaseDeliveryQuote } from "@/lib/supabase-server";
import { computeLiveDeliveryQuote } from "@/lib/pricing";

export const dynamic = "force-dynamic";

async function handleQuoteRequest(params: {
  lat: number | null;
  lng: number | null;
  subtotal: number;
  items?: { product_id: string; quantity: number }[];
}) {
  const {
    pricing,
    resolvedSubtotal,
    packDiscount,
    liveFromSupabase,
  } = await evaluateSupabaseDeliveryQuote(params);

  // Compute directly from the live configured Supabase `pricing` row using the
  // Corelith pricing model (`packages/core/src/pricing.ts`), without applying
  // legacy free-delivery waivers (`free_metres` / `free_delivery_over`).
  const quote = computeLiveDeliveryQuote(
    pricing,
    params.lat,
    params.lng,
    resolvedSubtotal,
    packDiscount
  );

  return NextResponse.json(
    {
      quote,
      pricing,
      resolvedSubtotal,
      source: liveFromSupabase ? "supabase_pricing_table" : "fallback",
      calculatedAt: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const latRaw = sp.get("lat");
  const lngRaw = sp.get("lng");
  const subRaw = sp.get("subtotal");

  const lat = latRaw != null && latRaw !== "" ? Number(latRaw) : null;
  const lng = lngRaw != null && lngRaw !== "" ? Number(lngRaw) : null;
  const subtotal = subRaw != null ? Math.max(0, Number(subRaw) || 0) : 25;

  if ((lat != null && !Number.isFinite(lat)) || (lng != null && !Number.isFinite(lng))) {
    return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
  }

  return handleQuoteRequest({ lat, lng, subtotal });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      lat?: number | null;
      lng?: number | null;
      subtotal?: number;
      items?: { product_id: string; quantity: number }[];
    };
    const lat = body.lat != null ? Number(body.lat) : null;
    const lng = body.lng != null ? Number(body.lng) : null;
    const subtotal = body.subtotal != null ? Math.max(0, Number(body.subtotal) || 0) : 25;

    return handleQuoteRequest({
      lat: Number.isFinite(lat as number) ? lat : null,
      lng: Number.isFinite(lng as number) ? lng : null,
      subtotal,
      items: Array.isArray(body.items) ? body.items : undefined,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

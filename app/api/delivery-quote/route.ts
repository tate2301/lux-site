import { NextRequest, NextResponse } from "next/server";
import { evaluateSupabaseDeliveryQuote } from "@/lib/supabase-server";
import { computeLiveDeliveryQuote, type DeliveryQuoteBreakdown } from "@/lib/pricing";

export const dynamic = "force-dynamic";

function mergeRpcIntoBreakdown(
  local: DeliveryQuoteBreakdown,
  rpcQuote: NonNullable<
    Awaited<ReturnType<typeof evaluateSupabaseDeliveryQuote>>["rpcQuote"]
  >,
  vBottles: number,
  freeOver: number | null,
  deliveryEnabled: boolean
): DeliveryQuoteBreakdown {
  if (!deliveryEnabled) {
    return local;
  }

  const bd = (rpcQuote.breakdown ?? {}) as Record<string, unknown>;
  const num = (k: string, fb: number) => {
    const v = bd[k];
    const n = v != null ? Number(v) : NaN;
    return Number.isFinite(n) ? n : fb;
  };

  const metres = rpcQuote.metres != null ? rpcQuote.metres : local.distanceMetres;
  const roadKm = num("road_km", Math.round((metres / 1000) * 100) / 100);

  // quote_order lines 278-281: free_delivery_waived(v_bottles, v_collect)
  const waivedBySubtotal =
    rpcQuote.deliverable && freeOver != null && vBottles >= freeOver;
  const waivedByRadius =
    rpcQuote.deliverable && Boolean(bd.free_waiver === true);

  const fee = waivedBySubtotal ? 0 : rpcQuote.fee;
  const discount = waivedBySubtotal ? 0 : rpcQuote.discount;

  return {
    ...local,
    distanceMetres: metres,
    distanceKm: roadKm,
    deliverable: rpcQuote.deliverable,
    freeWaiver: waivedBySubtotal || waivedByRadius,
    freeWaiverReason: waivedBySubtotal
      ? "basket_threshold"
      : waivedByRadius
      ? "within_free_radius"
      : null,
    fee,
    baseTariff: num("tariff", local.baseTariff),
    deliveryCost: num("delivery_cost", local.deliveryCost),
    basketMargin: num("basket_margin", local.basketMargin),
    shopReserve: num("shop_reserve", local.shopReserve),
    deliveryBuffer: num("delivery_buffer", local.deliveryBuffer),
    spareMargin: num("spare_margin", local.spareMargin),
    shortfall: num("shortfall", local.shortfall),
    protectedFee: num("protected_fee", local.protectedFee),
    marginDiscount: discount,
    moneyKept: num("money_kept", local.moneyKept),
    refusalReason: rpcQuote.refusal_reason,
  };
}

async function handleQuoteRequest(params: {
  lat: number | null;
  lng: number | null;
  subtotal: number;
  items?: { product_id: string; quantity: number }[];
}) {
  const {
    pricing,
    rpcQuote,
    resolvedSubtotal,
    packDiscount,
    liveFromSupabase,
  } = await evaluateSupabaseDeliveryQuote(params);

  const localQuote = computeLiveDeliveryQuote(
    pricing,
    params.lat,
    params.lng,
    resolvedSubtotal,
    packDiscount
  );

  const vBottles = Math.max(0, resolvedSubtotal - packDiscount);
  const freeOver =
    pricing.free_delivery_over != null && pricing.free_delivery_over > 0
      ? pricing.free_delivery_over
      : null;

  const quote = rpcQuote
    ? mergeRpcIntoBreakdown(
        localQuote,
        rpcQuote,
        vBottles,
        freeOver,
        pricing.delivery_enabled
      )
    : localQuote;

  return NextResponse.json(
    {
      quote,
      pricing,
      resolvedSubtotal,
      source: rpcQuote ? "supabase_rpc" : liveFromSupabase ? "supabase_pricing_table" : "fallback",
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

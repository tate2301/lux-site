import "server-only";
import fallbackData from "./catalog-fallback.json";
import {
  type CatalogAisle,
  type CatalogProduct,
  type CatalogSnapshot,
  type PairWeightEdge,
  type PublicPricingConfig,
} from "./catalog-types";
import { DEFAULT_PRICING_CONFIG } from "./pricing";

interface RawDbAisle {
  id: string;
  label: string;
  name: string;
  art: string;
  cover?: string | null;
  cover_alt?: string | null;
  slot_name?: string | null;
  badge?: string | null;
  blurb?: string | null;
  position?: number;
  visible?: boolean;
}

interface RawDbProduct {
  id: string;
  aisle_id: string | null;
  name: string;
  size: string;
  price: number | string;
  stock: string;
  shot: string | null;
  badge: string | null;
  abv: string | null;
  blurb: string | null;
  listed?: boolean;
  position?: number;
  out_until?: string | null;
  family?: string | null;
  size_note?: string | null;
  stock_count?: number | null;
  compare_at?: number | string | null;
  stock_counted_at?: string | null;
}

function isProductOut(p: RawDbProduct, now = new Date()): boolean {
  if (p.stock_count === 0) return true;
  if (/out of stock/i.test(p.stock ?? "")) return true;
  if (p.out_until) {
    if (p.out_until === "infinity") return true;
    const until = new Date(p.out_until);
    if (!Number.isNaN(until.getTime()) && until > now) return true;
  }
  return false;
}

function mapAisle(a: RawDbAisle): CatalogAisle {
  return {
    id: a.id,
    label: a.label,
    name: a.name,
    art: a.art,
    cover: a.cover ?? null,
    coverAlt: a.cover_alt ?? null,
    slotName: a.slot_name ?? null,
    badge: a.badge ?? null,
    blurb: a.blurb ?? null,
    position: Number(a.position ?? 0),
  };
}

function mapProduct(p: RawDbProduct, now = new Date()): CatalogProduct {
  const price = Number(p.price) || 0;
  const compareRaw = p.compare_at != null ? Number(p.compare_at) : null;
  const compareAt =
    compareRaw != null && Number.isFinite(compareRaw) && compareRaw > price
      ? compareRaw
      : null;

  let low: string | null = null;
  if (
    p.stock_count != null &&
    p.stock_count > 0 &&
    p.stock_count <= 3 &&
    p.stock_counted_at
  ) {
    const ageSec = (now.getTime() - new Date(p.stock_counted_at).getTime()) / 1000;
    if (ageSec <= 24 * 3600) {
      low = `Only ${p.stock_count} left`;
    }
  }

  return {
    id: p.id,
    aisle: p.aisle_id ?? "",
    name: p.name,
    size: p.size,
    price,
    stock: p.stock || "In stock",
    out: isProductOut(p, now),
    shot: p.shot ?? null,
    badge: p.badge ?? null,
    abv: p.abv ?? null,
    blurb: p.blurb ?? null,
    family: p.family ?? null,
    sizeNote: p.size_note ?? null,
    stockCount: p.stock_count ?? null,
    compareAt,
    low,
    position: Number(p.position ?? 0),
  };
}

function mapPricing(raw: Record<string, unknown> | null | undefined): PublicPricingConfig {
  if (!raw) return DEFAULT_PRICING_CONFIG;
  const num = (k: keyof PublicPricingConfig, fb: number) => {
    const v = raw[k];
    const n = v != null ? Number(v) : NaN;
    return Number.isFinite(n) ? n : fb;
  };
  const optNum = (k: keyof PublicPricingConfig): number | null => {
    const v = raw[k];
    if (v == null || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  };

  const modeRaw = String(raw.pricing_mode ?? DEFAULT_PRICING_CONFIG.pricing_mode);
  const pricing_mode: "piecewise" | "linear" | "decay" =
    modeRaw === "linear" || modeRaw === "decay" ? modeRaw : "piecewise";

  return {
    shop_lat: num("shop_lat", DEFAULT_PRICING_CONFIG.shop_lat),
    shop_lng: num("shop_lng", DEFAULT_PRICING_CONFIG.shop_lng),
    shop_address: String(raw.shop_address ?? DEFAULT_PRICING_CONFIG.shop_address),
    road_factor: num("road_factor", DEFAULT_PRICING_CONFIG.road_factor),
    free_metres: num("free_metres", DEFAULT_PRICING_CONFIG.free_metres),
    base_fee: num("base_fee", DEFAULT_PRICING_CONFIG.base_fee),
    per_km: num("per_km", DEFAULT_PRICING_CONFIG.per_km),
    min_fee: num("min_fee", DEFAULT_PRICING_CONFIG.min_fee),
    max_fee: optNum("max_fee"),
    radius_metres: num("radius_metres", DEFAULT_PRICING_CONFIG.radius_metres),
    rounding: num("rounding", DEFAULT_PRICING_CONFIG.rounding),
    ride_metres_per_min: num("ride_metres_per_min", DEFAULT_PRICING_CONFIG.ride_metres_per_min),
    default_prep_minutes: num("default_prep_minutes", DEFAULT_PRICING_CONFIG.default_prep_minutes),
    busy_minutes: num("busy_minutes", DEFAULT_PRICING_CONFIG.busy_minutes),
    opens_at: raw.opens_at ? String(raw.opens_at) : DEFAULT_PRICING_CONFIG.opens_at,
    closes_at: raw.closes_at ? String(raw.closes_at) : DEFAULT_PRICING_CONFIG.closes_at,
    orders_until: raw.orders_until ? String(raw.orders_until) : DEFAULT_PRICING_CONFIG.orders_until,
    paused_until: raw.paused_until ? String(raw.paused_until) : null,
    delivery_enabled: raw.delivery_enabled !== false,
    collection_enabled: raw.collection_enabled !== false,
    packs_enabled: Boolean(raw.packs_enabled),
    free_delivery_over: optNum("free_delivery_over"),
    shop_reserve: num("shop_reserve", DEFAULT_PRICING_CONFIG.shop_reserve),
    delivery_buffer: num("delivery_buffer", DEFAULT_PRICING_CONFIG.delivery_buffer),
    discount_share: num("discount_share", DEFAULT_PRICING_CONFIG.discount_share),
    max_shared_discount: num("max_shared_discount", DEFAULT_PRICING_CONFIG.max_shared_discount),
    dispatch_cost: num("dispatch_cost", DEFAULT_PRICING_CONFIG.dispatch_cost),
    vehicle_rate_per_km: num("vehicle_rate_per_km", DEFAULT_PRICING_CONFIG.vehicle_rate_per_km),
    rider_rate_per_min: num("rider_rate_per_min", DEFAULT_PRICING_CONFIG.rider_rate_per_min),
    risk_allowance: num("risk_allowance", DEFAULT_PRICING_CONFIG.risk_allowance),
    base_paid_minutes: num("base_paid_minutes", DEFAULT_PRICING_CONFIG.base_paid_minutes),
    paid_minutes_per_km: num("paid_minutes_per_km", DEFAULT_PRICING_CONFIG.paid_minutes_per_km),
    net_share: num("net_share", DEFAULT_PRICING_CONFIG.net_share),
    customer_fee_ceiling: optNum("customer_fee_ceiling"),
    default_product_margin_rate: num(
      "default_product_margin_rate",
      DEFAULT_PRICING_CONFIG.default_product_margin_rate
    ),
    tier1_max_km: num("tier1_max_km", DEFAULT_PRICING_CONFIG.tier1_max_km),
    tier2_max_km: num("tier2_max_km", DEFAULT_PRICING_CONFIG.tier2_max_km),
    tier1_base_fee: num("tier1_base_fee", DEFAULT_PRICING_CONFIG.tier1_base_fee),
    tier2_per_km: num("tier2_per_km", DEFAULT_PRICING_CONFIG.tier2_per_km),
    tier3_per_km: num("tier3_per_km", DEFAULT_PRICING_CONFIG.tier3_per_km),
    pricing_version: num("pricing_version", 1),
    pricing_mode,
    base_metres: num("base_metres", DEFAULT_PRICING_CONFIG.base_metres),
    decay_rate: num("decay_rate", DEFAULT_PRICING_CONFIG.decay_rate),
    decay_floor: num("decay_floor", DEFAULT_PRICING_CONFIG.decay_floor),
  };
}

function computeShopStatus(pr: PublicPricingConfig, now = new Date()): {
  open: boolean;
  label: string;
  shopAddress: string;
} {
  const shopAddress = pr.shop_address?.trim() || "Ruwa & Zimre Park";
  if (pr.paused_until && new Date(pr.paused_until) > now) {
    return { open: false, label: "Orders paused briefly", shopAddress };
  }
  const parseMins = (s: string | null, fb: number) => {
    const m = s ? /^(\d{1,2}):(\d{2})/.exec(s) : null;
    return m ? Number(m[1]) * 60 + Number(m[2]) : fb;
  };
  const opens = parseMins(pr.opens_at, 9 * 60);
  const closes = parseMins(pr.closes_at, 20 * 60 + 30);
  const until = parseMins(pr.orders_until, closes);

  const harareStr = now.toLocaleTimeString("en-GB", {
    timeZone: "Africa/Harare",
    hour12: false,
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
  });
  const [hh, mm] = harareStr.split(":").map(Number);
  const cur = (hh || 0) * 60 + (mm || 0);

  const isOpen = opens <= until ? cur >= opens && cur < until : cur >= opens || cur < until;
  const fmt = (mins: number) =>
    `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

  if (isOpen) {
    return {
      open: true,
      label: closes >= 23 * 60 + 50 ? "Open now" : `Open until ${fmt(closes)}`,
      shopAddress,
    };
  }
  return {
    open: false,
    label: `Opens at ${fmt(opens)}`,
    shopAddress,
  };
}

function buildFromRaw(
  rawAisles: RawDbAisle[],
  rawProducts: RawDbProduct[],
  rawPricing: Record<string, unknown> | null,
  rawPairs: PairWeightEdge[],
  rawGlobalWeights: Record<string, number> | null,
  rawPopular: { product_id: string; orders: number }[],
  liveFromSupabase: boolean
): CatalogSnapshot {
  const now = new Date();
  const visibleAisles = rawAisles
    .filter((a) => a.visible !== false)
    .map(mapAisle)
    .sort((a, b) => a.position - b.position);
  const visibleIds = new Set(visibleAisles.map((a) => a.id));

  const products = rawProducts
    .filter((p) => p.listed !== false && (!p.aisle_id || visibleIds.has(p.aisle_id)))
    .map((p) => mapProduct(p, now));

  const popularCounts: Record<string, number> = {};
  for (const row of rawPopular) {
    if (row?.product_id) {
      popularCounts[row.product_id] = Number(row.orders) || 0;
    }
  }
  // Also incorporate co-order counts from pairWeights when popular_products is sparse
  for (const edge of rawPairs) {
    if (edge.product_id && (edge.co_orders || edge.accepts)) {
      popularCounts[edge.product_id] = Math.max(
        popularCounts[edge.product_id] ?? 0,
        Number(edge.co_orders || 0) + Math.floor(Number(edge.accepts || 0) / 3)
      );
    }
  }

  const pricing = mapPricing(rawPricing);
  return {
    aisles: visibleAisles,
    products,
    pairWeights: rawPairs,
    globalWeights: rawGlobalWeights,
    popularCounts,
    shopStatus: computeShopStatus(pricing, now),
    updatedAt: now.toISOString(),
    liveFromSupabase,
  };
}

export async function fetchLivePricing(opts?: {
  noStore?: boolean;
}): Promise<{
  pricing: PublicPricingConfig;
  liveFromSupabase: boolean;
}> {
  const url = process.env.SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (url && key) {
    try {
      const res = await fetch(`${url}/rest/v1/pricing?select=*&id=eq.1`, {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
        },
        ...(opts?.noStore ? { cache: "no-store" } : { next: { revalidate: 10 } }),
      });
      if (res.ok) {
        const rows = (await res.json()) as Record<string, unknown>[];
        if (rows[0]) {
          return { pricing: mapPricing(rows[0]), liveFromSupabase: true };
        }
      }
    } catch {
      /* fall through to snapshot */
    }
  }

  const fb = fallbackData as unknown as { pricing?: Record<string, unknown> | null };
  return { pricing: mapPricing(fb.pricing), liveFromSupabase: false };
}

export interface SupabaseRpcDeliveryQuote {
  fee: number;
  metres: number | null;
  deliverable: boolean;
  discount: number;
  refusal_reason: string | null;
  breakdown: Record<string, unknown> | null;
}

/**
 * Calls Supabase's own `public.calculate_delivery_quote_fee(p_lat, p_lng, p_margin)`
 * and optional `public.packs_in` + shelf `products` prices so the web delivery
 * quote is computed by the exact PostgreSQL function and `pricing` row used by
 * `quote_order` / `place_order` in the mobile app.
 */
export async function evaluateSupabaseDeliveryQuote(params: {
  lat: number | null;
  lng: number | null;
  subtotal?: number;
  items?: { product_id: string; quantity: number }[];
}): Promise<{
  pricing: PublicPricingConfig;
  rpcQuote: SupabaseRpcDeliveryQuote | null;
  resolvedSubtotal: number;
  packDiscount: number;
  liveFromSupabase: boolean;
}> {
  const { pricing, liveFromSupabase } = await fetchLivePricing({ noStore: true });
  const url = process.env.SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  let resolvedSubtotal = Math.max(0, Number(params.subtotal ?? 25) || 0);
  let packDiscount = 0;

  if (url && key) {
    const headers = {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    };

    // 1. If actual bag items were provided, sum live shelf prices from `products` (like quote_order lines 257-264)
    if (params.items && params.items.length > 0) {
      try {
        const cleanItems = params.items
          .filter((i) => i.product_id && i.quantity > 0)
          .map((i) => ({
            product_id: String(i.product_id),
            quantity: Math.max(1, Math.floor(Number(i.quantity) || 1)),
          }));

        if (cleanItems.length > 0) {
          const idFilter = cleanItems
            .map((i) => `"${i.product_id.replace(/"/g, "")}"`)
            .join(",");
          const prodRes = await fetch(
            `${url}/rest/v1/products?select=id,price&id=in.(${encodeURIComponent(
              idFilter
            )})`,
            { headers, cache: "no-store" }
          );
          if (prodRes.ok) {
            const rows = (await prodRes.json()) as { id: string; price: number | string }[];
            const priceMap = new Map(rows.map((r) => [r.id, Number(r.price) || 0]));
            let sum = 0;
            for (const item of cleanItems) {
              const unit = priceMap.get(item.product_id);
              if (unit != null) sum += unit * item.quantity;
            }
            if (sum > 0) {
              resolvedSubtotal = Math.round(sum * 100) / 100;
            }
          }

          if (pricing.packs_enabled) {
            const packRes = await fetch(`${url}/rest/v1/rpc/packs_in`, {
              method: "POST",
              headers,
              cache: "no-store",
              body: JSON.stringify({ p_items: cleanItems }),
            });
            if (packRes.ok) {
              const packData = (await packRes.json()) as { saving?: number | string } | null;
              if (packData?.saving != null) {
                packDiscount = Math.max(0, Number(packData.saving) || 0);
              }
            }
          }
        }
      } catch {
        /* keep passed subtotal */
      }
    }

    // 2. Call PostgreSQL `public.calculate_delivery_quote_fee(p_lat, p_lng, p_margin)` directly
    const vBottles = Math.max(0, Math.round((resolvedSubtotal - packDiscount) * 100) / 100);
    const vMargin =
      Math.round(vBottles * (pricing.default_product_margin_rate ?? 0.2) * 100) / 100;

    try {
      const rpcRes = await fetch(
        `${url}/rest/v1/rpc/calculate_delivery_quote_fee`,
        {
          method: "POST",
          headers,
          cache: "no-store",
          body: JSON.stringify({
            p_lat: params.lat,
            p_lng: params.lng,
            p_margin: vMargin,
          }),
        }
      );

      if (rpcRes.ok) {
        const data = (await rpcRes.json()) as {
          fee: number | string;
          metres: number | null;
          deliverable: boolean;
          discount: number | string;
          refusal_reason: string | null;
          breakdown: Record<string, unknown> | null;
        };

        return {
          pricing,
          rpcQuote: {
            fee: Number(data.fee) || 0,
            metres: data.metres != null ? Number(data.metres) : null,
            deliverable: Boolean(data.deliverable),
            discount: Number(data.discount) || 0,
            refusal_reason: data.refusal_reason ?? null,
            breakdown: data.breakdown ?? null,
          },
          resolvedSubtotal,
          packDiscount,
          liveFromSupabase: true,
        };
      }
    } catch {
      /* fall back to local TS mirror below */
    }
  }

  return {
    pricing,
    rpcQuote: null,
    resolvedSubtotal,
    packDiscount,
    liveFromSupabase,
  };
}

export async function fetchLiveCatalog(opts?: {
  noStore?: boolean;
}): Promise<CatalogSnapshot> {
  const url = process.env.SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (url && key) {
    try {
      const headers = {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      };
      const fetchOpts: RequestInit & { next?: { revalidate: number } } = opts?.noStore
        ? { headers, cache: "no-store" }
        : { headers, next: { revalidate: 20 } };

      const [aislesRes, productsRes, pricingRes, pairsRes, weightsRes, popRes] =
        await Promise.all([
          fetch(
            `${url}/rest/v1/aisles?select=id,label,name,art,cover,cover_alt,slot_name,badge,position,blurb,visible&order=position.asc`,
            fetchOpts
          ),
          fetch(
            `${url}/rest/v1/products?select=id,aisle_id,name,size,price,stock,shot,badge,abv,blurb,listed,position,out_until,family,size_note,stock_count,compare_at,stock_counted_at&listed=eq.true&order=position.asc&limit=2000`,
            fetchOpts
          ),
          fetch(`${url}/rest/v1/pricing?select=*&id=eq.1`, fetchOpts),
          fetch(
            `${url}/rest/v1/product_pair_weights?select=product_id,with_id,weight,co_orders,accepts&order=weight.desc&limit=400`,
            fetchOpts
          ),
          fetch(
            `${url}/rest/v1/recommendation_model_weights?select=scope,weights&scope=eq.global`,
            fetchOpts
          ),
          fetch(`${url}/rest/v1/rpc/popular_products`, {
            method: "POST",
            headers,
            body: JSON.stringify({ p_days: 30 }),
            ...(opts?.noStore ? { cache: "no-store" } : { next: { revalidate: 60 } }),
          }),
        ]);

      if (aislesRes.ok && productsRes.ok) {
        const [rawAisles, rawProducts, rawPricingArr, rawPairs, rawWeightsArr, rawPop] =
          await Promise.all([
            aislesRes.json() as Promise<RawDbAisle[]>,
            productsRes.json() as Promise<RawDbProduct[]>,
            pricingRes.ok ? (pricingRes.json() as Promise<Record<string, unknown>[]>) : Promise.resolve([]),
            pairsRes.ok ? (pairsRes.json() as Promise<PairWeightEdge[]>) : Promise.resolve([]),
            weightsRes.ok
              ? (weightsRes.json() as Promise<{ weights?: Record<string, number> }[]>)
              : Promise.resolve([]),
            popRes.ok
              ? (popRes.json() as Promise<{ product_id: string; orders: number }[]>)
              : Promise.resolve([]),
          ]);

        return buildFromRaw(
          Array.isArray(rawAisles) ? rawAisles : [],
          Array.isArray(rawProducts) ? rawProducts : [],
          Array.isArray(rawPricingArr) ? rawPricingArr[0] ?? null : null,
          Array.isArray(rawPairs) ? rawPairs : [],
          Array.isArray(rawWeightsArr) ? rawWeightsArr[0]?.weights ?? null : null,
          Array.isArray(rawPop) ? rawPop : [],
          true
        );
      }
    } catch {
      /* fall back to snapshot below */
    }
  }

  const fb = fallbackData as unknown as {
    aisles: RawDbAisle[];
    products: RawDbProduct[];
    pricing: Record<string, unknown> | null;
    pairWeights: PairWeightEdge[];
    globalWeights: Record<string, number> | null;
    popular: { product_id: string; orders: number }[];
  };

  return buildFromRaw(
    fb.aisles ?? [],
    fb.products ?? [],
    fb.pricing ?? null,
    fb.pairWeights ?? [],
    fb.globalWeights ?? null,
    fb.popular ?? [],
    false
  );
}

import type { PublicPricingConfig } from "./catalog-types";

export const DEFAULT_PRICING_CONFIG: PublicPricingConfig = {
  shop_lat: -17.873941,
  shop_lng: 31.21355,
  shop_address: "PaMutangaz",
  road_factor: 1.0,
  free_metres: 0,
  base_fee: 1.5,
  per_km: 0.5,
  min_fee: 1.5,
  max_fee: null,
  radius_metres: 60000,
  rounding: 0.25,
  ride_metres_per_min: 333,
  default_prep_minutes: 11,
  busy_minutes: 5,
  opens_at: "00:00:00",
  closes_at: "23:55:00",
  orders_until: "23:55:00",
  paused_until: null,
  delivery_enabled: true,
  collection_enabled: true,
  packs_enabled: false,
  free_delivery_over: null,
  shop_reserve: 2.0,
  delivery_buffer: 0.25,
  discount_share: 0.3,
  max_shared_discount: 0.5,
  dispatch_cost: 0.65,
  vehicle_rate_per_km: 0.12,
  rider_rate_per_min: 0.035,
  risk_allowance: 0.2,
  base_paid_minutes: 8,
  paid_minutes_per_km: 4,
  net_share: 1.0,
  customer_fee_ceiling: null,
  default_product_margin_rate: 0.2,
  tier1_max_km: 2,
  tier2_max_km: 8,
  tier1_base_fee: 1.5,
  tier2_per_km: 0.5,
  tier3_per_km: 0.6,
  pricing_version: 1,
  pricing_mode: "decay",
  base_metres: 2000,
  decay_rate: 0.35,
  decay_floor: 0.25,
};

export interface SuburbPreset {
  id: string;
  name: string;
  zone: "Ruwa & East" | "Harare East & North" | "Central, West & South";
  lat: number;
  lng: number;
}

export const HARARE_SUBURB_PRESETS: SuburbPreset[] = [
  { id: "zimre-park", name: "Zimre Park", zone: "Ruwa & East", lat: -17.865564, lng: 31.210915 },
  { id: "ruwa", name: "Ruwa Town Centre", zone: "Ruwa & East", lat: -17.8897, lng: 31.2447 },
  { id: "damofalls", name: "Damofalls", zone: "Ruwa & East", lat: -17.8648, lng: 31.2461 },
  { id: "epworth-overspill", name: "Mabvuku / Turnoff", zone: "Ruwa & East", lat: -17.8414, lng: 31.1922 },
  { id: "msasa", name: "Msasa", zone: "Harare East & North", lat: -17.8386, lng: 31.1169 },
  { id: "greendale", name: "Greendale (Kamfinsa)", zone: "Harare East & North", lat: -17.8104, lng: 31.1322 },
  { id: "chisipite", name: "Chisipite", zone: "Harare East & North", lat: -17.7852, lng: 31.1235 },
  { id: "highlands", name: "Highlands", zone: "Harare East & North", lat: -17.8019, lng: 31.0897 },
  { id: "eastlea", name: "Eastlea", zone: "Harare East & North", lat: -17.8226, lng: 31.0748 },
  { id: "borrowdale", name: "Borrowdale", zone: "Harare East & North", lat: -17.7525, lng: 31.0956 },
  { id: "mt-pleasant", name: "Mount Pleasant", zone: "Harare East & North", lat: -17.7722, lng: 31.0458 },
  { id: "cbd", name: "Harare CBD", zone: "Central, West & South", lat: -17.8292, lng: 31.0522 },
  { id: "avondale", name: "Avondale", zone: "Central, West & South", lat: -17.7989, lng: 31.0369 },
  { id: "hatfield", name: "Hatfield", zone: "Central, West & South", lat: -17.8765, lng: 31.0785 },
  { id: "mabelreign", name: "Mabelreign", zone: "Central, West & South", lat: -17.7964, lng: 30.9922 },
  { id: "waterfalls", name: "Waterfalls", zone: "Central, West & South", lat: -17.9012, lng: 31.0338 },
  { id: "chitungwiza", name: "Chitungwiza", zone: "Central, West & South", lat: -18.0127, lng: 31.0756 },
];

/**
 * Exact match to public.metres_between in Supabase:
 *   select 2 * 6371000 * asin(sqrt(
 *     power(sin(radians(lat2 - lat1) / 2), 2)
 *     + cos(radians(lat1)) * cos(radians(lat2)) * power(sin(radians(lng2 - lng1) / 2), 2)
 *   ));
 */
export function metresBetween(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const sinLat = Math.sin(toRad(lat2 - lat1) / 2);
  const sinLng = Math.sin(toRad(lng2 - lng1) / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * (sinLng * sinLng);
  return 2 * 6371000 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
}

/**
 * Postgres numeric round(x, scale): half-away-from-zero at the decimal scale.
 */
export function pgRound(value: number, scale = 2): number {
  const factor = Math.pow(10, scale);
  const shifted = Math.abs(value) * factor + 1e-12;
  const rounded = Math.floor(shifted + 0.5) / factor;
  return value < 0 ? -rounded : rounded;
}

export function roundUpTo(amount: number, increment: number): number {
  if (increment <= 0) return pgRound(amount, 2);
  return pgRound(Math.ceil(amount / increment - 1e-9) * increment, 2);
}

export interface DeliveryQuoteBreakdown {
  distanceMetres: number;
  distanceKm: number;
  straightLineKm: number;
  deliverable: boolean;
  fee: number;
  estimatedMinutes: number;
  rideMinutes: number;
  packDiscount: number;
  refusalReason: string | null;
  maxDeliveryRadiusKm: number;
}

/**
 * Computes the paid delivery fee using the live configured Supabase `pricing`
 * variables (`packages/core/src/pricing.ts` & `PricingScreen`).
 * Lux Liquor does not offer free delivery — every deliverable address returns
 * a positive paid delivery fee.
 */
export function computeLiveDeliveryQuote(
  pr: PublicPricingConfig,
  lat: number | null,
  lng: number | null,
  orderTotal: number = 25,
  packDiscount: number = 0
): DeliveryQuoteBreakdown {
  const vItems = Math.max(0, pgRound(orderTotal - packDiscount, 2));
  const bMargin = pgRound(vItems * (pr.default_product_margin_rate ?? 0.2), 2);
  const maxRadiusKm = pgRound((pr.radius_metres || 60000) / 1000, 1);
  const mode: "piecewise" | "linear" | "decay" = pr.pricing_mode || "piecewise";
  const minPaidFee = Math.max(0.25, pr.min_fee > 0 ? pr.min_fee : pr.tier1_base_fee || 1.5);

  if (pr.delivery_enabled === false) {
    return {
      distanceMetres: 0,
      distanceKm: 0,
      straightLineKm: 0,
      deliverable: false,
      fee: 0,
      estimatedMinutes: pr.default_prep_minutes + (pr.busy_minutes || 0),
      rideMinutes: 0,
      packDiscount,
      refusalReason:
        "Delivery is temporarily paused right now. Please check back shortly.",
      maxDeliveryRadiusKm: maxRadiusKm,
    };
  }

  if (lat == null || lng == null || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    const rideMins = Math.max(
      5,
      Math.ceil(pr.radius_metres / Math.max(1, pr.ride_metres_per_min || 333))
    );
    const estMins =
      (pr.default_prep_minutes || 11) + (pr.busy_minutes || 0) + rideMins;
    const baseFee = Math.max(minPaidFee, pgRound(pr.base_fee || pr.tier1_base_fee, 2));
    return {
      distanceMetres: 0,
      distanceKm: 0,
      straightLineKm: 0,
      deliverable: true,
      fee: baseFee,
      estimatedMinutes: estMins,
      rideMinutes: rideMins,
      packDiscount,
      refusalReason: null,
      maxDeliveryRadiusKm: maxRadiusKm,
    };
  }

  const rawMetres = metresBetween(pr.shop_lat, pr.shop_lng, lat, lng);
  const metres = Math.round(rawMetres * (pr.road_factor > 0 ? pr.road_factor : 1));
  const d = metres / 1000;
  const distanceKm = pgRound(d, 2);
  const straightLineKm = pgRound(rawMetres / 1000, 2);

  const rideMins = Math.max(
    5,
    Math.ceil(metres / Math.max(1, pr.ride_metres_per_min || 333))
  );
  const estimatedMinutes =
    (pr.default_prep_minutes || 11) + (pr.busy_minutes || 0) + rideMins;

  if (metres > pr.radius_metres) {
    return {
      distanceMetres: metres,
      distanceKm,
      straightLineKm,
      deliverable: false,
      fee: 0,
      estimatedMinutes,
      rideMinutes: rideMins,
      packDiscount,
      refusalReason: `This location (${pgRound(d, 1)} km away) is outside our ${maxRadiusKm} km delivery area.`,
      maxDeliveryRadiusKm: maxRadiusKm,
    };
  }

  // Continuous Distance Tariff (piecewise, linear, or decay)
  let tariff = 0;
  const baseKm = (pr.base_metres ?? 1000) / 1000;
  const baseFee = pr.base_fee ?? pr.tier1_base_fee;

  if (mode === "linear") {
    const perKm = pr.per_km ?? pr.tier2_per_km;
    tariff = d <= baseKm ? baseFee : baseFee + perKm * (d - baseKm);
  } else if (mode === "decay") {
    if (d <= baseKm) {
      tariff = baseFee;
    } else {
      const vExtra = d - baseKm;
      const vEffRate = Math.max(
        pr.decay_floor ?? 0.25,
        (pr.per_km ?? pr.tier2_per_km) - (pr.decay_rate ?? 0.35) * (vExtra / 2)
      );
      tariff = baseFee + vEffRate * vExtra;
    }
  } else {
    if (d <= pr.tier1_max_km) {
      tariff = pr.tier1_base_fee;
    } else if (d <= pr.tier2_max_km) {
      tariff = pr.tier1_base_fee + pr.tier2_per_km * (d - pr.tier1_max_km);
    } else {
      tariff =
        pr.tier1_base_fee +
        pr.tier2_per_km * (pr.tier2_max_km - pr.tier1_max_km) +
        pr.tier3_per_km * (d - pr.tier2_max_km);
    }
  }

  // Solo Trip Delivery Cost
  const cost =
    pr.dispatch_cost +
    pr.vehicle_rate_per_km * (2 * d) +
    pr.rider_rate_per_min * (pr.base_paid_minutes + pr.paid_minutes_per_km * d) +
    pr.risk_allowance;

  // Spare margin & shortfall
  const spareMargin = Math.max(0, bMargin - pr.shop_reserve);
  const shortfall = Math.max(0, pr.shop_reserve - bMargin);

  // Protected fee
  const costCheck = cost + pr.delivery_buffer + shortfall;
  const protectedFee = Math.max(tariff, costCheck);

  // Margin allowance
  let marginFunding = pr.discount_share * spareMargin;
  if (pr.max_shared_discount != null && pr.max_shared_discount > 0) {
    marginFunding = Math.min(marginFunding, pr.max_shared_discount);
  }
  const discount = pgRound(Math.min(marginFunding, protectedFee), 2);

  // Rounded customer fee (always clamped to a positive minimum fee, never free)
  const netShare = pr.net_share > 0 ? pr.net_share : 1;
  const rawFee = Math.max(0, (protectedFee - discount) / netShare);
  let custFee =
    pr.rounding > 0 ? Math.ceil(rawFee / pr.rounding - 1e-12) * pr.rounding : rawFee;
  custFee = Math.max(custFee, minPaidFee);

  const ceiling = pr.customer_fee_ceiling ?? pr.max_fee;
  if (ceiling != null && ceiling > 0 && custFee > ceiling) {
    return {
      distanceMetres: metres,
      distanceKm,
      straightLineKm,
      deliverable: false,
      fee: 0,
      estimatedMinutes,
      rideMinutes: rideMins,
      packDiscount,
      refusalReason: "This location is outside our standard delivery range.",
      maxDeliveryRadiusKm: maxRadiusKm,
    };
  }

  return {
    distanceMetres: metres,
    distanceKm,
    straightLineKm,
    deliverable: true,
    fee: pgRound(custFee, 2),
    estimatedMinutes,
    rideMinutes: rideMins,
    packDiscount,
    refusalReason: null,
    maxDeliveryRadiusKm: maxRadiusKm,
  };
}

export interface CatalogAisle {
  id: string;
  label: string;
  name: string;
  art: string;
  cover?: string | null;
  coverAlt?: string | null;
  slotName?: string | null;
  badge?: string | null;
  blurb?: string | null;
  position: number;
}

export interface CatalogProduct {
  id: string;
  aisle: string;
  name: string;
  size: string;
  price: number;
  stock: string;
  out: boolean;
  shot?: string | null;
  badge?: string | null;
  abv?: string | null;
  blurb?: string | null;
  family?: string | null;
  sizeNote?: string | null;
  stockCount: number | null;
  compareAt: number | null;
  low: string | null;
  position: number;
}

export interface PairWeightEdge {
  product_id: string;
  with_id: string;
  weight: number;
  co_orders: number;
  accepts: number;
}

export interface PublicPricingConfig {
  shop_lat: number;
  shop_lng: number;
  shop_address: string;
  road_factor: number;
  free_metres: number;
  base_fee: number;
  per_km: number;
  min_fee: number;
  max_fee: number | null;
  radius_metres: number;
  rounding: number;
  ride_metres_per_min: number;
  default_prep_minutes: number;
  busy_minutes: number;
  opens_at: string | null;
  closes_at: string | null;
  orders_until: string | null;
  paused_until: string | null;
  delivery_enabled: boolean;
  collection_enabled: boolean;
  packs_enabled: boolean;
  free_delivery_over: number | null;
  shop_reserve: number;
  delivery_buffer: number;
  discount_share: number;
  max_shared_discount: number;
  dispatch_cost: number;
  vehicle_rate_per_km: number;
  rider_rate_per_min: number;
  risk_allowance: number;
  base_paid_minutes: number;
  paid_minutes_per_km: number;
  net_share: number;
  customer_fee_ceiling: number | null;
  default_product_margin_rate: number;
  tier1_max_km: number;
  tier2_max_km: number;
  tier1_base_fee: number;
  tier2_per_km: number;
  tier3_per_km: number;
  pricing_version: number;
  pricing_mode: "piecewise" | "linear" | "decay";
  base_metres: number;
  decay_rate: number;
  decay_floor: number;
}

export interface CatalogSnapshot {
  aisles: CatalogAisle[];
  products: CatalogProduct[];
  pairWeights: PairWeightEdge[];
  globalWeights: Record<string, number> | null;
  popularCounts: Record<string, number>;
  shopStatus: {
    open: boolean;
    label: string;
    shopAddress: string;
  };
  updatedAt: string;
  liveFromSupabase: boolean;
}

export function money(amount: number): string {
  return `$${Number(amount || 0).toFixed(2)}`;
}

export function moneyShort(amount: number): string {
  const n = Number(amount || 0);
  return Number.isInteger(n) ? `$${n}` : money(n);
}

const WEBP_SHOTS = new Set([
  "4th-street-sweet-red",
  "absolut",
  "amarula-cream",
  "bombay-sapphire",
  "carex-ultimate-pleasure",
  "chivas-regal-12",
  "four-cousins-sweet-red",
  "gilbeys-london-dry",
  "hendricks",
  "inverroche-classic",
  "jagermeister",
  "jameson",
  "johnnie-walker-black",
  "johnnie-walker-red",
  "moet-chandon-imperial",
  "nederburg-baronne",
  "strettons-triple-berry",
  "tanqueray-no-ten",
  "whitley-neill-raspberry",
]);

const JPG_SHOTS = new Set([
  "amarula-cream",
  "gordons-premium-pink",
  "johnnie-walker-red",
  "tanqueray-london-dry",
]);

export function resolveShotSrc(shot: string | null | undefined): string | null {
  if (!shot) return null;
  const trimmed = shot.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  if (WEBP_SHOTS.has(trimmed)) return `/shots/${trimmed}.webp`;
  if (JPG_SHOTS.has(trimmed)) return `/shots/${trimmed}.jpg`;
  return null;
}

const WEBP_AISLES = new Set(["whisky", "gin", "wine", "coolers", "mixers"]);
const PNG_AISLES = new Set([
  "basket",
  "coolers",
  "delivery",
  "favourites",
  "games",
  "gin",
  "mixers",
  "offers",
  "orders",
  "shop",
  "whisky",
  "wine",
]);

export function resolveAisleArtSrc(art: string | null | undefined): string {
  if (art && WEBP_AISLES.has(art)) return `/aisles/${art}.webp`;
  if (art && PNG_AISLES.has(art)) return `/aisles/${art}.png`;
  return "/aisles/shop.png";
}

const BANNERS = new Set([
  "brandy",
  "cognac",
  "gin",
  "premium-gin",
  "premium-whisky",
  "rum",
  "tequila",
  "vodka",
  "whisky",
]);

export function resolveBannerSrc(cover: string | null | undefined): string | null {
  if (cover && BANNERS.has(cover)) return `/banners/${cover}.jpg`;
  return null;
}

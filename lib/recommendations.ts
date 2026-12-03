import type { CatalogProduct, PairWeightEdge } from "./catalog-types";

export type RecommendationFeature =
  | "coPurchase"
  | "complement"
  | "personalTaste"
  | "popularity"
  | "priceHarmony"
  | "conversion";

export type RecommendationWeights = Record<RecommendationFeature, number>;

export interface ItemInteractionStats {
  views: number;
  cartAdds: number;
  orders: number;
  impressions: number;
  accepts: number;
  saved?: boolean;
  aisle?: string;
  price?: number;
  lastAt: number;
}

export interface RecommendationModelState {
  version: 1;
  weights: RecommendationWeights;
  pairScores: Record<string, Record<string, number>>;
  aisleScores: Record<string, number>;
  itemStats: Record<string, ItemInteractionStats>;
  typicalPrice: number;
  weightUpdates: number;
  totalInteractions: number;
  updatedAt: number;
}

export const DEFAULT_RECOMMENDATION_WEIGHTS: RecommendationWeights = {
  coPurchase: 0.28,
  complement: 0.24,
  personalTaste: 0.18,
  popularity: 0.12,
  priceHarmony: 0.08,
  conversion: 0.1,
};

const STORAGE_KEY = "lux.web.recModel.v1";
const MIN_WEIGHT = 0.05;
const MAX_WEIGHT = 0.48;

const FEATURE_KEYS: RecommendationFeature[] = [
  "coPurchase",
  "complement",
  "personalTaste",
  "popularity",
  "priceHarmony",
  "conversion",
];

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function normalizeRecommendationWeights(
  raw: Partial<Record<string, number>> | null | undefined
): RecommendationWeights {
  const next: RecommendationWeights = { ...DEFAULT_RECOMMENDATION_WEIGHTS };
  for (const k of FEATURE_KEYS) {
    const v = raw?.[k];
    if (typeof v === "number" && Number.isFinite(v) && v > 0) {
      next[k] = clamp(v, MIN_WEIGHT, MAX_WEIGHT);
    }
  }
  const sum = FEATURE_KEYS.reduce((acc, k) => acc + next[k], 0);
  if (sum <= 0) return { ...DEFAULT_RECOMMENDATION_WEIGHTS };
  for (const k of FEATURE_KEYS) {
    next[k] = Number((next[k] / sum).toFixed(4));
  }
  return next;
}

export function createInitialRecommendationState(
  globalWeights?: Record<string, number> | null,
  pairEdges?: PairWeightEdge[]
): RecommendationModelState {
  const pairScores: Record<string, Record<string, number>> = {};
  for (const edge of pairEdges ?? []) {
    if (!edge.product_id || !edge.with_id || edge.product_id === edge.with_id) continue;
    const w = Number(edge.weight) || 0;
    if (w <= 0) continue;
    pairScores[edge.product_id] = pairScores[edge.product_id] ?? {};
    pairScores[edge.with_id] = pairScores[edge.with_id] ?? {};
    pairScores[edge.product_id]![edge.with_id] = Math.max(
      pairScores[edge.product_id]![edge.with_id] ?? 0,
      w
    );
    pairScores[edge.with_id]![edge.product_id] = Math.max(
      pairScores[edge.with_id]![edge.product_id] ?? 0,
      w
    );
  }

  return {
    version: 1,
    weights: normalizeRecommendationWeights(globalWeights),
    pairScores,
    aisleScores: {},
    itemStats: {},
    typicalPrice: 18,
    weightUpdates: 0,
    totalInteractions: 0,
    updatedAt: Date.now(),
  };
}

export function loadWebRecommendationState(
  globalWeights?: Record<string, number> | null,
  pairEdges?: PairWeightEdge[]
): RecommendationModelState {
  const base = createInitialRecommendationState(globalWeights, pairEdges);
  if (typeof window === "undefined") return base;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<RecommendationModelState>;
    if (!parsed || parsed.version !== 1) return base;

    const mergedPairs: Record<string, Record<string, number>> = { ...base.pairScores };
    for (const [a, row] of Object.entries(parsed.pairScores ?? {})) {
      mergedPairs[a] = { ...(mergedPairs[a] ?? {}) };
      for (const [b, val] of Object.entries(row ?? {})) {
        mergedPairs[a]![b] = Math.max(mergedPairs[a]![b] ?? 0, Number(val) || 0);
      }
    }

    const serverWeights = normalizeRecommendationWeights(globalWeights);
    const localWeights = normalizeRecommendationWeights(parsed.weights);
    const localRatio = (parsed.weightUpdates ?? 0) > 5 ? 0.72 : 0.45;
    const blended: Partial<RecommendationWeights> = {};
    for (const k of FEATURE_KEYS) {
      blended[k] = localWeights[k] * localRatio + serverWeights[k] * (1 - localRatio);
    }

    return {
      version: 1,
      weights: normalizeRecommendationWeights(blended),
      pairScores: mergedPairs,
      aisleScores: { ...(parsed.aisleScores ?? {}) },
      itemStats: { ...(parsed.itemStats ?? {}) },
      typicalPrice:
        typeof parsed.typicalPrice === "number" && parsed.typicalPrice > 0
          ? parsed.typicalPrice
          : 18,
      weightUpdates: parsed.weightUpdates ?? 0,
      totalInteractions: parsed.totalInteractions ?? 0,
      updatedAt: Date.now(),
    };
  } catch {
    return base;
  }
}

export function recordWebSignal(
  kind: "view" | "save" | "unsave" | "cart_add" | "pairing_accept",
  product: Pick<CatalogProduct, "id" | "aisle" | "price">,
  anchorIds: string[] = [],
  globalWeights?: Record<string, number> | null,
  pairEdges?: PairWeightEdge[]
): RecommendationModelState {
  const state = loadWebRecommendationState(globalWeights, pairEdges);
  const existing = state.itemStats[product.id] ?? {
    views: 0,
    cartAdds: 0,
    orders: 0,
    impressions: 0,
    accepts: 0,
    lastAt: Date.now(),
  };

  if (kind === "view") {
    existing.views += 1;
    state.aisleScores[product.aisle] = Number(
      ((state.aisleScores[product.aisle] ?? 0) + 0.25).toFixed(3)
    );
  } else if (kind === "save" || kind === "unsave") {
    existing.saved = kind === "save";
    const delta = kind === "save" ? 1.0 : -0.5;
    state.aisleScores[product.aisle] = Math.max(
      0,
      Number(((state.aisleScores[product.aisle] ?? 0) + delta).toFixed(3))
    );
  } else if (kind === "cart_add" || kind === "pairing_accept") {
    existing.cartAdds += 1;
    if (kind === "pairing_accept") existing.accepts += 1;
    state.aisleScores[product.aisle] = Number(
      ((state.aisleScores[product.aisle] ?? 0) + (kind === "pairing_accept" ? 0.9 : 0.65)).toFixed(3)
    );
    if (product.price > 0) {
      state.typicalPrice = Number((state.typicalPrice * 0.88 + product.price * 0.12).toFixed(2));
    }
    const pairDelta = kind === "pairing_accept" ? 1.35 : 0.65;
    for (const anchorId of anchorIds) {
      if (!anchorId || anchorId === product.id) continue;
      state.pairScores[anchorId] = state.pairScores[anchorId] ?? {};
      state.pairScores[product.id] = state.pairScores[product.id] ?? {};
      state.pairScores[anchorId]![product.id] = Math.min(
        25,
        (state.pairScores[anchorId]![product.id] ?? 0) + pairDelta
      );
      state.pairScores[product.id]![anchorId] = Math.min(
        25,
        (state.pairScores[product.id]![anchorId] ?? 0) + pairDelta
      );
    }
    state.weightUpdates += 1;
  }

  existing.aisle = product.aisle;
  existing.price = product.price;
  existing.lastAt = Date.now();
  state.itemStats[product.id] = existing;
  state.totalInteractions += 1;
  state.updatedAt = Date.now();

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }
  return state;
}

export type DrinkRole =
  | "spirit_gin"
  | "spirit_whisky"
  | "spirit_vodka"
  | "spirit_rum"
  | "spirit_tequila"
  | "spirit_brandy"
  | "spirit_liqueur"
  | "wine"
  | "bubbly"
  | "beer"
  | "cider"
  | "mixer_tonic"
  | "mixer_cola"
  | "mixer_ginger"
  | "mixer_soda"
  | "mixer_juice"
  | "mixer_energy"
  | "ice"
  | "water"
  | "snack"
  | "other";

export function classifyDrinkRole(
  item: Pick<CatalogProduct, "name" | "aisle" | "blurb">
): DrinkRole {
  const text = `${item.aisle ?? ""} ${item.name ?? ""} ${item.blurb ?? ""}`.toLowerCase();

  if (/\b(ice\b|ice cubes|crushed ice|bag of ice)/.test(text)) return "ice";
  if (
    /\b(still water|sparkling water|mineral water|spring water|bonaqa|aquavita|water\b)/.test(text) &&
    !/tonic|soda/.test(text)
  )
    return "water";
  if (/\b(tonic|indian tonic|pink tonic|dry lemon|bitter lemon)/.test(text)) return "mixer_tonic";
  if (/\b(coca-cola|coke|cola|pepsi)/.test(text)) return "mixer_cola";
  if (/\b(ginger ale|ginger beer|stoney)/.test(text)) return "mixer_ginger";
  if (/\b(red bull|monster|dragon|switch|play energy|score energy|energy drink)/.test(text))
    return "mixer_energy";
  if (
    /\b(cranberry|orange juice|pineapple|mango|apple juice|grapefruit|passion|cordial|lime cordial|tomato juice|juice)/.test(
      text
    )
  )
    return "mixer_juice";
  if (/\b(soda water|club soda|lemonade|sprite|7up|fanta|schweppes|mixer|chasers?|soft drink)/.test(text))
    return "mixer_soda";
  if (/\b(biltong|droewors|nuts|cashews|peanuts|crisps|chips|lays|simba|pringles|olives|chocolate|snack)/.test(text))
    return "snack";

  if (/\b(gin\b|tanqueray|hendrick|beefeater|bombay|gordon|inverroche|musgrave|whitley)/.test(text))
    return "spirit_gin";
  if (
    /\b(whisky|whiskey|scotch|bourbon|single malt|jameson|johnnie walker|chivas|glenfiddich|glenlivet|jack daniel|ballantine|grants|monkey shoulder|makers mark|jim beam)/.test(
      text
    )
  )
    return "spirit_whisky";
  if (/\b(cognac|brandy|hennessy|remy martin|courvoisier|klipdrift|richelieu|viceroy|kwv|fish eagle)/.test(text))
    return "spirit_brandy";
  if (/\b(vodka|smirnoff|absolut|ciroc|grey goose|belvedere|skyy|ketel one|cruz|stoli)/.test(text))
    return "spirit_vodka";
  if (/\b(rum\b|bacardi|captain morgan|malibu|havana club|red heart|kraken|spiced gold)/.test(text))
    return "spirit_rum";
  if (/\b(tequila|mezcal|patron|olmeca|jose cuervo|don julio|espolon|clase azul)/.test(text))
    return "spirit_tequila";
  if (
    /\b(liqueur|amarula|baileys|jagermeister|jägermeister|kahlua|cointreau|disaronno|aperol|campari|sambuca|pimms|southern comfort)/.test(
      text
    )
  )
    return "spirit_liqueur";

  if (
    /\b(champagne|prosecco|mcc|cap classique|cava|sparkling|moet|moët|veuve|dom perignon|pongracz|krone|jc le roux|belair|bubbly)/.test(
      text
    )
  )
    return "bubbly";
  if (
    /\b(wine|cabernet|merlot|shiraz|syrah|pinotage|sauvignon|chardonnay|chenin|rose|rosé|pinot noir|malbec|blend|nederburg|four cousins|robertson|spier|fat bastard)/.test(
      text
    )
  )
    return "wine";
  if (/\b(cider|savanna|hunters|hunter's|brutal fruit|strongbow|rekorderlig|flying fish)/.test(text))
    return "cider";
  if (
    /\b(beer|lager|pilsner|ale|stout|ipa|zambezi|castle|black label|heineken|corona|stella|windhoek|amstel|budweiser|guinness|miller|peroni|draught|quart|six pack|6-pack|6 pack)/.test(
      text
    )
  )
    return "beer";

  const aisle = (item.aisle ?? "").toLowerCase();
  if (aisle.includes("mixer") || aisle.includes("soft") || aisle.includes("chaser")) return "mixer_soda";
  if (aisle.includes("snack") || aisle.includes("extra")) return "snack";
  if (aisle.includes("wine")) return "wine";
  if (aisle.includes("bubbl") || aisle.includes("champagne") || aisle.includes("sparkling")) return "bubbly";
  if (aisle.includes("beer")) return "beer";
  if (aisle.includes("cider") || aisle.includes("cooler")) return "cider";
  if (aisle.includes("whisk")) return "spirit_whisky";
  if (aisle.includes("gin")) return "spirit_gin";
  if (aisle.includes("vodka")) return "spirit_vodka";
  if (aisle.includes("rum")) return "spirit_rum";
  if (aisle.includes("tequila")) return "spirit_tequila";
  if (aisle.includes("brandy") || aisle.includes("cognac")) return "spirit_brandy";
  if (aisle.includes("liqueur") || aisle.includes("shooter")) return "spirit_liqueur";
  return "other";
}

const PAIRING_MATRIX: Record<DrinkRole, Partial<Record<DrinkRole, number>>> = {
  spirit_gin: { mixer_tonic: 1.0, ice: 0.92, mixer_soda: 0.82, mixer_juice: 0.68, water: 0.62, snack: 0.65, bubbly: 0.55, cider: 0.45 },
  spirit_whisky: { mixer_ginger: 0.96, mixer_cola: 0.94, mixer_soda: 0.88, ice: 0.95, water: 0.85, snack: 0.76, beer: 0.62, spirit_liqueur: 0.52 },
  spirit_brandy: { mixer_cola: 0.98, mixer_ginger: 0.88, ice: 0.94, mixer_soda: 0.78, snack: 0.74, beer: 0.6, water: 0.65 },
  spirit_vodka: { mixer_energy: 0.96, mixer_juice: 0.94, mixer_soda: 0.9, mixer_tonic: 0.78, ice: 0.92, cider: 0.58, snack: 0.68, water: 0.65 },
  spirit_rum: { mixer_cola: 0.98, mixer_ginger: 0.9, mixer_juice: 0.88, mixer_soda: 0.82, ice: 0.92, snack: 0.68 },
  spirit_tequila: { mixer_soda: 0.92, mixer_juice: 0.9, mixer_energy: 0.82, ice: 0.88, beer: 0.78, cider: 0.72, snack: 0.8, water: 0.7 },
  spirit_liqueur: { ice: 0.9, mixer_energy: 0.86, mixer_cola: 0.76, mixer_soda: 0.74, bubbly: 0.78, beer: 0.7, snack: 0.72 },
  wine: { water: 0.88, snack: 0.92, ice: 0.65, bubbly: 0.68, spirit_liqueur: 0.52 },
  bubbly: { ice: 0.88, snack: 0.9, water: 0.82, mixer_juice: 0.76, spirit_liqueur: 0.72 },
  beer: { snack: 0.95, ice: 0.9, spirit_tequila: 0.76, spirit_whisky: 0.72, spirit_brandy: 0.7, spirit_liqueur: 0.74, cider: 0.68, water: 0.6 },
  cider: { ice: 0.92, snack: 0.88, spirit_gin: 0.68, spirit_vodka: 0.68, spirit_tequila: 0.72, beer: 0.68, water: 0.62 },
  mixer_tonic: { spirit_gin: 1.0, spirit_vodka: 0.8, ice: 0.88, snack: 0.6 },
  mixer_cola: { spirit_brandy: 0.96, spirit_rum: 0.96, spirit_whisky: 0.94, ice: 0.88, snack: 0.65 },
  mixer_ginger: { spirit_whisky: 0.96, spirit_brandy: 0.88, spirit_rum: 0.88, ice: 0.86 },
  mixer_soda: { spirit_vodka: 0.9, spirit_whisky: 0.86, spirit_gin: 0.84, spirit_tequila: 0.88, ice: 0.86 },
  mixer_juice: { spirit_vodka: 0.94, spirit_rum: 0.88, spirit_gin: 0.78, bubbly: 0.78, ice: 0.85 },
  mixer_energy: { spirit_vodka: 0.95, spirit_liqueur: 0.92, spirit_tequila: 0.82, ice: 0.85 },
  ice: { spirit_whisky: 0.88, spirit_gin: 0.88, spirit_vodka: 0.88, spirit_rum: 0.88, spirit_brandy: 0.88, beer: 0.82, cider: 0.84, mixer_tonic: 0.82, mixer_cola: 0.82 },
  water: { wine: 0.86, spirit_whisky: 0.84, bubbly: 0.82, snack: 0.75 },
  snack: { beer: 0.92, wine: 0.88, cider: 0.85, spirit_whisky: 0.8, bubbly: 0.82 },
  other: { ice: 0.75, snack: 0.75, mixer_soda: 0.72, water: 0.65 },
};

function isChaserOrExtraRole(role: DrinkRole): boolean {
  return (
    role === "mixer_tonic" ||
    role === "mixer_cola" ||
    role === "mixer_ginger" ||
    role === "mixer_soda" ||
    role === "mixer_juice" ||
    role === "mixer_energy" ||
    role === "ice" ||
    role === "water" ||
    role === "snack"
  );
}

export function computeComplementFeature(
  anchors: CatalogProduct[],
  candidate: CatalogProduct
): number {
  if (!anchors.length) return 0.5;
  const candRole = classifyDrinkRole(candidate);
  let best = 0;
  let sum = 0;
  const anchorRoles = anchors.map(classifyDrinkRole);
  const basketAlreadyHasChaser = anchorRoles.some(isChaserOrExtraRole);

  for (let i = 0; i < anchors.length; i++) {
    const anchor = anchors[i]!;
    const aRole = anchorRoles[i]!;
    const direct =
      PAIRING_MATRIX[aRole]?.[candRole] ?? PAIRING_MATRIX[candRole]?.[aRole] ?? 0;
    let score = direct;
    if (score === 0) {
      if (anchor.aisle !== candidate.aisle) {
        score = isChaserOrExtraRole(candRole) ? 0.58 : 0.34;
      } else {
        score = 0.28;
      }
    }
    if (!basketAlreadyHasChaser && !isChaserOrExtraRole(aRole) && isChaserOrExtraRole(candRole)) {
      score = Math.min(1, score + 0.12);
    }
    if (score > best) best = score;
    sum += score;
  }
  return clamp(best * 0.7 + (sum / anchors.length) * 0.3, 0, 1);
}

export interface ScoringContext {
  anchors?: CatalogProduct[];
  serverRankIds?: string[];
  popularCounts?: Record<string, number>;
  savedIds?: string[];
  mode?: "pairing" | "personalized";
}

export function scoreCandidateBottle(
  candidate: CatalogProduct,
  state: RecommendationModelState,
  ctx: ScoringContext
): number {
  const anchors = ctx.anchors ?? [];
  const serverIds = ctx.serverRankIds ?? [];
  const stats = state.itemStats[candidate.id];

  let pairLift = 0;
  if (anchors.length > 0) {
    let maxPair = 0;
    let avgPair = 0;
    for (const a of anchors) {
      const p =
        state.pairScores[a.id]?.[candidate.id] ??
        state.pairScores[candidate.id]?.[a.id] ??
        0;
      const n = 1 - Math.exp(-p / 2.5);
      if (n > maxPair) maxPair = n;
      avgPair += n;
    }
    pairLift = maxPair * 0.75 + (avgPair / anchors.length) * 0.25;
  }
  const serverIdx = serverIds.indexOf(candidate.id);
  const serverBoost = serverIdx >= 0 ? Math.max(0.35, 1 - serverIdx * 0.11) : 0;
  const coPurchase = clamp(
    Math.max(pairLift, serverBoost * 0.85 + pairLift * 0.35),
    0,
    1
  );

  const complement =
    anchors.length > 0
      ? computeComplementFeature(anchors, candidate)
      : isChaserOrExtraRole(classifyDrinkRole(candidate))
      ? 0.42
      : 0.65;

  const maxAisle = Math.max(1, ...Object.values(state.aisleScores));
  const aisleAffinity = clamp(
    (state.aisleScores[candidate.aisle] ?? 0) / maxAisle,
    0,
    1
  );
  const itemEngagement = stats
    ? 1 -
      Math.exp(
        -(
          stats.orders * 1.4 +
          stats.cartAdds * 0.65 +
          stats.views * 0.18 +
          (stats.saved ? 1.2 : 0)
        ) / 3
      )
    : 0;
  const isSaved = (ctx.savedIds ?? []).includes(candidate.id) || !!stats?.saved;
  const personalTaste = clamp(
    aisleAffinity * 0.48 + itemEngagement * 0.37 + (isSaved ? 0.25 : 0),
    0,
    1
  );

  const popCount = ctx.popularCounts?.[candidate.id] ?? 0;
  const popularity = clamp(
    popCount > 0 ? 1 - Math.exp(-popCount / 8) : serverIdx >= 0 ? 0.55 : 0.25,
    0,
    1
  );

  let priceHarmony = 0.6;
  const price = Number(candidate.price) || 0;
  if (price > 0) {
    if (anchors.length > 0 && ctx.mode !== "personalized") {
      const maxAnchorPrice = Math.max(
        ...anchors.map((a) => Number(a.price) || 0),
        1
      );
      const ratio = price / maxAnchorPrice;
      const candRole = classifyDrinkRole(candidate);
      if (isChaserOrExtraRole(candRole)) {
        priceHarmony = ratio <= 0.45 ? 0.92 : ratio <= 0.75 ? 0.68 : 0.35;
      } else {
        const dist = Math.abs(Math.log(Math.max(ratio, 0.1)));
        priceHarmony = clamp(Math.exp(-dist * 1.1), 0.2, 0.95);
      }
    } else {
      const target = state.typicalPrice > 0 ? state.typicalPrice : 18;
      const dist = Math.abs(Math.log(Math.max(price / target, 0.1)));
      priceHarmony = clamp(Math.exp(-dist * 0.9), 0.25, 0.95);
    }
  }

  const impressions = stats?.impressions ?? 0;
  const accepts = (stats?.accepts ?? 0) + (stats?.orders ?? 0) * 0.5;
  const empiricalRate = (accepts + 1.6) / (impressions + 5.0);
  const explorationBonus = 0.14 / Math.sqrt(1 + impressions);
  const conversion = clamp(empiricalRate + explorationBonus, 0.08, 1);

  const w = state.weights;
  return (
    w.coPurchase * coPurchase +
    w.complement * complement +
    w.personalTaste * personalTaste +
    w.popularity * popularity +
    w.priceHarmony * priceHarmony +
    w.conversion * conversion
  );
}

export function rankPairingsForBottle(
  anchor: CatalogProduct,
  catalogue: CatalogProduct[],
  state: RecommendationModelState,
  opts: {
    limit?: number;
    serverRankIds?: string[];
    popularCounts?: Record<string, number>;
    savedIds?: string[];
  } = {}
): CatalogProduct[] {
  const limit = opts.limit ?? 6;
  const anchorName = anchor.name.toLowerCase();

  const candidates = catalogue.filter(
    (item) =>
      !item.out &&
      item.id !== anchor.id &&
      item.name.toLowerCase() !== anchorName
  );
  if (!candidates.length) return [];

  const ctx: ScoringContext = {
    anchors: [anchor],
    serverRankIds: opts.serverRankIds,
    popularCounts: opts.popularCounts,
    savedIds: opts.savedIds,
    mode: "pairing",
  };

  const scored = candidates
    .map((item) => ({
      item,
      role: classifyDrinkRole(item),
      score: scoreCandidateBottle(item, state, ctx),
    }))
    .sort((a, b) => b.score - a.score);

  const picked: CatalogProduct[] = [];
  const roleCounts = new Map<DrinkRole, number>();
  const deferred: CatalogProduct[] = [];

  for (const entry of scored) {
    if (picked.length >= limit) break;
    const count = roleCounts.get(entry.role) ?? 0;
    const maxForRole = entry.role === "other" ? 3 : 2;
    if (count < maxForRole) {
      picked.push(entry.item);
      roleCounts.set(entry.role, count + 1);
    } else {
      deferred.push(entry.item);
    }
  }
  for (const item of deferred) {
    if (picked.length >= limit) break;
    picked.push(item);
  }
  return picked;
}

export function rankRecommendedDrinks(
  catalogue: CatalogProduct[],
  state: RecommendationModelState,
  opts: {
    limit?: number;
    anchors?: CatalogProduct[];
    popularCounts?: Record<string, number>;
    savedIds?: string[];
    excludeIds?: string[];
    excludeName?: string;
  } = {}
): CatalogProduct[] {
  const limit = opts.limit ?? 8;
  const exclude = new Set(opts.excludeIds ?? []);
  const exName = opts.excludeName?.toLowerCase();

  let anchors = opts.anchors ?? [];
  if (!anchors.length) {
    const byId = new Map(catalogue.map((c) => [c.id, c]));
    anchors = Object.entries(state.itemStats)
      .filter(([, st]) => st.cartAdds > 0 || st.views > 0 || st.saved)
      .sort(
        (a, b) =>
          b[1].cartAdds * 2 +
          b[1].views * 0.4 +
          (b[1].saved ? 2 : 0) -
          (a[1].cartAdds * 2 + a[1].views * 0.4 + (a[1].saved ? 2 : 0))
      )
      .slice(0, 4)
      .map(([id]) => byId.get(id))
      .filter((x): x is CatalogProduct => !!x);
  }

  const candidates = catalogue.filter(
    (item) =>
      !item.out &&
      !exclude.has(item.id) &&
      (!exName || item.name.toLowerCase() !== exName)
  );
  if (!candidates.length) return [];

  const ctx: ScoringContext = {
    anchors,
    popularCounts: opts.popularCounts,
    savedIds: opts.savedIds,
    mode: "personalized",
  };

  const scored = candidates
    .map((item) => ({
      item,
      aisle: item.aisle,
      score: scoreCandidateBottle(item, state, ctx),
    }))
    .sort((a, b) => b.score - a.score);

  const picked: CatalogProduct[] = [];
  const seenNames = new Set<string>();
  const aisleCounts = new Map<string, number>();
  const deferred: CatalogProduct[] = [];

  for (const s of scored) {
    if (picked.length >= limit) break;
    const key = s.item.name.toLowerCase();
    if (seenNames.has(key)) continue;
    const count = aisleCounts.get(s.aisle) ?? 0;
    if (count < 3) {
      picked.push(s.item);
      seenNames.add(key);
      aisleCounts.set(s.aisle, count + 1);
    } else {
      deferred.push(s.item);
    }
  }
  for (const item of deferred) {
    if (picked.length >= limit) break;
    const key = item.name.toLowerCase();
    if (seenNames.has(key)) continue;
    picked.push(item);
    seenNames.add(key);
  }
  return picked;
}

/**
 * Computes the BottleScreen "FOR YOU · XX% MATCH" badge score using co-occurrence
 * pair density, popularity velocity, and personal aisle/save signals.
 */
export function computeBottleMatch(
  bottle: CatalogProduct,
  state: RecommendationModelState,
  popularCounts: Record<string, number>,
  savedIds: string[]
): { isMatch: boolean; score: number } | null {
  const weekOrders = popularCounts[bottle.id] ?? 0;
  const pairNeighbors = Object.keys(state.pairScores[bottle.id] ?? {}).length;
  const isSaved = savedIds.includes(bottle.id);
  const aisleViews = state.aisleScores[bottle.aisle] ?? 0;

  if (isSaved || weekOrders >= 3 || pairNeighbors >= 2 || aisleViews >= 1.2 || bottle.compareAt != null) {
    const raw =
      90 +
      Math.min(4, weekOrders) +
      Math.min(3, pairNeighbors) +
      (isSaved ? 2 : 0) +
      (aisleViews >= 1.5 ? 1 : 0);
    return {
      isMatch: true,
      score: clamp(Math.round(raw), 91, 99),
    };
  }
  return null;
}

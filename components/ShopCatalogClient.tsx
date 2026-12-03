"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import {
  type CatalogAisle,
  type CatalogProduct,
  type CatalogSnapshot,
  resolveAisleArtSrc,
  resolveBannerSrc,
} from "@/lib/catalog-types";
import {
  computeUnderCap,
  indexCatalogue,
  matchAisles,
  searchProducts,
} from "@/lib/search";
import {
  loadWebRecommendationState,
  rankRecommendedDrinks,
} from "@/lib/recommendations";
import { useShopBag } from "./ShopBagProvider";
import { CatalogBottleCard } from "./CatalogBottleCard";
import {
  ArrowsClockwise,
  Calculator,
  CaretRight,
  Heart,
  MagnifyingGlass,
  Sparkle,
  X,
} from "./Icons";

const PAGE_SIZE = 24;

type SortMode = "popular" | "price-asc" | "price-desc" | "name-asc";
type SizeFilter = "all" | "750ml" | "1l" | "small" | "packs";

interface ShopCatalogClientProps {
  initialSnapshot: CatalogSnapshot;
  initialAisle?: string;
  initialQuery?: string;
}

function matchesSizeBucket(size: string, bucket: SizeFilter): boolean {
  if (bucket === "all") return true;
  const s = (size || "").toLowerCase();
  if (bucket === "packs") {
    return /\bx\b|pack|case|6\s*x|4\s*x|12\s*x|24\s*x/.test(s);
  }
  if (bucket === "750ml") {
    return /750\s*ml|700\s*ml/.test(s) && !/\bx\b/.test(s);
  }
  if (bucket === "1l") {
    return /\b(1\s*l|1\.5\s*l|1\.75\s*l|2\s*l|3\s*l|5\s*l|1000\s*ml)\b/.test(s) && !/\bx\b/.test(s);
  }
  if (bucket === "small") {
    return /\b(50|100|200|250|275|300|330|350|375|440|500)\s*ml\b/.test(s) && !/\bx\b/.test(s);
  }
  return true;
}

export function ShopCatalogClient({
  initialSnapshot,
  initialAisle = "all",
  initialQuery = "",
}: ShopCatalogClientProps) {
  const [snapshot, setSnapshot] = useState<CatalogSnapshot>(initialSnapshot);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedAisle, setSelectedAisle] = useState<string>(initialAisle || "all");
  const [query, setQuery] = useState<string>(initialQuery);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [underMedian, setUnderMedian] = useState<boolean>(false);
  const [offersOnly, setOffersOnly] = useState<boolean>(false);
  const [savedOnly, setSavedOnly] = useState<boolean>(false);
  const [sizeFilter, setSizeFilter] = useState<SizeFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("popular");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const { savedIds, subtotal } = useShopBag();
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const aisles = snapshot.aisles;
  const products = snapshot.products;

  const aisleMap = useMemo(() => {
    const m = new Map<string, CatalogAisle>();
    for (const a of aisles) m.set(a.id, a);
    return m;
  }, [aisles]);

  const aisleById = useCallback(
    (id: string) => aisleMap.get(id),
    [aisleMap]
  );

  // Per-aisle total and in-stock counts
  const aisleCounts = useMemo(() => {
    const counts: Record<string, { total: number; inStock: number }> = {};
    let allTotal = 0;
    let allInStock = 0;
    for (const p of products) {
      allTotal += 1;
      if (!p.out) allInStock += 1;
      const cur = counts[p.aisle] ?? { total: 0, inStock: 0 };
      cur.total += 1;
      if (!p.out) cur.inStock += 1;
      counts[p.aisle] = cur;
    }
    counts.all = { total: allTotal, inStock: allInStock };
    return counts;
  }, [products]);

  const refreshLiveStock = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/catalog", { cache: "no-store" });
      if (res.ok) {
        const fresh = (await res.json()) as CatalogSnapshot;
        setSnapshot(fresh);
      }
    } catch {
      /* keep existing snapshot */
    } finally {
      setRefreshing(false);
    }
  }, []);

  // Products scoped to the selected aisle (before search & filters)
  const aisleScopedProducts = useMemo(() => {
    if (selectedAisle === "all") return products;
    return products.filter((p) => p.aisle === selectedAisle);
  }, [products, selectedAisle]);

  const underCap = useMemo(
    () => computeUnderCap(aisleScopedProducts),
    [aisleScopedProducts]
  );

  const searchIndex = useMemo(
    () => indexCatalogue(aisleScopedProducts, aisleById),
    [aisleScopedProducts, aisleById]
  );

  const suggestedAisles = useMemo(
    () =>
      query.trim()
        ? matchAisles(aisles, query).filter((a) => a.id !== selectedAisle)
        : [],
    [aisles, query, selectedAisle]
  );

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let list = searchProducts(searchIndex, query);

    if (inStockOnly) {
      list = list.filter((p) => !p.out);
    }
    if (underMedian) {
      list = list.filter((p) => p.price <= underCap);
    }
    if (offersOnly) {
      list = list.filter(
        (p) => (p.compareAt != null && p.compareAt > p.price) || !!p.badge
      );
    }
    if (savedOnly) {
      list = list.filter((p) => savedIds.includes(p.id));
    }
    if (sizeFilter !== "all") {
      list = list.filter((p) => matchesSizeBucket(p.size, sizeFilter));
    }

    if (sortMode === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price || a.position - b.position);
    }
    if (sortMode === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price || a.position - b.position);
    }
    if (sortMode === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    // Default 'popular': if not actively typing a search query, surface in-stock popular items first
    if (!query.trim()) {
      return [...list].sort((a, b) => {
        if (a.out !== b.out) return a.out ? 1 : -1;
        const popDiff =
          (snapshot.popularCounts[b.id] ?? 0) -
          (snapshot.popularCounts[a.id] ?? 0);
        if (popDiff !== 0) return popDiff;
        return a.position - b.position;
      });
    }

    return list;
  }, [
    searchIndex,
    query,
    inStockOnly,
    underMedian,
    underCap,
    offersOnly,
    savedOnly,
    savedIds,
    sizeFilter,
    sortMode,
    snapshot.popularCounts,
  ]);

  // Personalized recommendations rail when user has saved/interacted and is on main shelf
  const [personalizedRail, setPersonalizedRail] = useState<CatalogProduct[]>([]);
  useEffect(() => {
    const recState = loadWebRecommendationState(
      snapshot.globalWeights,
      snapshot.pairWeights
    );
    if (recState.totalInteractions > 0 || savedIds.length > 0) {
      const picks = rankRecommendedDrinks(products, recState, {
        limit: 6,
        popularCounts: snapshot.popularCounts,
        savedIds,
      });
      setPersonalizedRail(picks);
    } else {
      setPersonalizedRail([]);
    }
  }, [
    products,
    snapshot.globalWeights,
    snapshot.pairWeights,
    snapshot.popularCounts,
    savedIds,
  ]);

  // Reset pagination when filters/search/aisle change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    selectedAisle,
    query,
    inStockOnly,
    underMedian,
    offersOnly,
    savedOnly,
    sizeFilter,
    sortMode,
  ]);

  // Infinite scroll IntersectionObserver
  const hasMore = visibleCount < filteredProducts.length;
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        if (latest?.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(filteredProducts.length, prev + PAGE_SIZE)
          );
        }
      },
      { rootMargin: "640px 0px" }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [hasMore, filteredProducts.length]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const activeAisleObj =
    selectedAisle !== "all" ? aisleMap.get(selectedAisle) : undefined;
  const activeBannerSrc = resolveBannerSrc(activeAisleObj?.cover);

  const anyFilterActive =
    inStockOnly ||
    underMedian ||
    offersOnly ||
    savedOnly ||
    sizeFilter !== "all" ||
    !!query.trim();

  const clearAllFilters = () => {
    setQuery("");
    setInStockOnly(false);
    setUnderMedian(false);
    setOffersOnly(false);
    setSavedOnly(false);
    setSizeFilter("all");
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-[#141414] pb-28">
      {/* Dark Header Band */}
      <section className="pt-24 sm:pt-28 pb-10 bg-[#101010] text-white border-b border-neutral-900">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b1b1b] border border-neutral-800 text-xs font-medium text-neutral-200 tabular-nums">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      snapshot.shopStatus.open
                        ? "bg-emerald-400"
                        : "bg-amber-400"
                    }`}
                  />
                  <span>{snapshot.shopStatus.label}</span>
                  <span className="text-neutral-600">&bull;</span>
                  <span>
                    {aisleCounts.all?.inStock ?? 0} in stock across{" "}
                    {aisles.length} aisles
                  </span>
                </span>

                <button
                  type="button"
                  onClick={refreshLiveStock}
                  disabled={refreshing}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1b1b1b] hover:bg-neutral-800 border border-neutral-800 text-xs text-neutral-300 hover:text-white transition-colors duration-150"
                >
                  <ArrowsClockwise
                    size={13}
                    className={refreshing ? "animate-spin text-makro-yellow" : "text-makro-yellow"}
                  />
                  <span>{refreshing ? "Checking shelf…" : "Refresh stock"}</span>
                </button>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                {activeAisleObj ? activeAisleObj.name : "The Lux Liquor shelf."}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-neutral-400 max-w-2xl">
                {activeAisleObj?.coverAlt ||
                  "Check live stock and USD shelf prices from work or home, build your bag, and scan to order in the app."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={
                  subtotal > 0
                    ? `/delivery-fee?subtotal=${subtotal.toFixed(2)}`
                    : "/delivery-fee"
                }
                className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#181818] hover:bg-neutral-800 border border-neutral-800 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
              >
                <Calculator size={18} weight="duotone" className="text-makro-yellow" />
                <span>Calculate delivery fee</span>
                <CaretRight
                  size={14}
                  weight="bold"
                  className="text-neutral-400 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="mt-7 relative max-w-2xl">
            <MagnifyingGlass
              size={20}
              weight="duotone"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeAisleObj
                  ? `Search ${activeAisleObj.label.toLowerCase()} by name, size, or style…`
                  : "Search 770+ bottles, mixers, sizes (e.g. Jameson, Schweppes, 750ml)…"
              }
              aria-label="Search bottles"
              className="w-full h-12 sm:h-13 pl-11 pr-11 rounded-2xl bg-[#181818] border border-neutral-700 focus:border-makro-yellow text-white placeholder:text-neutral-500 text-sm sm:text-base focus:outline-none transition-colors duration-150"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Suggested matching aisles when typing across another shelf */}
          {suggestedAisles.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-neutral-400">Jump to aisle:</span>
              {suggestedAisles.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setSelectedAisle(a.id)}
                  className="px-3 py-1 rounded-full bg-makro-yellow/15 text-makro-yellow border border-makro-yellow/30 hover:bg-makro-yellow hover:text-makro-ink font-medium transition-colors duration-150"
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Sticky Aisles + Filters Bar */}
      <div className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-3 space-y-3">
          {/* Horizontal Aisles Rail from Supabase */}
          <div
            role="tablist"
            aria-label="Catalog aisles"
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedAisle === "all"}
              onClick={() => setSelectedAisle("all")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap flex-shrink-0 border transition-colors duration-150 ${
                selectedAisle === "all"
                  ? "bg-[#141414] text-white border-[#141414]"
                  : "bg-neutral-100 hover:bg-neutral-200/80 text-neutral-700 border-transparent"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/aisles/shop.png"
                alt=""
                className="w-5 h-5 object-contain rounded"
              />
              <span>All shelves</span>
              <span
                className={`text-[11px] tabular-nums ${
                  selectedAisle === "all" ? "text-neutral-300" : "text-neutral-400"
                }`}
              >
                {aisleCounts.all?.total ?? products.length}
              </span>
            </button>

            {aisles.map((a) => {
              const count = aisleCounts[a.id]?.total ?? 0;
              if (count === 0) return null;
              const active = selectedAisle === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedAisle(a.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap flex-shrink-0 border transition-colors duration-150 ${
                    active
                      ? "bg-[#141414] text-white border-[#141414]"
                      : "bg-neutral-100 hover:bg-neutral-200/80 text-neutral-700 border-transparent"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveAisleArtSrc(a.art)}
                    alt=""
                    className="w-5 h-5 object-contain rounded"
                  />
                  <span>{a.label}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      active ? "text-neutral-300" : "text-neutral-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filter Chips & Sort Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-neutral-100">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setInStockOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
                  inStockOnly
                    ? "bg-emerald-700 text-white border-emerald-700"
                    : "bg-white hover:bg-neutral-100 text-neutral-700 border-neutral-300"
                }`}
              >
                In stock only
              </button>

              <button
                type="button"
                onClick={() => setUnderMedian((v) => !v)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border tabular-nums transition-colors duration-150 ${
                  underMedian
                    ? "bg-[#141414] text-white border-[#141414]"
                    : "bg-white hover:bg-neutral-100 text-neutral-700 border-neutral-300"
                }`}
              >
                Under ${underCap}
              </button>

              <button
                type="button"
                onClick={() => setOffersOnly((v) => !v)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
                  offersOnly
                    ? "bg-makro-yellow text-makro-ink border-makro-yellow font-semibold"
                    : "bg-white hover:bg-neutral-100 text-neutral-700 border-neutral-300"
                }`}
              >
                Offers &amp; bundles
              </button>

              {savedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSavedOnly((v) => !v)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border tabular-nums transition-colors duration-150 ${
                    savedOnly
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-white hover:bg-neutral-100 text-neutral-700 border-neutral-300"
                  }`}
                >
                  <Heart size={12} weight="fill" className={savedOnly ? "text-white" : "text-red-500"} />
                  <span>Saved ({savedIds.length})</span>
                </button>
              )}

              <select
                aria-label="Filter by bottle size"
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value as SizeFilter)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white hover:bg-neutral-100 text-neutral-700 border border-neutral-300 focus:outline-none focus:border-[#141414]"
              >
                <option value="all">All sizes</option>
                <option value="750ml">750ml bottles</option>
                <option value="1l">1L &amp; larger</option>
                <option value="small">200ml – 500ml</option>
                <option value="packs">Packs &amp; multi-packs</option>
              </select>

              {anyFilterActive && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-2.5 py-1.5 text-xs font-medium text-neutral-500 hover:text-[#141414] underline underline-offset-2"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-neutral-500 tabular-nums hidden sm:inline">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "item" : "items"}
              </span>
              <select
                aria-label="Sort bottles"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-neutral-100 hover:bg-neutral-200 text-[#141414] border border-transparent focus:outline-none"
              >
                <option value="popular">Sort: Popular first</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-8">
        {/* Optional Aisle Cover Banner */}
        {activeBannerSrc && !query.trim() && (
          <div className="mb-8 relative h-36 sm:h-48 rounded-3xl overflow-hidden bg-[#141414] border border-neutral-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeBannerSrc}
              alt={activeAisleObj?.coverAlt || activeAisleObj?.name || ""}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-end p-6 sm:p-8">
              <div className="text-white max-w-lg">
                <div className="text-xl sm:text-2xl font-semibold tracking-tight">
                  {activeAisleObj?.name}
                </div>
                {activeAisleObj?.coverAlt && (
                  <p className="text-xs sm:text-sm text-neutral-200 mt-1">
                    {activeAisleObj.coverAlt}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Personalized "Recommended for you" Strip when browsing All */}
        {selectedAisle === "all" &&
          !anyFilterActive &&
          personalizedRail.length >= 3 && (
            <div className="mb-10 rounded-3xl bg-white border border-neutral-200 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-makro-yellow text-makro-ink flex items-center justify-center">
                    <Sparkle size={16} weight="duotone" />
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[#141414]">
                      Recommended for your taste
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Adapted from the bottles and aisles you viewed or added
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {personalizedRail.slice(0, 6).map((item) => (
                  <CatalogBottleCard
                    key={`rec-${item.id}`}
                    product={item}
                    aisleLabel={aisleById(item.aisle)?.label}
                    compact
                  />
                ))}
              </div>
            </div>
          )}

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-white border border-neutral-200 px-6">
            <h2 className="text-xl font-semibold text-[#141414] mb-2">
              {query.trim()
                ? `No bottles match “${query.trim()}”`
                : "No bottles match those filters"}
            </h2>
            <p className="text-sm text-neutral-500 max-w-md mx-auto mb-6">
              Try clearing a filter or switching back to all shelves. You can also request special bottles directly inside the Lux Liquor app.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  clearAllFilters();
                  if (selectedAisle !== "all" && query.trim()) {
                    setSelectedAisle("all");
                  }
                }}
                className="min-h-[42px] px-5 rounded-full bg-[#141414] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
              >
                Clear search &amp; filters
              </button>
              {selectedAisle !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedAisle("all")}
                  className="min-h-[42px] px-5 rounded-full bg-neutral-100 text-[#141414] text-sm font-semibold hover:bg-neutral-200 transition-colors"
                >
                  Search all shelves
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Infinite Scroll Bottle Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {visibleProducts.map((p) => (
                <CatalogBottleCard
                  key={p.id}
                  product={p}
                  aisleLabel={aisleById(p.aisle)?.label}
                />
              ))}
            </div>

            {/* Infinite Scroll Sentinel & Accessible Fallback Button */}
            <div
              ref={sentinelRef}
              className="mt-12 flex flex-col items-center justify-center gap-3 text-center"
            >
              <p className="text-xs text-neutral-500 tabular-nums">
                Showing {visibleProducts.length} of {filteredProducts.length}{" "}
                bottles
              </p>
              {hasMore && (
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(filteredProducts.length, prev + PAGE_SIZE)
                    )
                  }
                  className="min-h-[44px] px-6 rounded-full bg-white hover:bg-neutral-100 border border-neutral-300 text-sm font-semibold text-[#141414] transition-colors duration-150"
                >
                  Load more bottles
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

"use client";

import { EnergyArt } from "./BrandEnergy";
import React, {
  useCallback,
  useDeferredValue,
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
import { CatalogBottleCardMemo } from "./CatalogBottleCard";
import { VirtualizedBottleGrid } from "./VirtualizedBottleGrid";
import { BrandSelect, type BrandSelectOption } from "./BrandSelect";
import {
  ArrowsDownUp,
  Calculator,
  CaretRight,
  Heart,
  MagnifyingGlass,
  Sparkle,
  X,
} from "./Icons";

type SortMode = "popular" | "price-asc" | "price-desc" | "name-asc";
type SizeFilter = "all" | "750ml" | "1l" | "small" | "packs";

const SIZE_OPTIONS: BrandSelectOption<SizeFilter>[] = [
  { value: "all", label: "All sizes" },
  { value: "750ml", label: "750ml bottles" },
  { value: "1l", label: "1L & larger" },
  { value: "small", label: "Small bottles" },
  { value: "packs", label: "Packs & cases" },
];

const SORT_OPTIONS: BrandSelectOption<SortMode>[] = [
  { value: "popular", label: "Sort: Popular" },
  { value: "price-asc", label: "Price: Low to high" },
  { value: "price-desc", label: "Price: High to low" },
  { value: "name-asc", label: "Name: A to Z" },
];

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
    return (
      /\b(1\s*l|1\.5\s*l|1\.75\s*l|2\s*l|3\s*l|5\s*l|1000\s*ml)\b/.test(s) &&
      !/\bx\b/.test(s)
    );
  }
  if (bucket === "small") {
    return (
      /\b(50|100|200|250|275|300|330|350|375|440|500)\s*ml\b/.test(s) &&
      !/\bx\b/.test(s)
    );
  }
  return true;
}

export function ShopCatalogClient({
  initialSnapshot,
  initialAisle = "all",
  initialQuery = "",
}: ShopCatalogClientProps) {
  const [snapshot] = useState<CatalogSnapshot>(initialSnapshot);
  const [selectedAisle, setSelectedAisle] = useState<string>(
    initialAisle || "all",
  );
  const [query, setQuery] = useState<string>(initialQuery);
  const deferredQuery = useDeferredValue(query);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [underMedian, setUnderMedian] = useState<boolean>(false);
  const [offersOnly, setOffersOnly] = useState<boolean>(false);
  const [savedOnly, setSavedOnly] = useState<boolean>(false);
  const [sizeFilter, setSizeFilter] = useState<SizeFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("popular");

  const { savedIds, savedSet, qtyMap, subtotal } = useShopBag();
  const listingsAnchorRef = useRef<HTMLDivElement | null>(null);

  const aisles = snapshot.aisles;
  const products = snapshot.products;

  const aisleMap = useMemo(() => {
    const m = new Map<string, CatalogAisle>();
    for (const a of aisles) m.set(a.id, a);
    return m;
  }, [aisles]);

  const aisleById = useCallback((id: string) => aisleMap.get(id), [aisleMap]);
  const aisleLabelById = useCallback(
    (id: string) => aisleMap.get(id)?.label,
    [aisleMap],
  );

  // Per-category counts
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

  const handleSelectAisle = useCallback((nextAisle: string) => {
    setSelectedAisle(nextAisle);
    if (typeof window !== "undefined") {
      const anchor = listingsAnchorRef.current;
      if (anchor) {
        const anchorTop =
          anchor.getBoundingClientRect().top + window.scrollY - 170;
        if (window.scrollY > Math.max(260, anchorTop)) {
          window.scrollTo({
            top: Math.max(0, anchorTop),
            behavior: "instant" as ScrollBehavior,
          });
        }
      }
    }
  }, []);

  const aisleScopedProducts = useMemo(() => {
    if (selectedAisle === "all") return products;
    return products.filter((p) => p.aisle === selectedAisle);
  }, [products, selectedAisle]);

  const underCap = useMemo(
    () => computeUnderCap(aisleScopedProducts),
    [aisleScopedProducts],
  );

  const searchIndex = useMemo(
    () => indexCatalogue(aisleScopedProducts, aisleById),
    [aisleScopedProducts, aisleById],
  );

  const suggestedAisles = useMemo(
    () =>
      deferredQuery.trim()
        ? matchAisles(aisles, deferredQuery).filter(
            (a) => a.id !== selectedAisle,
          )
        : [],
    [aisles, deferredQuery, selectedAisle],
  );

  const filteredProducts = useMemo(() => {
    let list = searchProducts(searchIndex, deferredQuery);

    if (inStockOnly) {
      list = list.filter((p) => !p.out);
    }
    if (underMedian) {
      list = list.filter((p) => p.price <= underCap);
    }
    if (offersOnly) {
      list = list.filter(
        (p) => (p.compareAt != null && p.compareAt > p.price) || !!p.badge,
      );
    }
    if (savedOnly) {
      list = list.filter((p) => savedSet.has(p.id));
    }
    if (sizeFilter !== "all") {
      list = list.filter((p) => matchesSizeBucket(p.size, sizeFilter));
    }

    if (sortMode === "price-asc") {
      return [...list].sort(
        (a, b) => a.price - b.price || a.position - b.position,
      );
    }
    if (sortMode === "price-desc") {
      return [...list].sort(
        (a, b) => b.price - a.price || a.position - b.position,
      );
    }
    if (sortMode === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (!deferredQuery.trim()) {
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
    deferredQuery,
    inStockOnly,
    underMedian,
    underCap,
    offersOnly,
    savedOnly,
    savedSet,
    sizeFilter,
    sortMode,
    snapshot.popularCounts,
  ]);

  const [personalizedRail, setPersonalizedRail] = useState<CatalogProduct[]>(
    [],
  );
  useEffect(() => {
    const recState = loadWebRecommendationState(
      snapshot.globalWeights,
      snapshot.pairWeights,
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
    <div className="energy-shop min-h-screen bg-neutral-50 text-[#141414] pb-28">
      {/* Top Header Band — Uses Cropped Category Cover Artwork as Background When Selected */}
      <section className="energy-shop-hero relative overflow-hidden pt-24 sm:pt-28 pb-9 bg-[#101010] text-white border-b border-neutral-900">
        {!activeBannerSrc && <EnergyArt kind="shop" />}
        {activeBannerSrc && (
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-[78%] sm:w-[60%] lg:w-[54%] overflow-hidden pointer-events-none select-none"
          >
            {/* Crops strictly to the right studio bottles scene, excluding left baked-in banner text */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={activeBannerSrc}
              src={activeBannerSrc}
              alt=""
              decoding="async"
              className="absolute inset-y-0 right-0 h-full w-[212%] max-w-none object-cover object-[center_36%] opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/80 sm:via-[#101010]/45 to-[#101010]/15" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#101010]/75 via-transparent to-[#101010]/60" />
          </div>
        )}

        <div className="energy-shop-heading relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white drop-shadow-sm">
              {activeAisleObj
                ? activeAisleObj.name
                : "Good drinks. Great plans."}
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={
                  subtotal > 0
                    ? `/delivery-fee?subtotal=${subtotal.toFixed(2)}`
                    : "/delivery-fee"
                }
                className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#141414]/90 backdrop-blur-md hover:bg-[#202020] border border-white/15 text-xs sm:text-sm font-medium text-white shadow-sm transition-colors duration-150"
              >
                <Calculator
                  size={18}
                  weight="duotone"
                  className="text-makro-yellow"
                />
                <span>Check delivery fee</span>
                <CaretRight
                  size={14}
                  weight="bold"
                  className="text-neutral-300 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <p className="energy-shop-intro">
            Find your favourites. Check live stock and USD prices.
          </p>

          {/* Search Input Bar */}
          <div className="mt-6 relative max-w-2xl">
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
                  ? `Search ${activeAisleObj.label.toLowerCase()}…`
                  : "Search drinks, mixers, or sizes (e.g. Jameson, Schweppes, 750ml)…"
              }
              aria-label="Search drinks"
              className="w-full h-12 pl-11 pr-11 rounded-full bg-[#141414]/90 backdrop-blur-md border border-white/15 focus:border-makro-yellow text-white placeholder:text-neutral-400 text-sm sm:text-base focus:outline-none transition-colors duration-150"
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

          {/* Matching categories when searching inside one category */}
          {suggestedAisles.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-neutral-300">Also in:</span>
              {suggestedAisles.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => handleSelectAisle(a.id)}
                  className="px-3 py-1 rounded-full bg-makro-yellow text-makro-ink font-semibold hover:bg-makro-yellowHover transition-colors duration-150"
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Sticky Categories + Filters Bar */}
      <div className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-[0_2px_12px_rgba(0,0,0,0.03)] m-0">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-3.5 space-y-3">
          {/* Category Pills Rail */}
          <div
            role="tablist"
            aria-label="Drink categories"
            className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedAisle === "all"}
              onClick={() => handleSelectAisle("all")}
              className={`h-10 pl-2 pr-3.5 rounded-full inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap flex-shrink-0 border transition-all duration-150 ${
                selectedAisle === "all"
                  ? "bg-[#141414] text-white border-[#141414] shadow-sm"
                  : "bg-neutral-100/90 hover:bg-neutral-200/80 text-[#141414] border-neutral-200/80"
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/aisles/shop.png"
                  alt=""
                  className="w-4 h-4 object-contain"
                />
              </span>
              <span>All drinks</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[11px] tabular-nums leading-none ${
                  selectedAisle === "all"
                    ? "bg-makro-yellow text-makro-ink font-semibold"
                    : "bg-neutral-200/80 text-neutral-600"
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
                  onClick={() => handleSelectAisle(a.id)}
                  className={`h-10 pl-2 pr-3.5 rounded-full inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap flex-shrink-0 border transition-all duration-150 ${
                    active
                      ? "bg-[#141414] text-white border-[#141414] shadow-sm"
                      : "bg-neutral-100/90 hover:bg-neutral-200/80 text-[#141414] border-neutral-200/80"
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resolveAisleArtSrc(a.art)}
                      alt=""
                      className="w-4 h-4 object-contain"
                    />
                  </span>
                  <span>{a.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[11px] tabular-nums leading-none ${
                      active
                        ? "bg-makro-yellow text-makro-ink font-semibold"
                        : "bg-neutral-200/80 text-neutral-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filter Pills & Custom Branded Dropdowns */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-neutral-100">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setInStockOnly((v) => !v)}
                className={`h-9 px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold border transition-all duration-150 ${
                  inStockOnly
                    ? "bg-[#141414] text-white border-[#141414] shadow-sm"
                    : "bg-neutral-100/90 hover:bg-neutral-200/80 text-[#141414] border-neutral-200/80"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    inStockOnly ? "bg-makro-yellow" : "bg-emerald-500"
                  }`}
                />
                <span>In stock</span>
              </button>

              <button
                type="button"
                onClick={() => setUnderMedian((v) => !v)}
                className={`h-9 px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold border tabular-nums transition-all duration-150 ${
                  underMedian
                    ? "bg-[#141414] text-white border-[#141414] shadow-sm"
                    : "bg-neutral-100/90 hover:bg-neutral-200/80 text-[#141414] border-neutral-200/80"
                }`}
              >
                {underMedian && (
                  <span className="w-1.5 h-1.5 rounded-full bg-makro-yellow" />
                )}
                <span>Under ${underCap}</span>
              </button>

              <button
                type="button"
                onClick={() => setOffersOnly((v) => !v)}
                className={`h-9 px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold border transition-all duration-150 ${
                  offersOnly
                    ? "bg-[#141414] text-white border-[#141414] shadow-sm"
                    : "bg-neutral-100/90 hover:bg-neutral-200/80 text-[#141414] border-neutral-200/80"
                }`}
              >
                {offersOnly && (
                  <span className="w-1.5 h-1.5 rounded-full bg-makro-yellow" />
                )}
                <span>Specials</span>
              </button>

              {savedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSavedOnly((v) => !v)}
                  className={`h-9 px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold border tabular-nums transition-all duration-150 ${
                    savedOnly
                      ? "bg-[#141414] text-white border-[#141414] shadow-sm"
                      : "bg-neutral-100/90 hover:bg-neutral-200/80 text-[#141414] border-neutral-200/80"
                  }`}
                >
                  <Heart
                    size={13}
                    weight="fill"
                    className={savedOnly ? "text-makro-yellow" : "text-red-500"}
                  />
                  <span>Saved ({savedIds.length})</span>
                </button>
              )}

              <BrandSelect
                ariaLabel="Filter by size"
                value={sizeFilter}
                onChange={setSizeFilter}
                options={SIZE_OPTIONS}
                highlightActive={sizeFilter !== "all"}
              />

              {anyFilterActive && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="h-9 px-2.5 text-xs font-semibold text-neutral-500 hover:text-[#141414] underline underline-offset-4 transition-colors"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-neutral-500 tabular-nums hidden sm:inline">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "item" : "items"}
              </span>

              <BrandSelect
                ariaLabel="Sort items"
                value={sortMode}
                onChange={setSortMode}
                options={SORT_OPTIONS}
                align="right"
                highlightActive={sortMode !== "popular"}
                prefixIcon={
                  <ArrowsDownUp
                    size={13}
                    weight="bold"
                    className={
                      sortMode !== "popular"
                        ? "text-makro-yellow"
                        : "text-neutral-500"
                    }
                  />
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Window-Virtualized Listings Container */}
      <div
        ref={listingsAnchorRef}
        className="mx-auto max-w-7xl px-5 sm:px-8 pt-8 sm:pt-10"
      >
        {/* Personalized Recommendations Rail when browsing All Drinks */}
        {selectedAisle === "all" &&
          !anyFilterActive &&
          personalizedRail.length >= 3 && (
            <div className="mb-10 rounded-3xl bg-white border border-neutral-200 p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-7 h-7 rounded-lg bg-makro-yellow text-makro-ink flex items-center justify-center">
                  <Sparkle size={16} weight="duotone" />
                </span>
                <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[#141414]">
                  Picked for you
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {personalizedRail.slice(0, 6).map((item) => (
                  <CatalogBottleCardMemo
                    key={`rec-${item.id}`}
                    product={item}
                    aisleLabel={aisleLabelById(item.aisle)}
                    qty={qtyMap.get(item.id) ?? 0}
                    saved={savedSet.has(item.id)}
                    compact
                  />
                ))}
              </div>
            </div>
          )}

        {/* Empty State vs Window-Virtualized Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-white border border-neutral-200 px-6">
            <h2 className="text-xl font-semibold text-[#141414] mb-2">
              {query.trim()
                ? `No drinks match “${query.trim()}”`
                : "No drinks match those filters"}
            </h2>
            <p className="text-sm text-neutral-500 max-w-md mx-auto mb-6">
              Try clearing a filter or viewing all drinks.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  clearAllFilters();
                  if (selectedAisle !== "all" && query.trim()) {
                    handleSelectAisle("all");
                  }
                }}
                className="min-h-[42px] px-5 rounded-full bg-[#141414] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
              >
                Clear search &amp; filters
              </button>
              {selectedAisle !== "all" && (
                <button
                  type="button"
                  onClick={() => handleSelectAisle("all")}
                  className="min-h-[42px] px-5 rounded-full bg-neutral-100 text-[#141414] text-sm font-semibold hover:bg-neutral-200 transition-colors"
                >
                  View all drinks
                </button>
              )}
            </div>
          </div>
        ) : (
          <VirtualizedBottleGrid
            products={filteredProducts}
            aisleLabelById={aisleLabelById}
          />
        )}
      </div>
    </div>
  );
}

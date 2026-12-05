"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  type CatalogAisle,
  type CatalogProduct,
  type PairWeightEdge,
  money,
  resolveShotSrc,
} from "@/lib/catalog-types";
import {
  loadWebRecommendationState,
  rankPairingsForBottle,
  rankRecommendedDrinks,
  recordWebSignal,
  type RecommendationModelState,
} from "@/lib/recommendations";
import { useShopBag, type BagLine } from "./ShopBagProvider";
import { CatalogBottleCard } from "./CatalogBottleCard";
import {
  ArrowLeft,
  BeerBottle,
  Calculator,
  CaretRight,
  Check,
  Flame,
  Heart,
  Minus,
  Plus,
  QrCode,
  ShareNetwork,
  ShoppingCart,
  Tag,
} from "./Icons";

interface BottleDetailClientProps {
  initialBottle: CatalogProduct;
  aisles: CatalogAisle[];
  allProducts: CatalogProduct[];
  pairWeights: PairWeightEdge[];
  globalWeights: Record<string, number> | null;
  popularCounts: Record<string, number>;
}

export function BottleDetailClient({
  initialBottle,
  aisles,
  allProducts,
  pairWeights,
  globalWeights,
  popularCounts,
}: BottleDetailClientProps) {
  const [selectedId, setSelectedId] = useState<string>(initialBottle.id);
  const [qty, setQty] = useState<number>(1);
  const [tickedIds, setTickedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const {
    addItem,
    quantityOf,
    isSaved,
    toggleSaved,
    savedIds,
    openBuyModal,
  } = useShopBag();

  const productMap = useMemo(() => {
    const m = new Map<string, CatalogProduct>();
    for (const p of allProducts) m.set(p.id, p);
    return m;
  }, [allProducts]);

  const aisleMap = useMemo(() => {
    const m = new Map<string, CatalogAisle>();
    for (const a of aisles) m.set(a.id, a);
    return m;
  }, [aisles]);

  const chosen = productMap.get(selectedId) ?? initialBottle;
  const aisle = aisleMap.get(chosen.aisle);

  // All available sizes of this item
  const sizes = useMemo(() => {
    const matches = allProducts.filter(
      (x) =>
        x.name.toLowerCase() === initialBottle.name.toLowerCase() ||
        (initialBottle.family && x.family === initialBottle.family)
    );
    return matches.length > 0 ? matches : [initialBottle];
  }, [allProducts, initialBottle]);

  const [recState, setRecState] = useState<RecommendationModelState>(() =>
    loadWebRecommendationState(globalWeights, pairWeights)
  );

  useEffect(() => {
    const updated = recordWebSignal(
      "view",
      { id: chosen.id, aisle: chosen.aisle, price: chosen.price },
      [],
      globalWeights,
      pairWeights
    );
    setRecState(updated);
  }, [chosen.id, chosen.aisle, chosen.price, globalWeights, pairWeights]);

  const serverPairIds = useMemo(() => {
    return pairWeights
      .filter((e) => e.product_id === chosen.id || e.with_id === chosen.id)
      .sort((a, b) => b.weight - a.weight)
      .map((e) => (e.product_id === chosen.id ? e.with_id : e.product_id));
  }, [pairWeights, chosen.id]);

  const adaptivePaired = useMemo(
    () =>
      rankPairingsForBottle(chosen, allProducts, recState, {
        limit: 8,
        serverRankIds: serverPairIds,
        popularCounts,
        savedIds,
      }),
    [chosen, allProducts, recState, serverPairIds, popularCounts, savedIds]
  );

  // Mixers, ice & snacks that pair with this drink
  const goesWith = useMemo(() => {
    const crossAisle = adaptivePaired.filter((x) => x.aisle !== chosen.aisle);
    return (crossAisle.length > 0 ? crossAisle : adaptivePaired).slice(0, 4);
  }, [adaptivePaired, chosen.aisle]);

  // Similar drinks in the same category
  const similarBottles = useMemo(() => {
    const seen = new Set<string>([chosen.name.toLowerCase()]);
    const list: CatalogProduct[] = [];
    for (const x of allProducts) {
      if (x.aisle !== chosen.aisle || x.out) continue;
      const key = x.name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(x);
      if (list.length >= 8) break;
    }
    return list;
  }, [allProducts, chosen.aisle, chosen.name]);

  // Recommended drinks (no percentages exposed)
  const recommendedBottles = useMemo(() => {
    const goesIds = new Set(goesWith.map((g) => g.id));
    return rankRecommendedDrinks(allProducts, recState, {
      limit: 8,
      anchors: [chosen],
      popularCounts,
      savedIds,
      excludeIds: [chosen.id, ...goesIds],
      excludeName: chosen.name,
    });
  }, [allProducts, recState, chosen, popularCounts, savedIds, goesWith]);

  const weekOrders = popularCounts[chosen.id] ?? 0;
  const saved = isSaved(chosen.id);
  const inCart = quantityOf(chosen.id);
  const shotSrc = resolveShotSrc(chosen.shot);

  const tickedProducts = useMemo(
    () => goesWith.filter((g) => tickedIds.includes(g.id)),
    [goesWith, tickedIds]
  );

  const extrasTotal = tickedProducts.reduce((s, p) => s + p.price, 0);
  const combinedTotal =
    Math.round((chosen.price * qty + extrasTotal) * 100) / 100;
  const maxAdd =
    chosen.stockCount != null && chosen.stockCount > 0
      ? chosen.stockCount
      : 24;

  const toggleTick = (id: string) => {
    setTickedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const commitSelectionToCart = (): BagLine[] => {
    const bundle: BagLine[] = [];
    if (!chosen.out) {
      addItem(chosen, qty);
      bundle.push({
        id: chosen.id,
        name: chosen.name,
        size: chosen.size,
        price: chosen.price,
        aisle: chosen.aisle,
        shot: chosen.shot,
        quantity: qty,
        maxStock: chosen.stockCount,
      });
    }
    for (const extra of tickedProducts) {
      recordWebSignal(
        "pairing_accept",
        { id: extra.id, aisle: extra.aisle, price: extra.price },
        [chosen.id],
        globalWeights,
        pairWeights
      );
      addItem(extra, 1);
      bundle.push({
        id: extra.id,
        name: extra.name,
        size: extra.size,
        price: extra.price,
        aisle: extra.aisle,
        shot: extra.shot,
        quantity: 1,
        maxStock: extra.stockCount,
      });
    }
    setTickedIds([]);
    return bundle;
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${chosen.name} (${chosen.size}) | Lux Liquor`,
          text: `${chosen.name} (${chosen.size}) — ${money(chosen.price)} on Lux Liquor`,
          url,
        });
        return;
      } catch {
        /* fall back to clipboard */
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard && url) {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <div className="energy-product-detail min-h-screen bg-neutral-50 text-[#141414] pt-20 sm:pt-24 pb-28">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-neutral-500 min-w-0">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 font-medium text-[#141414] hover:underline underline-offset-4"
            >
              <ArrowLeft size={15} />
              <span>All drinks</span>
            </Link>
            {aisle && (
              <>
                <CaretRight size={12} className="text-neutral-400 flex-shrink-0" />
                <Link
                  href={`/shop?aisle=${encodeURIComponent(aisle.id)}`}
                  className="hover:text-[#141414] hover:underline underline-offset-4 truncate"
                >
                  {aisle.label}
                </Link>
              </>
            )}
            <CaretRight size={12} className="text-neutral-400 flex-shrink-0" />
            <span className="text-neutral-700 truncate font-medium">
              {chosen.name}
            </span>
          </div>

          <Link
            href={`/delivery-fee?subtotal=${combinedTotal.toFixed(2)}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 hover:text-[#141414] underline underline-offset-4"
          >
            <Calculator size={15} weight="duotone" />
            <span>Check delivery fee</span>
          </Link>
        </div>
      </div>

      {/* Main Item Section — Equal Height Left & Right Columns on Desktop */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 lg:items-stretch">
          {/* Left: White Item Preview Card — Stretches to Match Right Column Height */}
          <div className="energy-product-stage lg:col-span-6 h-full rounded-3xl bg-white border border-neutral-200 p-8 sm:p-12 relative flex flex-col items-center justify-center min-h-[360px] sm:min-h-[460px]">
            {/* Share & Save floating buttons */}
            <div className="absolute top-5 right-5 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share item"
                className="h-10 px-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150"
              >
                <ShareNetwork size={16} weight="duotone" />
                <span>{copied ? "Link copied" : "Share"}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleSaved(chosen)}
                aria-label={saved ? "Saved" : "Save item"}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-150 ${
                  saved
                    ? "bg-red-50 border-red-200 text-red-600"
                    : "bg-neutral-100 hover:bg-neutral-200 border-transparent text-neutral-700"
                }`}
              >
                <Heart size={18} weight={saved ? "fill" : "regular"} />
              </button>
            </div>

            {shotSrc ? (
              <div className="flex flex-col items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shotSrc}
                  alt={`${chosen.name} ${chosen.size}`}
                  className={`max-h-[360px] sm:max-h-[420px] w-auto object-contain select-none ${
                    chosen.out ? "opacity-50 grayscale" : ""
                  }`}
                />
                <div className="mt-4 w-36 h-3.5 rounded-full bg-black/[0.045]" />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-neutral-300">
                <BeerBottle size={84} weight="duotone" />
                <span className="text-xs text-neutral-400">Image coming soon</span>
              </div>
            )}
          </div>

          {/* Right: Item Details, Size Switcher, Cart Controls & Pairings */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 space-y-5">
              {/* Clean Status & Offer Badges (No Percentage Scores) */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tabular-nums ${
                    chosen.out
                      ? "bg-neutral-200 text-neutral-600"
                      : chosen.low
                      ? "bg-amber-100 text-amber-900"
                      : /chilled/i.test(chosen.stock)
                      ? "bg-sky-100 text-sky-900"
                      : "bg-emerald-100 text-emerald-900"
                  }`}
                >
                  {chosen.out
                    ? "Out of stock"
                    : chosen.low || chosen.stock || "In stock"}
                </span>

                {chosen.compareAt && chosen.compareAt > chosen.price && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 tabular-nums">
                    <Tag size={13} weight="duotone" />
                    SAVE {money(chosen.compareAt - chosen.price)}
                  </span>
                )}

                {chosen.badge && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-makro-yellow text-makro-ink">
                    {chosen.badge}
                  </span>
                )}
              </div>

              {/* Item Name & Properties */}
              <div>
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] leading-tight">
                  {chosen.name}
                </h1>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-neutral-600 tabular-nums">
                  <span>{chosen.size}</span>
                  {chosen.abv && (
                    <>
                      <span className="text-neutral-300">&bull;</span>
                      <span>{chosen.abv} ABV</span>
                    </>
                  )}
                  {aisle && (
                    <>
                      <span className="text-neutral-300">&bull;</span>
                      <Link
                        href={`/shop?aisle=${encodeURIComponent(aisle.id)}`}
                        className="underline underline-offset-4 hover:text-[#141414]"
                      >
                        {aisle.name}
                      </Link>
                    </>
                  )}
                  {weekOrders >= 3 && (
                    <>
                      <span className="text-neutral-300">&bull;</span>
                      <span className="inline-flex items-center gap-1 text-amber-800 font-medium">
                        <Flame size={15} weight="duotone" />
                        Popular in Ruwa &amp; Harare
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Price Display */}
              <div className="flex items-baseline gap-3 pt-1 tabular-nums">
                <span className="text-3xl sm:text-4xl font-semibold text-[#141414]">
                  {money(chosen.price)}
                </span>
                {chosen.compareAt && chosen.compareAt > chosen.price && (
                  <span className="text-lg text-neutral-400 line-through">
                    {money(chosen.compareAt)}
                  </span>
                )}
              </div>

              {/* Size Selector */}
              {sizes.length > 1 && (
                <div className="pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2.5">
                    Choose size
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="Choose size"
                    className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
                  >
                    {sizes.map((s) => {
                      const active = s.id === chosen.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setSelectedId(s.id);
                            setQty(1);
                            if (typeof window !== "undefined") {
                              window.history.replaceState(
                                null,
                                "",
                                `/shop/${encodeURIComponent(s.id)}`
                              );
                            }
                          }}
                          className={`p-3 rounded-2xl border text-left transition-colors duration-150 tabular-nums ${
                            active
                              ? "border-2 border-[#141414] bg-neutral-50"
                              : "border-neutral-200 hover:border-neutral-300 bg-white"
                          } ${s.out ? "opacity-55" : ""}`}
                        >
                          <div className="text-sm font-semibold text-[#141414]">
                            {s.size}
                          </div>
                          <div className="text-xs text-neutral-500 mt-0.5">
                            {s.out ? "Out of stock" : money(s.price)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {chosen.blurb && (
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed pt-1">
                  {chosen.blurb}
                </p>
              )}

              {/* Primary Quantity, Add to Cart & Buy Now Actions */}
              <div className="pt-4 border-t border-neutral-200 space-y-3">
                {inCart > 0 && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 flex items-center justify-between text-xs font-medium text-emerald-900 tabular-nums">
                    <span>
                      {inCart} {inCart === 1 ? "item" : "items"} in your cart
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openBuyModal({
                          title: "Order your cart in the Lux Liquor app",
                        })
                      }
                      className="font-semibold underline underline-offset-2"
                    >
                      View cart
                    </button>
                  </div>
                )}

                {!chosen.out ? (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="inline-flex items-center justify-between rounded-full border border-neutral-300 bg-neutral-50 h-12 px-2 sm:w-36 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => setQty((n) => Math.max(1, n - 1))}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#141414] hover:bg-neutral-200"
                      >
                        <Minus size={15} />
                      </button>
                      <span className="text-sm font-semibold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((n) => Math.min(maxAdd, n + 1))}
                        aria-label="Increase quantity"
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#141414] hover:bg-neutral-200"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        commitSelectionToCart();
                      }}
                      className="min-h-[48px] px-5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#141414] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 tabular-nums"
                    >
                      <ShoppingCart size={18} weight="duotone" />
                      <span>
                        {tickedProducts.length > 0
                          ? `Add to cart · ${money(combinedTotal)}`
                          : "Add to cart"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const bundle = commitSelectionToCart();
                        openBuyModal({
                          items: bundle,
                          title: `Buy ${chosen.name} in the Lux Liquor app`,
                        });
                      }}
                      className="flex-1 min-h-[48px] px-6 rounded-full bg-makro-yellow hover:bg-makro-yellowHover text-makro-ink text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.99] tabular-nums"
                    >
                      <QrCode size={19} weight="duotone" />
                      <span>Buy now &bull; {money(combinedTotal)}</span>
                    </button>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-neutral-100 p-4 text-sm text-neutral-600">
                    This item is currently out of stock. Check similar drinks below.
                  </div>
                )}
              </div>
            </div>

            {/* Tickable Mixers & Extras Card */}
            {goesWith.length > 0 && (
              <div className="rounded-3xl bg-white border border-neutral-200 p-6 sm:p-7">
                <h2 className="text-lg font-semibold tracking-tight text-[#141414] mb-3">
                  Add mixers &amp; extras
                </h2>

                <div className="divide-y divide-neutral-100">
                  {goesWith.map((item) => {
                    const checked = tickedIds.includes(item.id);
                    const thumb = resolveShotSrc(item.shot);
                    return (
                      <div
                        key={item.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <Link
                          href={`/shop/${encodeURIComponent(item.id)}`}
                          className="flex items-center gap-3.5 min-w-0 flex-1 group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-white border border-neutral-200 p-1 flex items-center justify-center flex-shrink-0">
                            {thumb ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={thumb}
                                alt={item.name}
                                className="w-full h-full object-contain"
                                loading="lazy"
                              />
                            ) : (
                              <BeerBottle
                                size={20}
                                weight="duotone"
                                className="text-neutral-300"
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-[#141414] truncate group-hover:underline underline-offset-2">
                              {item.name}
                            </div>
                            <div className="text-xs text-neutral-500 tabular-nums">
                              {item.size} &bull; + {money(item.price)}
                            </div>
                          </div>
                        </Link>

                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          aria-label={`Include ${item.name}`}
                          onClick={() => toggleTick(item.id)}
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-150 flex-shrink-0 ${
                            checked
                              ? "bg-[#141414] text-white"
                              : "border-2 border-neutral-300 hover:border-[#141414] bg-white"
                          }`}
                        >
                          {checked && <Check size={14} weight="bold" />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar Drinks */}
        {similarBottles.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-semibold tracking-tight text-[#141414]">
                Similar drinks
              </h2>
              {aisle && (
                <Link
                  href={`/shop?aisle=${encodeURIComponent(aisle.id)}`}
                  className="group inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#141414] hover:text-neutral-600 underline underline-offset-4"
                >
                  <span>See all {aisle.label.toLowerCase()}</span>
                  <CaretRight
                    size={14}
                    weight="bold"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {similarBottles.slice(0, 4).map((b) => (
                <CatalogBottleCard
                  key={b.id}
                  product={b}
                  aisleLabel={aisleMap.get(b.aisle)?.label}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recommended For You */}
        {recommendedBottles.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-[#141414] mb-6">
              Recommended for you
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {recommendedBottles.slice(0, 4).map((b) => (
                <CatalogBottleCard
                  key={b.id}
                  product={b}
                  aisleLabel={aisleMap.get(b.aisle)?.label}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { type PublicPricingConfig, money } from "@/lib/catalog-types";
import {
  computeLiveDeliveryQuote,
  HARARE_SUBURB_PRESETS,
  type DeliveryQuoteBreakdown,
  type SuburbPreset,
} from "@/lib/pricing";
import { useShopBag } from "./ShopBagProvider";
import {
  ArrowsClockwise,
  BeerBottle,
  Clock,
  Crosshair,
  MagnifyingGlass,
  MapPin,
  Moped,
  QrCode,
  ShoppingCart,
  WarningCircle,
  X,
} from "./Icons";

interface PlaceSuggestionItem {
  id: string;
  name: string;
  around: string | null;
  text: string;
  lat?: number;
  lng?: number;
  placeId?: string;
}

interface DeliveryFeeCalculatorClientProps {
  initialPricing: PublicPricingConfig;
  initialSubtotal?: number;
}

function makeSessionToken(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function DeliveryFeeCalculatorClient({
  initialPricing,
  initialSubtotal,
}: DeliveryFeeCalculatorClientProps) {
  const { lines, subtotal: cartTotal, itemCount, openBuyModal } = useShopBag();

  const defaultPreset = HARARE_SUBURB_PRESETS[1] ?? HARARE_SUBURB_PRESETS[0]!;
  const [pricing, setPricing] = useState<PublicPricingConfig>(initialPricing);
  const [selectedPlace, setSelectedPlace] = useState<{
    name: string;
    detail: string;
    lat: number;
    lng: number;
    presetId?: string;
  }>({
    name: defaultPreset.name,
    detail: defaultPreset.zone,
    lat: defaultPreset.lat,
    lng: defaultPreset.lng,
    presetId: defaultPreset.id,
  });

  const [orderAmount, setOrderAmount] = useState<number>(
    initialSubtotal && initialSubtotal > 0 ? initialSubtotal : 25
  );
  const [userEditedAmount, setUserEditedAmount] = useState<boolean>(
    Boolean(initialSubtotal && initialSubtotal > 0)
  );
  const [usingCartItems, setUsingCartItems] = useState<boolean>(false);

  useEffect(() => {
    if (!userEditedAmount && cartTotal > 0) {
      setOrderAmount(cartTotal);
      setUsingCartItems(true);
    }
  }, [cartTotal, userEditedAmount]);

  const [serverQuote, setServerQuote] = useState<DeliveryQuoteBreakdown | null>(
    null
  );
  const [quotingServer, setQuotingServer] = useState<boolean>(false);
  const quoteSeqRef = useRef(0);

  const localQuote = useMemo(
    () =>
      computeLiveDeliveryQuote(
        pricing,
        selectedPlace.lat,
        selectedPlace.lng,
        orderAmount
      ),
    [pricing, selectedPlace.lat, selectedPlace.lng, orderAmount]
  );

  useEffect(() => {
    const seq = ++quoteSeqRef.current;
    setQuotingServer(true);

    const payloadItems =
      usingCartItems && lines.length > 0
        ? lines.map((l) => ({ product_id: l.id, quantity: l.quantity }))
        : undefined;

    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch("/api/delivery-quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
          body: JSON.stringify({
            lat: selectedPlace.lat,
            lng: selectedPlace.lng,
            subtotal: orderAmount,
            items: payloadItems,
          }),
        });
        if (res.ok && quoteSeqRef.current === seq) {
          const data = (await res.json()) as {
            quote: DeliveryQuoteBreakdown;
            pricing: PublicPricingConfig;
            resolvedSubtotal?: number;
          };
          setPricing(data.pricing);
          setServerQuote(data.quote);
          if (
            usingCartItems &&
            typeof data.resolvedSubtotal === "number" &&
            Math.abs(data.resolvedSubtotal - orderAmount) >= 0.01
          ) {
            setOrderAmount(data.resolvedSubtotal);
          }
        }
      } catch {
        if (quoteSeqRef.current === seq) {
          setServerQuote(null);
        }
      } finally {
        if (quoteSeqRef.current === seq) {
          setQuotingServer(false);
        }
      }
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, [selectedPlace.lat, selectedPlace.lng, orderAmount, usingCartItems, lines]);

  const quote = serverQuote ?? localQuote;

  const [searchInput, setSearchInput] = useState<string>("");
  const [suggestions, setSuggestions] = useState<PlaceSuggestionItem[]>([]);
  const [searching, setSearching] = useState<boolean>(false);
  const [locating, setLocating] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const sessionTokenRef = useRef<string>(makeSessionToken());
  const totalStepRef = useRef<HTMLDivElement | null>(null);
  const locationCardRef = useRef<HTMLDivElement | null>(null);
  const feeRef = useRef<HTMLDivElement | null>(null);
  // On phones the picker folds into a one-line summary once a place is chosen.
  const [locationCollapsed, setLocationCollapsed] = useState(false);
  const amountInputRef = useRef<HTMLInputElement | null>(null);

  // Once a location is picked, take the person straight to the next step.
  const scrollToEl = (el: HTMLElement | null, block: ScrollLogicalPosition) => {
    // Two frames: let the collapse render and the layout settle before measuring.
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block });
      })
    );
  };
  const isPhone = () => window.matchMedia("(max-width: 1023px)").matches;

  const goToTotalStep = () => {
    if (isPhone()) {
      // Fold the picker away and take the person to the next step.
      setLocationCollapsed(true);
      scrollToEl(totalStepRef.current, "start");
      return;
    }
    scrollToEl(totalStepRef.current, "center");
    window.requestAnimationFrame(() =>
      amountInputRef.current?.focus({ preventScroll: true })
    );
  };

  const reopenLocation = () => {
    setLocationCollapsed(false);
    scrollToEl(locationCardRef.current, "start");
  };

  useEffect(() => {
    const q = searchInput.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setSearching(false);
      return;
    }
    let active = true;
    setSearching(true);
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/places?q=${encodeURIComponent(q)}&session=${encodeURIComponent(
            sessionTokenRef.current
          )}`
        );
        if (res.ok && active) {
          const data = (await res.json()) as {
            suggestions?: PlaceSuggestionItem[];
          };
          setSuggestions(data.suggestions ?? []);
        }
      } catch {
        if (active) setSuggestions([]);
      } finally {
        if (active) setSearching(false);
      }
    }, 260);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [searchInput]);

  const handleSelectSuggestion = async (item: PlaceSuggestionItem) => {
    setLocationError(null);
    setServerQuote(null);
    if (typeof item.lat === "number" && typeof item.lng === "number") {
      setSelectedPlace({
        name: item.name,
        detail: item.around || item.text,
        lat: item.lat,
        lng: item.lng,
      });
      setSearchInput("");
      setSuggestions([]);
      sessionTokenRef.current = makeSessionToken();
      goToTotalStep();
      return;
    }

    if (item.placeId) {
      setSearching(true);
      try {
        const res = await fetch(
          `/api/places?placeId=${encodeURIComponent(
            item.placeId
          )}&session=${encodeURIComponent(sessionTokenRef.current)}`
        );
        if (res.ok) {
          const data = (await res.json()) as {
            place?: { name: string; address: string; lat: number; lng: number } | null;
          };
          if (data.place) {
            setSelectedPlace({
              name: data.place.name || item.name,
              detail: data.place.address || item.text,
              lat: data.place.lat,
              lng: data.place.lng,
            });
            setSearchInput("");
            setSuggestions([]);
            sessionTokenRef.current = makeSessionToken();
            goToTotalStep();
            return;
          }
        }
        setLocationError(
          "Couldn't find that exact street. Pick the closest area below."
        );
      } catch {
        setLocationError("Check your connection or pick an area below.");
      } finally {
        setSearching(false);
      }
    }
  };

  const handleSelectPreset = (preset: SuburbPreset) => {
    setLocationError(null);
    setServerQuote(null);
    setSearchInput("");
    setSuggestions([]);
    setSelectedPlace({
      name: preset.name,
      detail: preset.zone,
      lat: preset.lat,
      lng: preset.lng,
      presetId: preset.id,
    });
    goToTotalStep();
  };

  const handleUseMyLocation = () => {
    setLocationError(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationError("Location access isn't supported in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setServerQuote(null);
        try {
          const res = await fetch(`/api/places?lat=${lat}&lng=${lng}`);
          if (res.ok) {
            const data = (await res.json()) as {
              place?: { name: string; address: string; lat: number; lng: number };
            };
            if (data.place) {
              setSelectedPlace({
                name: data.place.name,
                detail: data.place.address,
                lat,
                lng,
              });
              setLocating(false);
              goToTotalStep();
              return;
            }
          }
        } catch {
          /* fall back to coords */
        }
        setSelectedPlace({
          name: "Your current location",
          detail: "Pinned on map",
          lat,
          lng,
        });
        setLocating(false);
        goToTotalStep();
      },
      () => {
        setLocating(false);
        setLocationError(
          "Location access was declined. Type your street or select an area below."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const suburbZoneGroups = useMemo(() => {
    const groups: Record<string, SuburbPreset[]> = {};
    for (const p of HARARE_SUBURB_PRESETS) {
      groups[p.zone] = groups[p.zone] ?? [];
      groups[p.zone]!.push(p);
    }
    return Object.entries(groups);
  }, []);

  const effectiveItems = Math.max(0, orderAmount - quote.packDiscount);
  const grandTotal =
    Math.round(
      (effectiveItems + (quote.deliverable ? quote.fee : 0)) * 100
    ) / 100;

  return (
    <div className="min-h-screen bg-neutral-50 text-[#141414] pb-28">
      {/* Dark Header */}
      <section className="pt-24 sm:pt-28 pb-10 bg-[#101010] text-white border-b border-neutral-900">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Check your delivery fee
            </h1>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#181818] hover:bg-neutral-800 border border-neutral-800 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 self-start sm:self-auto"
            >
              <BeerBottle size={18} weight="duotone" className="text-makro-yellow" />
              <span>Shop drinks</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Calculator Grid */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Location & Order Total */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Location */}
            <div
              ref={locationCardRef}
              className="scroll-mt-24 rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 space-y-5"
            >
              {locationCollapsed && (
                <button
                  type="button"
                  onClick={reopenLocation}
                  aria-label={`Delivering to ${selectedPlace.name}. Change location`}
                  className="lg:hidden w-full flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-xl"
                >
                  <span className="w-10 h-10 rounded-xl bg-makro-yellow text-makro-ink flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} weight="duotone" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-neutral-500">Delivering to</span>
                    <span className="block text-base font-semibold text-[#141414] truncate">
                      {selectedPlace.name}
                    </span>
                  </span>
                  <span className="text-sm font-semibold underline underline-offset-4">
                    Change
                  </span>
                </button>
              )}
              <div className={locationCollapsed ? "hidden lg:block space-y-5" : "space-y-5"}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#141414]">
                  Your delivery location
                </h2>

                <button
                  type="button"
                  onClick={handleUseMyLocation}
                  disabled={locating}
                  className="min-h-[40px] px-4 rounded-full bg-makro-yellow hover:bg-makro-yellowHover disabled:opacity-70 text-xs font-semibold text-makro-ink inline-flex items-center gap-1.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2"
                >
                  <Crosshair
                    size={15}
                    weight="duotone"
                    className={locating ? "animate-spin" : ""}
                  />
                  <span>{locating ? "Locating…" : "Use my location"}</span>
                </button>
              </div>

              {/* Search Input */}
              <div className="relative">
                <MagnifyingGlass
                  size={19}
                  weight="duotone"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Street or area, e.g. Ruwa"
                  aria-label="Search delivery address"
                  className="w-full h-12 pl-11 pr-10 rounded-2xl bg-neutral-50 border border-neutral-300 focus:border-[#141414] focus:bg-white text-sm sm:text-base text-[#141414] placeholder:text-neutral-400 focus:outline-none transition-colors duration-150"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput("");
                      setSuggestions([]);
                    }}
                    aria-label="Clear address search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-neutral-200 hover:bg-neutral-300 text-neutral-700 flex items-center justify-center"
                  >
                    <X size={13} />
                  </button>
                )}

                {(suggestions.length > 0 || searching) && (
                  <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 rounded-2xl bg-white border border-neutral-200 shadow-xl overflow-hidden divide-y divide-neutral-100">
                    {searching && suggestions.length === 0 && (
                      <div className="px-4 py-3 text-xs text-neutral-500">
                        Searching addresses…
                      </div>
                    )}
                    {suggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectSuggestion(item)}
                        className="w-full px-4 py-3 text-left hover:bg-neutral-50 flex items-start gap-3 transition-colors duration-100"
                      >
                        <MapPin
                          size={18}
                          weight="duotone"
                          className="text-neutral-500 mt-0.5 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#141414] truncate">
                            {item.name}
                          </div>
                          {item.around && (
                            <div className="text-xs text-neutral-500 truncate">
                              {item.around}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {locationError && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900 flex items-center gap-2">
                  <WarningCircle size={16} weight="duotone" className="flex-shrink-0" />
                  <span>{locationError}</span>
                </div>
              )}

              {/* Quick Area Pills */}
              <div className="space-y-4 pt-1">
                {suburbZoneGroups.map(([zoneName, presets]) => (
                  <div key={zoneName}>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                      {zoneName}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {presets.map((preset) => {
                        const active = selectedPlace.presetId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleSelectPreset(preset)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
                              active
                                ? "bg-[#141414] text-white border-[#141414]"
                                : "bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200"
                            }`}
                          >
                            {preset.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>

            {/* 2. Order Total */}
            <div
              ref={totalStepRef}
              className="scroll-mt-28 rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#141414]">
                  Your order total
                </h2>

                {cartTotal > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setOrderAmount(cartTotal);
                      setUserEditedAmount(false);
                      setUsingCartItems(true);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tabular-nums transition-colors ${
                      usingCartItems
                        ? "bg-[#141414] text-white"
                        : "bg-makro-yellow text-makro-ink hover:bg-makro-yellowHover"
                    }`}
                  >
                    <ShoppingCart size={14} weight="duotone" />
                    <span>
                      Use my cart ({itemCount} &bull; {money(cartTotal)})
                    </span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[10, 20, 35, 50, 80].map((amt) => {
                  const active = !usingCartItems && Math.abs(orderAmount - amt) < 0.01;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setOrderAmount(amt);
                        setUserEditedAmount(true);
                        setUsingCartItems(false);
                        if (isPhone()) scrollToEl(feeRef.current, "start");
                      }}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border tabular-nums transition-colors duration-150 ${
                        active
                          ? "bg-[#141414] text-white border-[#141414]"
                          : "bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200"
                      }`}
                    >
                      ${amt}
                    </button>
                  );
                })}

                <div className="relative flex items-center w-full sm:w-auto sm:ml-auto">
                  <span className="absolute left-3.5 text-sm font-semibold text-neutral-500">
                    $
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={2000}
                    step="0.5"
                    ref={amountInputRef}
                    inputMode="decimal"
                    placeholder="Other amount, e.g. 25"
                    value={orderAmount === 0 ? "" : orderAmount}
                    onFocus={(e) => e.currentTarget.select()}
                    onChange={(e) => {
                      setOrderAmount(Math.max(0, Number(e.target.value) || 0));
                      setUserEditedAmount(true);
                      setUsingCartItems(false);
                    }}
                    aria-label="Order total in USD"
                    className="w-full sm:w-48 h-10 pl-7 pr-3 rounded-full bg-neutral-50 border border-neutral-300 focus:border-[#141414] text-sm font-semibold tabular-nums text-[#141414] placeholder:font-normal placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Fee & Total Summary */}
          <div ref={feeRef} className="scroll-mt-24 lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#141414] text-white border border-neutral-800 p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-neutral-800">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                    <span>Delivering to</span>
                    {quotingServer && (
                      <ArrowsClockwise
                        size={12}
                        className="animate-spin text-makro-yellow"
                      />
                    )}
                  </div>
                  <div className="text-lg sm:text-xl font-semibold text-white mt-0.5 truncate">
                    {selectedPlace.name}
                  </div>
                  <div className="text-xs text-neutral-400 truncate mt-0.5">
                    {selectedPlace.detail}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-makro-yellow text-makro-ink flex items-center justify-center flex-shrink-0">
                  <Moped size={24} weight="duotone" />
                </div>
              </div>

              {quote.deliverable ? (
                <>
                  {/* Delivery Fee */}
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="text-xs text-neutral-400">
                        Delivery fee
                      </div>
                      <div className="text-4xl sm:text-5xl font-semibold tracking-tight text-makro-yellow tabular-nums mt-1">
                        {money(quote.fee)}
                      </div>
                    </div>

                    <div className="text-right tabular-nums text-xs text-neutral-400 flex items-center gap-1.5 pb-1">
                      <Clock size={14} weight="duotone" className="text-makro-yellow" />
                      <span>~{quote.estimatedMinutes} mins</span>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="space-y-2.5 pt-4 border-t border-neutral-800 text-sm tabular-nums">
                    <div className="flex items-center justify-between text-neutral-400">
                      <span>Order total</span>
                      <span className="text-neutral-200">{money(orderAmount)}</span>
                    </div>
                    {quote.packDiscount > 0 && (
                      <div className="flex items-center justify-between text-emerald-400">
                        <span>Bundle saving</span>
                        <span>&minus;{money(quote.packDiscount)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-neutral-400">
                      <span>Delivery fee</span>
                      <span className="text-neutral-200">{money(quote.fee)}</span>
                    </div>
                    <div className="pt-2.5 border-t border-neutral-800 flex items-center justify-between font-semibold text-base text-white">
                      <span>Total with delivery</span>
                      <span className="text-lg">{money(grandTotal)}</span>
                    </div>
                  </div>

                  {/* Order CTA */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        openBuyModal({
                          title: "Order in the Lux Liquor app",
                        })
                      }
                      className="w-full min-h-[48px] px-6 rounded-full bg-makro-yellow hover:bg-makro-yellowHover text-makro-ink text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.99]"
                    >
                      <QrCode size={19} weight="duotone" />
                      <span>Order in the Lux Liquor app</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-5 space-y-3">
                  <div className="text-sm font-semibold text-amber-300 flex items-center gap-2">
                    <WarningCircle size={18} weight="duotone" />
                    <span>Outside delivery area</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed tabular-nums">
                    {quote.refusalReason}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

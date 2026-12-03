"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  type PublicPricingConfig,
  money,
} from "@/lib/catalog-types";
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
  Calculator,
  CheckCircle,
  Clock,
  Crosshair,
  MagnifyingGlass,
  MapPin,
  Moped,
  QrCode,
  ShoppingBag,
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
  const { lines, subtotal: bagSubtotal, itemCount, openBuyModal } = useShopBag();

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

  const [basketAmount, setBasketAmount] = useState<number>(
    initialSubtotal && initialSubtotal > 0 ? initialSubtotal : 25
  );
  const [userEditedBasket, setUserEditedBasket] = useState<boolean>(
    Boolean(initialSubtotal && initialSubtotal > 0)
  );
  const [usingBagItems, setUsingBagItems] = useState<boolean>(false);

  // Sync with web bag subtotal unless user explicitly typed a custom basket amount
  useEffect(() => {
    if (!userEditedBasket && bagSubtotal > 0) {
      setBasketAmount(bagSubtotal);
      setUsingBagItems(true);
    }
  }, [bagSubtotal, userEditedBasket]);

  const [serverQuote, setServerQuote] = useState<DeliveryQuoteBreakdown | null>(
    null
  );
  const [quotingServer, setQuotingServer] = useState<boolean>(false);
  const [quoteSource, setQuoteSource] = useState<string>("supabase_pricing_table");
  const [showMathDetails, setShowMathDetails] = useState<boolean>(false);
  const quoteSeqRef = useRef(0);

  // Instant optimistic calculation using the exact same formula + live Supabase pricing row,
  // immediately confirmed/overridden by Supabase's own `calculate_delivery_quote_fee` RPC!
  const localQuote = useMemo(
    () =>
      computeLiveDeliveryQuote(
        pricing,
        selectedPlace.lat,
        selectedPlace.lng,
        basketAmount
      ),
    [pricing, selectedPlace.lat, selectedPlace.lng, basketAmount]
  );

  // Live call to `/api/delivery-quote` -> Supabase `rpc/calculate_delivery_quote_fee` + `pricing` row
  useEffect(() => {
    const seq = ++quoteSeqRef.current;
    setQuotingServer(true);

    const payloadItems =
      usingBagItems && lines.length > 0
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
            subtotal: basketAmount,
            items: payloadItems,
          }),
        });
        if (res.ok && quoteSeqRef.current === seq) {
          const data = (await res.json()) as {
            quote: DeliveryQuoteBreakdown;
            pricing: PublicPricingConfig;
            resolvedSubtotal?: number;
            source?: string;
          };
          setPricing(data.pricing);
          setServerQuote(data.quote);
          if (data.source) setQuoteSource(data.source);
          if (
            usingBagItems &&
            typeof data.resolvedSubtotal === "number" &&
            Math.abs(data.resolvedSubtotal - basketAmount) >= 0.01
          ) {
            setBasketAmount(data.resolvedSubtotal);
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
  }, [selectedPlace.lat, selectedPlace.lng, basketAmount, usingBagItems, lines]);

  const quote = serverQuote ?? localQuote;

  const [searchInput, setSearchInput] = useState<string>("");
  const [suggestions, setSuggestions] = useState<PlaceSuggestionItem[]>([]);
  const [searching, setSearching] = useState<boolean>(false);
  const [locating, setLocating] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const sessionTokenRef = useRef<string>(makeSessionToken());

  // Debounced Zimbabwe place search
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
            return;
          }
        }
        setLocationError(
          "Couldn't pinpoint that street automatically. Try picking the closest suburb below."
        );
      } catch {
        setLocationError("Check your connection or pick a suburb below.");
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
              return;
            }
          }
        } catch {
          /* fall back to raw coords */
        }
        setSelectedPlace({
          name: "Your current location",
          detail: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          lat,
          lng,
        });
        setLocating(false);
      },
      () => {
        setLocating(false);
        setLocationError(
          "Location permission was declined. Type your street or choose a suburb below."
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

  const referenceRows = useMemo(() => {
    return HARARE_SUBURB_PRESETS.map((preset) => ({
      preset,
      q: computeLiveDeliveryQuote(
        pricing,
        preset.lat,
        preset.lng,
        basketAmount,
        quote.packDiscount
      ),
    }));
  }, [pricing, basketAmount, quote.packDiscount]);

  const effectiveBottles = Math.max(0, basketAmount - quote.packDiscount);
  const grandTotal =
    Math.round(
      (effectiveBottles + (quote.deliverable ? quote.fee : 0)) * 100
    ) / 100;

  return (
    <div className="min-h-screen bg-neutral-50 text-[#141414] pb-28">
      {/* Dark Hero Header */}
      <section className="pt-24 sm:pt-28 pb-12 bg-[#101010] text-white border-b border-neutral-900">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b1b1b] border border-neutral-800 text-xs font-medium text-makro-yellow mb-4 tabular-nums">
                <Calculator size={14} weight="duotone" />
                <span>
                  {quoteSource === "supabase_rpc"
                    ? "Priced live by Supabase RPC"
                    : "Synced with Supabase pricing"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                Check your delivery fee.
              </h1>
              <p className="mt-3 text-sm sm:text-base text-neutral-400 leading-relaxed">
                Calculated with the exact same Supabase pricing variables and formula as the Lux Liquor app, measured from{" "}
                <span className="text-neutral-200 font-medium">
                  {pricing.shop_address || "PaMutangaz"}
                </span>
                .
              </p>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#181818] hover:bg-neutral-800 border border-neutral-800 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 self-start lg:self-auto"
            >
              <BeerBottle size={18} weight="duotone" className="text-makro-yellow" />
              <span>Browse live shelf &amp; prices</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Calculator Grid */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address Search, GPS, Suburb Chips & Basket Amount */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Where are we delivering? */}
            <div className="rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#141414]">
                    1. Your gate or suburb
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
                    Search any street or landmark in Ruwa, Harare &amp; Chitungwiza
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleUseMyLocation}
                  disabled={locating}
                  className="min-h-[40px] px-3.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold text-[#141414] inline-flex items-center gap-1.5 transition-colors duration-150"
                >
                  <Crosshair
                    size={15}
                    weight="duotone"
                    className={locating ? "animate-spin" : ""}
                  />
                  <span>{locating ? "Locating…" : "Use my location"}</span>
                </button>
              </div>

              {/* Search Box with Dropdown */}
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
                  placeholder="Type street, landmark, or suburb (e.g. 14 Nyanga Rd, Kamfinsa, Ruwa)…"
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
                        Searching Zimbabwe addresses…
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

              {/* Quick Suburb Chips */}
              <div className="space-y-4 pt-2">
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
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150 ${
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

            {/* Step 2: Basket Subtotal (drives basket_margin, shortfall, and margin_funding in Supabase) */}
            <div className="rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#141414]">
                    2. Bottle subtotal
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 tabular-nums">
                    {pricing.free_delivery_over != null && pricing.free_delivery_over > 0
                      ? `Free delivery over ${money(pricing.free_delivery_over)}, or up to ${money(
                          pricing.max_shared_discount || 0.5
                        )} basket-margin reduction.`
                      : `Basket margin (${Math.round(
                          (pricing.default_product_margin_rate ?? 0.2) * 100
                        )}%) covers shop reserve (${money(
                          pricing.shop_reserve
                        )}) and funds up to ${money(
                          pricing.max_shared_discount || 0.5
                        )} off delivery.`}
                  </p>
                </div>

                {bagSubtotal > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setBasketAmount(bagSubtotal);
                      setUserEditedBasket(false);
                      setUsingBagItems(true);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tabular-nums transition-colors ${
                      usingBagItems
                        ? "bg-[#141414] text-white"
                        : "bg-makro-yellow/30 hover:bg-makro-yellow/50 text-[#141414]"
                    }`}
                  >
                    <ShoppingBag size={14} weight="duotone" />
                    <span>
                      My bag ({itemCount} &bull; {money(bagSubtotal)})
                    </span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[8, 15, 25, 45, 80].map((amt) => {
                  const active = !usingBagItems && Math.abs(basketAmount - amt) < 0.01;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setBasketAmount(amt);
                        setUserEditedBasket(true);
                        setUsingBagItems(false);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border tabular-nums transition-colors duration-150 ${
                        active
                          ? "bg-[#141414] text-white border-[#141414]"
                          : "bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200"
                      }`}
                    >
                      ${amt}
                    </button>
                  );
                })}

                <div className="relative flex items-center ml-auto">
                  <span className="absolute left-3.5 text-sm font-semibold text-neutral-500">
                    $
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={2000}
                    step="0.5"
                    value={basketAmount}
                    onChange={(e) => {
                      setBasketAmount(Math.max(0, Number(e.target.value) || 0));
                      setUserEditedBasket(true);
                      setUsingBagItems(false);
                    }}
                    aria-label="Custom bottle subtotal in USD"
                    className="w-28 h-10 pl-7 pr-3 rounded-xl bg-neutral-50 border border-neutral-300 focus:border-[#141414] text-sm font-semibold tabular-nums text-[#141414] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Supabase Quote Breakdown */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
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
                  {/* Main Fee Figure */}
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <div className="text-xs text-neutral-400">
                        Delivery fee
                      </div>
                      <div className="text-4xl sm:text-5xl font-semibold tracking-tight text-makro-yellow tabular-nums mt-1">
                        {quote.fee === 0 ? "FREE" : money(quote.fee)}
                      </div>
                    </div>

                    <div className="text-right tabular-nums">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-800 text-xs font-medium text-neutral-200">
                        <MapPin size={13} weight="duotone" className="text-makro-yellow" />
                        <span>{quote.distanceKm.toFixed(2)} km</span>
                      </div>
                      <div className="text-xs text-neutral-400 mt-2 flex items-center justify-end gap-1">
                        <Clock size={13} weight="duotone" />
                        <span>Est. ~{quote.estimatedMinutes} mins</span>
                      </div>
                    </div>
                  </div>

                  {/* Free radius / Free threshold / Margin discount callout */}
                  {quote.freeWaiver &&
                    quote.freeWaiverReason === "within_free_radius" && (
                      <div className="rounded-2xl bg-emerald-950/60 border border-emerald-800/60 px-4 py-3 text-xs text-emerald-200 flex items-center gap-2.5 tabular-nums">
                        <CheckCircle
                          size={18}
                          weight="duotone"
                          className="text-emerald-400 flex-shrink-0"
                        />
                        <span>
                          Inside our{" "}
                          <strong>{quote.freeDeliveryRadiusKm} km</strong> free-delivery
                          radius around {pricing.shop_address}.
                        </span>
                      </div>
                    )}

                  {quote.freeWaiver &&
                    quote.freeWaiverReason === "basket_threshold" &&
                    quote.freeDeliveryOver != null && (
                      <div className="rounded-2xl bg-emerald-950/60 border border-emerald-800/60 px-4 py-3 text-xs text-emerald-200 flex items-center gap-2.5 tabular-nums">
                        <CheckCircle
                          size={18}
                          weight="duotone"
                          className="text-emerald-400 flex-shrink-0"
                        />
                        <span>
                          Free delivery unlocked on baskets of{" "}
                          <strong>{money(quote.freeDeliveryOver)}</strong> or more.
                        </span>
                      </div>
                    )}

                  {!quote.freeWaiver && quote.marginDiscount > 0 && (
                    <div className="rounded-2xl bg-neutral-900 border border-neutral-800 px-4 py-3 text-xs text-neutral-300 flex items-center justify-between gap-2 tabular-nums">
                      <span>Basket margin discount applied</span>
                      <span className="font-semibold text-emerald-400">
                        &minus;{money(quote.marginDiscount)}
                      </span>
                    </div>
                  )}

                  {/* Full Order Estimate */}
                  <div className="space-y-2.5 pt-4 border-t border-neutral-800 text-sm tabular-nums">
                    <div className="flex items-center justify-between text-neutral-400">
                      <span>Bottle subtotal</span>
                      <span className="text-neutral-200">{money(basketAmount)}</span>
                    </div>
                    {quote.packDiscount > 0 && (
                      <div className="flex items-center justify-between text-emerald-400">
                        <span>Pack saving</span>
                        <span>&minus;{money(quote.packDiscount)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-neutral-400">
                      <span>Delivery fee ({quote.distanceKm.toFixed(1)} km)</span>
                      <span className="text-neutral-200">
                        {quote.fee === 0 ? "$0.00" : money(quote.fee)}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-neutral-800 flex items-center justify-between font-semibold text-base text-white">
                      <span>Estimated gate total</span>
                      <span className="text-lg">{money(grandTotal)}</span>
                    </div>
                  </div>

                  {/* Transparent Supabase Calculation Breakdown Toggle */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setShowMathDetails((v) => !v)}
                      className="text-xs text-neutral-400 hover:text-neutral-200 underline underline-offset-4 transition-colors"
                    >
                      {showMathDetails
                        ? "Hide Supabase calculation breakdown"
                        : "Show how this fee is calculated"}
                    </button>

                    {showMathDetails && (
                      <div className="mt-3 rounded-2xl bg-[#1b1b1b] border border-neutral-800 p-4 space-y-1.5 text-xs text-neutral-400 tabular-nums">
                        <div className="flex justify-between">
                          <span>Tariff mode (`pricing_mode`)</span>
                          <span className="text-neutral-200 capitalize">
                            {pricing.pricing_mode}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>
                            Distance (`road_factor` &times;{pricing.road_factor})
                          </span>
                          <span className="text-neutral-200">
                            {quote.distanceMetres.toLocaleString()} m ({quote.distanceKm.toFixed(2)} km)
                          </span>
                        </div>
                        {!quote.freeWaiver && (
                          <>
                            <div className="flex justify-between">
                              <span>Distance tariff</span>
                              <span className="text-neutral-200">
                                {money(quote.baseTariff)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Protected fee (trip cost + buffer + shortfall)</span>
                              <span className="text-neutral-200">
                                {money(quote.protectedFee)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Margin discount (`discount_share`)</span>
                              <span className="text-emerald-400">
                                &minus;{money(quote.marginDiscount)}
                              </span>
                            </div>
                            <div className="flex justify-between pt-1 border-t border-neutral-800 text-neutral-200 font-medium">
                              <span>Rounded up to {money(pricing.rounding)}</span>
                              <span>{money(quote.fee)}</span>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        openBuyModal({
                          title: `Order to ${selectedPlace.name} in the Lux Liquor app`,
                        })
                      }
                      className="w-full min-h-[48px] px-6 rounded-full bg-makro-yellow hover:bg-makro-yellowHover text-makro-ink text-sm font-semibold inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.99]"
                    >
                      <QrCode size={19} weight="duotone" />
                      <span>Order in the Lux Liquor app</span>
                    </button>

                    <p className="text-[11px] text-neutral-500 text-center leading-relaxed">
                      Quotes in the app lock in for 5 minutes at checkout (`order_quotes`). Pay with EcoCash, swipe, or cash.
                    </p>
                  </div>
                </>
              ) : (
                <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-5 space-y-3">
                  <div className="text-sm font-semibold text-amber-300 flex items-center gap-2">
                    <WarningCircle size={18} weight="duotone" />
                    <span>Delivery unavailable for this pin</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed tabular-nums">
                    {quote.refusalReason}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Suburb Reference Table */}
        <section className="mt-16 rounded-3xl bg-white border border-neutral-200 p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#141414]">
                Ruwa &amp; Greater Harare fee guide
              </h2>
              <p className="text-sm text-neutral-500 mt-1 tabular-nums">
                Calculated from {pricing.shop_address} using live Supabase pricing for a{" "}
                <strong>{money(basketAmount)}</strong> basket (tap any row to load exact RPC quote)
              </p>
            </div>
            {pricing.free_metres > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900 tabular-nums self-start sm:self-auto">
                Free within {(pricing.free_metres / 1000).toFixed(1).replace(/\.0$/, "")} km of {pricing.shop_address}
              </span>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm tabular-nums">
              <thead>
                <tr className="border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-400">
                  <th className="py-3 pr-4 font-semibold">Area / Suburb</th>
                  <th className="py-3 px-4 font-semibold">Corridor</th>
                  <th className="py-3 px-4 font-semibold">Distance</th>
                  <th className="py-3 px-4 font-semibold">Est. Time</th>
                  <th className="py-3 pl-4 font-semibold text-right">
                    Delivery Fee
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {referenceRows.map(({ preset, q }) => {
                  const isSelected = selectedPlace.presetId === preset.id;
                  return (
                    <tr
                      key={preset.id}
                      onClick={() => handleSelectPreset(preset)}
                      className={`cursor-pointer transition-colors duration-100 ${
                        isSelected ? "bg-makro-yellow/15" : "hover:bg-neutral-50"
                      }`}
                    >
                      <td className="py-3.5 pr-4 font-semibold text-[#141414]">
                        {preset.name}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-500 text-xs sm:text-sm">
                        {preset.zone}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-600">
                        {q.distanceKm.toFixed(1)} km
                      </td>
                      <td className="py-3.5 px-4 text-neutral-600">
                        ~{q.estimatedMinutes} mins
                      </td>
                      <td className="py-3.5 pl-4 text-right font-semibold">
                        {!q.deliverable ? (
                          <span className="text-neutral-400">Collection</span>
                        ) : q.fee === 0 ? (
                          <span className="text-emerald-700">FREE</span>
                        ) : (
                          <span className="text-[#141414]">{money(q.fee)}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

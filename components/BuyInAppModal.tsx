"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useShopBag } from "./ShopBagProvider";
import { QrCodeSvg } from "./QrCodeSvg";
import {
  StoreBadge,
  GOOGLE_PLAY_URL,
  TESTFLIGHT_URL,
} from "./StoreBadges";
import { money, resolveShotSrc } from "@/lib/catalog-types";
import {
  X,
  QrCode,
  Calculator,
  Minus,
  Plus,
  Trash,
  BeerBottle,
  CaretRight,
} from "./Icons";

export function BuyInAppModal() {
  const {
    buyModal,
    closeBuyModal,
    lines,
    setQuantity,
    clearBag,
  } = useShopBag();

  useEffect(() => {
    if (!buyModal.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBuyModal();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [buyModal.open, closeBuyModal]);

  if (!buyModal.open) return null;

  const activeItems =
    buyModal.directItems && buyModal.directItems.length > 0
      ? buyModal.directItems
      : lines;

  const totalItems = activeItems.reduce((sum, i) => sum + i.quantity, 0);
  const itemsTotal =
    Math.round(
      activeItems.reduce((sum, i) => sum + i.price * i.quantity, 0) * 100
    ) / 100;
  const isCartBacked = !buyModal.directItems;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lux-buy-modal-title"
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-5 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBuyModal();
      }}
    >
      <div className="relative w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#141414] text-white border border-white/15 shadow-2xl">
        {/* Top bar — self-descriptive title only, no description */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-7 py-5 bg-[#141414]/95 backdrop-blur-md border-b border-neutral-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-makro-yellow text-makro-ink flex items-center justify-center flex-shrink-0">
              <QrCode size={22} weight="duotone" />
            </div>
            <h2
              id="lux-buy-modal-title"
              className="text-lg sm:text-xl font-semibold tracking-tight text-white truncate"
            >
              {buyModal.sourceTitle || "Scan or tap to order in the Lux Liquor app"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBuyModal}
            aria-label="Close modal"
            className="min-w-[40px] min-h-[40px] rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 hover:text-white flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          {/* Cart Summary */}
          {activeItems.length > 0 && (
            <div className="rounded-2xl bg-[#1b1b1b] border border-neutral-800 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 tabular-nums">
                  Your cart ({totalItems} {totalItems === 1 ? "item" : "items"})
                </div>
                {isCartBacked && lines.length > 0 && (
                  <button
                    type="button"
                    onClick={clearBag}
                    className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-white transition-colors duration-150"
                  >
                    <Trash size={14} />
                    <span>Clear cart</span>
                  </button>
                )}
              </div>

              <div className="divide-y divide-neutral-800/80 max-h-48 overflow-y-auto pr-1">
                {activeItems.map((item) => {
                  const imgSrc = resolveShotSrc(item.shot);
                  return (
                    <div
                      key={item.id}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center flex-shrink-0 overflow-hidden">
                          {imgSrc ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={imgSrc}
                              alt={item.name}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <BeerBottle
                              size={20}
                              weight="duotone"
                              className="text-neutral-400"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-white truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-neutral-400 tabular-nums">
                            {item.size} &bull; {money(item.price)}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 flex-shrink-0">
                        {isCartBacked ? (
                          <div className="inline-flex items-center rounded-full bg-neutral-900 border border-neutral-700 h-8 px-1">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(item.id, item.quantity - 1)
                              }
                              aria-label={`Decrease ${item.name}`}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-neutral-300 hover:text-white"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-2 text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(item.id, item.quantity + 1)
                              }
                              aria-label={`Increase ${item.name}`}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-neutral-300 hover:text-white"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-neutral-400 tabular-nums">
                            &times;{item.quantity}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-white tabular-nums w-16 text-right">
                          {money(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 pt-3 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-neutral-400">Cart total</div>
                  <div className="text-xl font-semibold text-makro-yellow tabular-nums">
                    {money(itemsTotal)}
                  </div>
                </div>
                <Link
                  href={`/delivery-fee?subtotal=${itemsTotal.toFixed(2)}`}
                  onClick={closeBuyModal}
                  className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-200 hover:text-makro-yellow underline underline-offset-4 transition-colors duration-150"
                >
                  <Calculator size={16} weight="duotone" className="text-makro-yellow" />
                  <span>Calculate for your cart</span>
                  <CaretRight
                    size={14}
                    weight="bold"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          )}

          {/* Dual QR Cards: Self-descriptive titles + QR + Store Button ONLY */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Android Google Play */}
            <div className="rounded-2xl bg-white text-[#141414] p-5 flex flex-col items-center text-center gap-4">
              <h3 className="text-base font-semibold tracking-tight text-[#141414]">
                Scan or tap for Android
              </h3>
              <QrCodeSvg
                value={GOOGLE_PLAY_URL}
                size={132}
                label="QR code to download Lux Liquor on Google Play"
              />
              <StoreBadge type="google-play" size="sm" href={GOOGLE_PLAY_URL} />
            </div>

            {/* iPhone TestFlight */}
            <div className="rounded-2xl bg-white text-[#141414] p-5 flex flex-col items-center text-center gap-4">
              <h3 className="text-base font-semibold tracking-tight text-[#141414]">
                Scan or tap for iPhone
              </h3>
              <QrCodeSvg
                value={TESTFLIGHT_URL}
                size={132}
                label="QR code to join Lux Liquor on Apple TestFlight"
              />
              <StoreBadge type="testflight" size="sm" href={TESTFLIGHT_URL} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

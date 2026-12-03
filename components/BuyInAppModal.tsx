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
  CheckCircle,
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

  const totalBottles = activeItems.reduce((sum, i) => sum + i.quantity, 0);
  const itemsTotal =
    Math.round(
      activeItems.reduce((sum, i) => sum + i.price * i.quantity, 0) * 100
    ) / 100;
  const isBagBacked = !buyModal.directItems;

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
      <div className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#141414] text-white border border-white/15 shadow-2xl">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-5 bg-[#141414]/95 backdrop-blur-md border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-makro-yellow text-makro-ink flex items-center justify-center flex-shrink-0">
              <QrCode size={22} weight="duotone" />
            </div>
            <div>
              <h2
                id="lux-buy-modal-title"
                className="text-lg sm:text-xl font-semibold tracking-tight text-white"
              >
                {buyModal.sourceTitle || "Complete your order in the Lux Liquor app"}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400">
                Orders, live map tracking, and gate PIN handovers run inside the mobile app.
              </p>
            </div>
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

        <div className="p-6 sm:p-8 space-y-7">
          {/* Selected Items & Shelf Price Summary */}
          {activeItems.length > 0 && (
            <div className="rounded-2xl bg-[#1b1b1b] border border-neutral-800 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 tabular-nums">
                  Your selection ({totalBottles}{" "}
                  {totalBottles === 1 ? "item" : "items"})
                </div>
                {isBagBacked && lines.length > 0 && (
                  <button
                    type="button"
                    onClick={clearBag}
                    className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-white transition-colors duration-150"
                  >
                    <Trash size={14} />
                    <span>Clear bag</span>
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
                            {item.size} &bull; {money(item.price)} each
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 flex-shrink-0">
                        {isBagBacked ? (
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
                  <div className="text-xs text-neutral-400">Shelf subtotal</div>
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
                  <span>Calculate delivery fee for this bag</span>
                  <CaretRight
                    size={14}
                    weight="bold"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          )}

          {/* Dual QR Codes: Android Google Play + iPhone Apple TestFlight */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Android Google Play */}
            <div className="rounded-2xl bg-white text-[#141414] p-5 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-4">
                <QrCodeSvg
                  value={GOOGLE_PLAY_URL}
                  size={116}
                  label="QR code to download Lux Liquor on Google Play"
                />
                <div className="min-w-0">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 mb-2">
                    Android
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-[#141414] mb-1">
                    Get it on Google Play
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Point your Android camera at the QR code or tap below to install from Google Play.
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-neutral-200 flex items-center justify-between gap-3">
                <StoreBadge type="google-play" size="sm" href={GOOGLE_PLAY_URL} />
                <span className="text-[11px] text-neutral-500">Direct install</span>
              </div>
            </div>

            {/* iPhone TestFlight */}
            <div className="rounded-2xl bg-white text-[#141414] p-5 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-4">
                <QrCodeSvg
                  value={TESTFLIGHT_URL}
                  size={116}
                  label="QR code to join Lux Liquor on Apple TestFlight"
                />
                <div className="min-w-0">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-makro-yellow text-makro-ink mb-2">
                    iPhone &bull; iOS
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-[#141414] mb-1">
                    Join on Apple TestFlight
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Scan with your iPhone camera or open our Apple TestFlight invite link.
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-neutral-200 flex items-center justify-between gap-3">
                <StoreBadge type="testflight" size="sm" href={TESTFLIGHT_URL} />
                <Link
                  href="/download"
                  onClick={closeBuyModal}
                  className="text-xs font-medium text-[#141414] underline underline-offset-4 hover:text-neutral-600"
                >
                  Full iOS guide
                </Link>
              </div>
            </div>
          </div>

          {/* Step-by-step Instructions */}
          <div className="rounded-2xl bg-[#1b1b1b] border border-neutral-800 p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-makro-yellow mb-3.5">
              How to install &amp; place your order
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-neutral-800 text-white text-xs font-semibold flex items-center justify-center flex-shrink-0 tabular-nums">
                  1
                </span>
                <p className="text-neutral-300 leading-relaxed">
                  <strong className="text-white font-semibold">Install the app:</strong>{" "}
                  Android installs straight from Google Play. On iPhone, install free{" "}
                  <span className="text-white">Apple TestFlight</span> first, then open our invite link.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-neutral-800 text-white text-xs font-semibold flex items-center justify-center flex-shrink-0 tabular-nums">
                  2
                </span>
                <p className="text-neutral-300 leading-relaxed">
                  <strong className="text-white font-semibold">Register &amp; pin your gate:</strong>{" "}
                  Sign in with your phone number, drop your gate pin, and add your bottles.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-neutral-800 text-white text-xs font-semibold flex items-center justify-center flex-shrink-0 tabular-nums">
                  3
                </span>
                <p className="text-neutral-300 leading-relaxed">
                  <strong className="text-white font-semibold">Pay &amp; receive at the gate:</strong>{" "}
                  Pay with EcoCash on your phone, Visa/Mastercard swipe, or cash at the gate with your 4-digit code.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3.5 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle size={15} weight="duotone" className="text-makro-yellow" />
                Live shelf prices &amp; stock match the mobile app directly.
              </span>
              <span className="tabular-nums">18+ photo ID checked at handover</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

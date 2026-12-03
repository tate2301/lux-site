"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useShopBag } from "./ShopBagProvider";
import { money, resolveShotSrc } from "@/lib/catalog-types";
import {
  X,
  BeerBottle,
  Heart,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  CaretRight,
  Tag,
} from "./Icons";

export function BottleQuickPreviewModal() {
  const {
    previewProduct,
    closePreview,
    addItem,
    quantityOf,
    isSaved,
    toggleSaved,
    openBuyModal,
  } = useShopBag();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [previewProduct?.id]);

  useEffect(() => {
    if (!previewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreview();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewProduct, closePreview]);

  if (!previewProduct) return null;

  const p = previewProduct;
  const src = resolveShotSrc(p.shot);
  const inBag = quantityOf(p.id);
  const saved = isSaved(p.id);
  const maxAdd =
    p.stockCount != null && p.stockCount > 0 ? p.stockCount : 24;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lux-preview-title"
      className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center p-0 sm:p-5 bg-black/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePreview();
      }}
    >
      <div className="relative w-full sm:max-w-2xl overflow-hidden rounded-t-3xl sm:rounded-3xl bg-white text-[#141414] shadow-2xl border border-neutral-200">
        {/* Top actions */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleSaved(p)}
            aria-label={saved ? "Remove from saved" : "Save bottle"}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-150 ${
              saved
                ? "bg-red-50 border-red-200 text-red-600"
                : "bg-white/90 border-neutral-200 text-neutral-600 hover:text-[#141414]"
            }`}
          >
            <Heart size={18} weight={saved ? "fill" : "regular"} />
          </button>
          <button
            type="button"
            onClick={closePreview}
            aria-label="Close preview"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors duration-150"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12">
          {/* Studio white packshot area */}
          <div className="sm:col-span-5 bg-white p-8 flex items-center justify-center relative border-b sm:border-b-0 sm:border-r border-neutral-100 min-h-[240px]">
            <div className="absolute bottom-6 w-28 h-3 rounded-full bg-black/[0.04]" />
            {src ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={src}
                alt={p.name}
                className={`max-h-56 w-auto object-contain select-none ${
                  p.out ? "opacity-50 grayscale" : ""
                }`}
              />
            ) : (
              <BeerBottle size={64} weight="duotone" className="text-neutral-300" />
            )}
          </div>

          {/* Details */}
          <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    p.out
                      ? "bg-neutral-200 text-neutral-600"
                      : p.low
                      ? "bg-amber-100 text-amber-900"
                      : "bg-emerald-100 text-emerald-900"
                  }`}
                >
                  {p.out ? "Out of stock" : p.low || p.stock || "In stock"}
                </span>
                {p.badge && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-makro-yellow text-makro-ink">
                    <Tag size={12} weight="duotone" />
                    {p.badge}
                  </span>
                )}
                {p.compareAt && p.compareAt > p.price && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700 tabular-nums">
                    Save {money(p.compareAt - p.price)}
                  </span>
                )}
              </div>

              <h3
                id="lux-preview-title"
                className="text-2xl font-semibold tracking-tight text-[#141414] leading-snug"
              >
                {p.name}
              </h3>

              <div className="mt-1.5 flex flex-wrap items-center gap-2.5 text-sm text-neutral-500 tabular-nums">
                <span>{p.size}</span>
                {p.abv && (
                  <>
                    <span>&bull;</span>
                    <span>{p.abv} ABV</span>
                  </>
                )}
                {p.sizeNote && (
                  <>
                    <span>&bull;</span>
                    <span>{p.sizeNote}</span>
                  </>
                )}
              </div>

              <div className="mt-4 flex items-baseline gap-2.5 tabular-nums">
                <span className="text-3xl font-semibold text-[#141414]">
                  {money(p.price)}
                </span>
                {p.compareAt && p.compareAt > p.price && (
                  <span className="text-base text-neutral-400 line-through">
                    {money(p.compareAt)}
                  </span>
                )}
              </div>

              {p.blurb && (
                <p className="mt-3 text-sm text-neutral-600 leading-relaxed line-clamp-3">
                  {p.blurb}
                </p>
              )}
            </div>

            <div className="space-y-3 pt-3 border-t border-neutral-100">
              {!p.out && (
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex items-center rounded-full border border-neutral-300 h-11 px-1.5 bg-neutral-50">
                    <button
                      type="button"
                      onClick={() => setQty((n) => Math.max(1, n - 1))}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-700 hover:bg-neutral-200"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((n) => Math.min(maxAdd, n + 1))}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-700 hover:bg-neutral-200"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addItem(p, qty);
                      closePreview();
                    }}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#141414] text-sm font-semibold transition-colors duration-150"
                  >
                    <ShoppingBag size={17} weight="duotone" />
                    <span>
                      {inBag > 0 ? `Add (${inBag} in bag)` : "Add to bag"}
                    </span>
                  </button>
                </div>
              )}

              <button
                type="button"
                disabled={p.out}
                onClick={() => {
                  addItem(p, qty);
                  openBuyModal({
                    title: `Buy ${p.name} in the Lux Liquor app`,
                  });
                }}
                className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 rounded-full text-sm font-semibold transition-[background-color,transform] duration-150 tabular-nums ${
                  p.out
                    ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                    : "bg-makro-yellow hover:bg-makro-yellowHover text-makro-ink active:scale-[0.99]"
                }`}
              >
                <QrCode size={18} weight="duotone" />
                <span>
                  {p.out
                    ? "Currently out of stock"
                    : `Buy now · ${money(p.price * qty)}`}
                </span>
              </button>

              <Link
                href={`/shop/${encodeURIComponent(p.id)}`}
                onClick={closePreview}
                className="group w-full pt-1 inline-flex items-center justify-center gap-1 text-xs sm:text-sm font-medium text-neutral-700 hover:text-[#141414] underline underline-offset-4"
              >
                <span>See bottle details, sizes &amp; pairings</span>
                <CaretRight
                  size={14}
                  weight="bold"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { memo } from "react";
import Link from "next/link";
import {
  type CatalogProduct,
  money,
  resolveShotSrc,
} from "@/lib/catalog-types";
import { useShopBag, useShopBagActions } from "./ShopBagProvider";
import {
  BeerBottle,
  Eye,
  Heart,
  Minus,
  Plus,
  QrCode,
} from "./Icons";

export interface CatalogBottleCardViewProps {
  product: CatalogProduct;
  aisleLabel?: string;
  compact?: boolean;
  qty: number;
  saved: boolean;
}

/**
 * Memoized card view driven purely by primitive `qty` / `saved` props + stable
 * action callbacks so scrolling and cart updates never re-render unrelated cards.
 */
export const CatalogBottleCardMemo = memo(function CatalogBottleCardView({
  product: p,
  aisleLabel,
  compact = false,
  qty,
  saved,
}: CatalogBottleCardViewProps) {
  const {
    addItem,
    setQuantity,
    toggleSaved,
    openPreview,
    openBuyModal,
  } = useShopBagActions();

  const imgSrc = resolveShotSrc(p.shot);

  return (
    <article className="energy-product-card group relative flex flex-col rounded-2xl bg-white text-[#141414] border border-neutral-200/90 hover:border-neutral-300 shadow-sm transition-colors duration-150 overflow-hidden h-full">
      {/* Top badges & quick actions */}
      <div className="relative bg-white pt-3 px-3">
        <div className="flex items-center justify-between gap-2 z-10 relative min-h-[32px]">
          <div className="flex items-center gap-1.5 overflow-hidden">
            {p.out ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-neutral-200 text-neutral-600 whitespace-nowrap">
                Out of stock
              </span>
            ) : p.low ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900 tabular-nums whitespace-nowrap">
                {p.low}
              </span>
            ) : /chilled/i.test(p.stock) ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-100 text-sky-900 whitespace-nowrap">
                Chilled
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-800 whitespace-nowrap">
                In stock
              </span>
            )}

            {p.compareAt && p.compareAt > p.price ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-100 text-red-700 tabular-nums whitespace-nowrap">
                Save {money(p.compareAt - p.price)}
              </span>
            ) : p.badge ? (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-makro-yellow text-makro-ink truncate">
                {p.badge}
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              type="button"
              onClick={() => openPreview(p)}
              aria-label={`Quick preview ${p.name}`}
              title="Quick preview"
              className="w-8 h-8 rounded-full bg-neutral-100/90 hover:bg-neutral-200 text-neutral-600 hover:text-[#141414] flex items-center justify-center transition-colors duration-150"
            >
              <Eye size={15} weight="duotone" />
            </button>
            <button
              type="button"
              onClick={() => toggleSaved(p)}
              aria-label={saved ? `Unsave ${p.name}` : `Save ${p.name}`}
              title={saved ? "Saved" : "Save"}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 ${
                saved
                  ? "bg-red-50 text-red-600"
                  : "bg-neutral-100/90 hover:bg-neutral-200 text-neutral-500 hover:text-[#141414]"
              }`}
            >
              <Heart size={15} weight={saved ? "fill" : "regular"} />
            </button>
          </div>
        </div>

        {/* Item Image Link */}
        <Link
          href={`/shop/${encodeURIComponent(p.id)}`}
          prefetch={false}
          className={`relative flex items-center justify-center w-full ${
            compact ? "h-40" : "h-48 sm:h-52"
          } py-3 focus:outline-none`}
        >
          <div className="absolute bottom-2.5 w-20 h-2.5 rounded-full bg-black/[0.04]" />
          {imgSrc ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={imgSrc}
              alt={`${p.name} ${p.size}`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={`max-h-full max-w-[82%] object-contain select-none ${
                p.out ? "opacity-45 grayscale" : ""
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-neutral-300 gap-1">
              <BeerBottle size={44} weight="duotone" />
            </div>
          )}
        </Link>
      </div>

      {/* Item Info & Actions */}
      <div className="flex-1 flex flex-col justify-between px-4 pb-4 pt-2 border-t border-neutral-100">
        <div>
          <Link
            href={`/shop/${encodeURIComponent(p.id)}`}
            prefetch={false}
            className="block focus:outline-none"
          >
            <h3 className="min-h-[2.5rem] text-sm sm:text-[15px] font-semibold tracking-tight text-[#141414] leading-snug line-clamp-2 group-hover:underline underline-offset-2">
              {p.name}
            </h3>
          </Link>
          <div className="mt-1 h-4 flex items-center gap-1.5 text-xs text-neutral-500 tabular-nums overflow-hidden">
            <span className="flex-shrink-0">{p.size}</span>
            {p.abv ? (
              <>
                <span className="flex-shrink-0">&bull;</span>
                <span className="truncate">{p.abv}</span>
              </>
            ) : aisleLabel ? (
              <>
                <span className="flex-shrink-0">&bull;</span>
                <span className="truncate">{aisleLabel}</span>
              </>
            ) : null}
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-neutral-100 space-y-2.5">
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-lg font-semibold text-[#141414]">
              {money(p.price)}
            </span>
            {p.compareAt && p.compareAt > p.price && (
              <span className="text-xs text-neutral-400 line-through">
                {money(p.compareAt)}
              </span>
            )}
          </div>

          {p.out ? (
            <Link
              href={`/shop/${encodeURIComponent(p.id)}`}
              prefetch={false}
              className="w-full min-h-[38px] rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 text-xs font-medium inline-flex items-center justify-center transition-colors duration-150"
            >
              See similar
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              {qty > 0 ? (
                <div className="inline-flex items-center justify-between rounded-full bg-neutral-100 border border-neutral-200 h-[38px] px-1 flex-1">
                  <button
                    type="button"
                    onClick={() => setQuantity(p.id, qty - 1)}
                    aria-label={`Remove one ${p.name}`}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#141414] hover:bg-white transition-colors"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="text-xs font-semibold tabular-nums px-1">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(p.id, qty + 1)}
                    aria-label={`Add another ${p.name}`}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#141414] hover:bg-white transition-colors"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => addItem(p, 1)}
                  className="flex-1 min-h-[38px] px-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#141414] text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors duration-150"
                >
                  <Plus size={13} weight="bold" />
                  <span>Cart</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (qty === 0) addItem(p, 1);
                  openBuyModal({
                    items:
                      qty > 0
                        ? undefined
                        : [
                            {
                              id: p.id,
                              name: p.name,
                              size: p.size,
                              price: p.price,
                              aisle: p.aisle,
                              shot: p.shot,
                              quantity: 1,
                              maxStock: p.stockCount,
                            },
                          ],
                    title: `Buy ${p.name} in the Lux Liquor app`,
                  });
                }}
                className="flex-1 min-h-[38px] px-3 rounded-full bg-makro-yellow hover:bg-makro-yellowHover text-makro-ink text-xs font-semibold inline-flex items-center justify-center gap-1 transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                <QrCode size={14} weight="duotone" />
                <span>Buy</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
});

interface CatalogBottleCardProps {
  product: CatalogProduct;
  aisleLabel?: string;
  compact?: boolean;
}

export function CatalogBottleCard({
  product,
  aisleLabel,
  compact = false,
}: CatalogBottleCardProps) {
  const { quantityOf, isSaved } = useShopBag();
  return (
    <CatalogBottleCardMemo
      product={product}
      aisleLabel={aisleLabel}
      compact={compact}
      qty={quantityOf(product.id)}
      saved={isSaved(product.id)}
    />
  );
}

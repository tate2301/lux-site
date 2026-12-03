"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShopBag } from "./ShopBagProvider";
import { money } from "@/lib/catalog-types";
import { ShoppingBag, QrCode, Calculator } from "./Icons";

export function FloatingBagBar() {
  const pathname = usePathname();
  const { itemCount, subtotal, openBuyModal } = useShopBag();

  const showOnRoute =
    pathname?.startsWith("/shop") || pathname?.startsWith("/delivery-fee");

  if (!showOnRoute || itemCount === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 pointer-events-none flex justify-center">
      <div className="pointer-events-auto w-full max-w-2xl rounded-2xl bg-[#141414]/95 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)] px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-white">
        <button
          type="button"
          onClick={() =>
            openBuyModal({ title: "Order your bag in the Lux Liquor app" })
          }
          className="flex items-center gap-3 min-w-0 text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-makro-yellow text-makro-ink flex items-center justify-center flex-shrink-0 relative">
            <ShoppingBag size={20} weight="duotone" />
            <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#141414] text-white border border-white/20 text-[11px] font-semibold flex items-center justify-center tabular-nums">
              {itemCount}
            </span>
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white tabular-nums">
              {itemCount} {itemCount === 1 ? "bottle" : "bottles"} &bull;{" "}
              {money(subtotal)}
            </div>
            <div className="text-xs text-neutral-400 truncate">
              Shelf subtotal &bull; Tap to view bag or scan QR to order
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2 flex-shrink-0">
          {!pathname?.startsWith("/delivery-fee") && (
            <Link
              href={`/delivery-fee?subtotal=${subtotal.toFixed(2)}`}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-xs font-medium text-neutral-200 transition-colors duration-150"
            >
              <Calculator size={15} weight="duotone" className="text-makro-yellow" />
              <span>Delivery fee</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() =>
              openBuyModal({ title: "Order your bag in the Lux Liquor app" })
            }
            className="min-h-[40px] px-4 sm:px-5 rounded-full bg-makro-yellow hover:bg-makro-yellowHover text-makro-ink text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-[background-color,transform] duration-150 active:scale-[0.98]"
          >
            <QrCode size={17} weight="duotone" />
            <span>Buy now</span>
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useShopBag } from "./ShopBagProvider";
import { List, X, DeviceMobile, ShoppingBag } from "@/components/Icons";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, openBuyModal } = useShopBag();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#101010]/85 backdrop-blur-xl border-b border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav className="h-16 sm:h-20 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
          >
            <div className="relative h-7 w-28 sm:h-8 sm:w-32">
              <Image
                src="/brand/logo.png"
                alt="Lux Liquor"
                fill
                priority
                className="object-contain object-left filter invert brightness-200"
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-7 text-sm text-neutral-300 font-medium">
            <Link
              href="/shop"
              className="text-white hover:text-makro-yellow transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              Shop Catalog
            </Link>
            <Link
              href="/delivery-fee"
              className="hover:text-white transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              Delivery Fee
            </Link>
            <Link
              href="/#how-it-works"
              className="hover:text-white transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              How it works
            </Link>
            <Link
              href="/#zones"
              className="hover:text-white transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              Harare &amp; Beyond
            </Link>
            <Link
              href="/partners"
              className="hover:text-white transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              Lux Partners
            </Link>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden sm:flex items-center gap-3.5">
            {itemCount > 0 && (
              <button
                type="button"
                onClick={() =>
                  openBuyModal({ title: "Order your bag in the Lux Liquor app" })
                }
                aria-label={`View bag with ${itemCount} items`}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-full bg-[#1a1a1a] hover:bg-neutral-800 border border-neutral-800 text-xs font-semibold text-white transition-colors duration-150 tabular-nums"
              >
                <ShoppingBag size={17} weight="duotone" className="text-makro-yellow" />
                <span>Bag ({itemCount})</span>
              </button>
            )}
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] text-sm font-semibold px-5 py-2.5 rounded-full bg-makro-yellow text-makro-ink hover:bg-makro-yellowHover transition-[background-color,transform] duration-150 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]"
            >
              <DeviceMobile size={17} weight="duotone" />
              Get the app
            </Link>
          </div>

          {/* Mobile actions: bag + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            {itemCount > 0 && (
              <button
                type="button"
                onClick={() =>
                  openBuyModal({ title: "Order your bag in the Lux Liquor app" })
                }
                aria-label={`View bag (${itemCount})`}
                className="min-h-[40px] px-3 rounded-full bg-[#1a1a1a] border border-neutral-800 text-xs font-semibold text-white inline-flex items-center gap-1.5 tabular-nums"
              >
                <ShoppingBag size={16} weight="duotone" className="text-makro-yellow" />
                <span>{itemCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={22} /> : <List size={22} />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden pb-6 pt-3 border-t border-white/10">
            <div className="flex flex-col gap-1 text-base font-medium">
              <Link
                href="/shop"
                onClick={() => setMobileOpen(false)}
                className="text-white hover:text-makro-yellow min-h-[44px] flex items-center font-semibold"
              >
                Shop Catalog &amp; Prices
              </Link>
              <Link
                href="/delivery-fee"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white min-h-[44px] flex items-center"
              >
                Delivery Fee Calculator
              </Link>
              <Link
                href="/#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white min-h-[44px] flex items-center"
              >
                How it works
              </Link>
              <Link
                href="/#zones"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white min-h-[44px] flex items-center"
              >
                Harare &amp; Beyond
              </Link>
              <Link
                href="/partners"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white min-h-[44px] flex items-center"
              >
                Lux Partners
              </Link>
              <div className="pt-3 mt-2 border-t border-neutral-800 flex flex-col gap-3">
                <Link
                  href="/download"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full bg-makro-yellow text-makro-ink font-semibold text-sm hover:bg-makro-yellowHover transition-colors duration-150"
                >
                  Get the app
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

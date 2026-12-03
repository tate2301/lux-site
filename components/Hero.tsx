import React from "react";
import Link from "next/link";
import { StoreBadge, TESTFLIGHT_URL, GOOGLE_PLAY_URL } from "./StoreBadges";
import { PhoneMockup } from "./PhoneMockup";
import { BeerBottle, Calculator, CaretRight } from "@/components/Icons";

export function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden bg-[#101010]">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Customer Value Proposition */}
          <div className="lg:col-span-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-makro-yellow mb-5">
              LUX LIQUOR &bull; HARARE &amp; BEYOND
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.06] mb-5">
              Stay with your guests. We&apos;ll bring the drinks.
            </h1>

            <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed mb-9 max-w-xl">
              Beer, wine, spirits, and mixers delivered chilled to your gate. Now live in Ruwa, with more areas in and around Harare going live soon.
            </p>

            {/* Customer App Downloads Only */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <StoreBadge type="testflight" size="md" href={TESTFLIGHT_URL} />
              <StoreBadge type="google-play" size="md" href={GOOGLE_PLAY_URL} />
            </div>

            {/* Web Shelf & Delivery Fee Quick Entry */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5 pt-1 text-sm">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-1.5 font-semibold text-makro-yellow hover:underline underline-offset-4 transition-colors duration-150"
              >
                <BeerBottle size={17} weight="duotone" />
                <span>Browse live stock &amp; prices</span>
                <CaretRight
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  weight="bold"
                />
              </Link>
              <Link
                href="/delivery-fee"
                className="group inline-flex items-center gap-1.5 font-medium text-neutral-300 hover:text-white underline underline-offset-4 decoration-neutral-700 hover:decoration-white transition-colors duration-150"
              >
                <Calculator size={16} weight="duotone" className="text-makro-yellow" />
                <span>Calculate delivery fee</span>
              </Link>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              On iPhone? Join our early access via Apple TestFlight.{" "}
              <Link
                href="/download"
                className="group text-white hover:text-makro-yellow underline underline-offset-4 decoration-neutral-600 hover:decoration-makro-yellow inline-flex items-center gap-1 font-medium transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
              >
                <span>See how TestFlight works</span>
                <CaretRight
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  weight="bold"
                />
              </Link>
            </p>
          </div>

          {/* Right Column: Dual phone showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end pt-4 lg:pt-0">
            <div className="relative w-full max-w-[440px] flex items-center justify-center">
              <div className="hidden sm:block w-[215px] -mr-14 translate-y-8 -rotate-6 opacity-80">
                <PhoneMockup
                  src="/app-screens/shop-05-tracking.png"
                  alt="Live delivery map on Lux Liquor"
                />
              </div>

              <div className="relative z-10 w-[250px] sm:w-[270px] sm:rotate-2">
                <PhoneMockup
                  src="/app-screens/shop-01-browse.png"
                  alt="Browse drinks on Lux Liquor"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

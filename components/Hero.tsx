import React from "react";
import { StoreBadge } from "./StoreBadges";
import { PhoneMockup } from "./PhoneMockup";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden bg-black">
      {/* Subtle ambient light */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[500px] bg-white/[0.03] blur-[150px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-5">
              LuxLiquor &bull; Harare
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-5">
              Cold drinks delivered to your gate.
            </h1>

            <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed mb-9 max-w-xl">
              Order chilled beer, spirits, wine, and mixers in Harare. Pay with EcoCash, swipe, or cash at the gate, and track your runner live.
            </p>

            {/* Official Store Badges */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <StoreBadge type="app-store" size="md" href="#download" />
              <StoreBadge type="google-play" size="md" href="#download" />
            </div>

            {/* Clean secondary courier path */}
            <div className="pt-6 border-t border-neutral-900">
              <a
                href="#courier-app"
                className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-makro-yellow transition-colors group"
              >
                <span>Want to deliver on your bike or on foot?</span>
                <span className="font-semibold text-white group-hover:text-makro-yellow underline underline-offset-4 decoration-neutral-600 group-hover:decoration-makro-yellow inline-flex items-center gap-1">
                  See the Staff app
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean dual phone showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end pt-4 lg:pt-0">
            <div className="relative w-full max-w-[440px] flex items-center justify-center">
              <div className="hidden sm:block w-[215px] -mr-14 translate-y-8 -rotate-6 opacity-80">
                <PhoneMockup
                  src="/app-screens/shop-05-tracking.png"
                  alt="Live order tracking on LuxLiquor"
                />
              </div>

              <div className="relative z-10 w-[250px] sm:w-[270px] sm:rotate-2">
                <PhoneMockup
                  src="/app-screens/shop-01-browse.png"
                  alt="Browse cold drinks on LuxLiquor"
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

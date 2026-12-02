import React from "react";
import Link from "next/link";
import { StoreBadge, TESTFLIGHT_URL, GOOGLE_PLAY_URL } from "./StoreBadges";
import { PhoneMockup } from "./PhoneMockup";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden bg-black">
      {/* Subtle ambient light */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[500px] bg-white/[0.03] blur-[150px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Customer Value Proposition */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-300 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-makro-yellow" />
              <span>Now in iOS Early Access &bull; Harare</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-5">
              Stay with your guests. We&apos;ll bring the drinks.
            </h1>

            <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed mb-9 max-w-xl">
              Your favourite beer, wine, spirits, and mixers—chilled to order and delivered straight to your gate in Harare.
            </p>

            {/* Customer App Downloads (TestFlight iOS + Google Play) */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <StoreBadge type="testflight" size="md" href={TESTFLIGHT_URL} />
              <StoreBadge type="google-play" size="md" href={GOOGLE_PLAY_URL} />
            </div>

            {/* Clear, honest TestFlight helper note */}
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Our iPhone app is available today via Apple TestFlight.{" "}
              <Link
                href="/download"
                className="text-white hover:text-makro-yellow underline underline-offset-4 decoration-neutral-600 hover:decoration-makro-yellow inline-flex items-center gap-1 font-medium transition-colors"
              >
                See how TestFlight works
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </p>
          </div>

          {/* Right Column: Clean dual phone showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end pt-4 lg:pt-0">
            <div className="relative w-full max-w-[440px] flex items-center justify-center">
              <div className="hidden sm:block w-[215px] -mr-14 translate-y-8 -rotate-6 opacity-80">
                <PhoneMockup
                  src="/app-screens/shop-05-tracking.png"
                  alt="Live delivery map on LuxLiquor"
                />
              </div>

              <div className="relative z-10 w-[250px] sm:w-[270px] sm:rotate-2">
                <PhoneMockup
                  src="/app-screens/shop-01-browse.png"
                  alt="Browse drinks on LuxLiquor"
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

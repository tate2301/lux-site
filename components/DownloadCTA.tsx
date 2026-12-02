import React from "react";
import Link from "next/link";
import Image from "next/image";
import { StoreBadge, TESTFLIGHT_URL } from "./StoreBadges";
import { ArrowRight, Smartphone } from "lucide-react";

export function DownloadCTA() {
  return (
    <section
      id="download"
      className="py-24 sm:py-28 bg-neutral-950 border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Customer-only App Download Feature Band */}
        <div className="rounded-3xl bg-white text-black p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-4">
              <Smartphone className="w-4 h-4 text-black" />
              <span>LuxLiquor for iOS &amp; Android</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-black leading-tight mb-4">
              Ready for your next evening in?
            </h2>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-8 max-w-xl">
              Join our iOS early access on Apple TestFlight today, or grab the Android app. Setup takes under a minute.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-5">
              <StoreBadge type="testflight" size="md" href={TESTFLIGHT_URL} />
              <StoreBadge type="google-play" size="md" href="/download#android" />
            </div>

            <Link
              href="/download"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-black hover:text-neutral-600 underline underline-offset-4 transition-colors"
            >
              <span>Step-by-step TestFlight install guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-black border border-neutral-200 relative shadow-lg flex-shrink-0">
                <Image
                  src="/icons/shop-icon.png"
                  alt="LuxLiquor App Icon"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-lg font-bold text-black">LuxLiquor</div>
                <div className="text-sm text-neutral-500">
                  Drinks in minutes &bull; Harare
                </div>
                <div className="text-xs font-semibold text-makro-amber mt-1">
                  iOS TestFlight Open
                </div>
              </div>
            </div>

            <div className="w-full lg:max-w-xs pt-5 border-t border-neutral-200 text-sm text-neutral-600">
              Looking to deliver with us?{" "}
              <Link
                href="/partners"
                className="font-semibold text-black underline underline-offset-4 hover:text-neutral-600"
              >
                Visit Lux Partners &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

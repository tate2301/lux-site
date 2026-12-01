import React from "react";
import Image from "next/image";
import { StoreBadge } from "./StoreBadges";

export function DownloadCTA() {
  return (
    <section
      id="download"
      className="py-24 sm:py-28 bg-neutral-950 border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            It&apos;s easier in the apps
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 mt-3 max-w-2xl">
            Two separate apps on iOS and Android—one for customers ordering drinks, one for runners delivering them.
          </p>
        </div>

        {/* Uber-style side-by-side app download tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tile 1: Consumer App */}
          <div className="p-7 sm:p-9 rounded-3xl bg-white text-black flex flex-col justify-between gap-8 shadow-xl">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-black border border-neutral-200 relative flex-shrink-0 shadow-md">
                <Image
                  src="/icons/shop-icon.png"
                  alt="LuxLiquor App Icon"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
                  Download the LuxLiquor app
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 mt-1">
                  Order chilled beer, spirits, wine &amp; mixers to your gate.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-neutral-200">
              <StoreBadge type="app-store" size="md" href="#customer-app" />
              <StoreBadge type="google-play" size="md" href="#customer-app" />
            </div>
          </div>

          {/* Tile 2: Courier / Staff App */}
          <div className="p-7 sm:p-9 rounded-3xl bg-white text-black flex flex-col justify-between gap-8 shadow-xl">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-black border border-neutral-200 relative flex-shrink-0 shadow-md">
                <Image
                  src="/icons/staff-icon.png"
                  alt="LuxLiquor Staff App Icon"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
                  Download the Staff app
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 mt-1">
                  For Harare bikers, runners &amp; counter staff.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-neutral-200">
              <StoreBadge type="app-store" size="md" href="#courier-app" />
              <StoreBadge type="google-play" size="md" href="#courier-app" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import Link from "next/link";
import { StoreBadge, TESTFLIGHT_URL, GOOGLE_PLAY_URL } from "./StoreBadges";
import { CaretRight } from "@/components/Icons";

export function DownloadCTA() {
  return (
    <section
      id="download"
      className="scroll-mt-24 py-24 sm:py-28 bg-[#141414] border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Closing action band with 3D cooler box */}
        <div className="rounded-3xl bg-white text-[#141414] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#141414] leading-tight mb-4">
              Spend your evening with your guests.
            </h2>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-8 max-w-xl">
              Get Lux Liquor on Google Play, or join our iPhone beta on Apple TestFlight.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-5">
              <StoreBadge type="testflight" size="md" href={TESTFLIGHT_URL} />
              <StoreBadge type="google-play" size="md" href={GOOGLE_PLAY_URL} />
            </div>

            <Link
              href="/download"
              className="group inline-flex items-center gap-1 text-sm font-medium text-[#141414] hover:text-neutral-600 underline underline-offset-4 transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
            >
              <span>Step-by-step TestFlight install guide</span>
              <CaretRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                weight="bold"
              />
            </Link>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/things/cooler-box.png"
              alt="Chilled drinks cooler box"
              className="w-52 h-52 sm:w-64 sm:h-64 object-contain drop-shadow-xl select-none"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

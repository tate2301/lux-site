import React from "react";
import Link from "next/link";
import { StoreBadge, TESTFLIGHT_URL, GOOGLE_PLAY_URL } from "./StoreBadges";
import { ArrowRight } from "@/components/Icons";

export function DownloadCTA() {
  return (
    <section
      id="download"
      className="py-24 sm:py-28 bg-neutral-950 border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Scotch-style closing action band with 3D cooler box */}
        <div className="rounded-3xl bg-white text-black p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-black leading-tight mb-4">
              Spend your evening with your guests.
            </h2>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-8 max-w-xl">
              Download Lux Liquor on Google Play for Android, or join our iOS early access on Apple TestFlight today.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-5">
              <StoreBadge type="testflight" size="md" href={TESTFLIGHT_URL} />
              <StoreBadge type="google-play" size="md" href={GOOGLE_PLAY_URL} />
            </div>

            <Link
              href="/download"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-black hover:text-neutral-600 underline underline-offset-4 transition-colors"
            >
              <span>Step-by-step TestFlight install guide</span>
              <ArrowRight className="w-4 h-4" weight="bold" />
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

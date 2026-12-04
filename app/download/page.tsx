import { EnergyRibbon } from "@/components/BrandEnergy";
import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  StoreBadge,
  TESTFLIGHT_URL,
  GOOGLE_PLAY_URL,
} from "@/components/StoreBadges";
import { PhoneMockup } from "@/components/PhoneMockup";
import { BrandMarquee } from "@/components/BrandMarquee";
import {
  DownloadSimple,
  ArrowSquareOut,
  CheckCircle,
  CaretRight,
  DeviceMobile,
  Moped,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Download Lux Liquor | iOS TestFlight & Google Play",
  description:
    "Get Lux Liquor on Google Play or join the iPhone beta on Apple TestFlight. Live first in Ruwa, with more areas across Harare & Beyond coming soon.",
};

export default function DownloadPage() {
  const testflightSteps = [
    {
      num: "01",
      icon: DownloadSimple,
      title: "Get Apple TestFlight",
      desc: "Install Apple's free TestFlight app from the App Store on your iPhone. It's Apple's official app for early-access releases.",
    },
    {
      num: "02",
      icon: ArrowSquareOut,
      title: "Open our invite link",
      desc: "Tap the TestFlight button on this page from your iPhone, then tap Accept and Install to add Lux Liquor to your home screen.",
    },
    {
      num: "03",
      icon: CheckCircle,
      title: "Register and order",
      desc: "Register with your phone number, pick your bottles, and follow your delivery partner on the map to your gate.",
    },
  ];

  return (
    <div className="energy-marketing energy-download flex flex-col w-full overflow-hidden bg-[#101010] text-white">
      {/* Visual 2-Column Hero */}
      <section className="energy-marketing-hero relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-[#101010] overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#161616] border border-neutral-800 relative flex-shrink-0 shadow-lg">
                  <Image
                    src="/icons/shop-icon.png"
                    alt="Lux Liquor App Icon"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-xl font-semibold text-white">
                    Lux Liquor
                  </div>
                  <div className="text-sm text-neutral-400">
                    Harare &amp; Beyond &bull; Google Play &amp; Apple
                    TestFlight
                  </div>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.06] mb-5">
                Good evenings start on your phone.
              </h1>

              <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed max-w-2xl mb-10">
                Get the Android app on Google Play, or join our iPhone beta
                through Apple TestFlight. We&apos;re live in Ruwa now, with more
                areas in and around Harare going live soon.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <StoreBadge type="testflight" size="lg" href={TESTFLIGHT_URL} />
                <StoreBadge
                  type="google-play"
                  size="lg"
                  href={GOOGLE_PLAY_URL}
                />
              </div>
            </div>

            {/* Right Visual: Phone + Floating 3D Alcohol Objects */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/things/champagne-bucket.png"
                  alt=""
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-16 bottom-6 w-28 h-28 object-contain z-20 lux-anim-orbit-1 select-none pointer-events-none"
                />
                <div className="w-[240px] sm:w-[265px] relative z-10">
                  <PhoneMockup
                    src="/app-screens/shop-01-browse.png"
                    alt="Lux Liquor mobile shop screen"
                    priority
                  />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/things/wine-bottle.png"
                  alt=""
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-14 top-10 w-24 h-24 object-contain z-20 lux-anim-cheers select-none pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <EnergyRibbon />

      {/* Stocked Liquor Brands Strip */}
      <BrandMarquee />

      {/* Crisp White 3-Step TestFlight Guide */}
      <section className="download-setup py-24 sm:py-28 bg-white text-[#141414] border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] mb-3">
              Installing on iPhone with TestFlight.
            </h2>
            <p className="text-base text-neutral-600">
              You only set up TestFlight once. Updates come through
              automatically after that.
            </p>
          </div>

          <div className="setup-steps grid grid-cols-1 md:grid-cols-3 gap-10">
            {testflightSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="setup-step pt-7 border-t-2 border-neutral-200"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-semibold tracking-widest text-neutral-400 tabular-nums">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-makro-yellow text-makro-ink flex items-center justify-center">
                      <Icon size={26} weight="duotone" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#141414] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="setup-invite mt-14 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-neutral-600">
              Ready on your iPhone? Tap below to open the invite directly in
              TestFlight.
            </p>
            <a
              href={TESTFLIGHT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#141414] text-white font-semibold text-sm hover:bg-neutral-800 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2"
            >
              <span>Open TestFlight invite</span>
              <ArrowSquareOut size={18} weight="duotone" />
            </a>
          </div>
        </div>
      </section>

      {/* Android & Partners Visual Split */}
      <section
        id="android"
        className="download-options scroll-mt-24 py-24 bg-[#101010] text-white"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Android Card */}
            <div className="rounded-3xl bg-[#161616] border border-neutral-800 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-makro-yellow text-makro-ink flex items-center justify-center mb-5">
                  <DeviceMobile size={26} weight="duotone" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">
                  Get it on Google Play.
                </h2>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-6 max-w-sm">
                  Lux Liquor is on the Google Play Store. Install the app and
                  register with your phone number to order.
                </p>
                <StoreBadge
                  type="google-play"
                  size="md"
                  href={GOOGLE_PLAY_URL}
                />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/things/beer-bottle.png"
                alt="Chilled bottle"
                className="w-28 h-28 sm:w-32 sm:h-32 object-contain flex-shrink-0 select-none animate-float-gentle"
                loading="lazy"
              />
            </div>

            {/* Partners Card */}
            <div className="rounded-3xl bg-[#161616] border border-neutral-800 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-makro-yellow flex items-center justify-center mb-5">
                  <Moped size={26} weight="duotone" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">
                  Looking for Lux Partners?
                </h2>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-6 max-w-sm">
                  Delivery partners with a bike or vehicle, along with partner
                  shops, use the Lux Partners app.
                </p>
                <Link
                  href="/partners"
                  className="group inline-flex items-center gap-1 text-sm font-medium text-makro-yellow underline underline-offset-4 decoration-makro-yellow/60 hover:decoration-makro-yellow transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
                >
                  <span>Go to Lux Partners</span>
                  <CaretRight
                    size={15}
                    weight="bold"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/things/moped.png"
                alt="Partner bike or vehicle"
                className="w-28 h-28 sm:w-32 sm:h-32 object-contain flex-shrink-0 select-none animate-float-delayed"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

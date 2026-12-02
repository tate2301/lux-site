import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { StoreBadge, TESTFLIGHT_URL, GOOGLE_PLAY_URL } from "@/components/StoreBadges";
import { PhoneMockup } from "@/components/PhoneMockup";
import { BrandMarquee } from "@/components/BrandMarquee";
import {
  DownloadSimple,
  ArrowSquareOut,
  CheckCircle,
  ArrowRight,
  DeviceMobile,
  Moped,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Download Lux Liquor | iOS TestFlight & Google Play",
  description:
    "Download Lux Liquor on Google Play or join iOS Early Access on Apple TestFlight. Live first in Ruwa, expanding across Harare & Beyond.",
};

export default function DownloadPage() {
  const testflightSteps = [
    {
      num: "01",
      icon: DownloadSimple,
      title: "Get Apple TestFlight",
      desc: "Install Apple's free TestFlight app from the App Store on your iPhone. It is Apple's official way to run early access apps.",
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
      title: "Register & order",
      desc: "Register with your phone number, choose your bottles, and follow your delivery partner live to your gate.",
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden bg-black text-white">
      {/* Visual 2-Column Hero */}
      <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-black overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[550px] h-[450px] bg-white/[0.03] blur-[150px] rounded-full pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 relative flex-shrink-0 shadow-lg">
                  <Image
                    src="/icons/shop-icon.png"
                    alt="Lux Liquor App Icon"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">Lux Liquor</div>
                  <div className="text-sm text-neutral-400">
                    Harare &amp; Beyond &bull; Google Play &amp; Apple TestFlight
                  </div>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-5">
                Get Lux Liquor on your phone.
              </h1>

              <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed max-w-2xl mb-10">
                Download the Android app on Google Play today, or join our iPhone early access through Apple TestFlight in under a minute. Live now in Ruwa, with more areas in and around Harare going live soon.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <StoreBadge type="testflight" size="lg" href={TESTFLIGHT_URL} />
                <StoreBadge type="google-play" size="lg" href={GOOGLE_PLAY_URL} />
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
                  className="hidden sm:block absolute -left-16 bottom-6 w-28 h-28 object-contain z-20 drop-shadow-xl animate-float-slow select-none pointer-events-none"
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
                  className="hidden sm:block absolute -right-14 top-10 w-24 h-24 object-contain z-20 drop-shadow-xl animate-float-delayed select-none pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stocked Liquor Brands Strip */}
      <BrandMarquee />

      {/* Crisp White 3-Step TestFlight Guide */}
      <section className="py-24 sm:py-28 bg-white text-black border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-black mb-3">
              How to install on iPhone via TestFlight.
            </h2>
            <p className="text-base text-neutral-600">
              Three quick steps on your iPhone—you only do this once, and updates arrive automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testflightSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="pt-7 border-t-2 border-neutral-200"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-bold tracking-widest text-neutral-400">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-makro-yellow text-makro-ink flex items-center justify-center">
                      <Icon size={26} weight="duotone" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-black mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-neutral-600">
              Ready on your iPhone? Tap below to open the invite directly in TestFlight.
            </p>
            <a
              href={TESTFLIGHT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white font-semibold text-sm hover:bg-neutral-800 transition-colors"
            >
              <span>Open TestFlight Invite</span>
              <ArrowSquareOut size={18} weight="duotone" />
            </a>
          </div>
        </div>
      </section>

      {/* Android & Partners Visual Split */}
      <section id="android" className="py-24 bg-black text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Android Card */}
            <div className="rounded-3xl bg-neutral-950 border border-neutral-800 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-makro-yellow text-makro-ink flex items-center justify-center mb-5">
                  <DeviceMobile size={26} weight="duotone" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                  Get it on Google Play.
                </h2>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-6 max-w-sm">
                  Our Android app is live on the Google Play Store. Install directly, register with your phone number, and start ordering.
                </p>
                <StoreBadge type="google-play" size="md" href={GOOGLE_PLAY_URL} />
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
            <div className="rounded-3xl bg-neutral-950 border border-neutral-800 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-makro-yellow flex items-center justify-center mb-5">
                  <Moped size={26} weight="duotone" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                  Looking for Lux Partners?
                </h2>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-6 max-w-sm">
                  Delivery partners with a bike or vehicle and partner shops use our dedicated Lux Partners app.
                </p>
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-makro-yellow hover:underline underline-offset-4 transition-colors"
                >
                  <span>Go to Lux Partners</span>
                  <ArrowRight size={16} weight="bold" />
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

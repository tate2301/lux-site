import { PeopleSection } from "@/components/PeopleSection";
import { EnergyRibbon } from "@/components/BrandEnergy";
import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { StoreBadge } from "@/components/StoreBadges";
import { PhoneMockup } from "@/components/PhoneMockup";
import { CourierSection } from "@/components/CourierSection";
import {
  Moped,
  Wallet,
  MapPin,
  MapTrifold,
  Money,
  IdentificationCard,
  DeviceMobile,
  EnvelopeSimple,
  ChatCircleDots,
  Phone,
  Key,
  Storefront,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Lux Partners | Deliver with Lux and Get Paid",
  description:
    "Deliver with Lux Liquor using your bike or vehicle. Starting in Ruwa, with more areas across Harare & Beyond coming soon. See delivery fees upfront and see your earnings.",
};

export default function PartnersPage() {
  const highlights = [
    {
      icon: Money,
      title: "See delivery fee",
      desc: "Every delivery offer shows the pickup shop, drop-off address, distance, and delivery fee before you accept.",
    },
    {
      icon: MapTrifold,
      title: "Starting in Ruwa",
      desc: "Pick up packed orders from partner shops in Ruwa now, with more areas in and around Harare going live soon.",
    },
    {
      icon: Wallet,
      title: "See your earnings",
      desc: "Check your completed deliveries, delivery fees, tips, and cash on hand whenever you need.",
    },
  ];

  const requirements = [
    {
      icon: IdentificationCard,
      label: "18+ with valid Zimbabwe National ID",
    },
    {
      icon: Moped,
      label: "Bike or vehicle",
    },
    {
      icon: DeviceMobile,
      label: "iOS or Android smartphone with GPS",
    },
    {
      icon: Storefront,
      label: "Bottle shops can also join as Partners",
    },
  ];

  return (
    <div className="energy-marketing energy-partners flex flex-col w-full overflow-hidden bg-[#101010] text-white">
      {/* Partners Hero with Phone + Floating 3D Moped */}
      <section className="energy-marketing-hero relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-[#101010] overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-makro-yellow mb-5">
                LUX PARTNERS &bull; HARARE &amp; BEYOND
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.06] mb-5">
                Deliver with Lux and get paid.
              </h1>

              <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed mb-9 max-w-xl">
                Use your bike or vehicle to deliver packed orders to customer
                gates. We&apos;re starting in Ruwa, with more areas in and
                around Harare going live soon.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <a
                  href="mailto:ops@luxliquor.co.zw?subject=Lux%20Partners%20Application"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-makro-yellow text-makro-ink font-semibold text-sm hover:bg-makro-yellowHover transition-[background-color,transform] duration-150 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]"
                >
                  <EnvelopeSimple size={18} weight="duotone" />
                  Apply as a Partner
                </a>
                <a
                  href="#partner-download"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#161616] border border-neutral-800 text-white font-semibold text-sm hover:bg-neutral-800 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
                >
                  Get the Partner app
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/ill/ill-partner-deliver.svg"
                  alt=""
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-16 bottom-8 w-32 h-32 object-contain z-20 lux-anim-orbit-1 select-none pointer-events-none"
                />
                <div className="w-[260px] sm:w-[295px] relative z-10">
                  <PhoneMockup
                    src="/app-screens/staff-01-queue.png"
                    alt="Lux Partners live delivery offer screen"
                    priority
                  />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/ill/ill-partner-earnings.svg"
                  alt=""
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-12 top-12 w-24 h-24 object-contain z-20 lux-anim-tipsy select-none pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <EnergyRibbon partner />
      <PeopleSection partner />

      {/* Crisp White Editorial Value Band + Direct Order Conversation Visual */}
      <section className="partner-story py-24 sm:py-28 bg-white text-[#141414] border-y border-neutral-200">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#141414]">
                Know the trip before you take it.
              </h2>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ill/ill-partner-deliver.svg"
              alt="Lux Liquor Partner"
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain select-none animate-float-gentle"
              loading="lazy"
            />
          </div>

          <div className="partner-benefits grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="partner-benefit pt-7 border-t-2 border-neutral-200"
                >
                  <span className="partner-benefit-number">0{index + 1}</span>
                  <div className="partner-benefit-art" aria-hidden="true">
                    <Image
                      src={
                        [
                          "/ill/ill-partner-deliver.svg",
                          "/ill/ill-coverage.svg",
                          "/ill/ill-partner-earnings.svg",
                        ][index]
                      }
                      alt=""
                      fill
                      sizes="(max-width: 700px) 180px, 260px"
                    />
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-makro-yellow text-makro-ink flex items-center justify-center mb-6">
                    <Icon size={26} weight="duotone" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#141414] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Partner–Customer Gate Conversation Callout */}
          <div className="partner-gate-note rounded-3xl bg-[#141414] text-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-makro-yellow flex items-center justify-center mb-4">
                <ChatCircleDots size={26} weight="duotone" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-white mb-2">
                Gate notes and a direct line to the customer.
              </h3>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                Every order includes the customer&apos;s gate note, one-tap
                calling or messaging, and a 4-digit handover code at the gate.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#1b1b1b] border border-neutral-800 p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-xl bg-makro-yellow text-makro-ink flex items-center justify-center flex-shrink-0"
                  >
                    <MapPin size={22} weight="duotone" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white tabular-nums">
                      Tanaka Moyo &bull; 14 Nyanga Road
                    </div>
                    <div className="text-xs text-neutral-400 mt-0.5 flex items-center gap-1.5">
                      <Key
                        size={14}
                        weight="duotone"
                        className="text-makro-yellow"
                      />
                      <span>&ldquo;Green gate by the tuckshop&rdquo;</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="w-10 h-10 rounded-full bg-neutral-800 text-white flex items-center justify-center">
                    <ChatCircleDots size={18} weight="duotone" />
                  </span>
                  <span className="w-10 h-10 rounded-full bg-makro-yellow text-makro-ink flex items-center justify-center">
                    <Phone size={18} weight="duotone" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive App Walkthrough */}
      <CourierSection />

      {/* Requirements & Partner App Download Band */}
      <section
        id="partner-download"
        className="partner-join scroll-mt-24 py-24 sm:py-28 bg-[#141414] border-t border-neutral-900"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* Left: Requirements */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4 mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/ill/ill-coverage.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-14 h-14 object-contain select-none"
                  loading="lazy"
                />
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  What you need to become a Partner.
                </h2>
              </div>
              <p className="text-base text-neutral-400 mb-8 leading-relaxed">
                Email our operations team and we&apos;ll set up your Lux
                Partners account.
              </p>

              <div className="space-y-4">
                {requirements.map((req) => {
                  const Icon = req.icon;
                  return (
                    <div
                      key={req.label}
                      className="flex items-center gap-4 pb-4 border-b border-neutral-800/80 text-sm sm:text-base text-neutral-200 tabular-nums"
                    >
                      <Icon
                        size={24}
                        weight="duotone"
                        className="text-makro-yellow flex-shrink-0"
                      />
                      <span>{req.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: White Partner Download Tile */}
            <div className="lg:col-span-6">
              <div className="p-8 sm:p-10 rounded-3xl bg-white text-[#141414] shadow-2xl">
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#141414] border border-neutral-200 relative flex-shrink-0 shadow-md">
                    <Image
                      src="/icons/staff-icon.png"
                      alt="Lux Partners App Icon"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#141414]">
                      Lux Partners
                    </h3>
                    <p className="text-sm text-neutral-600 mt-1">
                      For delivery partners &amp; partner shops
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-7">
                  Once your Partner account is activated, download Lux Partners
                  on iOS or Android and sign in to start accepting deliveries.
                </p>

                <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-neutral-200">
                  <StoreBadge
                    type="app-store"
                    size="md"
                    href="mailto:ops@luxliquor.co.zw?subject=Lux%20Partners%20iOS%20Access"
                  />
                  <StoreBadge
                    type="google-play"
                    size="md"
                    href="mailto:ops@luxliquor.co.zw?subject=Lux%20Partners%20Android%20Access"
                  />
                </div>

                <div className="pt-5 text-sm text-neutral-600 flex items-center justify-between flex-wrap gap-3">
                  <span>Questions about joining?</span>
                  <a
                    href="mailto:ops@luxliquor.co.zw"
                    className="font-medium text-[#141414] underline underline-offset-4 hover:text-neutral-600 transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
                  >
                    ops@luxliquor.co.zw
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

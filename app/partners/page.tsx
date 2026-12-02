import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { StoreBadge } from "@/components/StoreBadges";
import { PhoneMockup } from "@/components/PhoneMockup";
import { CourierSection } from "@/components/CourierSection";
import {
  Bike,
  CalendarCheck,
  MapPin,
  Banknote,
  IdCard,
  Smartphone,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Lux Partners | Ride & Deliver in Harare",
  description:
    "Deliver orders across Harare with Lux Partners on your motorbike, bicycle, or on foot. Clear upfront pay and Friday payouts to EcoCash.",
};

export default function PartnersPage() {
  const highlights = [
    {
      icon: Banknote,
      title: "Know your earnings upfront",
      desc: "Every delivery offer shows the pickup location, drop-off suburb, distance, and your fee before you accept.",
    },
    {
      icon: MapPin,
      title: "Deliver across busy suburbs",
      desc: "Pick up packed orders from partner counters and deliver to homes across Borrowdale, Avondale, Mount Pleasant, and more.",
    },
    {
      icon: CalendarCheck,
      title: "Reliable Friday EcoCash payouts",
      desc: "Watch every trip add to your balance in real time, with payouts sent straight to your EcoCash number every Friday.",
    },
  ];

  const requirements = [
    {
      icon: IdCard,
      label: "18+ with valid Zimbabwe National ID",
    },
    {
      icon: Bike,
      label: "Motorbike, bicycle, or delivering on foot",
    },
    {
      icon: Smartphone,
      label: "iOS or Android smartphone with GPS",
    },
    {
      icon: Banknote,
      label: "Active EcoCash number for Friday payouts",
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden bg-black text-white">
      {/* Partners Hero */}
      <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-black overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[500px] bg-makro-yellow/[0.04] blur-[160px] rounded-full pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-makro-yellow mb-5">
                <Bike className="w-4 h-4" />
                <span>Lux Partners &bull; Harare</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-5">
                Turn your bike and your hours into steady Friday income.
              </h1>

              <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed mb-9 max-w-xl">
                Deliver packed orders to gates across Harare with the Lux Partners app. Choose the trips you want and get paid to EcoCash every Friday.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <a
                  href="mailto:ops@luxliquor.co.zw?subject=Lux%20Partners%20Rider%20Application"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-makro-yellow text-makro-ink font-semibold text-sm hover:bg-makro-yellowHover transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Apply to deliver
                </a>
                <a
                  href="#partner-download"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-neutral-900 border border-neutral-800 text-white font-semibold text-sm hover:bg-neutral-800 transition-colors"
                >
                  Get the Partners app
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-[260px] sm:w-[295px]">
                <PhoneMockup
                  src="/app-screens/staff-01-queue.png"
                  alt="Lux Partners live delivery offer screen"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crisp White Editorial Value Band */}
      <section className="py-24 sm:py-28 bg-white text-black border-y border-neutral-200">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-3">
              Why ride with Lux
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-black">
              Clear trips, clear pay, every week.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="pt-7 border-t-2 border-neutral-200">
                  <div className="w-11 h-11 rounded-full bg-makro-yellow text-makro-ink flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive App Walkthrough */}
      <CourierSection />

      {/* Requirements & Partner App Download Band */}
      <section
        id="partner-download"
        className="py-24 sm:py-28 bg-neutral-950 border-t border-neutral-900"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* Left: Requirements */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
                Getting started
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                What you need to join the fleet.
              </h2>
              <p className="text-base text-neutral-400 mb-8 leading-relaxed">
                Send a quick note to our Harare dispatch team and we will activate your Lux Partners account.
              </p>

              <div className="space-y-4">
                {requirements.map((req) => {
                  const Icon = req.icon;
                  return (
                    <div
                      key={req.label}
                      className="flex items-center gap-4 pb-4 border-b border-neutral-900 text-sm sm:text-base text-neutral-200"
                    >
                      <Icon className="w-5 h-5 text-makro-yellow flex-shrink-0" />
                      <span>{req.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: White Partner Download Tile */}
            <div className="lg:col-span-6">
              <div className="p-8 sm:p-10 rounded-3xl bg-white text-black shadow-2xl">
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-black border border-neutral-200 relative flex-shrink-0 shadow-md">
                    <Image
                      src="/icons/staff-icon.png"
                      alt="Lux Partners App Icon"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-black">
                      Lux Partners
                    </h3>
                    <p className="text-sm text-neutral-600 mt-1">
                      For riders, runners &amp; store counters in Harare
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-7">
                  Once our dispatch team activates your account, download the Lux Partners app on iOS or Android and sign in to start accepting deliveries.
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
                  <span>Questions about onboarding?</span>
                  <a
                    href="mailto:ops@luxliquor.co.zw"
                    className="font-semibold text-black underline underline-offset-4 hover:text-neutral-600"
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

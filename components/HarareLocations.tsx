import React from "react";
import {
  Clock,
  CreditCard,
  ShieldCheck,
  BeerBottle,
  Wine,
  Champagne,
  Martini,
} from "@/components/Icons";

export function HarareLocations() {
  const categories = [
    {
      icon: BeerBottle,
      label: "Ice-cold beer & ciders",
    },
    {
      icon: Martini,
      label: "Whisky, gin, vodka & rum",
    },
    {
      icon: Wine,
      label: "Red, white & rosé wines",
    },
    {
      icon: Champagne,
      label: "Bubbly & mixers",
    },
  ];

  return (
    <section
      id="zones"
      className="scroll-mt-24 py-24 sm:py-32 bg-[#101010] text-white border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Column: Ruwa Launch + Harare & Beyond Rollout */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-5 leading-tight">
              Starting in Ruwa, with Harare &amp; Beyond next.
            </h2>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed mb-10 max-w-xl">
              We&apos;re delivering in Ruwa seven days a week. More areas in and around Harare are going live soon.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Clock
                  size={24}
                  weight="duotone"
                  className="text-makro-yellow flex-shrink-0 mt-0.5"
                />
                <div>
                  <div className="text-base font-semibold text-white">
                    Open every day
                  </div>
                  <div className="text-sm text-neutral-400 mt-0.5 tabular-nums">
                    Monday &ndash; Sunday, 10:00 AM &ndash; 10:00 PM
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CreditCard
                  size={24}
                  weight="duotone"
                  className="text-makro-yellow flex-shrink-0 mt-0.5"
                />
                <div>
                  <div className="text-base font-semibold text-white">
                    Easy ways to pay
                  </div>
                  <div className="text-sm text-neutral-400 mt-0.5">
                    EcoCash, Visa &amp; Mastercard swipe, or cash at the gate
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ShieldCheck
                  size={24}
                  weight="duotone"
                  className="text-makro-yellow flex-shrink-0 mt-0.5"
                />
                <div>
                  <div className="text-base font-semibold text-white">
                    Responsible delivery
                  </div>
                  <div className="text-sm text-neutral-400 mt-0.5 tabular-nums">
                    18+ only, with a photo ID check on every order.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Map Pin + Ruwa Live Highlight & Drink Categories */}
          <div className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-neutral-800/80">
            <div className="flex items-center gap-6 mb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/things/map-pin.png"
                alt="Ruwa and Harare delivery pin"
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain flex-shrink-0 select-none"
                loading="lazy"
              />
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-makro-yellow text-makro-ink text-xs font-semibold mb-3">
                  <span className="w-2 h-2 rounded-full bg-makro-ink" />
                  Now live in Ruwa
                </div>
                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-1.5">
                  Harare &amp; Beyond
                </div>
                <p className="text-sm sm:text-base text-neutral-400">
                  Partner shops and delivery zones rolling out area by area.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-neutral-800/80">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div key={cat.label} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-makro-yellow flex items-center justify-center flex-shrink-0">
                      <Icon size={26} weight="duotone" />
                    </div>
                    <span className="text-sm sm:text-base font-medium text-neutral-200">
                      {cat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

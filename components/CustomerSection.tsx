"use client";

import React, { useState } from "react";
import { StoreBadge } from "./StoreBadges";
import { PhoneMockup } from "./PhoneMockup";
import { PaymentLogos } from "./PaymentLogos";

export function CustomerSection() {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);

  const screens = [
    {
      title: "Cold or room temperature",
      desc: "Pick bottles straight from the fridge or off the shelf before you check out.",
      src: "/app-screens/shop-03-temperature.png",
    },
    {
      title: "Pay with EcoCash, swipe, or cash",
      desc: "Pay in the app with EcoCash, swipe your card, or pay cash when your runner arrives at the gate.",
      src: "/app-screens/shop-04-checkout.png",
    },
    {
      title: "Live tracking to your gate",
      desc: "See when your order is being packed, when your runner leaves, and follow them live on the map.",
      src: "/app-screens/shop-05-tracking.png",
    },
    {
      title: "Browse stock & reorder fast",
      desc: "Shop whisky, gin, beer, wine, and mixers in stock near you, and reorder your usuals in one tap.",
      src: "/app-screens/shop-01-browse.png",
    },
  ];

  return (
    <section
      id="customer-app"
      className="py-24 sm:py-32 bg-black text-white relative"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
            LuxLiquor App &bull; For Customers (18+)
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Order cold drinks without leaving home.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
            Pick your bottles, choose cold or shelf temperature, and confirm your handover at the gate with a 4-digit PIN.
          </p>
        </div>

        {/* Interactive Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Feature Column */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {screens.map((item, idx) => {
              const isSelected = activeScreenIndex === idx;
              return (
                <button
                  key={item.title}
                  onClick={() => setActiveScreenIndex(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-150 ${
                    isSelected
                      ? "bg-neutral-900 border-white/30"
                      : "bg-neutral-950 border-neutral-800/80 hover:border-neutral-700"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-1.5">
                    <span
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        isSelected ? "bg-makro-yellow" : "bg-neutral-700"
                      }`}
                    />
                    <span
                      className={`text-base font-semibold ${
                        isSelected ? "text-white" : "text-neutral-300"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-400 leading-relaxed pl-5">
                    {item.desc}
                  </p>
                </button>
              );
            })}

            {/* Official Store Badges */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <StoreBadge type="app-store" size="md" href="#download" />
              <StoreBadge type="google-play" size="md" href="#download" />
            </div>
          </div>

          {/* Right Phone Mockup Column */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="w-[270px] sm:w-[310px] max-w-full">
              <PhoneMockup
                src={screens[activeScreenIndex].src}
                alt={screens[activeScreenIndex].title}
              />
            </div>
          </div>
        </div>

        {/* Accepted Payment Methods */}
        <div className="mt-16">
          <PaymentLogos />
        </div>
      </div>
    </section>
  );
}

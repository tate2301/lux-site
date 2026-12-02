"use client";

import React, { useState } from "react";
import { PhoneMockup } from "./PhoneMockup";
import { PaymentLogos } from "./PaymentLogos";
import {
  ThermometerSnowflake,
  Wallet,
  Navigation,
  ShieldCheck,
} from "lucide-react";

export function CustomerSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const moments = [
    {
      icon: ThermometerSnowflake,
      title: "Ready to pour the moment it arrives",
      desc: "Choose chilled bottles straight from the fridge for right now, or shelf temperature for your home bar.",
      src: "/app-screens/shop-03-temperature.png",
    },
    {
      icon: Wallet,
      title: "Pay the way that suits your evening",
      desc: "Settle smoothly with EcoCash, card swipe, or cash right at your gate.",
      src: "/app-screens/shop-04-checkout.png",
    },
    {
      icon: Navigation,
      title: "Know exactly when to meet the gate",
      desc: "Watch your order move from packing to on the way, and follow your runner live on the map.",
      src: "/app-screens/shop-05-tracking.png",
    },
    {
      icon: ShieldCheck,
      title: "Peace of mind at every handover",
      desc: "Every delivery is confirmed at your gate with your personal 4-digit PIN and a quick 18+ ID check.",
      src: "/app-screens/shop-01-browse.png",
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 sm:py-32 bg-black text-white relative"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
            Made for your evening
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Every detail built around a good night in.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
            Whether you are hosting friends for a braai or winding down after a long week, your drinks arrive cold, on time, and right at your gate.
          </p>
        </div>

        {/* Asymmetric Editorial Split: Borderless hairline list + live phone */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Clean borderless editorial rows with icons (no boxy cards) */}
          <div className="lg:col-span-6 divide-y divide-neutral-800/80 border-y border-neutral-800/80">
            {moments.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeIndex === idx;
              return (
                <button
                  key={item.title}
                  onClick={() => setActiveIndex(idx)}
                  className="w-full text-left py-6 flex items-start gap-5 group transition-colors"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      isSelected
                        ? "bg-makro-yellow text-makro-ink"
                        : "bg-neutral-900 text-neutral-400 group-hover:text-white"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-lg font-semibold tracking-tight mb-1.5 transition-colors ${
                        isSelected
                          ? "text-white"
                          : "text-neutral-300 group-hover:text-white"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Phone Mockup */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-[270px] sm:w-[310px] max-w-full">
              <PhoneMockup
                src={moments[activeIndex].src}
                alt={moments[activeIndex].title}
              />
            </div>
          </div>
        </div>

        {/* Accepted Payments Strip */}
        <div className="mt-20">
          <PaymentLogos />
        </div>
      </div>
    </section>
  );
}

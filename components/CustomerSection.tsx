"use client";

import React, { useState } from "react";
import { PhoneMockup } from "./PhoneMockup";
import { PaymentLogos } from "./PaymentLogos";
import {
  BeerBottle,
  Wallet,
  Moped,
  Package,
} from "@/components/Icons";

export function CustomerSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const moments = [
    {
      icon: BeerBottle,
      title: "Pick the bottle and size you want",
      desc: "Browse whisky, gin, wine, beer, coolers, and mixers—from 200ml hip flasks to 750ml and litre bottles.",
      src: "/app-screens/shop-03-temperature.png",
    },
    {
      icon: Wallet,
      title: "Pay with EcoCash, swipe, or cash",
      desc: "Order for right now or schedule a time, then pay with EcoCash, Visa or Mastercard swipe, or cash at the gate.",
      src: "/app-screens/shop-04-checkout.png",
    },
    {
      icon: Moped,
      title: "Follow your delivery live to the gate",
      desc: "See your partner's arrival time on the map, message or call directly, and share your 4-digit delivery code.",
      src: "/app-screens/shop-05-tracking.png",
    },
    {
      icon: Package,
      title: "Reorder your favourites in one tap",
      desc: "See every active order at a glance and bring back your go-to bottles whenever company drops by.",
      src: "/app-screens/shop-06-orders.png",
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 sm:py-32 bg-black text-white relative"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Every detail built around a good night in.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
            Host friends for a braai or wind down after a long week while cold drinks come straight to your gate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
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
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      isSelected
                        ? "bg-makro-yellow text-makro-ink"
                        : "bg-neutral-900 text-neutral-300 group-hover:text-white"
                    }`}
                  >
                    <Icon size={26} weight="duotone" />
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

          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-[270px] sm:w-[310px] max-w-full">
              <PhoneMockup
                src={moments[activeIndex].src}
                alt={moments[activeIndex].title}
              />
            </div>
          </div>
        </div>

        <div className="mt-20">
          <PaymentLogos />
        </div>
      </div>
    </section>
  );
}

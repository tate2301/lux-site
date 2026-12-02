"use client";

import React, { useState } from "react";
import { PhoneMockup } from "./PhoneMockup";
import {
  Money,
  NavigationArrow,
  Key,
  Package,
  Wallet,
} from "@/components/Icons";

export function CourierSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const screens = [
    {
      icon: Money,
      title: "See delivery fee",
      desc: "Every offer shows the pickup shop, drop-off address, distance, and delivery fee before you tap accept.",
      src: "/app-screens/staff-01-queue.png",
    },
    {
      icon: NavigationArrow,
      title: "Clear route to the gate",
      desc: "Follow turn-by-turn map directions right to the gate, read gate notes, or call the customer in one tap.",
      src: "/app-screens/staff-02-navigation.png",
    },
    {
      icon: Key,
      title: "ID check & delivery code",
      desc: "Verify 18+ photo ID at the gate and enter the customer's delivery code to complete the handover.",
      src: "/app-screens/staff-03-handover.png",
    },
    {
      icon: Wallet,
      title: "See your earnings",
      desc: "View your completed trips, delivery fees, tips, and cash on hand clearly throughout the day.",
      src: "/app-screens/staff-05-earnings.png",
    },
    {
      icon: Package,
      title: "Partner shop orders & till",
      desc: "Partner counters manage active orders, stock availability, and cash hand-ins in the same app.",
      src: "/app-screens/staff-04-packing.png",
    },
  ];

  return (
    <section
      id="inside-the-app"
      className="py-24 sm:py-32 bg-black text-white border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Built for smooth trips from pickup to handover.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
            Accept deliveries, navigate straight to the gate, and see your earnings in one clean Partner app.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Live Partner App Phone */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
            <div className="w-[270px] sm:w-[310px] max-w-full">
              <PhoneMockup
                src={screens[activeIndex].src}
                alt={screens[activeIndex].title}
              />
            </div>
          </div>

          {/* Right: Clean borderless hairline list with Phosphor Duotone icons */}
          <div className="lg:col-span-7 order-1 lg:order-2 divide-y divide-neutral-800/80 border-y border-neutral-800/80">
            {screens.map((item, idx) => {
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
        </div>
      </div>
    </section>
  );
}

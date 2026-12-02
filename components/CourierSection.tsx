"use client";

import React, { useState } from "react";
import { PhoneMockup } from "./PhoneMockup";
import {
  CircleDollarSign,
  Navigation,
  KeyRound,
  Receipt,
  CalendarCheck,
} from "lucide-react";

export function CourierSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const screens = [
    {
      icon: CircleDollarSign,
      title: "See every trip's pay upfront",
      desc: "Each offer displays the pickup store, drop-off suburb, distance, and your fee before you tap accept.",
      src: "/app-screens/staff-01-queue.png",
    },
    {
      icon: Navigation,
      title: "Navigate straight to the gate",
      desc: "Follow the map route right to the customer's driveway, with gate notes and one-tap calling built in.",
      src: "/app-screens/staff-02-navigation.png",
    },
    {
      icon: KeyRound,
      title: "Confirm handovers with a 4-digit PIN",
      desc: "Check the customer's ID and enter their 4-digit PIN at the gate to mark the order complete.",
      src: "/app-screens/staff-03-handover.png",
    },
    {
      icon: Receipt,
      title: "Simple cash hand-in at the counter",
      desc: "Every cash order you collect is tallied automatically so settling at the counter takes seconds.",
      src: "/app-screens/staff-04-packing.png",
    },
    {
      icon: CalendarCheck,
      title: "Paid every Friday to EcoCash",
      desc: "Track your completed trips and total earnings live. Payouts arrive in your EcoCash account every Friday.",
      src: "/app-screens/staff-05-earnings.png",
    },
  ];

  return (
    <section
      id="inside-the-app"
      className="py-24 sm:py-32 bg-black text-white border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-makro-yellow mb-3">
            Inside Lux Partners
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Built for smooth shifts from pickup to payout.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
            Everything you need to accept deliveries, find the gate, and keep track of your Friday payout lives in one clean app.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Live Staff App Phone */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
            <div className="w-[270px] sm:w-[310px] max-w-full">
              <PhoneMockup
                src={screens[activeIndex].src}
                alt={screens[activeIndex].title}
              />
            </div>
          </div>

          {/* Right: Clean borderless hairline list with icons */}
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
        </div>
      </div>
    </section>
  );
}

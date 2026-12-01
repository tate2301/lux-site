"use client";

import React, { useState } from "react";
import { StoreBadge } from "./StoreBadges";
import { PhoneMockup } from "./PhoneMockup";
import { CheckCircle2 } from "lucide-react";

export function CourierSection() {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);

  const courierScreens = [
    {
      title: "See the pay before you accept",
      desc: "Every offer shows the pickup store, drop-off address, distance, and your delivery fee before you tap accept.",
      src: "/app-screens/staff-01-queue.png",
    },
    {
      title: "Directions straight to the gate",
      desc: "Follow the map route to the customer's gate, read their gate notes, or message and call them inside the app.",
      src: "/app-screens/staff-02-navigation.png",
    },
    {
      title: "Confirm delivery with a 4-digit PIN",
      desc: "Check the customer's ID and enter their 4-digit PIN at the gate to complete the handover.",
      src: "/app-screens/staff-03-handover.png",
    },
    {
      title: "Easy cash hand-in at the counter",
      desc: "The app tracks every cash order you collect so handing cash back at the counter is fast and clear.",
      src: "/app-screens/staff-04-packing.png",
    },
    {
      title: "Paid every Friday to EcoCash",
      desc: "See your completed deliveries and total earnings live in the app. Payouts go to your EcoCash number every Friday.",
      src: "/app-screens/staff-05-earnings.png",
    },
  ];

  return (
    <section
      id="courier-app"
      className="py-24 sm:py-32 bg-neutral-950 text-white border-t border-neutral-900 relative"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-makro-yellow mb-3">
            LuxLiquor Staff &bull; For Bikers &amp; Runners
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Deliver with Lux. Get paid every Friday.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
            Pick up packed orders on your motorbike, bicycle, or on foot and deliver them to gates across Harare. You see what each trip pays before you accept.
          </p>
        </div>

        {/* Interactive Feature Grid (phone left, features right on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Phone Mockup Column */}
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-center justify-center">
            <div className="w-[270px] sm:w-[310px] max-w-full">
              <PhoneMockup
                src={courierScreens[activeScreenIndex].src}
                alt={courierScreens[activeScreenIndex].title}
              />
            </div>
          </div>

          {/* Right Feature Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-3">
            {courierScreens.map((item, idx) => {
              const isSelected = activeScreenIndex === idx;
              return (
                <button
                  key={item.title}
                  onClick={() => setActiveScreenIndex(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-150 ${
                    isSelected
                      ? "bg-neutral-900 border-white/30"
                      : "bg-black/40 border-neutral-800/80 hover:border-neutral-700"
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

            {/* Simple requirements */}
            <div className="p-4 rounded-2xl bg-black border border-neutral-800 mt-2 text-xs text-neutral-300">
              <div className="font-semibold text-white uppercase tracking-wider mb-2.5">
                What you need to start
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-makro-yellow flex-shrink-0" />
                  <span>18+ with National ID</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-makro-yellow flex-shrink-0" />
                  <span>Motorbike, bicycle, or on foot</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-makro-yellow flex-shrink-0" />
                  <span>Smartphone with GPS</span>
                </div>
              </div>
            </div>

            {/* Official Store Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <StoreBadge type="app-store" size="md" href="#download" />
              <StoreBadge type="google-play" size="md" href="#download" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

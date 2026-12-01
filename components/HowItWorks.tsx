import React from "react";
import { Smartphone, PackageCheck, Bike, ShieldCheck } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: Smartphone,
      title: "Pick your drinks",
      desc: "Browse beer, spirits, wine, and mixers in stock. Choose cold or room temperature before you check out.",
    },
    {
      step: "02",
      icon: PackageCheck,
      title: "Counter packs your order",
      desc: "Our store counter accepts your order, packs your bottles, and hands them over to a runner.",
    },
    {
      step: "03",
      icon: Bike,
      title: "Track your runner live",
      desc: "Watch your biker or runner head to your gate on the map. Message or call them right in the app if needed.",
    },
    {
      step: "04",
      icon: ShieldCheck,
      title: "PIN & 18+ ID at the gate",
      desc: "Show your ID, share your 4-digit delivery PIN, and pay with EcoCash, swipe, or cash.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32 bg-black border-t border-neutral-900 relative"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
            How it works
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            From our shelf to your gate.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400">
            Four simple steps from ordering in the app to handover at your driveway.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative p-7 rounded-3xl bg-neutral-950 border border-neutral-800/80 flex flex-col justify-between group hover:border-neutral-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xl font-bold text-neutral-500 group-hover:text-makro-yellow transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

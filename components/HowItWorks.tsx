import React from "react";
import {
  Wine,
  Package,
  MapPin,
  Key,
} from "@/components/Icons";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: Wine,
      title: "Choose your bottles",
      desc: "Pick your drinks and choose chilled or shelf temperature in a few taps.",
    },
    {
      num: "02",
      icon: Package,
      title: "Packed with care",
      desc: "Our counter prepares your order fresh from the fridge and hands it straight to a runner.",
    },
    {
      num: "03",
      icon: MapPin,
      title: "Follow along live",
      desc: "See your runner's progress on the map and message or call them right in the app.",
    },
    {
      num: "04",
      icon: Key,
      title: "Meet at the gate",
      desc: "Share your 4-digit PIN, show your ID, and enjoy your evening.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32 bg-black text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            From your sofa to your gate in minutes.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400">
            Simple from the first tap to the first pour.
          </p>
        </div>

        {/* Clean borderless editorial columns on dark surface */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="pt-7 border-t border-neutral-800 hover:border-makro-yellow transition-colors"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-bold tracking-widest text-neutral-500">
                    {item.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-makro-yellow flex items-center justify-center">
                    <Icon size={26} weight="duotone" />
                  </div>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { Wine, PackageCheck, MapPin, KeyRound } from "lucide-react";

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
      icon: PackageCheck,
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
      icon: KeyRound,
      title: "Meet at the gate",
      desc: "Share your 4-digit PIN, show your ID, and enjoy your evening.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32 bg-white text-black border-t border-neutral-200"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-3">
            How it works
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-black mb-4">
            From your sofa to your gate in minutes.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600">
            Simple from the first tap to the first pour.
          </p>
        </div>

        {/* Clean borderless editorial columns with top hairline dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="pt-7 border-t-2 border-neutral-200 hover:border-black transition-colors"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-bold tracking-widest text-neutral-400">
                    {item.num}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-makro-yellow text-makro-ink flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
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
  );
}

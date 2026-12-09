import React from "react";
import {
  DeviceMobile,
  Wine,
  MapPin,
  Key,
} from "@/components/Icons";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: DeviceMobile,
      title: "Download and register",
      desc: "Install the Lux Liquor app from Google Play or Apple TestFlight and register with your phone number.",
    },
    {
      num: "02",
      icon: Wine,
      title: "Pick your drinks",
      desc: "Add beer, wine, spirits or mixers to your basket and check out.",
    },
    {
      num: "03",
      icon: MapPin,
      title: "Track your order",
      desc: "Follow your delivery guy's live location on the map, and chat or call from the app.",
    },
    {
      num: "04",
      icon: Key,
      title: "Get your drinks",
      desc: "Pay with cash upon delivery and give your 4-digit verification code. Have your ID ready, we'll check it.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 py-24 sm:py-32 bg-[#101010] text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-4">
            How ordering works.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400">
            Register once with your phone number, then order whenever you like.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="pt-7 border-t border-neutral-800 hover:border-makro-yellow transition-colors duration-150"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-semibold tracking-widest text-neutral-500 tabular-nums">
                    {item.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-makro-yellow flex items-center justify-center">
                    <Icon size={26} weight="duotone" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-white mb-2">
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

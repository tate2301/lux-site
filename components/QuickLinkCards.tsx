import React from "react";
import Link from "next/link";
import { BeerBottle, Calculator, CaretRight } from "@/components/Icons";

const CARDS = [
  {
    href: "/shop",
    icon: BeerBottle,
    title: "Browse the shop",
    desc: "See what's in stock and what it costs.",
  },
  {
    href: "/delivery-fee",
    icon: Calculator,
    title: "Check your delivery fee",
    desc: "Pop in your location and see the fee before you order.",
  },
];

export function QuickLinkCards() {
  return (
    <section
      aria-label="Browse and delivery"
      className="py-16 sm:py-20 bg-[#101010] text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-3xl bg-[#161616] border border-neutral-800 hover:border-makro-yellow p-7 sm:p-9 flex items-center justify-between gap-6 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              <div className="flex items-center gap-5 min-w-0">
                <div className="w-14 h-14 rounded-2xl bg-makro-yellow text-makro-ink flex items-center justify-center flex-shrink-0">
                  <Icon size={28} weight="duotone" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {card.title}
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-400 mt-1">
                    {card.desc}
                  </p>
                </div>
              </div>
              <CaretRight
                className="w-5 h-5 text-neutral-500 group-hover:text-makro-yellow flex-shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                weight="bold"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

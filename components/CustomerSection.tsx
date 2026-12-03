"use client";

import React, { useEffect, useRef, useState } from "react";
import { PhoneMockup } from "./PhoneMockup";
import { PaymentLogos } from "./PaymentLogos";
import {
  BeerBottle,
  Wallet,
  Moped,
  Package,
} from "@/components/Icons";

const MOMENTS = [
  {
    icon: BeerBottle,
    title: "Pick your bottle and size",
    desc: "Whisky, gin, wine, beer, ciders, and mixers, from 200ml hip flasks up to 750ml and litre bottles.",
    src: "/app-screens/shop-03-temperature.png",
  },
  {
    icon: Wallet,
    title: "Pay with EcoCash, swipe, or cash",
    desc: "Order for now or schedule a time later. Pay with EcoCash on your phone, swipe Visa or Mastercard, or pay cash at the gate.",
    src: "/app-screens/shop-04-checkout.png",
  },
  {
    icon: Moped,
    title: "Follow your delivery to the gate",
    desc: "Watch your delivery partner on the map, call or message on the order, and share your 4-digit code at handover.",
    src: "/app-screens/shop-05-tracking.png",
  },
  {
    icon: Package,
    title: "Reorder your usuals",
    desc: "See active deliveries and repeat a past order in one tap when friends come over.",
    src: "/app-screens/shop-06-orders.png",
  },
];

export function CustomerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        if (latest) setInView(latest.isIntersecting);
      },
      { rootMargin: "120px 0px", threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Calm idle tour (pauses on hover, focus, press, or prefers-reduced-motion)
  useEffect(() => {
    if (!inView || paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MOMENTS.length);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [inView, paused]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % MOMENTS.length;
      setActiveIndex(next);
      rowRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + MOMENTS.length) % MOMENTS.length;
      setActiveIndex(prev);
      rowRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="scroll-mt-24 py-24 sm:py-32 bg-[#101010] text-white relative"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-4">
            Order for the braai or a quiet night in.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
            Pick your bottles, choose when they arrive, and follow your delivery partner to the gate.
          </p>
        </div>

        <div
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center"
        >
          <div
            role="tablist"
            aria-label="Customer app screens"
            className="lg:col-span-6 divide-y divide-neutral-800/80 border-y border-neutral-800/80"
          >
            {MOMENTS.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeIndex === idx;
              return (
                <button
                  key={item.title}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => {
                    setActiveIndex(idx);
                    setPaused(true);
                  }}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="relative w-full text-left py-6 flex items-start gap-5 group select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow focus-visible:ring-inset rounded-sm transition-colors duration-150"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? "bg-makro-yellow text-makro-ink"
                        : "bg-neutral-900 text-neutral-300 group-hover:text-white"
                    }`}
                  >
                    <Icon size={26} weight="duotone" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`text-lg font-semibold tracking-tight mb-1.5 transition-colors duration-150 ${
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

                  {/* Active progress accent bar */}
                  {isSelected && (
                    <span
                      key={`progress-${idx}-${paused ? "hold" : "play"}`}
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 right-0 h-[2px] bg-makro-yellow/85 ${
                        paused || !inView ? "" : "lux-tab-progress"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-[270px] sm:w-[310px] max-w-full">
              <PhoneMockup
                screens={MOMENTS.map((m) => ({ src: m.src, alt: m.title }))}
                activeIndex={activeIndex}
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

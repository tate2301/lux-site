"use client";

import React, { useEffect, useRef, useState } from "react";
import { PhoneMockup } from "./PhoneMockup";
import {
  Money,
  NavigationArrow,
  Key,
  Package,
  Wallet,
} from "@/components/Icons";

const SCREENS = [
  {
    icon: Money,
    title: "See delivery fee",
    desc: "Every offer shows the pickup shop, drop-off address, distance, and delivery fee before you tap accept.",
    src: "/app-screens/staff-01-queue.png",
  },
  {
    icon: NavigationArrow,
    title: "Clear route to the gate",
    desc: "Follow map directions straight to the gate, read gate notes, or call the customer in one tap.",
    src: "/app-screens/staff-02-navigation.png",
  },
  {
    icon: Key,
    title: "ID check & delivery code",
    desc: "Check 18+ photo ID at the gate and enter the customer's 4-digit delivery code to finish the handover.",
    src: "/app-screens/staff-03-handover.png",
  },
  {
    icon: Wallet,
    title: "See your earnings",
    desc: "Check your completed trips, delivery fees, tips, and cash on hand throughout the day.",
    src: "/app-screens/staff-05-earnings.png",
  },
  {
    icon: Package,
    title: "Partner shop orders & till",
    desc: "Partner counters manage active orders, stock availability, and cash hand-ins in the same app.",
    src: "/app-screens/staff-04-packing.png",
  },
];

export function CourierSection() {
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

  useEffect(() => {
    if (!inView || paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCREENS.length);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [inView, paused]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % SCREENS.length;
      setActiveIndex(next);
      rowRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + SCREENS.length) % SCREENS.length;
      setActiveIndex(prev);
      rowRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="inside-the-app"
      className="scroll-mt-24 py-24 sm:py-32 bg-[#101010] text-white border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-4">
            Inside the Lux Partners app.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
            Accept deliveries, find the gate, and see your earnings in one Partner app.
          </p>
        </div>

        <div
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center"
        >
          {/* Left: Live Partner App Phone */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
            <div className="w-[270px] sm:w-[310px] max-w-full">
              <PhoneMockup
                screens={SCREENS.map((s) => ({ src: s.src, alt: s.title }))}
                activeIndex={activeIndex}
              />
            </div>
          </div>

          {/* Right: Clean borderless hairline list with Phosphor Duotone icons */}
          <div
            role="tablist"
            aria-label="Lux Partners app screens"
            className="lg:col-span-7 order-1 lg:order-2 divide-y divide-neutral-800/80 border-y border-neutral-800/80"
          >
            {SCREENS.map((item, idx) => {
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
        </div>
      </div>
    </section>
  );
}

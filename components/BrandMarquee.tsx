"use client";

import React, { useEffect, useRef, useState } from "react";

interface BrandLogo {
  name: string;
  src: string;
}

const BRANDS: BrandLogo[] = [
  { name: "Johnnie Walker", src: "/logos/brands/johnnie-walker.svg" },
  { name: "Hennessy", src: "/logos/brands/hennessy.svg" },
  { name: "Heineken", src: "/logos/brands/heineken.svg" },
  { name: "Glenfiddich", src: "/logos/brands/glenfiddich.svg" },
  { name: "Corona Extra", src: "/logos/brands/corona.svg" },
  { name: "Smirnoff", src: "/logos/brands/smirnoff.svg" },
  { name: "Guinness", src: "/logos/brands/guinness.svg" },
  { name: "Chivas Regal", src: "/logos/brands/chivas-regal.svg" },
  { name: "Absolut", src: "/logos/brands/absolut.svg" },
  { name: "Bacardi", src: "/logos/brands/bacardi.svg" },
  { name: "Stella Artois", src: "/logos/brands/stella-artois.svg" },
  { name: "Baileys", src: "/logos/brands/baileys.svg" },
];

export function BrandMarquee() {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        if (latest) setVisible(latest.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Brands available on Lux Liquor"
      className="py-12 sm:py-16 bg-white text-[#141414] border-y border-neutral-200 overflow-hidden"
    >
      <div className="relative flex w-full overflow-hidden">
        {/* Soft white edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Seamless infinite scroll, paused offscreen and on hover */}
        <div
          data-paused={!visible}
          className="lux-marquee-track flex w-max items-center animate-marquee hover:[animation-play-state:paused] data-[paused=true]:[animation-play-state:paused]"
        >
          {[...BRANDS, ...BRANDS].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex items-center justify-center px-10 sm:px-16 flex-shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.src}
                alt={brand.name}
                className="h-14 sm:h-[72px] w-auto max-w-[190px] sm:max-w-[240px] object-contain opacity-85 transition-opacity duration-150 hover:opacity-100 select-none"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

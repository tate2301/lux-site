import React from "react";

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
  return (
    <section
      aria-label="Brands available on LuxLiquor"
      className="py-12 sm:py-14 bg-white text-black border-y border-neutral-200 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-7 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Popular bottles stocked across Harare
        </p>
      </div>

      <div className="relative flex w-full overflow-hidden">
        {/* Soft white edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Track 1 + Track 2 for seamless infinite scroll */}
        <div className="flex w-max items-center animate-marquee hover:[animation-play-state:paused]">
          {[...BRANDS, ...BRANDS].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex items-center justify-center px-8 sm:px-12 flex-shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.src}
                alt={brand.name}
                className="h-9 sm:h-11 w-auto max-w-[130px] object-contain opacity-80 hover:opacity-100 transition-opacity duration-200 select-none"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

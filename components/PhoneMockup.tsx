import React from "react";
import Image from "next/image";

interface ScreenSlide {
  src: string;
  alt: string;
}

interface PhoneMockupProps {
  src?: string;
  alt?: string;
  screens?: ScreenSlide[];
  activeIndex?: number;
  priority?: boolean;
  className?: string;
  aspectClassName?: string;
  reflection?: boolean;
}

export function PhoneMockup({
  src,
  alt = "",
  screens,
  activeIndex = 0,
  priority = false,
  className = "",
  aspectClassName = "aspect-[390/844]",
  reflection = true,
}: PhoneMockupProps) {
  const slides: ScreenSlide[] =
    screens && screens.length > 0
      ? screens
      : src
      ? [{ src, alt }]
      : [];

  return (
    <div
      className={`relative rounded-[46px] sm:rounded-[50px] p-2.5 sm:p-3 bg-[#161616] border border-white/15 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.85)] select-none ${className}`}
    >
      {/* Concentric outer 1px inner ring: outer 50 = inner 38 + padding 12 */}
      <div className="absolute inset-0 rounded-[46px] sm:rounded-[50px] pointer-events-none ring-1 ring-inset ring-white/10" />

      {/* Screen container (concentric radius) */}
      <div
        className={`relative w-full overflow-hidden rounded-[36px] sm:rounded-[38px] bg-[#101010] ${aspectClassName}`}
      >
        {/* Dynamic Island */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 sm:w-28 sm:h-6 bg-[#0a0a0a] rounded-full z-20 flex items-center justify-between px-2.5 border border-white/10 pointer-events-none">
          <div className="w-2.5 h-2.5 rounded-full bg-[#171717] border border-white/5" />
          <div className="w-2 h-2 rounded-full bg-[#141414] border border-white/5" />
        </div>

        {/* Stacked slides for flash-free crossfade + subtle 8px vertical settle */}
        <div className="relative w-full h-full">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                  isActive
                    ? "opacity-100 translate-y-0 z-10"
                    : "opacity-0 translate-y-2 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority={priority && idx === 0}
                  className="object-cover object-top select-none pointer-events-none"
                />
              </div>
            );
          })}
        </div>

        {/* Subtle 1px inner screen outline so bright screens hold their edge */}
        <div className="absolute inset-0 rounded-[36px] sm:rounded-[38px] pointer-events-none ring-1 ring-inset ring-white/10 z-20" />

        {reflection && (
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.025] to-transparent z-20" />
        )}
      </div>
    </div>
  );
}

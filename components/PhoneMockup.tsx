import React from "react";
import Image from "next/image";

interface PhoneMockupProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  aspectClassName?: string;
  reflection?: boolean;
}

export function PhoneMockup({
  src,
  alt,
  priority = false,
  className = "",
  aspectClassName = "aspect-[390/844]",
  reflection = true,
}: PhoneMockupProps) {
  return (
    <div
      className={`relative rounded-[42px] sm:rounded-[48px] p-2.5 sm:p-3 bg-neutral-900 border border-neutral-700/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] transition-transform duration-300 ${className}`}
    >
      {/* Outer titanium edge glare */}
      <div className="absolute inset-0 rounded-[42px] sm:rounded-[48px] pointer-events-none ring-1 ring-inset ring-white/15" />

      {/* Screen container */}
      <div
        className={`relative w-full overflow-hidden rounded-[34px] sm:rounded-[38px] bg-black ${aspectClassName}`}
      >
        {/* Dynamic Island */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 sm:w-28 sm:h-6 bg-black rounded-full z-20 flex items-center justify-between px-2.5 shadow-sm border border-neutral-800/80">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-800" />
          <div className="w-2 h-2 rounded-full bg-neutral-950 border border-neutral-800/60" />
        </div>

        {/* Screenshot Image */}
        <div className="relative w-full h-full">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            priority={priority}
            className="object-cover object-top select-none pointer-events-none"
          />
        </div>

        {/* Subtle diagonal glass reflection */}
        {reflection && (
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent" />
        )}
      </div>
    </div>
  );
}

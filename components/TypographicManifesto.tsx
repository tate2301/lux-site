import React from "react";

export function TypographicManifesto() {
  return (
    <section className="relative py-28 sm:py-40 bg-white text-black border-y border-neutral-200 overflow-hidden">
      {/* Subtle radial depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_0%,transparent_70%)] pointer-events-none" />

      {/* LEFT WHITESPACE SCATTERED 3D ALCOHOL & BRAND LOGOS (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex flex-col justify-between absolute left-3 xl:left-10 2xl:left-20 top-12 bottom-12 w-44 xl:w-56 pointer-events-none select-none"
      >
        {/* Top-left: 3D Wine Bottle + Johnnie Walker pill */}
        <div className="flex flex-col items-start gap-2 animate-float-slow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/wine-bottle.png"
            alt=""
            className="w-24 xl:w-28 h-24 xl:h-28 object-contain drop-shadow-lg"
            loading="lazy"
          />
          <div className="ml-6 px-4 py-2 rounded-2xl bg-white border border-neutral-200/90 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/brands/johnnie-walker.svg"
              alt=""
              className="h-5 w-auto object-contain opacity-90"
              loading="lazy"
            />
          </div>
        </div>

        {/* Mid-left: Heineken logo pill + 3D Ice Cube */}
        <div className="flex items-center gap-3 self-end mr-2 animate-float-gentle">
          <div className="px-4 py-2.5 rounded-2xl bg-neutral-50 border border-neutral-200 shadow-md -rotate-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/brands/heineken.svg"
              alt=""
              className="h-6 w-auto object-contain"
              loading="lazy"
            />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/ice-cube.png"
            alt=""
            className="w-14 xl:w-16 h-14 xl:h-16 object-contain drop-shadow-md"
            loading="lazy"
          />
        </div>

        {/* Bottom-left: 3D Whisky Glass + Hennessy pill */}
        <div className="flex flex-col items-start gap-2 ml-3 animate-float-delayed">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/whisky-glass.png"
            alt=""
            className="w-24 xl:w-28 h-24 xl:h-28 object-contain drop-shadow-lg"
            loading="lazy"
          />
          <div className="px-4 py-2 rounded-2xl bg-white border border-neutral-200/90 shadow-md rotate-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/brands/hennessy.svg"
              alt=""
              className="h-5 w-auto object-contain opacity-90"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* RIGHT WHITESPACE SCATTERED 3D ALCOHOL & BRAND LOGOS (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex flex-col justify-between absolute right-3 xl:right-10 2xl:right-20 top-12 bottom-12 w-44 xl:w-56 pointer-events-none select-none"
      >
        {/* Top-right: Glenfiddich pill + 3D Martini */}
        <div className="flex flex-col items-end gap-2 animate-float-delayed">
          <div className="mr-6 px-4 py-2 rounded-2xl bg-white border border-neutral-200/90 shadow-md rotate-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/brands/glenfiddich.svg"
              alt=""
              className="h-5 w-auto object-contain opacity-90"
              loading="lazy"
            />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/martini.png"
            alt=""
            className="w-24 xl:w-28 h-24 xl:h-28 object-contain drop-shadow-lg"
            loading="lazy"
          />
        </div>

        {/* Mid-right: 3D Beer Bottle + Corona Extra pill */}
        <div className="flex items-center gap-3 self-start ml-2 animate-float-slow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/beer-bottle.png"
            alt=""
            className="w-20 xl:w-24 h-20 xl:h-24 object-contain drop-shadow-md"
            loading="lazy"
          />
          <div className="px-4 py-2.5 rounded-2xl bg-neutral-50 border border-neutral-200 shadow-md rotate-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/brands/corona.svg"
              alt=""
              className="h-6 w-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>

        {/* Bottom-right: 3D Cocktail + Smirnoff pill */}
        <div className="flex flex-col items-end gap-2 mr-3 animate-float-gentle">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/cocktail.png"
            alt=""
            className="w-24 xl:w-28 h-24 xl:h-28 object-contain drop-shadow-lg"
            loading="lazy"
          />
          <div className="px-4 py-2 rounded-2xl bg-white border border-neutral-200/90 shadow-md -rotate-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/brands/smirnoff.svg"
              alt=""
              className="h-5 w-auto object-contain opacity-90"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET SCATTERED TOP ACCENTS */}
      <div
        aria-hidden="true"
        className="lg:hidden flex items-center justify-center gap-4 mb-12 px-5 select-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/things/wine-bottle.png"
          alt=""
          className="w-16 h-16 object-contain drop-shadow animate-float-slow"
          loading="lazy"
        />
        <div className="px-3.5 py-2 rounded-xl bg-neutral-50 border border-neutral-200 shadow-sm animate-float-gentle">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/brands/johnnie-walker.svg"
            alt=""
            className="h-4 w-auto object-contain"
            loading="lazy"
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/things/whisky-glass.png"
          alt=""
          className="w-16 h-16 object-contain drop-shadow animate-float-delayed"
          loading="lazy"
        />
        <div className="px-3.5 py-2 rounded-xl bg-neutral-50 border border-neutral-200 shadow-sm animate-float-slow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/brands/heineken.svg"
            alt=""
            className="h-4 w-auto object-contain"
            loading="lazy"
          />
        </div>
      </div>

      {/* CENTER EDITORIAL MANIFESTO COPY */}
      <div className="relative z-10 mx-auto max-w-2xl xl:max-w-3xl px-5 sm:px-8 space-y-10 sm:space-y-12 text-left sm:text-center">
        <p className="text-2xl sm:text-4xl lg:text-[40px] font-medium tracking-tight text-neutral-400 leading-[1.24]">
          A good evening should stay about the people around you—keeping the braai going and the conversation flowing.
        </p>

        <p className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-black leading-[1.2]">
          We built Lux Liquor so chilled drinks reach your gate in minutes, tracked live on your phone.
        </p>

        <p className="text-2xl sm:text-4xl lg:text-[40px] font-medium tracking-tight text-neutral-700 leading-[1.24]">
          Choose your bottles, pay your way, and stay right where the night is.
        </p>
      </div>

      {/* MOBILE / TABLET SCATTERED BOTTOM ACCENTS */}
      <div
        aria-hidden="true"
        className="lg:hidden flex items-center justify-center gap-4 mt-12 px-5 select-none"
      >
        <div className="px-3.5 py-2 rounded-xl bg-neutral-50 border border-neutral-200 shadow-sm animate-float-delayed">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/brands/corona.svg"
            alt=""
            className="h-4 w-auto object-contain"
            loading="lazy"
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/things/cocktail.png"
          alt=""
          className="w-16 h-16 object-contain drop-shadow animate-float-gentle"
          loading="lazy"
        />
        <div className="px-3.5 py-2 rounded-xl bg-neutral-50 border border-neutral-200 shadow-sm animate-float-slow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/brands/hennessy.svg"
            alt=""
            className="h-4 w-auto object-contain"
            loading="lazy"
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/things/beer-bottle.png"
          alt=""
          className="w-14 h-14 object-contain drop-shadow animate-float-delayed"
          loading="lazy"
        />
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";

type ScatterItem =
  | {
      id: string;
      kind: "thing";
      src: string;
      posClass: string;
      sizeClass: string;
      animClass: string;
      delay: string;
      fromOffset: string;
    }
  | {
      id: string;
      kind: "logo";
      src: string;
      posClass: string;
      sizeClass: string;
      animClass: string;
      delay: string;
      fromOffset: string;
    }
  | {
      id: string;
      kind: "emoji";
      emoji: string;
      posClass: string;
      sizeClass: string;
      animClass: string;
      delay: string;
      fromOffset: string;
    };

const DESKTOP_SCATTER: ScatterItem[] = [
  // --- LEFT SIDE SCATTER FIELD (varied X & Y, organic mix of 3D things, raw logos & bar/tipsy emojis) ---
  {
    id: "wine-bottle",
    kind: "thing",
    src: "/things/wine-bottle.png",
    posClass: "top-[5%] left-[3%] xl:left-[5%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-orbit-1",
    delay: "-0.4s",
    fromOffset: "translate-x-16 translate-y-12 scale-50 opacity-0",
  },
  {
    id: "emoji-cheers",
    kind: "emoji",
    emoji: "🍻",
    posClass: "top-[9%] left-[14%] xl:left-[17%]",
    sizeClass: "text-5xl xl:text-6xl",
    animClass: "lux-anim-cheers",
    delay: "-1.7s",
    fromOffset: "translate-x-10 translate-y-10 scale-50 opacity-0",
  },
  {
    id: "logo-jw",
    kind: "logo",
    src: "/logos/brands/johnnie-walker.svg",
    posClass: "top-[24%] left-[1%] xl:left-[3%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-orbit-2",
    delay: "-2.6s",
    fromOffset: "translate-x-20 translate-y-6 scale-50 opacity-0",
  },
  {
    id: "ice-cube-left",
    kind: "thing",
    src: "/things/ice-cube.png",
    posClass: "top-[33%] left-[12%] xl:left-[16%]",
    sizeClass: "w-16 h-16 xl:w-20 xl:h-20",
    animClass: "lux-anim-tipsy",
    delay: "-0.9s",
    fromOffset: "translate-x-12 translate-y-4 scale-50 opacity-0",
  },
  {
    id: "logo-heineken",
    kind: "logo",
    src: "/logos/brands/heineken.svg",
    posClass: "top-[46%] left-[2%] xl:left-[5%]",
    sizeClass: "w-28 h-20 xl:w-32 xl:h-24",
    animClass: "lux-anim-cheers",
    delay: "-3.1s",
    fromOffset: "translate-x-16 scale-50 opacity-0",
  },
  {
    id: "emoji-tipsy",
    kind: "emoji",
    emoji: "🥴",
    posClass: "top-[57%] left-[13%] xl:left-[17%]",
    sizeClass: "text-5xl xl:text-6xl",
    animClass: "lux-anim-tipsy",
    delay: "-1.3s",
    fromOffset: "translate-x-12 -translate-y-8 scale-50 opacity-0",
  },
  {
    id: "whisky-glass",
    kind: "thing",
    src: "/things/whisky-glass.png",
    posClass: "top-[68%] left-[2%] xl:left-[4%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-orbit-1",
    delay: "-2.1s",
    fromOffset: "translate-x-16 -translate-y-10 scale-50 opacity-0",
  },
  {
    id: "logo-hennessy",
    kind: "logo",
    src: "/logos/brands/hennessy.svg",
    posClass: "bottom-[6%] left-[9%] xl:left-[13%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-orbit-2",
    delay: "-0.6s",
    fromOffset: "translate-x-14 -translate-y-12 scale-50 opacity-0",
  },
  {
    id: "emoji-clink",
    kind: "emoji",
    emoji: "🥂",
    posClass: "bottom-[14%] left-[1%] xl:left-[3%]",
    sizeClass: "text-4xl xl:text-5xl",
    animClass: "lux-anim-cheers",
    delay: "-3.8s",
    fromOffset: "translate-x-12 -translate-y-8 scale-50 opacity-0",
  },

  // --- RIGHT SIDE SCATTER FIELD (asymmetric coordinates so left & right never mirror) ---
  {
    id: "logo-glenfiddich",
    kind: "logo",
    src: "/logos/brands/glenfiddich.svg",
    posClass: "top-[6%] right-[10%] xl:right-[14%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-orbit-2",
    delay: "-1.1s",
    fromOffset: "-translate-x-14 translate-y-12 scale-50 opacity-0",
  },
  {
    id: "martini",
    kind: "thing",
    src: "/things/martini.png",
    posClass: "top-[12%] right-[1%] xl:right-[4%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-cheers",
    delay: "-2.9s",
    fromOffset: "-translate-x-16 translate-y-10 scale-50 opacity-0",
  },
  {
    id: "emoji-disco",
    kind: "emoji",
    emoji: "🪩",
    posClass: "top-[28%] right-[13%] xl:right-[17%]",
    sizeClass: "text-4xl xl:text-5xl",
    animClass: "lux-anim-orbit-1",
    delay: "-0.5s",
    fromOffset: "-translate-x-12 translate-y-6 scale-50 opacity-0",
  },
  {
    id: "beer-bottle",
    kind: "thing",
    src: "/things/beer-bottle.png",
    posClass: "top-[36%] right-[2%] xl:right-[5%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-tipsy",
    delay: "-1.9s",
    fromOffset: "-translate-x-16 scale-50 opacity-0",
  },
  {
    id: "logo-guinness",
    kind: "logo",
    src: "/logos/brands/guinness.svg",
    posClass: "top-[50%] right-[10%] xl:right-[14%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-orbit-1",
    delay: "-3.4s",
    fromOffset: "-translate-x-14 scale-50 opacity-0",
  },
  {
    id: "emoji-tumbler",
    kind: "emoji",
    emoji: "🥃",
    posClass: "top-[62%] right-[2%] xl:right-[4%]",
    sizeClass: "text-5xl xl:text-6xl",
    animClass: "lux-anim-cheers",
    delay: "-2.2s",
    fromOffset: "-translate-x-14 -translate-y-8 scale-50 opacity-0",
  },
  {
    id: "cocktail",
    kind: "thing",
    src: "/things/cocktail.png",
    posClass: "bottom-[14%] right-[11%] xl:right-[15%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-orbit-2",
    delay: "-0.8s",
    fromOffset: "-translate-x-12 -translate-y-10 scale-50 opacity-0",
  },
  {
    id: "logo-smirnoff",
    kind: "logo",
    src: "/logos/brands/smirnoff.svg",
    posClass: "bottom-[4%] right-[2%] xl:right-[5%]",
    sizeClass: "w-24 h-24 xl:w-28 xl:h-28",
    animClass: "lux-anim-tipsy",
    delay: "-2.7s",
    fromOffset: "-translate-x-16 -translate-y-12 scale-50 opacity-0",
  },
  {
    id: "emoji-pop",
    kind: "emoji",
    emoji: "🍾",
    posClass: "bottom-[6%] right-[18%] xl:right-[21%]",
    sizeClass: "text-4xl xl:text-5xl",
    animClass: "lux-anim-cheers",
    delay: "-1.5s",
    fromOffset: "-translate-x-10 -translate-y-10 scale-50 opacity-0",
  },
];

export function TypographicManifesto() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [entered, setEntered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        if (!latest) return;
        setVisible(latest.isIntersecting);
        if (latest.isIntersecting) {
          setEntered(true);
        }
      },
      { threshold: 0.12, rootMargin: "120px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-paused={!visible}
      className="lux-scatter-stage relative py-28 sm:py-44 bg-white text-[#141414] border-y border-neutral-200 overflow-hidden"
    >
      {/* DESKTOP RANDOM SCATTERED COLLAGE (3D things + borderless raw logos + bar/drunk emojis) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none select-none"
      >
        {DESKTOP_SCATTER.map((item, idx) => (
          <div
            key={item.id}
            style={{ transitionDelay: `${idx * 45}ms` }}
            className={`absolute ${item.posClass} transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
              entered
                ? "translate-x-0 translate-y-0 scale-100 opacity-100"
                : item.fromOffset
            }`}
          >
            <div
              className={item.animClass}
              style={{ animationDelay: item.delay }}
            >
              {item.kind === "emoji" ? (
                <span className={`block leading-none ${item.sizeClass}`}>
                  {item.emoji}
                </span>
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={item.src}
                  alt=""
                  className={`${item.sizeClass} object-contain block`}
                  loading="lazy"
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* MOBILE / TABLET SCATTERED TOP COLLAGE (no borders, no shadows, matching sizes) */}
      <div
        aria-hidden="true"
        className="lg:hidden relative h-32 mb-10 mx-auto max-w-md px-4 pointer-events-none select-none"
      >
        <div className="absolute top-2 left-[4%] lux-anim-orbit-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/wine-bottle.png"
            alt=""
            className="w-20 h-20 object-contain"
            loading="lazy"
          />
        </div>
        <div
          className="absolute top-0 left-[27%] lux-anim-cheers"
          style={{ animationDelay: "-1.4s" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/brands/heineken.svg"
            alt=""
            className="w-20 h-16 object-contain"
            loading="lazy"
          />
        </div>
        <div
          className="absolute top-10 left-[50%] lux-anim-tipsy"
          style={{ animationDelay: "-0.7s" }}
        >
          <span className="text-4xl block">🍻</span>
        </div>
        <div
          className="absolute top-1 right-[20%] lux-anim-orbit-2"
          style={{ animationDelay: "-2.2s" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/whisky-glass.png"
            alt=""
            className="w-20 h-20 object-contain"
            loading="lazy"
          />
        </div>
        <div
          className="absolute top-9 right-[3%] lux-anim-tipsy"
          style={{ animationDelay: "-1.9s" }}
        >
          <span className="text-4xl block">🥴</span>
        </div>
      </div>

      {/* CENTER EDITORIAL MANIFESTO COPY */}
      <div className="relative z-10 mx-auto max-w-xl xl:max-w-2xl px-6 sm:px-8 space-y-10 sm:space-y-12 text-left sm:text-center">
        <p className="text-2xl sm:text-4xl lg:text-[38px] font-medium tracking-tight text-neutral-400 leading-[1.25]">
          When friends are over and the braai is lit, you want to stay in the yard with everyone.
        </p>

        <p className="text-2xl sm:text-4xl lg:text-[40px] font-semibold tracking-tight text-[#141414] leading-[1.22]">
          We built Lux Liquor to bring cold bottles from local shelves straight to your gate. You can watch your delivery partner on the map the whole way.
        </p>

        <p className="text-2xl sm:text-4xl lg:text-[38px] font-medium tracking-tight text-neutral-700 leading-[1.25]">
          Pick what you&apos;re drinking and we&apos;ll meet you at the gate.
        </p>
      </div>

      {/* MOBILE / TABLET SCATTERED BOTTOM COLLAGE */}
      <div
        aria-hidden="true"
        className="lg:hidden relative h-32 mt-10 mx-auto max-w-md px-4 pointer-events-none select-none"
      >
        <div
          className="absolute bottom-2 left-[4%] lux-anim-tipsy"
          style={{ animationDelay: "-1.1s" }}
        >
          <span className="text-4xl block">🥂</span>
        </div>
        <div
          className="absolute bottom-0 left-[22%] lux-anim-orbit-2"
          style={{ animationDelay: "-2.5s" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/brands/hennessy.svg"
            alt=""
            className="w-20 h-20 object-contain"
            loading="lazy"
          />
        </div>
        <div
          className="absolute bottom-3 left-[48%] lux-anim-cheers"
          style={{ animationDelay: "-0.8s" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/things/cocktail.png"
            alt=""
            className="w-20 h-20 object-contain"
            loading="lazy"
          />
        </div>
        <div
          className="absolute bottom-1 right-[18%] lux-anim-orbit-1"
          style={{ animationDelay: "-3.1s" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/brands/smirnoff.svg"
            alt=""
            className="w-20 h-20 object-contain"
            loading="lazy"
          />
        </div>
        <div
          className="absolute bottom-8 right-[3%] lux-anim-cheers"
          style={{ animationDelay: "-1.6s" }}
        >
          <span className="text-4xl block">🍾</span>
        </div>
      </div>
    </section>
  );
}

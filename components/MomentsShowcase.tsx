import React from "react";
import {
  BeerBottle,
  ChatCircleDots,
  Key,
  Moped,
  Phone,
  Wallet,
} from "@/components/Icons";

export function MomentsShowcase() {
  return (
    <section className="py-24 sm:py-32 bg-neutral-50 text-[#141414] border-y border-neutral-200">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#141414] leading-tight mb-4">
            Your drinks, sorted.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Tell us where you are, chat with your delivery guy on the way, and pay with cash, card or mobile money.
          </p>
        </div>

        <div className="space-y-8">
          {/* Wide Feature Row */}
          <div className="rounded-3xl bg-white border border-neutral-200/90 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="w-12 h-12 rounded-2xl bg-makro-yellow text-makro-ink flex items-center justify-center mb-5">
                <BeerBottle size={26} weight="duotone" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] mb-3">
                Delivered to your preferred location.
              </h3>
              <p className="text-base text-neutral-600 leading-relaxed max-w-lg">
                Home, a friend&apos;s place or the office. Drop a pin on the map and that&apos;s where your order goes.
              </p>
            </div>
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end gap-4 sm:gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/things/champagne-bucket.png"
                alt="Chilled bottle in ice bucket"
                className="w-36 h-36 sm:w-44 sm:h-44 object-contain select-none lux-anim-orbit-1"
                loading="lazy"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/things/beer-six-pack.png"
                alt="Cold six-pack of beer"
                className="w-32 h-32 sm:w-40 sm:h-40 object-contain select-none lux-anim-cheers"
                style={{ animationDelay: "-1.8s" }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Two Asymmetric Complement Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* In-app chat & calls card */}
            <div className="lg:col-span-7 rounded-3xl bg-[#141414] text-white p-8 sm:p-11 flex flex-col justify-between gap-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="max-w-md">
                  <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-makro-yellow flex items-center justify-center mb-5">
                    <ChatCircleDots size={26} weight="duotone" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white mb-3">
                    In-app chat &amp; calls
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                    Stay connected with your delivery guy through instant chat and voice calls, and confirm your delivery with a 4-digit verification code.
                  </p>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/things/delivery-rider.png"
                  alt="Lux Liquor delivery guy"
                  className="w-32 h-32 sm:w-36 sm:h-36 object-contain flex-shrink-0 select-none lux-anim-orbit-2"
                  loading="lazy"
                />
              </div>

              {/* Visual Conversation Callout Strip */}
              <div className="rounded-2xl bg-[#1b1b1b] border border-neutral-800 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="w-10 h-10 rounded-xl bg-makro-yellow text-makro-ink flex items-center justify-center flex-shrink-0"
                  >
                    <Moped size={20} weight="duotone" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      &ldquo;At the green gate by the tuckshop&rdquo;
                    </div>
                    <div className="text-xs text-neutral-400 mt-0.5 flex items-center gap-1.5 tabular-nums">
                      <Key size={14} weight="duotone" className="text-makro-yellow" />
                      <span>Verification code 6255</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="w-9 h-9 rounded-full bg-neutral-800 text-white flex items-center justify-center">
                    <ChatCircleDots size={18} weight="duotone" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-makro-yellow text-makro-ink flex items-center justify-center">
                    <Phone size={18} weight="duotone" />
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Highlight Card */}
            <div className="lg:col-span-5 rounded-3xl bg-makro-yellow text-makro-ink p-8 sm:p-11 flex flex-col justify-between gap-6">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-makro-ink text-makro-yellow flex items-center justify-center mb-5">
                  <Wallet size={26} weight="duotone" />
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-makro-ink mb-3">
                  Pay with cash, card or mobile money.
                </h3>
                <p className="text-sm sm:text-base text-makro-ink/80 leading-relaxed">
                  Pay cash upon delivery, swipe your Visa or Mastercard, or use EcoCash. Other payment methods are coming soon.
                </p>
              </div>
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/things/credit-card-reader.png"
                  alt="Card swipe machine"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain select-none lux-anim-tipsy"
                  loading="lazy"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/things/cash.png"
                  alt="Cash payment"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain select-none lux-anim-tipsy"
                  style={{ animationDelay: "-1.5s" }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

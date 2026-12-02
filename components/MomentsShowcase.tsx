import React from "react";

export function MomentsShowcase() {
  return (
    <section className="py-24 sm:py-32 bg-neutral-50 text-black border-y border-neutral-200">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-black leading-tight mb-4">
            Built for how Harare actually hosts.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Chilled bottles, live delivery, and payment options that match how you already pay.
          </p>
        </div>

        {/* Asymmetric Editorial Grid with 3D thiings.co assets */}
        <div className="space-y-8">
          {/* Wide Feature Row */}
          <div className="rounded-3xl bg-white border border-neutral-200/90 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-black mb-3">
                Cold from the fridge, ready for the first pour.
              </h3>
              <p className="text-base text-neutral-600 leading-relaxed max-w-lg">
                Choose chilled beer, ciders, wine, and mixers when guests are already over, or shelf temperature when you are stocking up for the weekend.
              </p>
            </div>
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end gap-4 sm:gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/things/champagne-bucket.png"
                alt="Chilled bottle in ice bucket"
                className="w-36 h-36 sm:w-44 sm:h-44 object-contain drop-shadow-md select-none"
                loading="lazy"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/things/beer-six-pack.png"
                alt="Cold six-pack of beer"
                className="w-32 h-32 sm:w-40 sm:h-40 object-contain drop-shadow-md select-none"
                loading="lazy"
              />
            </div>
          </div>

          {/* Two Asymmetric Complement Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-3xl bg-black text-white p-8 sm:p-11 flex flex-col sm:flex-row items-center gap-8 justify-between">
              <div className="max-w-sm">
                <h3 className="text-2xl font-bold tracking-tight text-white mb-3">
                  Straight from the counter to your gate.
                </h3>
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                  Watch your rider head your way live on the map, message or call them inside the app, and confirm handover with your 4-digit PIN.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/things/delivery-rider.png"
                alt="Lux Liquor delivery rider"
                className="w-40 h-40 sm:w-44 sm:h-44 object-contain flex-shrink-0 select-none"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-makro-yellow text-makro-ink p-8 sm:p-11 flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-makro-ink mb-3">
                  EcoCash, Swipe, or Cash.
                </h3>
                <p className="text-sm sm:text-base text-makro-ink/80 leading-relaxed">
                  Pay in the app with EcoCash, swipe Visa or Mastercard, or hand over cash right at the gate.
                </p>
              </div>
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/things/credit-card-reader.png"
                  alt="Card swipe machine"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow select-none"
                  loading="lazy"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/things/cash.png"
                  alt="Cash payment"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow select-none"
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

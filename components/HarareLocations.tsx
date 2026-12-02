import React from "react";
import { Clock, CreditCard, ShieldCheck, MapPin } from "lucide-react";

export function HarareLocations() {
  const zones = [
    "Borrowdale & Brooke",
    "Avondale & Westgate",
    "Mount Pleasant",
    "Newlands & Highlands",
    "Chisipite & The Grange",
    "Pomona & Vainona",
    "Greendale & Kamfinsa",
    "Eastlea & Hillside",
    "Belgravia & Milton Park",
    "Harare Central (CBD)",
    "Glen Lorne & Shawasha",
    "Borrowdale West",
  ];

  return (
    <section
      id="zones"
      className="py-24 sm:py-32 bg-black text-white border-t border-neutral-900"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Clean typographic specs with icons */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
              Harare
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Delivering across Harare, seven days a week.
            </h2>
            <p className="text-base text-neutral-400 leading-relaxed mb-10">
              Wherever your evening takes you across the city, our runners are close by.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-makro-yellow flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    Open every day
                  </div>
                  <div className="text-sm text-neutral-400 mt-0.5">
                    Monday &ndash; Sunday, 10:00 AM &ndash; 10:00 PM
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CreditCard className="w-5 h-5 text-makro-yellow flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    Flexible payments
                  </div>
                  <div className="text-sm text-neutral-400 mt-0.5">
                    EcoCash, card swipe (Visa &amp; Mastercard), or cash at your gate
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ShieldCheck className="w-5 h-5 text-makro-yellow flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    Responsible delivery
                  </div>
                  <div className="text-sm text-neutral-400 mt-0.5">
                    18+ only, with a quick photo ID check on every order.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean typographic suburb index */}
          <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-neutral-800/80">
            <div className="flex items-center justify-between mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                <MapPin className="w-4 h-4 text-makro-yellow" />
                <span>Suburbs we deliver to</span>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Active daily
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
              {zones.map((zone) => (
                <div
                  key={zone}
                  className="pb-4 border-b border-neutral-900 text-sm sm:text-base font-medium text-neutral-200"
                >
                  {zone}
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs text-neutral-500">
              Expanding to more Harare neighbourhoods soon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

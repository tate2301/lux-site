import React from "react";
import { MapPin, Clock, CreditCard, ShieldCheck } from "lucide-react";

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
    <section id="zones" className="py-20 sm:py-28 bg-neutral-950 border-t border-neutral-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Info & Operational Specs */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-semibold uppercase tracking-widest text-neutral-300 mb-4">
              <span className="w-2 h-2 rounded-full bg-makro-yellow" />
              Harare Metropolitan
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
              Active across Harare&apos;s leading suburbs.
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-8">
              LuxLiquor pairs your order with the closest licensed bottle store and an on-duty runner right in your neighborhood. Ice-cold drinks arrive before the ice melts.
            </p>

            <div className="space-y-4 w-full">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800/80">
                <Clock className="w-5 h-5 text-makro-yellow flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-white">
                    Delivery Hours
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    Monday &ndash; Sunday: 10:00 AM &ndash; 10:00 PM (CAT)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800/80">
                <CreditCard className="w-5 h-5 text-makro-yellow flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-white">
                    Payment Methods
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    EcoCash, Swipe (Visa &amp; Mastercard) &amp; Cash at the gate
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800/80">
                <ShieldCheck className="w-5 h-5 text-makro-yellow flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-white">
                    Licensed Partners Only
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    In strict compliance with the Liquor Act [Chapter 14:12]. 18+ only.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Zone Grid */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-black border border-neutral-800/80">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-800">
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                  Active Harare Courier Corridors
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Dispatch
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {zones.map((zone) => (
                  <div
                    key={zone}
                    className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800/60 flex items-center gap-2 hover:border-neutral-700 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-makro-yellow flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-neutral-200 truncate">
                      {zone}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-500 font-semibold">
                <span>Expanding to Ruwa, Chitungwiza &amp; Norton soon</span>
                <span className="text-makro-yellow font-bold">Harare Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

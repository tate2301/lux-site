import React from "react";
import { Money } from "@/components/Icons";

export function PaymentLogos() {
  return (
    <div className="pt-8 border-t border-neutral-800">
      <div className="text-sm font-semibold text-neutral-300 mb-4">
        Accepted payment methods
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* EcoCash (real official logo) */}
        <div className="h-11 px-4 rounded-xl bg-white border border-neutral-200 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/payments/ecocash.png"
            alt="EcoCash"
            className="h-5 w-auto object-contain"
          />
        </div>

        {/* Swipe: Visa (real official logo) */}
        <div className="h-11 px-4 rounded-xl bg-white border border-neutral-200 flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/payments/visa.svg"
            alt="Visa"
            className="h-4 w-auto object-contain"
          />
          <span className="text-xs font-semibold text-neutral-700 border-l border-neutral-200 pl-2.5">
            Swipe
          </span>
        </div>

        {/* Swipe: Mastercard (real official logo) */}
        <div className="h-11 px-4 rounded-xl bg-white border border-neutral-200 flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/payments/mastercard.svg"
            alt="Mastercard"
            className="h-6 w-auto object-contain"
          />
          <span className="text-xs font-semibold text-neutral-700 border-l border-neutral-200 pl-2.5">
            Swipe
          </span>
        </div>

        {/* Zimswitch (official logo, from zimswitch.co.zw) */}
        <div className="h-11 px-4 rounded-xl bg-white border border-neutral-200 flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/payments/zimswitch.svg"
            alt="Zimswitch"
            className="h-6 w-auto object-contain"
          />
          <span className="text-xs font-semibold text-neutral-700 border-l border-neutral-200 pl-2.5">
            Swipe
          </span>
        </div>

        {/* Cash upon delivery */}
        <div className="h-11 px-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-2 text-white">
          <Money size={20} weight="duotone" className="text-makro-yellow" />
          <span className="text-xs font-semibold">Cash upon delivery</span>
        </div>
      </div>

      <p className="mt-4 text-sm text-neutral-400">
        Other payment methods are coming soon.
      </p>
    </div>
  );
}

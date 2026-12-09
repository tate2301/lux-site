import React from "react";
import { Money } from "@/components/Icons";
import { CreditCard } from "lucide-react";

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
        {/* Swipe (official logo, from zimswitch.co.zw) */}
        <div className="h-11 px-4 rounded-xl bg-neutral-800 border border-makro-yellow flex items-center gap-2 text-makro-yellow">
          <CreditCard size={20}  className="text-makro-yellow" />
          <span className="text-xs font-semibold">Card</span>
        </div>
        {/* Cash upon delivery */}
        <div className="h-11 px-4 rounded-xl bg-neutral-800 border border-makro-yellow flex items-center gap-2 text-makro-yellow">
          <Money size={20} weight="duotone" className="text-makro-yellow" />
          <span className="text-xs font-semibold">Cash</span>
        </div>
      </div>

      <p className="mt-4 text-sm text-neutral-400">
        Other payment methods are coming soon.
      </p>
    </div>
  );
}

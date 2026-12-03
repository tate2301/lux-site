import React from "react";
import Link from "next/link";
import { ShieldCheck } from "@/components/Icons";

export function RegulatoryBanner() {
  return (
    <section className="py-12 bg-[#141414] border-t border-neutral-900 text-neutral-400 text-xs">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="p-6 rounded-2xl bg-[#101010] border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#181818] border border-neutral-800 flex items-center justify-center flex-shrink-0 text-makro-yellow">
              <ShieldCheck size={24} weight="duotone" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white mb-1 tabular-nums">
                18+ only &bull; Photo ID checked at the gate
              </div>
              <p className="leading-relaxed text-neutral-400 max-w-2xl tabular-nums">
                You must be 18 or older to order under the Zimbabwe Liquor Act
                [Chapter 14:12]. Our delivery partner checks a valid photo ID at
                the gate before handing over any order.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link
              href="/privacy"
              className="text-neutral-300 hover:text-white underline underline-offset-4 transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              Privacy Policy
            </Link>
            <span className="text-neutral-700">&bull;</span>
            <Link
              href="/terms"
              className="text-neutral-300 hover:text-white underline underline-offset-4 transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              Terms of Use
            </Link>
            <span className="text-neutral-700">&bull;</span>
            <Link
              href="/delete-account"
              className="text-neutral-300 hover:text-white underline underline-offset-4 transition-colors duration-150 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              Delete Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

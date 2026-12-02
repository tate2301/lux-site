import React from "react";
import Link from "next/link";
import { AlertCircle, ShieldCheck, Scale, FileText } from "lucide-react";

export function RegulatoryBanner() {
  return (
    <section className="py-12 bg-neutral-950 border-t border-neutral-900 text-neutral-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-2xl bg-black border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center flex-shrink-0 text-white font-bold">
              18+
            </div>
            <div>
              <div className="text-sm font-semibold text-white mb-1">
                18+ only. ID checked at the gate.
              </div>
              <p className="leading-relaxed text-neutral-400 max-w-2xl">
                You must be 18 or older to order under the Zimbabwe Liquor Act
                [Chapter 14:12]. Our runner checks a valid photo ID at the gate
                before handing over any order.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <Link
              href="/privacy"
              className="text-neutral-300 hover:text-white underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            <span className="text-neutral-700">&bull;</span>
            <Link
              href="/terms"
              className="text-neutral-300 hover:text-white underline underline-offset-4"
            >
              Terms of Use
            </Link>
            <span className="text-neutral-700">&bull;</span>
            <Link
              href="/delete-account"
              className="text-neutral-300 hover:text-white underline underline-offset-4"
            >
              Delete Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

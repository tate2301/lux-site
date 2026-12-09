import React from "react";
import Link from "next/link";
import Image from "next/image";
import { EnvelopeSimple, MapPin, WhatsappLogo } from "@/components/Icons";
import { SALES_EMAIL, PARTNER_WHATSAPP_URL } from "@/lib/contact";
import { TESTFLIGHT_URL, GOOGLE_PLAY_URL } from "./StoreBadges";

export function Footer() {
  return (
    <footer className="bg-[#101010] border-t border-neutral-900 text-neutral-400 text-sm">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-neutral-900">
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link
              href="/"
              className="mb-4 inline-block rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow"
            >
              <div className="relative h-8 w-32">
                <Image
                  src="/brand/logo.png"
                  alt="Lux Liquor"
                  fill
                  className="object-contain object-left filter invert brightness-200"
                />
              </div>
            </Link>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm mb-6">
              Beer, spirits, wine and mixers, delivered. Deliveries are now available in Ruwa, with more areas in and around Harare coming soon.
            </p>
            <div className="text-xs text-neutral-500 space-y-1">
              <div className="text-neutral-300 font-semibold tracking-wider uppercase">
                LUX LIQUOR &bull; HARARE &amp; BEYOND
              </div>
              <div>Operated by Intercept Investments (Private) Limited</div>
              <div>Ruwa &amp; Greater Harare, Zimbabwe</div>
            </div>
          </div>

          {/* Apps Column */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-white mb-2">
              Shop &amp; Apps
            </div>
            <Link
              href="/shop"
              className="text-xs text-neutral-300 font-medium hover:text-white transition-colors duration-150"
            >
              Shop &amp; Prices
            </Link>
            <Link
              href="/delivery-fee"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              Delivery Fee
            </Link>
            <Link
              href="/download"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              Get Lux Liquor
            </Link>
            <a
              href={TESTFLIGHT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              iOS Beta (TestFlight)
            </a>
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              Android (Google Play)
            </a>
            <Link
              href="/partners"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              Lux Partners
            </Link>
            <Link
              href="/#zones"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              Ruwa &amp; Harare Rollout
            </Link>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-white mb-2">
              Legal
            </div>
            <Link
              href="/privacy"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              Terms of Use
            </Link>
            <Link
              href="/delete-account"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150"
            >
              Request Account Deletion
            </Link>
            <span className="text-xs text-neutral-500 tabular-nums">
              Liquor Act [Chapter 14:12]
            </span>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-white mb-2">
              Contact
            </div>
            <a
              href={`mailto:${SALES_EMAIL}`}
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150 flex items-center gap-2"
            >
              <EnvelopeSimple size={15} weight="duotone" className="text-makro-yellow" />
              {SALES_EMAIL}
            </a>
            <a
              href={PARTNER_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neutral-400 hover:text-white transition-colors duration-150 flex items-center gap-2"
            >
              <WhatsappLogo size={15} weight="duotone" className="text-makro-yellow" />
              Partners: talk to us on WhatsApp
            </a>
            <div className="text-xs text-neutral-400 flex items-center gap-2 mt-2">
              <MapPin size={15} weight="duotone" className="text-neutral-500" />
              Ruwa &amp; Harare, Zimbabwe
            </div>
            <div className="text-[11px] text-neutral-500 mt-1 tabular-nums">
              Mon &ndash; Sun, 10:00 AM &ndash; 10:00 PM CAT
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 tabular-nums">
          <div>
            &copy; {new Date().getFullYear()} Intercept Investments (Private) Limited t/a Lux Liquor. All rights reserved.
          </div>
          <div className="text-center sm:text-right text-[11px] text-neutral-500 max-w-md">
            Alcohol abuse is dangerous to your health. Drink responsibly. Strictly 18+ only.
          </div>
        </div>
      </div>
    </footer>
  );
}

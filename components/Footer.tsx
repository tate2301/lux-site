import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-neutral-900 text-neutral-400 text-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-neutral-900">
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link href="/" className="mb-4 inline-block">
              <div className="relative h-8 w-32">
                <Image
                  src="/brand/logo.png"
                  alt="LuxLiquor"
                  fill
                  className="object-contain filter invert brightness-200"
                />
              </div>
            </Link>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm mb-6">
              Harare&apos;s on-demand alcohol delivery network. Connecting licensed independent
              bottle stores with adult consumers through a fleet of vetted runners and motorcycle couriers.
            </p>
            <div className="text-xs text-neutral-500 space-y-1">
              <div>Operated by Intercept Investments (Private) Limited</div>
              <div>Operating in Harare, Zimbabwe</div>
            </div>
          </div>

          {/* Apps Column */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="text-xs font-bold uppercase tracking-widest text-white mb-2">
              Applications
            </div>
            <a href="#customer-app" className="text-xs text-neutral-400 hover:text-white transition-colors">
              Customer Shop App
            </a>
            <a href="#courier-app" className="text-xs text-neutral-400 hover:text-white transition-colors">
              Staff / Courier App
            </a>
            <a href="#download" className="text-xs text-neutral-400 hover:text-white transition-colors">
              App Store (iOS)
            </a>
            <a href="#download" className="text-xs text-neutral-400 hover:text-white transition-colors">
              Google Play (Android)
            </a>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="text-xs font-bold uppercase tracking-widest text-white mb-2">
              Compliance &amp; Legal
            </div>
            <Link href="/privacy" className="text-xs text-neutral-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-neutral-400 hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link href="/delete-account" className="text-xs text-neutral-400 hover:text-white transition-colors">
              Request Account Deletion
            </Link>
            <span className="text-xs text-neutral-500">
              Liquor Act [Chapter 14:12]
            </span>
            <span className="text-xs text-neutral-500">
              Cyber &amp; Data Act [Chapter 12:07]
            </span>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <div className="text-xs font-bold uppercase tracking-widest text-white mb-2">
              Support &amp; Dispatch
            </div>
            <a
              href="mailto:support@luxliquor.co.zw"
              className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
            >
              <Mail className="w-3.5 h-3.5 text-makro-yellow" />
              support@luxliquor.co.zw
            </a>
            <a
              href="mailto:ops@luxliquor.co.zw"
              className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
            >
              <Mail className="w-3.5 h-3.5 text-makro-yellow" />
              ops@luxliquor.co.zw (Dispatch)
            </a>
            <div className="text-xs text-neutral-400 flex items-center gap-2 mt-2">
              <MapPin className="w-3.5 h-3.5 text-neutral-500" />
              Harare Metropolitan, Zimbabwe
            </div>
            <div className="text-[11px] text-neutral-500 mt-2">
              Hours: Mon &ndash; Sun: 10:00 AM &ndash; 10:00 PM CAT
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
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

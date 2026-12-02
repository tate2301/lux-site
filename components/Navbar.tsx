"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { List, X, DeviceMobile } from "@/components/Icons";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/85 backdrop-blur-xl border-b border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav className="h-16 sm:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-7 w-28 sm:h-8 sm:w-32">
              <Image
                src="/brand/logo.png"
                alt="Lux Liquor"
                fill
                priority
                className="object-contain object-left filter invert brightness-200"
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm text-neutral-300 font-medium">
            <Link
              href="/#experience"
              className="hover:text-white transition-colors"
            >
              Why Lux
            </Link>
            <Link
              href="/#how-it-works"
              className="hover:text-white transition-colors"
            >
              How it works
            </Link>
            <Link
              href="/#zones"
              className="hover:text-white transition-colors"
            >
              Harare &amp; Beyond
            </Link>
            <Link
              href="/partners"
              className="hover:text-white transition-colors"
            >
              Lux Partners
            </Link>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden sm:flex items-center gap-5">
            <Link
              href="/partners"
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors md:hidden lg:inline-block"
            >
              Become a Partner
            </Link>
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-full bg-makro-yellow text-makro-ink hover:bg-makro-yellowHover transition-colors active:scale-[0.98]"
            >
              <DeviceMobile size={17} weight="duotone" />
              Get the app
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden pb-6 pt-3 border-t border-white/10">
            <div className="flex flex-col gap-4 text-base font-medium">
              <Link
                href="/#experience"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white py-1"
              >
                Why Lux
              </Link>
              <Link
                href="/#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white py-1"
              >
                How it works
              </Link>
              <Link
                href="/#zones"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white py-1"
              >
                Harare &amp; Beyond
              </Link>
              <Link
                href="/partners"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white py-1"
              >
                Lux Partners
              </Link>
              <div className="pt-3 border-t border-neutral-800 flex flex-col gap-3">
                <Link
                  href="/download"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-3 rounded-full bg-makro-yellow text-makro-ink font-semibold text-sm hover:bg-makro-yellowHover transition-colors"
                >
                  Get the App
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

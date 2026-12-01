"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav className="h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-7 w-28 sm:h-8 sm:w-32">
              <Image
                src="/brand/logo.png"
                alt="LuxLiquor"
                fill
                priority
                className="object-contain object-left filter invert brightness-200"
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm text-neutral-300 font-medium">
            <a
              href="#customer-app"
              className="hover:text-white transition-colors"
            >
              Order
            </a>
            <a
              href="#courier-app"
              className="hover:text-white transition-colors"
            >
              Deliver
            </a>
            <a
              href="#how-it-works"
              className="hover:text-white transition-colors"
            >
              How it works
            </a>
            <a
              href="#zones"
              className="hover:text-white transition-colors"
            >
              Harare zones
            </a>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden sm:flex items-center gap-5">
            <a
              href="#courier-app"
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              For couriers
            </a>
            <a
              href="#download"
              className="inline-flex items-center justify-center text-sm font-semibold px-5 py-2.5 rounded-full bg-makro-yellow text-makro-ink hover:bg-makro-yellowHover transition-colors active:scale-[0.98]"
            >
              Get the app
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden pb-6 pt-2 border-t border-white/10">
            <div className="flex flex-col gap-4 text-base font-medium">
              <a
                href="#customer-app"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white py-1"
              >
                Order drinks
              </a>
              <a
                href="#courier-app"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white py-1"
              >
                Deliver with Lux
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white py-1"
              >
                How it works
              </a>
              <a
                href="#zones"
                onClick={() => setMobileOpen(false)}
                className="text-neutral-200 hover:text-white py-1"
              >
                Harare zones
              </a>
              <div className="pt-3 border-t border-neutral-800 flex flex-col gap-3">
                <a
                  href="#download"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-3 rounded-full bg-makro-yellow text-makro-ink font-semibold text-sm hover:bg-makro-yellowHover transition-colors"
                >
                  Get the app
                </a>
                <a
                  href="#courier-app"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-3 rounded-full bg-neutral-900 border border-neutral-800 text-white font-medium text-sm hover:bg-neutral-800 transition-colors"
                >
                  Download Courier App
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

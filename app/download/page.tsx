import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { StoreBadge, TESTFLIGHT_URL } from "@/components/StoreBadges";
import {
  Download,
  ExternalLink,
  Smartphone,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Download LuxLiquor | iOS TestFlight & Android",
  description:
    "Join LuxLiquor iOS Early Access on Apple TestFlight or get the Android app to order chilled drinks to your gate in Harare.",
};

export default function DownloadPage() {
  const testflightSteps = [
    {
      num: "01",
      icon: Download,
      title: "Get Apple TestFlight",
      desc: "Install Apple's free TestFlight app from the App Store on your iPhone. It is Apple's official way to run early access apps.",
    },
    {
      num: "02",
      icon: ExternalLink,
      title: "Open our invite link",
      desc: "Tap the TestFlight button on this page from your iPhone, then tap Accept and Install to add LuxLiquor to your home screen.",
    },
    {
      num: "03",
      icon: CheckCircle2,
      title: "Place your first order",
      desc: "Sign in with your phone number, pick your drinks chilled or off the shelf, and follow your runner live to your gate.",
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden bg-black text-white">
      {/* Header */}
      <section className="pt-28 sm:pt-36 pb-20 sm:pb-24 bg-black">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 relative flex-shrink-0">
              <Image
                src="/icons/shop-icon.png"
                alt="LuxLiquor App Icon"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-makro-yellow">
                <Sparkles className="w-3.5 h-3.5" />
                <span>iOS Early Access Open</span>
              </div>
              <div className="text-xl font-bold text-white mt-0.5">
                LuxLiquor for Customers
              </div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-5">
            Get LuxLiquor on your phone.
          </h1>

          <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed max-w-2xl mb-10">
            Our iPhone app is live today through Apple TestFlight—Apple&apos;s official early access programme. Join in under a minute and start ordering cold drinks across Harare.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <StoreBadge type="testflight" size="lg" href={TESTFLIGHT_URL} />
            <a
              href={TESTFLIGHT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-400 hover:text-white underline underline-offset-4 break-all"
            >
              testflight.apple.com/join/gvad9v7e
            </a>
          </div>
        </div>
      </section>

      {/* Crisp White 3-Step TestFlight Guide */}
      <section className="py-24 sm:py-28 bg-white text-black border-y border-neutral-200">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-3">
              iPhone &bull; Apple TestFlight
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-black mb-3">
              How to install via TestFlight.
            </h2>
            <p className="text-base text-neutral-600">
              Three quick steps on your iPhone—you only do this once, and updates arrive automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testflightSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="pt-7 border-t-2 border-neutral-200"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-bold tracking-widest text-neutral-400">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-makro-yellow text-makro-ink flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-black mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-neutral-600">
              Ready on your iPhone? Tap below to open the invite directly in TestFlight.
            </p>
            <a
              href={TESTFLIGHT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white font-semibold text-sm hover:bg-neutral-800 transition-colors"
            >
              <span>Open TestFlight Invite</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Android & Partners Links */}
      <section id="android" className="py-20 sm:py-24 bg-black text-white">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400 mb-3">
                <Smartphone className="w-4 h-4 text-makro-yellow" />
                <span>Android</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                Using an Android phone?
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-6">
                Our Google Play release for Harare is rolling out alongside our iOS TestFlight beta. Reach out to get early Android access directly from our team.
              </p>
              <a
                href="mailto:orders@luxliquor.co.zw?subject=LuxLiquor%20Android%20Early%20Access"
                className="inline-flex items-center gap-2 text-sm font-semibold text-makro-yellow hover:underline underline-offset-4"
              >
                <span>Request Android early access</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="md:pl-10 md:border-l md:border-neutral-800">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400 mb-3">
                Riders &amp; Couriers
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                Looking for Lux Partners?
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-6">
                Riders, bikers, runners, and bottle store counters use our dedicated Lux Partners app.
              </p>
              <Link
                href="/partners"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-makro-yellow underline underline-offset-4 transition-colors"
              >
                <span>Go to Lux Partners</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

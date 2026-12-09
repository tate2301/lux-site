import React from "react";
import { Hero } from "@/components/Hero";
import { BrandMarquee } from "@/components/BrandMarquee";
import { QuickLinkCards } from "@/components/QuickLinkCards";
import { CustomerSection } from "@/components/CustomerSection";
import { MomentsShowcase } from "@/components/MomentsShowcase";
import { HarareLocations } from "@/components/HarareLocations";
import { TypographicManifesto } from "@/components/TypographicManifesto";
import { HowItWorks } from "@/components/HowItWorks";
import { DownloadCTA } from "@/components/DownloadCTA";
import { RegulatoryBanner } from "@/components/RegulatoryBanner";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-[#101010] text-white">
      <Hero />
      <BrandMarquee />
      <QuickLinkCards />
      <CustomerSection />
      <MomentsShowcase />
      <HarareLocations />
      <TypographicManifesto />
      <HowItWorks />
      <DownloadCTA />
      <RegulatoryBanner />
    </div>
  );
}

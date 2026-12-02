import React from "react";
import { Hero } from "@/components/Hero";
import { BrandMarquee } from "@/components/BrandMarquee";
import { CustomerSection } from "@/components/CustomerSection";
import { HowItWorks } from "@/components/HowItWorks";
import { HarareLocations } from "@/components/HarareLocations";
import { DownloadCTA } from "@/components/DownloadCTA";
import { RegulatoryBanner } from "@/components/RegulatoryBanner";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-black text-white">
      <Hero />
      <BrandMarquee />
      <CustomerSection />
      <HowItWorks />
      <HarareLocations />
      <DownloadCTA />
      <RegulatoryBanner />
    </div>
  );
}

import React from "react";
import { Hero } from "@/components/Hero";
import { BrandMarquee } from "@/components/BrandMarquee";
import { CustomerSection } from "@/components/CustomerSection";
import { CourierSection } from "@/components/CourierSection";
import { HowItWorks } from "@/components/HowItWorks";
import { HarareLocations } from "@/components/HarareLocations";
import { DownloadCTA } from "@/components/DownloadCTA";
import { RegulatoryBanner } from "@/components/RegulatoryBanner";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-black text-white">
      {/* 1. Hero with Airmee typography, dual app cards, and official store badges */}
      <Hero />

      {/* 2. SaaS-style animated horizontal brand marquee with real liquor brand marks */}
      <BrandMarquee />

      {/* 3. Deep Dive: Customer "Shop" App (chilled bottles, gate buzzer pins, payment methods) */}
      <CustomerSection />

      {/* 4. Deep Dive: Courier "Staff" App for Bikers & Runners (fee transparency, GPS, EcoCash) */}
      <CourierSection />

      {/* 5. Clean 4-step delivery cycle */}
      <HowItWorks />

      {/* 6. Harare coverage corridors & operational hours */}
      <HarareLocations />

      {/* 7. Official App Store & Google Play Store download section */}
      <DownloadCTA />

      {/* 8. Zimbabwe Liquor Act statutory 18+ ID compliance notice */}
      <RegulatoryBanner />
    </div>
  );
}

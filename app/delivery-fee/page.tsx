import React from "react";
import type { Metadata } from "next";
import { fetchLivePricing } from "@/lib/supabase-server";
import { DeliveryFeeCalculatorClient } from "@/components/DeliveryFeeCalculatorClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Delivery Fee Calculator | Ruwa, Harare & Beyond",
  description:
    "Check your Lux Liquor delivery fee before you order. Deliveries are now available in Ruwa, with more areas in and around Harare coming soon.",
};

interface DeliveryFeePageProps {
  searchParams: Promise<{ subtotal?: string }>;
}

export default async function DeliveryFeePage({
  searchParams,
}: DeliveryFeePageProps) {
  const [{ pricing }, sp] = await Promise.all([
    fetchLivePricing({ noStore: true }),
    searchParams,
  ]);
  const parsedSubtotal = sp?.subtotal ? Number(sp.subtotal) : undefined;

  return (
    <DeliveryFeeCalculatorClient
      initialPricing={pricing}
      initialSubtotal={
        parsedSubtotal && Number.isFinite(parsedSubtotal) && parsedSubtotal > 0
          ? parsedSubtotal
          : undefined
      }
    />
  );
}

import React from "react";
import type { Metadata } from "next";
import { fetchLiveCatalog } from "@/lib/supabase-server";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop Catalog & Live Prices",
  description:
    "Browse live stock and USD shelf prices across whisky, gin, wine, beer, ciders, mixers, and party extras at Lux Liquor. Order on iPhone or Android.",
};

interface ShopPageProps {
  searchParams: Promise<{ aisle?: string; q?: string }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const [snapshot, sp] = await Promise.all([fetchLiveCatalog(), searchParams]);

  return (
    <ShopCatalogClient
      initialSnapshot={snapshot}
      initialAisle={sp?.aisle || "all"}
      initialQuery={sp?.q || ""}
    />
  );
}

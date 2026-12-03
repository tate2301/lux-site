import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { fetchLiveCatalog } from "@/lib/supabase-server";
import { money } from "@/lib/catalog-types";
import { BottleDetailClient } from "@/components/BottleDetailClient";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const snapshot = await fetchLiveCatalog();
  const bottle = snapshot.products.find((p) => p.id === decodedId);

  if (!bottle) {
    return {
      title: "Bottle Not Found | Shop Catalog",
    };
  }

  const statusText = bottle.out ? "Out of stock" : "In stock";
  return {
    title: `${bottle.name} (${bottle.size}) · ${money(bottle.price)}`,
    description: `${bottle.name} ${bottle.size} — ${money(bottle.price)} (${statusText}) at Lux Liquor. Check live shelf stock, pairings, and order in the app.`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const snapshot = await fetchLiveCatalog();
  const bottle = snapshot.products.find((p) => p.id === decodedId);

  if (!bottle) {
    return (
      <div className="min-h-[70vh] bg-neutral-50 text-[#141414] pt-32 pb-24 px-5 flex items-center justify-center">
        <div className="max-w-md w-full rounded-3xl bg-white border border-neutral-200 p-8 text-center shadow-sm">
          <h1 className="text-2xl font-semibold tracking-tight text-[#141414] mb-2">
            Not on the shelf
          </h1>
          <p className="text-sm text-neutral-600 mb-6">
            We couldn&apos;t find that bottle in our current catalog. Browse all shelves to see what&apos;s in stock right now.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#141414] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
          >
            Browse the shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <BottleDetailClient
      initialBottle={bottle}
      aisles={snapshot.aisles}
      allProducts={snapshot.products}
      pairWeights={snapshot.pairWeights}
      globalWeights={snapshot.globalWeights}
      popularCounts={snapshot.popularCounts}
    />
  );
}

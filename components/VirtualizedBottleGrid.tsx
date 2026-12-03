"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import type { CatalogProduct } from "@/lib/catalog-types";
import { useShopBag } from "./ShopBagProvider";
import { CatalogBottleCardMemo } from "./CatalogBottleCard";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface VirtualizedBottleGridProps {
  products: CatalogProduct[];
  aisleLabelById: (aisleId: string) => string | undefined;
}

function getResponsiveColumns(): number {
  if (typeof window === "undefined") return 4;
  if (window.matchMedia("(min-width: 1024px)").matches) return 4;
  if (window.matchMedia("(min-width: 640px)").matches) return 3;
  return 2;
}

export function VirtualizedBottleGrid({
  products,
  aisleLabelById,
}: VirtualizedBottleGridProps) {
  const { qtyMap, savedSet } = useShopBag();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [columns, setColumns] = useState<number>(4);
  const [scrollMargin, setScrollMargin] = useState<number>(0);

  // Track responsive breakpoints (2 / 3 / 4 columns)
  useIsomorphicLayoutEffect(() => {
    setColumns(getResponsiveColumns());
    setMounted(true);

    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqSm = window.matchMedia("(min-width: 640px)");
    const updateCols = () => setColumns(getResponsiveColumns());

    mqLg.addEventListener("change", updateCols);
    mqSm.addEventListener("change", updateCols);
    return () => {
      mqLg.removeEventListener("change", updateCols);
      mqSm.removeEventListener("change", updateCols);
    };
  }, []);

  // Keep `scrollMargin` synced to the container's exact document Y offset
  useIsomorphicLayoutEffect(() => {
    const updateMargin = () => {
      const el = containerRef.current;
      if (!el) return;
      const next = Math.round(el.getBoundingClientRect().top + window.scrollY);
      setScrollMargin((prev) => (Math.abs(prev - next) > 1 ? next : prev));
    };

    updateMargin();
    window.addEventListener("resize", updateMargin, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateMargin);
      ro.observe(document.body);
    }

    return () => {
      window.removeEventListener("resize", updateMargin);
      ro?.disconnect();
    };
  }, [products.length, columns]);

  const rowCount = Math.ceil(products.length / columns);

  const virtualizer = useWindowVirtualizer({
    count: rowCount,
    estimateSize: () => (columns === 2 ? 378 : 398),
    overscan: 3,
    scrollMargin,
    getItemKey: (index) =>
      `${columns}-${products[index * columns]?.id ?? index}`,
  });

  // Re-measure rows cleanly when column count changes across breakpoints
  useEffect(() => {
    virtualizer.measure();
  }, [columns, virtualizer]);

  // Lightweight SSR initial window (12 items max) before client windowing mounts
  if (!mounted) {
    const initialSlice = products.slice(0, 12);
    return (
      <div ref={containerRef}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {initialSlice.map((p) => (
            <CatalogBottleCardMemo
              key={p.id}
              product={p}
              aisleLabel={aisleLabelById(p.aisle)}
              qty={qtyMap.get(p.id) ?? 0}
              saved={savedSet.has(p.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  const virtualRows = virtualizer.getVirtualItems();
  const totalSize = virtualizer.getTotalSize();
  const gridColsClass =
    columns === 4
      ? "grid-cols-4 gap-5"
      : columns === 3
      ? "grid-cols-3 gap-5"
      : "grid-cols-2 gap-4";

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="relative w-full"
        style={{
          height: `${totalSize}px`,
        }}
      >
        {virtualRows.map((virtualRow) => {
          const startIdx = virtualRow.index * columns;
          const rowItems = products.slice(startIdx, startIdx + columns);
          const isLastRow = virtualRow.index === rowCount - 1;

          return (
            <div
              key={virtualRow.key}
              data-index={virtualRow.index}
              ref={virtualizer.measureElement}
              className={`absolute top-0 left-0 w-full ${
                isLastRow ? "pb-0" : columns === 2 ? "pb-4" : "pb-5"
              }`}
              style={{
                transform: `translate3d(0, ${
                  virtualRow.start - virtualizer.options.scrollMargin
                }px, 0)`,
                willChange: "transform",
              }}
            >
              <div className={`grid ${gridColsClass} items-stretch`}>
                {rowItems.map((p) => (
                  <CatalogBottleCardMemo
                    key={p.id}
                    product={p}
                    aisleLabel={aisleLabelById(p.aisle)}
                    qty={qtyMap.get(p.id) ?? 0}
                    saved={savedSet.has(p.id)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-neutral-400 tabular-nums">
          {products.length} {products.length === 1 ? "item" : "items"}
        </p>
      </div>
    </div>
  );
}

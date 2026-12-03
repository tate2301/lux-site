"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CatalogProduct } from "@/lib/catalog-types";
import { recordWebSignal } from "@/lib/recommendations";

export interface BagLine {
  id: string;
  name: string;
  size: string;
  price: number;
  aisle: string;
  shot?: string | null;
  quantity: number;
  maxStock?: number | null;
}

interface BuyModalState {
  open: boolean;
  directItems: BagLine[] | null;
  sourceTitle?: string;
}

export interface ShopBagActionsValue {
  addItem: (
    product: Pick<
      CatalogProduct,
      "id" | "name" | "size" | "price" | "aisle" | "shot" | "stockCount"
    >,
    qty?: number
  ) => void;
  setQuantity: (productId: string, qty: number) => void;
  clearBag: () => void;
  toggleSaved: (
    product: Pick<CatalogProduct, "id" | "aisle" | "price">
  ) => void;
  openBuyModal: (opts?: { items?: BagLine[]; title?: string }) => void;
  closeBuyModal: () => void;
  openPreview: (product: CatalogProduct) => void;
  closePreview: () => void;
}

interface ShopBagContextValue extends ShopBagActionsValue {
  lines: BagLine[];
  savedIds: string[];
  qtyMap: ReadonlyMap<string, number>;
  savedSet: ReadonlySet<string>;
  itemCount: number;
  subtotal: number;
  quantityOf: (productId: string) => number;
  isSaved: (productId: string) => boolean;
  buyModal: BuyModalState;
  previewProduct: CatalogProduct | null;
}

const BAG_STORAGE_KEY = "lux.web.bag.v1";
const SAVED_STORAGE_KEY = "lux.web.saved.v1";

const Ctx = createContext<ShopBagContextValue | null>(null);
const ActionsCtx = createContext<ShopBagActionsValue | null>(null);

export function ShopBagProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [buyModal, setBuyModal] = useState<BuyModalState>({
    open: false,
    directItems: null,
  });
  const [previewProduct, setPreviewProduct] = useState<CatalogProduct | null>(
    null
  );

  useEffect(() => {
    try {
      const rawBag = window.localStorage.getItem(BAG_STORAGE_KEY);
      if (rawBag) {
        const parsed = JSON.parse(rawBag);
        if (Array.isArray(parsed)) setLines(parsed);
      }
      const rawSaved = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (rawSaved) {
        const parsedSaved = JSON.parse(rawSaved);
        if (Array.isArray(parsedSaved)) setSavedIds(parsedSaved);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      /* ignore */
    }
  }, [savedIds, hydrated]);

  const addItem = useCallback(
    (
      product: Pick<
        CatalogProduct,
        "id" | "name" | "size" | "price" | "aisle" | "shot" | "stockCount"
      >,
      qty = 1
    ) => {
      if (qty <= 0) return;
      setLines((prev) => {
        const anchorIds = prev.map((x) => x.id);
        recordWebSignal(
          "cart_add",
          { id: product.id, aisle: product.aisle, price: product.price },
          anchorIds
        );
        const existing = prev.find((l) => l.id === product.id);
        const cap =
          product.stockCount != null && product.stockCount > 0
            ? product.stockCount
            : 48;
        if (existing) {
          return prev.map((l) =>
            l.id === product.id
              ? { ...l, quantity: Math.min(cap, l.quantity + qty) }
              : l
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            size: product.size,
            price: Number(product.price) || 0,
            aisle: product.aisle,
            shot: product.shot ?? null,
            quantity: Math.min(cap, qty),
            maxStock: product.stockCount ?? null,
          },
        ];
      });
    },
    []
  );

  const setQuantity = useCallback((productId: string, qty: number) => {
    setLines((prev) => {
      if (qty <= 0) return prev.filter((l) => l.id !== productId);
      return prev.map((l) => {
        if (l.id !== productId) return l;
        const cap = l.maxStock != null && l.maxStock > 0 ? l.maxStock : 48;
        return { ...l, quantity: Math.min(cap, qty) };
      });
    });
  }, []);

  const clearBag = useCallback(() => {
    setLines([]);
  }, []);

  const toggleSaved = useCallback(
    (product: Pick<CatalogProduct, "id" | "aisle" | "price">) => {
      setSavedIds((prev) => {
        const exists = prev.includes(product.id);
        recordWebSignal(exists ? "unsave" : "save", product);
        return exists
          ? prev.filter((id) => id !== product.id)
          : [...prev, product.id];
      });
    },
    []
  );

  const openBuyModal = useCallback(
    (opts?: { items?: BagLine[]; title?: string }) => {
      setPreviewProduct(null);
      setBuyModal({
        open: true,
        directItems: opts?.items ?? null,
        sourceTitle: opts?.title,
      });
    },
    []
  );

  const closeBuyModal = useCallback(() => {
    setBuyModal((prev) => ({ ...prev, open: false }));
  }, []);

  const openPreview = useCallback((product: CatalogProduct) => {
    recordWebSignal("view", {
      id: product.id,
      aisle: product.aisle,
      price: product.price,
    });
    setPreviewProduct(product);
  }, []);

  const closePreview = useCallback(() => {
    setPreviewProduct(null);
  }, []);

  // Stable actions object — never changes across renders so memoized cards don't re-render
  const actionsValue = useMemo<ShopBagActionsValue>(
    () => ({
      addItem,
      setQuantity,
      clearBag,
      toggleSaved,
      openBuyModal,
      closeBuyModal,
      openPreview,
      closePreview,
    }),
    [
      addItem,
      setQuantity,
      clearBag,
      toggleSaved,
      openBuyModal,
      closeBuyModal,
      openPreview,
      closePreview,
    ]
  );

  const qtyMap = useMemo(() => {
    const m = new Map<string, number>();
    for (const l of lines) m.set(l.id, l.quantity);
    return m;
  }, [lines]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );

  const subtotal = useMemo(
    () =>
      Math.round(
        lines.reduce((sum, l) => sum + l.price * l.quantity, 0) * 100
      ) / 100,
    [lines]
  );

  const quantityOf = useCallback(
    (productId: string) => qtyMap.get(productId) ?? 0,
    [qtyMap]
  );

  const isSaved = useCallback(
    (productId: string) => savedSet.has(productId),
    [savedSet]
  );

  const value = useMemo<ShopBagContextValue>(
    () => ({
      ...actionsValue,
      lines,
      savedIds,
      qtyMap,
      savedSet,
      itemCount,
      subtotal,
      quantityOf,
      isSaved,
      buyModal,
      previewProduct,
    }),
    [
      actionsValue,
      lines,
      savedIds,
      qtyMap,
      savedSet,
      itemCount,
      subtotal,
      quantityOf,
      isSaved,
      buyModal,
      previewProduct,
    ]
  );

  return (
    <ActionsCtx.Provider value={actionsValue}>
      <Ctx.Provider value={value}>{children}</Ctx.Provider>
    </ActionsCtx.Provider>
  );
}

export function useShopBag(): ShopBagContextValue {
  const ctx = useContext(Ctx);
  if (!ctx) {
    throw new Error("useShopBag must be used inside <ShopBagProvider>");
  }
  return ctx;
}

export function useShopBagActions(): ShopBagActionsValue {
  const ctx = useContext(ActionsCtx);
  if (!ctx) {
    throw new Error("useShopBagActions must be used inside <ShopBagProvider>");
  }
  return ctx;
}

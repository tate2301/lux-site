import type { CatalogAisle, CatalogProduct } from "./catalog-types";

/**
 * Exact search normalization from apps/shop/src/search.ts:
 * Lowercase, accents off, apostrophes dropped ("Hendrick's" -> "hendricks"),
 * decimal point closed up ("1.5L" -> "15l"), punctuation -> space.
 */
export function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/(\d)[.,](\d)/g, "$1$2")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const squash = (s: string) => s.replace(/ /g, "");

export interface IndexedProduct {
  p: CatalogProduct;
  name: string;
  flat: string;
  hay: string;
}

export function indexCatalogue(
  products: CatalogProduct[],
  aisleById: (id: string) => CatalogAisle | undefined
): IndexedProduct[] {
  return products.map((p) => {
    const a = aisleById(p.aisle);
    const name = norm(p.name);
    const size = norm(p.size);
    const hay = [
      name,
      squash(name),
      a ? norm(a.label) : "",
      a ? norm(a.name) : "",
      size,
      squash(size),
      norm(p.blurb ?? ""),
      norm(p.abv ?? ""),
    ].join(" ");
    return { p, name, flat: squash(name), hay };
  });
}

export function searchProducts(
  index: IndexedProduct[],
  query: string
): CatalogProduct[] {
  const q = norm(query);
  if (!q) return index.map((x) => x.p);
  const words = q.split(" ");
  const fq = squash(q);
  const rank = (x: IndexedProduct) =>
    x.name.startsWith(q) || x.flat.startsWith(fq)
      ? 0
      : ` ${x.name}`.includes(` ${q}`)
      ? 1
      : x.name.includes(q) || x.flat.includes(fq)
      ? 2
      : 3;

  return index
    .filter((x) => words.every((w) => x.hay.includes(w)))
    .map((x, i) => ({ p: x.p, r: rank(x), i }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .map((x) => x.p);
}

export function matchAisles(
  aisles: CatalogAisle[],
  query: string
): CatalogAisle[] {
  const words = norm(query)
    .split(" ")
    .filter((w) => w.length >= 3);
  if (!words.length) return [];
  return aisles.filter((a) => {
    const hay = ` ${norm(a.label)} ${norm(a.name)}`;
    return words.some((w) => hay.includes(` ${w}`));
  });
}

/**
 * Shelf median price rounded to nearest $5 (exact rule from apps/shop/app/category.tsx).
 */
export function computeUnderCap(products: CatalogProduct[]): number {
  const prices = products
    .map((x) => x.price)
    .filter((n) => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b);
  if (!prices.length) return 20;
  const mid = prices[Math.floor(prices.length / 2)] ?? 20;
  return Math.max(5, Math.round(mid / 5) * 5);
}

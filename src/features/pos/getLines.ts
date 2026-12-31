import type { PosProduct } from "../../shared/api/types";

export type ShopProduct = PosProduct & { photo: string };
export type CartLine = ShopProduct & { count: number };

export function getLines(items: { id: string; count: number }[], products: ShopProduct[]) {
  const lines: CartLine[] = [];

  for (const item of items) {
    const product = products.find((data) => data.id === item.id);
    if (product) lines.push({ ...product, count: item.count });
  }

  return lines;
}

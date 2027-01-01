import type { PosProduct } from "../../shared/api/types";

export type ShopProduct = PosProduct & { photo: string };
export type CartLine = ShopProduct & { count: number };

export function посчитатьЧек(items: { id: string; count: number }[], products: ShopProduct[]) {
  const lines: CartLine[] = [];
  let quantity = 0;
  let total = 0;
  let isShort = false;

  for (const item of items) {
    const product = products.find((data) => data.id === item.id);

    if (!product) continue;
    lines.push({ ...product, count: item.count });
    quantity = quantity + item.count;
    total = total + item.count * product.price;
    if (item.count > product.quantity) isShort = true;
  }

  return { lines, quantity, total, isShort };
}

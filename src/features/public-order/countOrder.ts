import { getPlus } from "../../shared/lib/numbers";
import type { OrderItem } from "./schema";

export function countOrder(items: OrderItem[]) {
  const lines = [];
  let quantity = 0;
  let total = 0;

  for (const item of items) {
    const count = getPlus(item.quantity);
    const sum = count * item.price;

    if (count > 0) lines.push({ id: item.productId, name: item.name, quantity: count, sum });
    quantity += count;
    total += sum;
  }

  return { lines, quantity, total };
}

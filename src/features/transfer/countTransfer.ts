import { getPlus } from "../../shared/lib/numbers";
import type { TransferForm } from "./schema";

export function countTransfer(items: TransferForm["items"]) {
  let quantity = 0;
  let total = 0;

  items.forEach((item) => {
    quantity = quantity + getPlus(item.quantity);
    total = total + getPlus(item.quantity) * item.price;
  });

  return { quantity, total };
}

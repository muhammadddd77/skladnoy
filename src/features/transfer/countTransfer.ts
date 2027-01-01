import { взятьПлюс } from "../../shared/lib/numbers";
import type { TransferItem } from "./schema";

export function посчитатьПередачу(items: TransferItem[]) {
  let quantity = 0;
  let total = 0;

  for (const item of items) {
    quantity = quantity + взятьПлюс(item.quantity);
    total = total + взятьПлюс(item.quantity) * item.price;
  }

  return { quantity, total };
}

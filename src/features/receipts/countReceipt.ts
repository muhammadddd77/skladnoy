import type { Batch } from "../../shared/api/types";
import { взятьСумму } from "../../shared/lib/getSum";
import { взятьПлюс } from "../../shared/lib/numbers";
import type { ReceiptExpense, ReceiptItem } from "./schema";

export function посчитатьПартии(batches: Batch[]) {
  return взятьСумму(batches.map((batch) => batch.quantity));
}

export function посчитатьПриход(items: ReceiptItem[], expenses: ReceiptExpense[]) {
  let quantity = 0;
  let purchase = 0;
  let expense = 0;
  let share = 0;

  for (const item of items) {
    quantity = quantity + взятьПлюс(item.quantity);
    purchase = purchase + взятьПлюс(item.quantity) * взятьПлюс(item.purchasePrice);
  }

  for (const item of expenses) {
    expense = expense + взятьПлюс(item.amount);
  }

  if (purchase > 0) share = expense / purchase;

  return { quantity, purchase, expense, share, total: purchase + expense };
}

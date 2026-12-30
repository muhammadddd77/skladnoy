import type { Batch } from "../../shared/api/types";
import { getPlus } from "../../shared/lib/numbers";
import type { ReceiptForm } from "./schema";

export function countBatches(batches: Batch[]) {
  let quantity = 0;
  batches.forEach((batch) => { quantity = quantity + batch.quantity; });
  return quantity;
}

export function countReceipt(items: ReceiptForm["items"], expenses: ReceiptForm["expenses"]) {
  let purchase = 0;
  let expense = 0;
  let share = 0;

  items.forEach((item) => { purchase = purchase + getPlus(item.quantity) * getPlus(item.purchasePrice); });
  expenses.forEach((item) => { expense = expense + getPlus(item.amount); });

  if (purchase > 0) share = expense / purchase;

  return { purchase, expense, share, total: purchase + expense };
}

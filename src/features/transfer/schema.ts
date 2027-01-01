import { z } from "zod";
import { показатьКоличество } from "../../shared/lib/format";
import { взятьЧисло } from "../../shared/lib/numbers";

function взятьОшибкуКоличества(quantity: number, warehouseQty: number) {
  if (quantity > warehouseQty) return "Есть только " + показатьКоличество(warehouseQty);
  if (!Number.isInteger(quantity) || quantity < 1) return "Целое число от 1";
  return "";
}

const item = z
  .object({
    productId: z.string(),
    name: z.string(),
    price: z.number(),
    warehouseQty: z.number(),
    quantity: z.string().transform(взятьЧисло),
  })
  .superRefine((data, context) => {
    const message = взятьОшибкуКоличества(data.quantity, data.warehouseQty);
    if (message) context.addIssue({ code: "custom", path: ["quantity"], message });
  });

export const transferSchema = z.object({
  shopId: z.string().min(1, "Выберите магазин"),
  items: z.array(item).min(1, "Добавьте товар"),
});

export type TransferItem = z.input<typeof item>;
export type TransferForm = z.input<typeof transferSchema>;
export type TransferData = z.output<typeof transferSchema>;

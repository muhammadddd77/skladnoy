import { z } from "zod";
import { showQty } from "../../shared/lib/format";
import { getNumber } from "../../shared/lib/numbers";

const item = z
  .object({
    productId: z.string(),
    name: z.string(),
    price: z.number(),
    warehouseQty: z.number(),
    quantity: z.string().transform(getNumber),
  })
  .superRefine(({ quantity, warehouseQty }, context) => {
    let message = "";

    if (!Number.isInteger(quantity) || quantity < 1) message = "Целое число от 1";
    if (quantity > warehouseQty) message = "Есть только " + showQty(warehouseQty);

    if (message) context.addIssue({ code: "custom", path: ["quantity"], message });
  });

export const transferSchema = z.object({
  shopId: z.string().min(1, "Выберите магазин"),
  items: z.array(item).min(1, "Добавьте товар"),
});

export type TransferForm = z.input<typeof transferSchema>;
export type TransferData = z.output<typeof transferSchema>;

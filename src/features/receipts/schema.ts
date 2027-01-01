import { z } from "zod";
import { взятьСегодня } from "../../shared/lib/format";
import { взятьЧисло } from "../../shared/lib/numbers";

const number = z.string().transform(взятьЧисло);
const quantity = z.number("Введите число").int("Только целое число").min(1, "Не меньше 1").max(1000000, "Не больше 1 000 000");
const money = z.number("Введите число").min(0, "Не меньше нуля").max(1000000, "Не больше 1 000 000").multipleOf(0.01, "Две цифры после запятой");

const item = z.object({
  productId: z.string(),
  name: z.string(),
  warehouseQty: z.number(),
  quantity: number.pipe(quantity),
  purchasePrice: number.pipe(money.positive("Введите цену")),
});

const expense = z
  .object({
    name: z.string().trim().max(120, "Не больше 120 букв"),
    amount: number.pipe(money),
  })
  .refine((data) => data.name || data.amount === 0, { path: ["name"], message: "Напишите, за что" })
  .refine((data) => data.amount > 0 || !data.name, { path: ["amount"], message: "Введите сумму" });

export const receiptSchema = z.object({
  date: z
    .string()
    .min(1, "Выберите дату")
    .refine((date) => date <= взятьСегодня(), "Дата не может быть в будущем")
    .refine((date) => date >= "2000-01-01", "Проверьте год"),
  items: z.array(item).min(1, "Добавьте хотя бы один товар"),
  expenses: z.array(expense),
});

export type ReceiptItem = z.input<typeof item>;
export type ReceiptExpense = z.input<typeof expense>;
export type ReceiptForm = z.input<typeof receiptSchema>;
export type ReceiptData = z.output<typeof receiptSchema>;

import { z } from "zod";
import { взятьЧисло } from "../../shared/lib/numbers";

const number = z.string().transform(взятьЧисло);
const quantity = z.number("Введите число").int("Только целое число").min(0, "Не меньше нуля").max(1000000, "Не больше 1 000 000");
const money = z.number("Введите число").max(1000000, "Не больше 1 000 000").multipleOf(0.01, "Не больше двух цифр после запятой");
const price = money.positive("Цена должна быть больше нуля");

export const productSchema = z
  .object({
    name: z.string().trim().min(1, "Введите название").max(120, "Не больше 120 букв"),
    color: z.string().trim().max(200, "Слишком длинный цвет"),
    quantity: number.pipe(quantity),
    purchasePrice: number.pipe(money.min(0, "Не меньше нуля")),
    wholesalePrice: number.pipe(price),
    retailPrice: number.pipe(price),
  })
  .refine((data) => data.quantity === 0 || data.purchasePrice > 0, { path: ["purchasePrice"], message: "Введите цену закупки" })
  .refine((data) => data.quantity > 0 || data.purchasePrice === 0, { path: ["quantity"], message: "Введите количество" });

export type ProductInputs = z.input<typeof productSchema>;
export type ProductData = z.infer<typeof productSchema>;

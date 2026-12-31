import { z } from "zod";
import { getNumber } from "../../shared/lib/numbers";
import { isPhone } from "../../shared/lib/phone";

const item = z.object({
  productId: z.string(),
  name: z.string(),
  color: z.string().nullable(),
  price: z.number(),
  photo: z.string(),
  quantity: z.string().transform(getNumber).pipe(z.number("Введите число").int("Только целое число").min(0, "Введите число").max(1000000, "Не больше 1 000 000")),
});

export const orderSchema = z.object({
  name: z.string().trim().min(1, "Введите имя").max(120, "Не больше 120 букв"),
  phone: z.string().refine(isPhone, "Телефон: +992 и 9 цифр"),
  items: z.array(item).refine((items) => items.some((data) => data.quantity > 0), "Выберите хотя бы один товар"),
});

export type OrderForm = z.input<typeof orderSchema>;
export type OrderData = z.output<typeof orderSchema>;
export type OrderItem = OrderForm["items"][number];

import { z } from "zod";
import { взятьЧисло } from "../../shared/lib/numbers";
import { этоТелефон } from "../../shared/lib/phone";

const text = z.string().trim().max(200, "Не больше 200 букв");

export const wholesalerSchema = z.object({
  name: z.string().trim().min(1, "Введите имя").max(120, "Не больше 120 букв"),
  phone: z.string().refine(этоТелефон, "Телефон: +992 и 9 цифр"),
  shopName: text,
  city: text,
  address: text,
});

const money = z.number("Введите сумму").positive("Сумма должна быть больше нуля").multipleOf(0.01, "Не больше двух знаков после запятой");

export const paymentSchema = z.object({
  amount: z.string().transform(взятьЧисло).pipe(money),
});

export type WholesalerData = z.infer<typeof wholesalerSchema>;
export type PaymentData = z.infer<typeof paymentSchema>;

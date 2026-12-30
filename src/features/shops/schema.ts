import { z } from "zod";

const password = z.string().min(8, "Не меньше 8 знаков").max(128, "Слишком длинный пароль");

export const shopSchema = z.object({
  name: z.string().trim().min(1, "Введите название").max(120, "Не больше 120 букв"),
  address: z.string().trim().max(200, "Слишком длинный адрес"),
});

export const cashierSchema = z.object({
  name: z.string().trim().min(1, "Введите имя").max(120, "Не больше 120 букв"),
  login: z.string().trim().toLowerCase().min(3, "Не меньше 3 знаков").max(32, "Не больше 32 знаков").regex(/^[a-z0-9._-]+$/, "Только латинские буквы и цифры"),
  password,
  shopId: z.string().min(1, "Выберите магазин"),
});

export const cashierEditSchema = cashierSchema.extend({
  login: z.string(),
  password: password.or(z.literal("")),
});

export type ShopData = z.infer<typeof shopSchema>;
export type CashierData = z.infer<typeof cashierSchema>;

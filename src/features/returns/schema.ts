import { z } from "zod";
import { взятьЧисло } from "../../shared/lib/numbers";

export function взятьПравилаВозврата(max: number) {
  return z.object({
    quantity: z.string().transform(взятьЧисло).pipe(z.number("Введите число").int("Только целое число").min(1, "Не меньше 1").max(max, "Можно вернуть не больше " + max)),
    reason: z.string().trim().min(1, "Напишите причину").max(200, "Не больше 200 букв"),
  });
}

export type AskData = { quantity: number; reason: string };

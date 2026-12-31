import { z } from "zod";
import { getNumber } from "../../shared/lib/numbers";

export function getAskSchema(max: number) {
  return z.object({
    quantity: z.string().transform(getNumber).pipe(z.number("Введите число").int("Только целое число").min(1, "Не меньше 1").max(max, "Можно вернуть не больше " + max)),
    reason: z.string().trim().min(1, "Напишите причину").max(200, "Не больше 200 букв"),
  });
}

export type AskData = z.output<ReturnType<typeof getAskSchema>>;

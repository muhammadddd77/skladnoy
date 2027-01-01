import { z } from "zod";
import { взятьЧисло, взятьПлюс } from "../../shared/lib/numbers";

function двеЦифрыПослеТочки(price: string) {
  const number = взятьЧисло(price);
  return number === Number(number.toFixed(2));
}

const item = z
  .object({ productId: z.string(), name: z.string(), isChosen: z.boolean(), price: z.string() })
  .refine((data) => !data.isChosen || взятьПлюс(data.price) > 0, { path: ["price"], message: "Цена должна быть больше нуля" })
  .refine((data) => !data.isChosen || взятьПлюс(data.price) <= 1000000, { path: ["price"], message: "Не больше 1 000 000" })
  .refine((data) => !data.isChosen || двеЦифрыПослеТочки(data.price), { path: ["price"], message: "Не больше двух цифр после запятой" });

export const linkSchema = z.object({
  wholesalerId: z.string(),
  days: z.string(),
  items: z.array(item).refine((items) => items.some((data) => data.isChosen), "Отметьте хотя бы один товар"),
});

export type LinkItem = z.infer<typeof item>;
export type LinkData = z.infer<typeof linkSchema>;

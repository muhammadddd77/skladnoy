import { z } from "zod";

export const mailSchema = z.object({
  email: z.string().trim().pipe(z.email("Почта, например optovik@gmail.com")),
  message: z.string().trim().min(1, "Введите сообщение").max(5000, "Не больше 5000 букв"),
});

export type MailData = z.infer<typeof mailSchema>;

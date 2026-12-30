import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().trim().min(1, "Введите логин").max(200, "Слишком длинный логин"),
  password: z.string().min(1, "Введите пароль").max(128, "Слишком длинный пароль"),
});

export type LoginData = z.infer<typeof loginSchema>;

import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().trim().min(1, "Введите логин").max(200, "Слишком длинный логин"),
  password: z.string().min(1, "Введите пароль").max(128, "Слишком длинный пароль"),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Введите имя").max(120, "Слишком длинное имя"),
    login: z.string().trim().min(3, "Минимум 3 символа").max(200, "Слишком длинный логин"),
    password: z.string().min(8, "Минимум 8 символов").max(128, "Слишком длинный пароль"),
    confirmPassword: z.string(),
  })
  .refine((user) => user.password === user.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  })
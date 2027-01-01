"use server";

import { redirect } from "next/navigation";
import nodemailer from "nodemailer";
import { api } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, User } from "../../shared/api/types";
import { взятьФайлы } from "./getFiles";
import type { MailFile } from "./getFiles";
import { mailSchema } from "./schema";
import type { MailData } from "./schema";

export async function послатьПисьмо(form: MailData, subject: string, file: MailFile = {}): Promise<Answer<string>> {
  const user = process.env.GMAIL_LOGIN;
  const pass = process.env.GMAIL_PASSWORD?.replaceAll(" ", "");
  const { data: mail } = mailSchema.safeParse(form);
  let files;
  let role;

  if (!mail) return { error: "Проверьте почту и сообщение" };

  try {
    const answer = await api.get<User>("/auth/me");
    role = answer.data.role;
    files = await взятьФайлы(file);
  } catch (error) {
    return взятьОшибку(error);
  }

  if (role !== "ADMIN") redirect("/forbidden");
  if (!user || !pass) return { error: "Gmail не подключён: впишите GMAIL_LOGIN и GMAIL_PASSWORD в файл .env" };

  try {
    const gmail = nodemailer.createTransport({ service: "gmail", auth: { user, pass }, connectionTimeout: 15000 });

    await gmail.sendMail({ from: { name: "Склад и продажи", address: user }, to: mail.email, subject, text: mail.message, attachments: files });
    return { data: mail.email };
  } catch (error) {
    if ((error as { code?: string }).code === "EAUTH") return { error: "Gmail не принял пароль приложения. Проверьте файл .env" };
    return { error: "Письмо не ушло. Проверьте интернет и почту получателя" };
  }
}

"use server";

import { cookies, headers } from "next/headers";
import { api } from "../../shared/api/api";
import { cookieSettings, tokenSettings } from "../../shared/api/cookieSettings";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, AuthResponse, User } from "../../shared/api/types";
import { этоИнтернет } from "../../shared/lib/isInternet";
import type { LoginData } from "./schema";

export async function войти(form: LoginData): Promise<Answer<User>> {
  try {
    const { data } = await api.post<AuthResponse>("/auth/login", form);
    const host = (await headers()).get("host") || "";

    if (этоИнтернет(host) && data.user.role === "ADMIN") return { error: "Владелец входит только на своём компьютере" };

    const store = await cookies();

    store.set("accessToken", data.accessToken, tokenSettings);
    store.set("refreshToken", data.refreshToken, cookieSettings);
    store.set("user", JSON.stringify(data.user), cookieSettings);

    return { data: data.user };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function выйти() {
  try {
    const store = await cookies();
    await api.post("/auth/logout", { refreshToken: store.get("refreshToken")?.value });
  } catch (error) {
    console.error(error);
  }
}

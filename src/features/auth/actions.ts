"use server";

import { cookies } from "next/headers";
import { clearCookies, request, saveCookie, saveTokens, send } from "../../shared/api/request";
import type { AuthResponse } from "../../shared/api/types";

export type LoginData = { login: string; password: string };

export async function login(form: LoginData) {
  const { data, error, status } = await send<AuthResponse>("post", "/auth/login", form);
  if (!data) return { error, status };

  await saveTokens(data);
  await saveCookie("user", JSON.stringify(data.user));
  return { data: data.user, status };
}

export async function logout() {
  await request("get", "/auth/me");

  const store = await cookies();
  await request("post", "/auth/logout", { refreshToken: store.get("refreshToken")?.value });
  await clearCookies();
}

import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ApiError, List, Tokens } from "./types";

export type Result<T> = { status: number; data?: T; error?: string };

type Method = "get" | "post" | "patch";

const api = axios.create({ baseURL: process.env.API_URL });
const refreshing = new Map<string, Promise<Result<Tokens>>>();

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 60 * 60 * 24 * 30,
} as const;

export async function saveCookie(name: string, value: string) {
  const store = await cookies();
  store.set(name, value, cookieOptions);
}

export async function saveTokens(tokens: Tokens) {
  await saveCookie("accessToken", tokens.accessToken);
  await saveCookie("refreshToken", tokens.refreshToken);
}

export async function clearCookies() {
  const store = await cookies();
  store.delete("accessToken");
  store.delete("refreshToken");
  store.delete("user");
}

export async function send<T>(method: Method, url: string, data = {}, token = ""): Promise<Result<T>> {
  const body = method === "get" ? { params: data } : { data };
  const headers = token ? { Authorization: "Bearer " + token } : {};

  try {
    const response = await api.request<T>({ method, url, headers, ...body });
    return { status: response.status, data: response.data };
  } catch (error) {
    if (!axios.isAxiosError<ApiError>(error) || !error.response) return { status: 0, error: "Нет связи с сервером" };

    const { status, data } = error.response;
    return { status, error: data?.error?.message || "Что-то сломалось на сервере" };
  }
}

function refreshTokens(refreshToken: string) {
  let answer = refreshing.get(refreshToken);

  if (!answer) {
    answer = send<Tokens>("post", "/auth/refresh", { refreshToken });
    refreshing.set(refreshToken, answer);
    setTimeout(() => refreshing.delete(refreshToken), 10000);
  }

  return answer;
}

export async function request<T>(method: Method, url: string, data = {}): Promise<Result<T>> {
  const store = await cookies();
  const accessToken = store.get("accessToken")?.value;
  const refreshToken = store.get("refreshToken")?.value || "";

  let result = await send<T>(method, url, data, accessToken);

  if (result.status === 401) {
    const tokens = await refreshTokens(refreshToken);

    if (tokens.status === 400 || tokens.status === 401) {
      await clearCookies();
      redirect("/login");
    }

    if (!tokens.data) return { status: tokens.status, error: tokens.error };

    await saveTokens(tokens.data);
    result = await send<T>(method, url, data, tokens.data.accessToken);
  }

  if (result.status === 403) redirect("/forbidden");
  return result;
}

export async function getAll<T>(url: string, params = {}): Promise<Result<T[]>> {
  const items: T[] = [];
  let cursor: string | null = null;

  do {
    const result: Result<List<T>> = await request("get", url, { ...params, cursor, limit: 100 });
    if (!result.data) return { status: result.status, error: result.error };

    items.push(...result.data.items);
    cursor = result.data.nextCursor;
  } while (cursor);

  return { status: 200, data: items };
}

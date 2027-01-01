import axios from "axios";
import { headers } from "next/headers";
import type { List } from "./types";

export const api = axios.create({ baseURL: process.env.API_URL });

api.interceptors.request.use(async (config) => {
  const list = await headers();
  const token = list.get("Authorization");

  if (token) config.headers.Authorization = token;
  return config;
});

async function взятьСтраницу<T>(url: string, params: object, cursor: string | null) {
  const { data } = await api.get<List<T>>(url, { params: { ...params, cursor } });
  return data;
}

export async function взятьСтраницы<T>(url: string, params: object, pages: number) {
  const items: T[] = [];
  let nextCursor: string | null = null;

  for (let i = 0; i < pages; i++) {
    const page: List<T> = await взятьСтраницу<T>(url, params, nextCursor);

    items.push(...page.items);
    nextCursor = page.nextCursor;
    if (!nextCursor) break;
  }

  return { items, nextCursor };
}

export async function взятьВсе<T>(url: string, params = {}) {
  const { items } = await взятьСтраницы<T>(url, { ...params, limit: 100 }, Infinity);
  return items;
}

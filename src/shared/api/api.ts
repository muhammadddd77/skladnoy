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

export async function getPages<T>(url: string, params: object, count: number) {
  const items: T[] = [];
  let nextCursor: string | null = null;

  for (let i = 0; i < count; i++) {
    const { data }: { data: List<T> } = await api.get(url, { params: { ...params, cursor: nextCursor } });

    items.push(...data.items);
    nextCursor = data.nextCursor;
    if (!nextCursor) break;
  }

  return { items, nextCursor };
}

export async function getAll<T>(url: string, params = {}) {
  const { items } = await getPages<T>(url, { ...params, limit: 100 }, Infinity);
  return items;
}

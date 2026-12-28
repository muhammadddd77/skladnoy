import axios from "axios";
import { clearUser, saveTokens } from "../lib/userStore";
import type { List, Tokens } from "./types";

export const API_URL = import.meta.env.VITE_API_URL;

export const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  config.headers.Authorization = "Bearer " + localStorage.getItem("accessToken");
  return config;
});

async function refreshTokens() {
  const { data } = await axios.post<Tokens>(API_URL + "/auth/refresh", {
    refreshToken: localStorage.getItem("refreshToken"),
  });
  saveTokens(data);
}

let refreshing: Promise<void> | null = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 403) window.location.href = "/forbidden";
    if (error.response?.status !== 401 || error.config.repeated) throw error;

    try {
      if (!refreshing) refreshing = refreshTokens();
      await refreshing;
    } catch (refreshError) {
      if (axios.isAxiosError(refreshError) && refreshError.response?.status === 401) clearUser();
      throw error;
    } finally {
      refreshing = null;
    }

    error.config.repeated = true;
    return api(error.config);
  },
);

export async function getAll<T>(url: string, params = {}) {
  const items: T[] = [];
  let cursor: string | null = null;

  do {
    const response: { data: List<T> } = await api.get(url, { params: { ...params, cursor, limit: 100 } });
    items.push(...response.data.items);
    cursor = response.data.nextCursor;
  } while (cursor);

  return items;
}

export async function logout() {
  try {
    await api.post("/auth/logout", { refreshToken: localStorage.getItem("refreshToken") });
  } finally {
    clearUser();
  }
}

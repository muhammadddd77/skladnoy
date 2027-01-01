import axios from "axios";
import type { Tokens } from "./types";

const requests: Record<string, Promise<Tokens>> = {};

async function обновитьТокены(refreshToken: string) {
  const { data } = await axios.post<Tokens>(process.env.API_URL + "/auth/refresh", { refreshToken });
  return data;
}

export function забытьТокены(refreshToken: string) {
  delete requests[refreshToken];
}

export function взятьНовыеТокены(refreshToken: string) {
  if (!requests[refreshToken]) {
    requests[refreshToken] = обновитьТокены(refreshToken);
    setTimeout(() => забытьТокены(refreshToken), 10000);
  }

  return requests[refreshToken];
}

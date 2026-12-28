import axios from "axios";
import { API_URL } from "../../shared/api/client";
import type { AuthResponse } from "../../shared/api/types";

export type LoginData = { login: string; password: string };

export async function login(user: LoginData) {
  const { data } = await axios.post<AuthResponse>(API_URL + "/auth/login", user);
  return data;
}

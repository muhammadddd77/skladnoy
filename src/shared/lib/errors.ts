import axios from "axios";
import type { ApiError } from "../api/types";

export function getErrorText(error: unknown) {
  if (!axios.isAxiosError<ApiError>(error)) return "Что-то сломалось";
  if (!error.response) return "Нет связи с сервером";
  return error.response.data?.error?.message || "Что-то сломалось на сервере";
}

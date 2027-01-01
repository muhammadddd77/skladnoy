import axios from "axios";
import { redirect } from "next/navigation";
import { noConnection } from "../lib/noConnection";
import type { ApiError } from "./types";

export function взятьОшибку(error: unknown) {
  if (!axios.isAxiosError<ApiError>(error) || !error.response) return { error: noConnection };

  const { status, data } = error.response;
  const code = data?.error?.code;

  if (code === "UNAUTHORIZED") redirect("/logout");
  if (status === 403) redirect("/forbidden");

  return { error: data?.error?.message || "Что-то сломалось на сервере", code, details: data?.error?.details };
}

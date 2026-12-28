import { api, getAll } from "../../shared/api/client";
import type { ReturnRequest } from "../../shared/api/types";

export function getReturns(status?: ReturnRequest["status"]) {
  return getAll<ReturnRequest>("/returns", { status });
}

export async function approveReturn(id: string) {
  await api.post("/returns/" + id + "/approve");
}

export async function rejectReturn(id: string) {
  await api.post("/returns/" + id + "/reject");
}

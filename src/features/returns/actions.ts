"use server";

import { getAll, request } from "../../shared/api/request";
import type { ReturnRequest } from "../../shared/api/types";

export async function getReturns(status?: ReturnRequest["status"]) {
  return getAll<ReturnRequest>("/returns", { status });
}

export async function approveReturn(id: string) {
  return request("post", "/returns/" + id + "/approve");
}

export async function rejectReturn(id: string) {
  return request("post", "/returns/" + id + "/reject");
}

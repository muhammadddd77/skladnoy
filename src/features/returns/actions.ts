"use server";

import { revalidatePath } from "next/cache";
import { api, getAll } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, ReturnRequest } from "../../shared/api/types";

export async function getReturns(status?: ReturnRequest["status"]): Promise<Answer<ReturnRequest[]>> {
  try {
    const data = await getAll<ReturnRequest>("/returns", { status });
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function approveReturn(id: string): Promise<Answer<ReturnRequest>> {
  try {
    const { data } = await api.post<ReturnRequest>("/returns/" + id + "/approve", {});
    return { data };
  } catch (error) {
    return getError(error);
  } finally {
    revalidatePath("/", "layout");
  }
}

export async function rejectReturn(id: string): Promise<Answer<ReturnRequest>> {
  try {
    const { data } = await api.post<ReturnRequest>("/returns/" + id + "/reject", {});
    return { data };
  } catch (error) {
    return getError(error);
  } finally {
    revalidatePath("/", "layout");
  }
}

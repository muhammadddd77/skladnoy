"use server";

import { revalidatePath } from "next/cache";
import { api, взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, ReturnRequest, ReturnStatus } from "../../shared/api/types";

export async function взятьВозвраты(status?: ReturnStatus): Promise<Answer<ReturnRequest[]>> {
  try {
    const data = await взятьВсе<ReturnRequest>("/returns", { status });
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function разрешитьВозврат(id: string): Promise<Answer<ReturnRequest>> {
  try {
    const { data } = await api.post<ReturnRequest>("/returns/" + id + "/approve", {});
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  } finally {
    revalidatePath("/", "layout");
  }
}

export async function отказатьВВозврате(id: string): Promise<Answer<ReturnRequest>> {
  try {
    const { data } = await api.post<ReturnRequest>("/returns/" + id + "/reject", {});
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  } finally {
    revalidatePath("/", "layout");
  }
}

export async function взятьВозвратыКассы(): Promise<Answer<ReturnRequest[]>> {
  try {
    const data = await взятьВсе<ReturnRequest>("/pos/returns");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьВозврат(item: { saleItemId: string; quantity: number; reason: string }): Promise<Answer<ReturnRequest>> {
  try {
    const { data } = await api.post<ReturnRequest>("/pos/returns", item);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  } finally {
    revalidatePath("/", "layout");
  }
}

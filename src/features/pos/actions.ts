"use server";

import { revalidatePath } from "next/cache";
import { api } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, List, PosProduct, Sale } from "../../shared/api/types";

export async function взятьТоварыКассы(): Promise<Answer<PosProduct[]>> {
  try {
    const { data } = await api.get<List<PosProduct>>("/pos/products");
    return { data: data.items };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьПродажи(date?: string): Promise<Answer<Sale[]>> {
  try {
    const { data } = await api.get<List<Sale>>("/pos/sales", { params: { date } });
    return { data: data.items };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьПродажу(items: { productId: string; quantity: number }[]): Promise<Answer<Sale>> {
  try {
    const { data } = await api.post<Sale>("/pos/sales", { items });
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  } finally {
    revalidatePath("/pos", "layout");
  }
}

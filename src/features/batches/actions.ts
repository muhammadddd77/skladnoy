"use server";

import { взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, Batch } from "../../shared/api/types";

export async function взятьПартии(product: string, from: string, to: string): Promise<Answer<Batch[]>> {
  try {
    const data = await взятьВсе<Batch>("/batches", { productId: product || null, from: from || null, to: to || null });
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

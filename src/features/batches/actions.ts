"use server";

import { getAll } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, Batch } from "../../shared/api/types";

export async function getBatches(product: string, from: string, to: string): Promise<Answer<Batch[]>> {
  try {
    const data = await getAll<Batch>("/batches", { productId: product || null, from: from || null, to: to || null });
    return { data };
  } catch (error) {
    return getError(error);
  }
}

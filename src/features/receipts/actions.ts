"use server";

import { revalidatePath } from "next/cache";
import { api, getAll } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, Receipt, ReceiptDetails, ReceiptInput } from "../../shared/api/types";

export async function getReceipts(): Promise<Answer<Receipt[]>> {
  try {
    const data = await getAll<Receipt>("/receipts");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getReceipt(id: string): Promise<Answer<ReceiptDetails>> {
  try {
    const { data } = await api.get<ReceiptDetails>("/receipts/" + id);
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function postReceipt(receipt: ReceiptInput): Promise<Answer<ReceiptDetails>> {
  try {
    const { data } = await api.post<ReceiptDetails>("/receipts", receipt);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

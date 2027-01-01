"use server";

import { revalidatePath } from "next/cache";
import { api, взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, Receipt, ReceiptDetails, ReceiptInput } from "../../shared/api/types";

export async function взятьПриходы(): Promise<Answer<Receipt[]>> {
  try {
    const data = await взятьВсе<Receipt>("/receipts");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьПриход(id: string): Promise<Answer<ReceiptDetails>> {
  try {
    const { data } = await api.get<ReceiptDetails>("/receipts/" + id);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьПриход(receipt: ReceiptInput): Promise<Answer<ReceiptDetails>> {
  try {
    const { data } = await api.post<ReceiptDetails>("/receipts", receipt);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

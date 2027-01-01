"use server";

import { revalidatePath } from "next/cache";
import { api } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, QtyItem, ShipmentDetails } from "../../shared/api/types";

export async function создатьПередачу(shopId: string, items: QtyItem[]): Promise<Answer<ShipmentDetails>> {
  try {
    const { data } = await api.post<ShipmentDetails>("/shipments/transfer", { shopId, items });
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

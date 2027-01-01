"use server";

import { revalidatePath } from "next/cache";
import { api, взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, OrderLink, OrderLinkInput } from "../../shared/api/types";

export async function взятьСсылки(): Promise<Answer<OrderLink[]>> {
  try {
    const data = await взятьВсе<OrderLink>("/order-links");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьСсылку(link: OrderLinkInput): Promise<Answer<OrderLink>> {
  try {
    const { data } = await api.post<OrderLink>("/order-links", link);
    revalidatePath("/links");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function обновитьСсылку(id: string, isActive: boolean): Promise<Answer<OrderLink>> {
  try {
    const { data } = await api.patch<OrderLink>("/order-links/" + id, { isActive });
    revalidatePath("/links");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

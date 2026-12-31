"use server";

import { revalidatePath } from "next/cache";
import { api, getAll } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, OrderLink, OrderLinkInput, Product } from "../../shared/api/types";

export async function getLinks(): Promise<Answer<OrderLink[]>> {
  try {
    const data = await getAll<OrderLink>("/order-links");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getLinkProducts(): Promise<Answer<Product[]>> {
  try {
    const data = await getAll<Product>("/products");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function postLink(link: OrderLinkInput): Promise<Answer<OrderLink>> {
  try {
    const { data } = await api.post<OrderLink>("/order-links", link);
    revalidatePath("/links");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function patchLink(id: string, isActive: boolean): Promise<Answer<OrderLink>> {
  try {
    const { data } = await api.patch<OrderLink>("/order-links/" + id, { isActive });
    revalidatePath("/links");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

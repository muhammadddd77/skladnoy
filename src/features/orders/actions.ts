"use server";

import { revalidatePath } from "next/cache";
import { api, getAll } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, Order, OrderDetails, OrderStatus } from "../../shared/api/types";

export async function getOrders(status?: OrderStatus): Promise<Answer<Order[]>> {
  try {
    const data = await getAll<Order>("/orders", { status });
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getOrder(id: string): Promise<Answer<OrderDetails>> {
  try {
    const { data } = await api.get<OrderDetails>("/orders/" + id);
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function shipOrder(id: string): Promise<Answer<OrderDetails>> {
  try {
    const { data } = await api.post<OrderDetails>("/orders/" + id + "/ship", {});
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function completeOrder(id: string): Promise<Answer<OrderDetails>> {
  try {
    const { data } = await api.post<OrderDetails>("/orders/" + id + "/complete", {});
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function cancelOrder(id: string): Promise<Answer<OrderDetails>> {
  try {
    const { data } = await api.post<OrderDetails>("/orders/" + id + "/cancel", {});
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

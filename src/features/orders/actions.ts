"use server";

import { revalidatePath } from "next/cache";
import { api, взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, Order, OrderDetails, OrderStatus } from "../../shared/api/types";

export async function взятьЗаказы(status?: OrderStatus): Promise<Answer<Order[]>> {
  try {
    const data = await взятьВсе<Order>("/orders", { status });
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьЗаказ(id: string): Promise<Answer<OrderDetails>> {
  try {
    const { data } = await api.get<OrderDetails>("/orders/" + id);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function отгрузитьЗаказ(id: string): Promise<Answer<OrderDetails>> {
  try {
    const { data } = await api.post<OrderDetails>("/orders/" + id + "/ship", {});
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function завершитьЗаказ(id: string): Promise<Answer<OrderDetails>> {
  try {
    const { data } = await api.post<OrderDetails>("/orders/" + id + "/complete", {});
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function отменитьЗаказ(id: string): Promise<Answer<OrderDetails>> {
  try {
    const { data } = await api.post<OrderDetails>("/orders/" + id + "/cancel", {});
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

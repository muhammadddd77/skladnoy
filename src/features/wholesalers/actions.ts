"use server";

import { revalidatePath } from "next/cache";
import { api, взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, Payment, Shipment, Wholesaler, WholesalerInput } from "../../shared/api/types";

export async function взятьОптовиков(search = ""): Promise<Answer<Wholesaler[]>> {
  try {
    const data = await взятьВсе<Wholesaler>("/wholesalers", { search: search || null });
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьОптовика(id: string): Promise<Answer<Wholesaler>> {
  try {
    const { data } = await api.get<Wholesaler>("/wholesalers/" + id);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьНакладныеОптовика(id: string): Promise<Answer<Shipment[]>> {
  try {
    const data = await взятьВсе<Shipment>("/wholesalers/" + id + "/shipments");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьОплаты(id: string): Promise<Answer<Payment[]>> {
  try {
    const data = await взятьВсе<Payment>("/wholesalers/" + id + "/payments");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьОптовика(wholesaler: WholesalerInput): Promise<Answer<Wholesaler>> {
  try {
    const { data } = await api.post<Wholesaler>("/wholesalers", wholesaler);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function обновитьОптовика(id: string, wholesaler: WholesalerInput): Promise<Answer<Wholesaler>> {
  try {
    const { data } = await api.patch<Wholesaler>("/wholesalers/" + id, wholesaler);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьОплату(id: string, amount: number): Promise<Answer<Payment>> {
  try {
    const { data } = await api.post<Payment>("/wholesalers/" + id + "/payments", { amount });
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

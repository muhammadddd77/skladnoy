"use server";

import { revalidatePath } from "next/cache";
import { api, getAll } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, Payment, Shipment, Wholesaler, WholesalerInput } from "../../shared/api/types";

export async function getWholesalers(search = ""): Promise<Answer<Wholesaler[]>> {
  try {
    const data = await getAll<Wholesaler>("/wholesalers", { search: search || null });
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getWholesaler(id: string): Promise<Answer<Wholesaler>> {
  try {
    const { data } = await api.get<Wholesaler>("/wholesalers/" + id);
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getWholesalerShipments(id: string): Promise<Answer<Shipment[]>> {
  try {
    const data = await getAll<Shipment>("/wholesalers/" + id + "/shipments");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getPayments(id: string): Promise<Answer<Payment[]>> {
  try {
    const data = await getAll<Payment>("/wholesalers/" + id + "/payments");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function postWholesaler(wholesaler: WholesalerInput): Promise<Answer<Wholesaler>> {
  try {
    const { data } = await api.post<Wholesaler>("/wholesalers", wholesaler);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function patchWholesaler(id: string, wholesaler: WholesalerInput): Promise<Answer<Wholesaler>> {
  try {
    const { data } = await api.patch<Wholesaler>("/wholesalers/" + id, wholesaler);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function postPayment(id: string, amount: number): Promise<Answer<Payment>> {
  try {
    const { data } = await api.post<Payment>("/wholesalers/" + id + "/payments", { amount });
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

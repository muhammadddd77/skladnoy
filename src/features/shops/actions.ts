"use server";

import { revalidatePath } from "next/cache";
import { api, взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, Cashier, CashierInput, CashierPatch, Shop, ShopInput } from "../../shared/api/types";

export async function взятьМагазины(): Promise<Answer<Shop[]>> {
  try {
    const data = await взятьВсе<Shop>("/shops");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьМагазин(shop: ShopInput): Promise<Answer<Shop>> {
  try {
    const { data } = await api.post<Shop>("/shops", shop);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function обновитьМагазин(id: string, shop: ShopInput): Promise<Answer<Shop>> {
  try {
    const { data } = await api.patch<Shop>("/shops/" + id, shop);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьКассиров(): Promise<Answer<Cashier[]>> {
  try {
    const data = await взятьВсе<Cashier>("/cashiers");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьКассира(cashier: CashierInput): Promise<Answer<Cashier>> {
  try {
    const { data } = await api.post<Cashier>("/cashiers", cashier);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function обновитьКассира(id: string, cashier: CashierPatch): Promise<Answer<Cashier>> {
  try {
    const { data } = await api.patch<Cashier>("/cashiers/" + id, cashier);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

"use server";

import { revalidatePath } from "next/cache";
import { api, getAll } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, Cashier, CashierInput, CashierPatch, Shop, ShopInput } from "../../shared/api/types";

export async function getShops(): Promise<Answer<Shop[]>> {
  try {
    const data = await getAll<Shop>("/shops");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function postShop(shop: ShopInput): Promise<Answer<Shop>> {
  try {
    const { data } = await api.post<Shop>("/shops", shop);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function patchShop(id: string, shop: ShopInput): Promise<Answer<Shop>> {
  try {
    const { data } = await api.patch<Shop>("/shops/" + id, shop);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getCashiers(): Promise<Answer<Cashier[]>> {
  try {
    const data = await getAll<Cashier>("/cashiers");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function postCashier(cashier: CashierInput): Promise<Answer<Cashier>> {
  try {
    const { data } = await api.post<Cashier>("/cashiers", cashier);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function patchCashier(id: string, cashier: CashierPatch): Promise<Answer<Cashier>> {
  try {
    const { data } = await api.patch<Cashier>("/cashiers/" + id, cashier);
    revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    return getError(error);
  }
}

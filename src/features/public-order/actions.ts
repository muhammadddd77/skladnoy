"use server";

import { api } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, PublicLink, PublicOrder, PublicOrderInput } from "../../shared/api/types";

function взятьАдрес(token: string) {
  return "/public/order-links/" + encodeURIComponent(token);
}

export async function взятьПрайс(token: string): Promise<Answer<PublicLink>> {
  try {
    const { data } = await api.get<PublicLink>(взятьАдрес(token));
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function создатьЗаказ(token: string, order: PublicOrderInput): Promise<Answer<PublicOrder>> {
  try {
    const { data } = await api.post<PublicOrder>(взятьАдрес(token) + "/orders", order);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

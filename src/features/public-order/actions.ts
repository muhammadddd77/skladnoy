"use server";

import { api } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, PublicLink, PublicOrder, PublicOrderInput } from "../../shared/api/types";

function getUrl(token: string) {
  return "/public/order-links/" + encodeURIComponent(token);
}

export async function getPublicLink(token: string): Promise<Answer<PublicLink>> {
  try {
    const { data } = await api.get<PublicLink>(getUrl(token));
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function postPublicOrder(token: string, order: PublicOrderInput): Promise<Answer<PublicOrder>> {
  try {
    const { data } = await api.post<PublicOrder>(getUrl(token) + "/orders", order);
    return { data };
  } catch (error) {
    return getError(error);
  }
}

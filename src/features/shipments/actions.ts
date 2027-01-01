"use server";

import { api, взятьВсе } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, Shipment, ShipmentDetails } from "../../shared/api/types";

export async function взятьНакладные(type: string): Promise<Answer<Shipment[]>> {
  try {
    const data = await взятьВсе<Shipment>("/shipments", { type: type || null });
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

export async function взятьНакладную(id: string): Promise<Answer<ShipmentDetails>> {
  try {
    const { data } = await api.get<ShipmentDetails>("/shipments/" + id);
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

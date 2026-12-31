"use server";

import { api, getAll } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, Shipment, ShipmentDetails } from "../../shared/api/types";

export async function getShipments(type: string): Promise<Answer<Shipment[]>> {
  try {
    const data = await getAll<Shipment>("/shipments", { type: type || null });
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getShipment(id: string): Promise<Answer<ShipmentDetails>> {
  try {
    const { data } = await api.get<ShipmentDetails>("/shipments/" + id);
    return { data };
  } catch (error) {
    return getError(error);
  }
}

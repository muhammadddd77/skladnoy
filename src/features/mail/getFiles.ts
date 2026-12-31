import { api } from "../../shared/api/api";
import type { ShipmentDetails, Wholesaler } from "../../shared/api/types";
import { createShipmentPdf } from "../pdf";

export async function getFiles(shipmentId?: string) {
  if (!shipmentId) return [];

  const { data: shipment } = await api.get<ShipmentDetails>("/shipments/" + shipmentId);
  let wholesaler: Wholesaler | undefined;

  if (shipment.type === "ORDER") {
    const answer = await api.get<Wholesaler>("/wholesalers/" + shipment.recipient.id);
    wholesaler = answer.data;
  }

  return [{ filename: "Накладная " + shipment.number + ".pdf", content: await createShipmentPdf(shipment, wholesaler) }];
}

import { api, getAll } from "../../shared/api/api";
import type { Payment, Shipment, ShipmentDetails, Wholesaler } from "../../shared/api/types";
import { showDate } from "../../shared/lib/format";
import { getHistory } from "../../shared/lib/getHistory";
import { createPaymentPdf, createShipmentPdf } from "../pdf";

export type MailFile = {
  shipmentId?: string;
  paymentId?: string;
  wholesalerId?: string;
};

async function getShipmentFile(id: string) {
  const { data: shipment } = await api.get<ShipmentDetails>("/shipments/" + id);
  let wholesaler: Wholesaler | undefined;

  if (shipment.type === "ORDER") {
    const answer = await api.get<Wholesaler>("/wholesalers/" + shipment.recipient.id);
    wholesaler = answer.data;
  }

  return { filename: "Накладная " + shipment.number + ".pdf", content: await createShipmentPdf(shipment, wholesaler) };
}

async function getPaymentFile(id: string, wholesalerId?: string) {
  const address = "/wholesalers/" + wholesalerId;
  const { data: wholesaler } = await api.get<Wholesaler>(address);
  const shipments = await getAll<Shipment>(address + "/shipments");
  const payments = await getAll<Payment>(address + "/payments");
  const payment = getHistory(shipments, payments, wholesaler.debt).find((row) => row.id === id);

  if (!payment) throw new Error("Оплата не найдена");

  return { filename: "Квитанция " + showDate(payment.date) + ".pdf", content: await createPaymentPdf(wholesaler, payment.date, -payment.sum, payment.debt) };
}

export async function getFiles({ shipmentId, paymentId, wholesalerId }: MailFile) {
  if (shipmentId) return [await getShipmentFile(shipmentId)];
  if (paymentId) return [await getPaymentFile(paymentId, wholesalerId)];
  return [];
}

import { renderToBuffer } from "@react-pdf/renderer";
import { api, взятьВсе } from "../../shared/api/api";
import type { Payment, Shipment, ShipmentDetails, Wholesaler } from "../../shared/api/types";
import { показатьДату } from "../../shared/lib/format";
import { взятьИсторию } from "../../shared/lib/getHistory";
import { PaymentPdf, ShipmentPdf } from "../pdf";

export type MailFile = {
  shipmentId?: string;
  paymentId?: string;
  wholesalerId?: string;
};

async function взятьФайлНакладной(id: string) {
  const { data: shipment } = await api.get<ShipmentDetails>("/shipments/" + id);
  let wholesaler: Wholesaler | undefined;

  if (shipment.type === "ORDER") {
    const answer = await api.get<Wholesaler>("/wholesalers/" + shipment.recipient.id);
    wholesaler = answer.data;
  }

  const file = await renderToBuffer(<ShipmentPdf shipment={shipment} wholesaler={wholesaler} />);

  return { filename: "Накладная " + shipment.number + ".pdf", content: file };
}

async function взятьФайлОплаты(id: string, wholesalerId?: string) {
  const address = "/wholesalers/" + wholesalerId;
  const { data: wholesaler } = await api.get<Wholesaler>(address);
  const shipments = await взятьВсе<Shipment>(address + "/shipments");
  const payments = await взятьВсе<Payment>(address + "/payments");
  const payment = взятьИсторию(shipments, payments, wholesaler.debt).find((row) => row.id === id);

  if (!payment) throw new Error("Оплата не найдена");

  const file = await renderToBuffer(<PaymentPdf wholesaler={wholesaler} date={payment.date} sum={-payment.sum} debt={payment.debt} />);

  return { filename: "Квитанция " + показатьДату(payment.date) + ".pdf", content: file };
}

export async function взятьФайлы({ shipmentId, paymentId, wholesalerId }: MailFile) {
  if (shipmentId) return [await взятьФайлНакладной(shipmentId)];
  if (paymentId) return [await взятьФайлОплаты(paymentId, wholesalerId)];
  return [];
}

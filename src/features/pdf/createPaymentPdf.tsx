import { renderToBuffer } from "@react-pdf/renderer";
import type { Wholesaler } from "../../shared/api/types";
import PaymentPdf from "./PaymentPdf";

export function createPaymentPdf(wholesaler: Wholesaler, date: string, sum: number, debt: number) {
  return renderToBuffer(<PaymentPdf wholesaler={wholesaler} date={date} sum={sum} debt={debt} />);
}

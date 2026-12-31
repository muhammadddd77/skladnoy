import { renderToBuffer } from "@react-pdf/renderer";
import type { ShipmentDetails, Wholesaler } from "../../shared/api/types";
import ShipmentPdf from "./ShipmentPdf";

export function createShipmentPdf(shipment: ShipmentDetails, wholesaler?: Wholesaler) {
  return renderToBuffer(<ShipmentPdf shipment={shipment} wholesaler={wholesaler} />);
}

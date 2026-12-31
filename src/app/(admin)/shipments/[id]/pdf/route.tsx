import { redirect } from "next/navigation";
import { downloadPdf, ShipmentPdf } from "../../../../../features/pdf";
import { getShipment } from "../../../../../features/shipments";
import { getWholesaler } from "../../../../../features/wholesalers";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await getShipment(id);

  if (!data) redirect("/shipments/" + id);

  const name = "Накладная " + data.number;
  if (data.type === "TRANSFER") return downloadPdf(<ShipmentPdf shipment={data} />, name);

  const { data: wholesaler } = await getWholesaler(data.recipient.id);
  return downloadPdf(<ShipmentPdf shipment={data} wholesaler={wholesaler} />, name);
}

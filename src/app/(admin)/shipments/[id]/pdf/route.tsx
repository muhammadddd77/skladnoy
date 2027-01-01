import { redirect } from "next/navigation";
import { скачатьПдф, ShipmentPdf } from "../../../../../features/pdf";
import { взятьНакладную } from "../../../../../features/shipments";
import { взятьОптовика } from "../../../../../features/wholesalers";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await взятьНакладную(id);

  if (!data) redirect("/shipments/" + id);

  const name = "Накладная " + data.number;
  if (data.type === "TRANSFER") return скачатьПдф(<ShipmentPdf shipment={data} />, name);

  const { data: wholesaler } = await взятьОптовика(data.recipient.id);
  return скачатьПдф(<ShipmentPdf shipment={data} wholesaler={wholesaler} />, name);
}

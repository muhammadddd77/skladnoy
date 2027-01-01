import { redirect } from "next/navigation";
import { скачатьПдф, ReceiptPdf } from "../../../../../features/pdf";
import { взятьПриход } from "../../../../../features/receipts";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await взятьПриход(id);

  if (!data) redirect("/receipts/" + id);
  return скачатьПдф(<ReceiptPdf receipt={data} />, "Приход " + data.number);
}

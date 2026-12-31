import { redirect } from "next/navigation";
import { downloadPdf, ReceiptPdf } from "../../../../../features/pdf";
import { getReceipt } from "../../../../../features/receipts";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await getReceipt(id);

  if (!data) redirect("/receipts/" + id);
  return downloadPdf(<ReceiptPdf receipt={data} />, "Приход " + data.number);
}

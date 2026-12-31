import { redirect } from "next/navigation";
import { downloadPdf, LabelsPdf } from "../../../../../features/pdf";
import { getProduct } from "../../../../../features/products";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await getProduct(id);

  if (!data) redirect("/products/" + id);
  return downloadPdf(<LabelsPdf products={Array(24).fill(data)} />, "QR " + data.name);
}

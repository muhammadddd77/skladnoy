import { redirect } from "next/navigation";
import { скачатьПдф, LabelsPdf } from "../../../../../features/pdf";
import { взятьТовар } from "../../../../../features/products";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await взятьТовар(id);

  if (!data) redirect("/products/" + id);
  return скачатьПдф(<LabelsPdf products={Array(24).fill(data)} />, "QR " + data.name);
}

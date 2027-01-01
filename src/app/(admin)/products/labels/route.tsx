import { redirect } from "next/navigation";
import { скачатьПдф, LabelsPdf } from "../../../../features/pdf";
import { взятьВсеТовары } from "../../../../features/products";

export async function GET() {
  const { data } = await взятьВсеТовары();

  if (!data) redirect("/products");
  return скачатьПдф(<LabelsPdf products={data} />, "QR всех товаров");
}

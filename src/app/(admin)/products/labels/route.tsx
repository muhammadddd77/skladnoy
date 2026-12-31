import { redirect } from "next/navigation";
import { downloadPdf, LabelsPdf } from "../../../../features/pdf";
import { getAllProducts } from "../../../../features/products";

export async function GET() {
  const { data } = await getAllProducts();

  if (!data) redirect("/products");
  return downloadPdf(<LabelsPdf products={data} />, "QR всех товаров");
}

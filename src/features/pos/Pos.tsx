import { Suspense } from "react";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { взятьФото } from "../products";
import { взятьТоварыКассы } from "./actions";
import type { ShopProduct } from "./countCart";
import SaleScreen from "./SaleScreen";

async function ShopProducts() {
  const { data, error } = await взятьТоварыКассы();

  if (!data) return <div className="panel"><ErrorBox text={error} /></div>;
  if (data.length === 0) return <p className="panel text-gray">В магазине пока нет товаров. Они появятся, когда владелец отправит их со склада.</p>;

  const products: ShopProduct[] = [];

  for (const product of data) {
    const photo = await взятьФото(product.id);
    products.push({ ...product, photo });
  }

  return <SaleScreen products={products} />;
}

export default function Pos() {
  return <Suspense fallback={<Loading />}><ShopProducts /></Suspense>;
}

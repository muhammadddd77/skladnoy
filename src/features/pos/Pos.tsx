import { Suspense } from "react";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getPhoto } from "../products";
import { getPosProducts } from "./actions";
import SaleScreen from "./SaleScreen";

async function ShopProducts() {
  const { data, error } = await getPosProducts();

  if (!data) return <div className="panel"><ErrorBox text={error} /></div>;
  if (data.length === 0) return <p className="panel text-gray">В магазине пока нет товаров. Они появятся, когда владелец отправит их со склада.</p>;

  const photos = await Promise.all(data.map((product) => getPhoto(product.id)));
  const products = data.map((product, index) => ({ ...product, photo: photos[index] }));

  return <SaleScreen products={products} />;
}

export default function Pos() {
  return <Suspense fallback={<Loading />}><ShopProducts /></Suspense>;
}

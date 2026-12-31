import { Suspense } from "react";
import { ArrowLeftIcon, PencilSimpleIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { showQty } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { getProduct } from "./actions";
import ProductBatches from "./ProductBatches";
import ProductButton from "./ProductButton";
import ProductMovements from "./ProductMovements";
import ProductPlaces from "./ProductPlaces";
import ProductPrices from "./ProductPrices";

const back = <Link href="/products" className="link back"><ArrowLeftIcon />Товары</Link>;

type Props = {
  id: string;
  pages: number;
};

async function ProductInfo({ id, pages }: Props) {
  const { data, error, code } = await getProduct(id);

  if (!data) return <>{back}<div className="panel"><ErrorBox text={error} code={code} /></div></>;

  const arrived = data.batches.reduce((sum, batch) => sum + batch.quantity, 0);

  return (
    <div className="flex flex-col gap-5">
      <Hall photo="pallet" quantity={data.warehouseQty}>
        {back}
        <div>
          <h1>{data.name}</h1>
          <p>{data.code}{data.color && ", " + data.color}</p>
        </div>
        <dl className="hall-facts">
          <div><dt>На складе</dt><dd>{showQty(data.warehouseQty)}</dd></div>
          <div><dt>Всего приехало</dt><dd>{showQty(arrived)}</dd></div>
        </dl>
        <div className="page-buttons"><ProductButton product={data}><PencilSimpleIcon />Изменить</ProductButton></div>
      </Hall>

      <div className="product-top">
        <ProductPlaces product={data} />
        <ProductPrices product={data} />
      </div>
      <ProductBatches batches={data.batches} />
      <ProductMovements id={id} pages={pages} />
    </div>
  );
}

export default function ProductPage({ id, pages }: Props) {
  return (
    <Suspense fallback={<Hall photo="pallet">{back}<Loading /></Hall>}><ProductInfo id={id} pages={pages} /></Suspense>
  );
}

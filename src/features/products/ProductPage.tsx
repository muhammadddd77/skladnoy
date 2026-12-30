import { Suspense } from "react";
import { ArrowLeftIcon, PencilSimpleIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getProduct } from "./actions";
import ProductBatches from "./ProductBatches";
import ProductButton from "./ProductButton";
import ProductMovements from "./ProductMovements";
import ProductName from "./ProductName";
import ProductPlaces from "./ProductPlaces";
import ProductPrices from "./ProductPrices";

type Props = {
  id: string;
  pages: number;
};

async function ProductInfo({ id, pages }: Props) {
  const { data, error, code } = await getProduct(id);

  if (!data) return <div className="panel"><ErrorBox text={error} code={code} /></div>;

  return (
    <div className="flex flex-col gap-5">
      <div className="product-title">
        <ProductName product={data}><h1 className="title">{data.name}</h1></ProductName>
        <ProductButton product={data}><PencilSimpleIcon />Изменить</ProductButton>
      </div>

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
    <>
      <Link href="/products" className="link back"><ArrowLeftIcon />Товары</Link>
      <Suspense fallback={<div className="panel"><Loading /></div>}><ProductInfo id={id} pages={pages} /></Suspense>
    </>
  );
}

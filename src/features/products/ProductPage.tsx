import { Suspense } from "react";
import { ArrowLeftIcon, PencilSimpleIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { показатьКоличество } from "../../shared/lib/format";
import { взятьСумму } from "../../shared/lib/getSum";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { взятьТовар } from "./actions";
import { взятьФото } from "./photo";
import ProductBatches from "./ProductBatches";
import ProductButton from "./ProductButton";
import ProductMovements from "./ProductMovements";
import ProductPlaces from "./ProductPlaces";
import ProductPrices from "./ProductPrices";
import ProductQr from "./ProductQr";

const back = <Link href="/products" className="link back"><ArrowLeftIcon />Товары</Link>;

type Props = {
  id: string;
  pages: number;
};

async function ProductInfo({ id, pages }: Props) {
  const { data, error, code } = await взятьТовар(id);

  if (!data) return <>{back}<div className="panel"><ErrorBox text={error} code={code} /></div></>;

  const photo = await взятьФото(id);
  const arrived = взятьСумму(data.batches.map((batch) => batch.quantity));

  return (
    <div className="flex flex-col gap-5">
      <Hall photo="pallet" quantity={data.warehouseQty}>
        {back}
        <div className="flex items-end gap-5">
          {photo && <Image src={photo} alt="" width={128} height={128} unoptimized className="product-photo" />}
          <div>
            <h1>{data.name}</h1>
            <p>{data.code}{data.color && ", " + data.color}</p>
          </div>
        </div>
        <dl className="hall-facts">
          <div><dt>На складе</dt><dd>{показатьКоличество(data.warehouseQty)}</dd></div>
          <div><dt>Всего приехало</dt><dd>{показатьКоличество(arrived)}</dd></div>
        </dl>
        <div className="page-buttons"><ProductButton product={data} photo={photo}><PencilSimpleIcon />Изменить</ProductButton></div>
      </Hall>

      <div className="product-top">
        <ProductPlaces product={data} />
        <ProductPrices product={data} />
      </div>
      <ProductQr product={data} />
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

import { Suspense } from "react";
import Link from "next/link";
import { showMoney } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import ProductMovements from "../products/ProductMovements";
import { getBatches } from "./actions";
import BatchFilters from "./BatchFilters";
import BatchTable from "./BatchTable";

type Props = {
  product: string;
  from: string;
  to: string;
  all: boolean;
  pages: number;
};

async function BatchFacts() {
  const { data } = await getBatches("", "", "");

  if (!data) return;

  const live = data.filter((batch) => batch.warehouseQty > 0);
  const total = live.reduce((sum, batch) => sum + batch.warehouseQty * batch.unitCost, 0);

  return (
    <dl className="hall-facts">
      <div><dt>Партий на складе</dt><dd>{live.length}</dd></div>
      <div><dt>Товара на сумму</dt><dd>{showMoney(total)}</dd></div>
    </dl>
  );
}

async function BatchList({ product, from, to, all }: Omit<Props, "pages">) {
  const { data, error } = await getBatches(product, from, to);

  if (!data) return <ErrorBox text={error} />;
  if (data.length === 0) return <p className="text-gray">Партий не нашли. Они появляются после прихода.</p>;

  const live = data.filter((batch) => batch.warehouseQty > 0);
  const finished = data.length - live.length;
  const params = new URLSearchParams({ product, from, to, all: "1" });

  return (
    <>
      {live.length === 0 && !all && <p className="text-gray">На складе из этих партий ничего не осталось.</p>}
      {(live.length > 0 || all) && <BatchTable batches={all ? data : live} />}
      {finished > 0 && !all && <Link href={"/batches?" + params} replace scroll={false} className="button-dark mx-auto mt-5 w-fit">Показать закончившиеся: {finished}</Link>}
    </>
  );
}

export default function Batches({ product, from, to, all, pages }: Props) {
  return (
    <>
      <section className="hall">
        <div className="hall-photo" aria-hidden="true"><div className="hall-stage bg-[url(../3d/batch.webp)]" /></div>
        <div className="hall-bottom">
          <div>
            <h1>Партии и движения</h1>
            <Suspense><BatchFacts /></Suspense>
          </div>
        </div>
      </section>

      <section className="panel mb-5">
        <Suspense fallback={<div className="mb-6 h-17" />}><BatchFilters product={product} from={from} to={to} /></Suspense>
        <Suspense key={product + from + to} fallback={<Loading />}><BatchList product={product} from={from} to={to} all={all} /></Suspense>
      </section>

      {product && <ProductMovements id={product} pages={pages} />}
      {!product && (
        <section className="panel">
          <div className="panel-top"><h2>История движения</h2></div>
          <p className="text-gray">Выберите товар наверху, и здесь будет видно, что с ним было: приход, магазины, продажи, возвраты.</p>
        </section>
      )}
    </>
  );
}

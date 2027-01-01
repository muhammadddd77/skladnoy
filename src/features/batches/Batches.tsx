import { Suspense } from "react";
import Link from "next/link";
import { показатьДеньги } from "../../shared/lib/format";
import { взятьСумму } from "../../shared/lib/getSum";
import ErrorBox from "../../shared/ui/ErrorBox";
import Hall from "../../shared/ui/Hall";
import Loading from "../../shared/ui/Loading";
import { ProductMovements } from "../products";
import { взятьПартии } from "./actions";
import BatchFilters from "./BatchFilters";
import BatchTable from "./BatchTable";

type ListProps = {
  product: string;
  from: string;
  to: string;
  all: boolean;
};

type Props = ListProps & { pages: number };

async function BatchFacts() {
  const { data } = await взятьПартии("", "", "");

  if (!data) return;

  const live = data.filter((batch) => batch.warehouseQty > 0);
  const total = взятьСумму(live.map((batch) => batch.warehouseQty * batch.unitCost));

  return (
    <dl className="hall-facts">
      <div><dt>Партий на складе</dt><dd>{live.length}</dd></div>
      <div><dt>Товара на сумму</dt><dd>{показатьДеньги(total)}</dd></div>
    </dl>
  );
}

async function BatchList({ product, from, to, all }: ListProps) {
  const { data, error } = await взятьПартии(product, from, to);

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
      <Hall photo="batch">
        <div className="hall-bottom">
          <div>
            <h1>Партии и движения</h1>
            <Suspense><BatchFacts /></Suspense>
          </div>
        </div>
      </Hall>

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

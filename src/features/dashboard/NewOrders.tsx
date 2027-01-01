import { Suspense } from "react";
import Link from "next/link";
import { показатьДатуИВремя, показатьДеньги } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { взятьЗаказы } from "../orders";

function взятьБуквы(name: string) {
  const words = name.split(" ").slice(0, 2);
  return words.map((word) => word[0]).join("");
}

async function OrderList() {
  const { data, error } = await взятьЗаказы("NEW");

  if (!data) return <ErrorBox text={error} />;
  if (data.length === 0) return <p className="text-gray">Новых заказов нет</p>;

  return data.slice(0, 5).map((order) => (
    <div key={order.id} className="row">
      <span className="avatar" aria-hidden="true">{взятьБуквы(order.wholesaler.name)}</span>
      <div className="row-name">
        <p>{order.wholesaler.name}</p>
        <p className="text-sm text-gray">{order.number} от {показатьДатуИВремя(order.createdAt)}</p>
      </div>
      <p className="text-gray">{order.itemsCount} поз.</p>
      <p className="row-money">{показатьДеньги(order.total)}</p>
      <Link href={"/orders/" + order.id} className="button-dark">Открыть</Link>
    </div>
  ));
}

export default function NewOrders() {
  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Новые заказы</h2>
        <Link href="/orders" className="link">Все заказы</Link>
      </div>

      <Suspense fallback={<Loading />}><OrderList /></Suspense>
    </section>
  );
}

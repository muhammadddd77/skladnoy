import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { getData } from "../../shared/api/getData";
import { queryKeys } from "../../shared/api/queryKeys";
import { showDateTime, showMoney } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getOrders } from "../orders";

function getLetters(name: string) {
  const letters = name.split(" ").map((word) => word[0]);
  return letters.slice(0, 2).join("");
}

export default function NewOrders() {
  const { data, error, isPending, refetch } = useQuery({ queryKey: [queryKeys.orders, "NEW"], queryFn: () => getData(getOrders("NEW")) });

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>Новые заказы</h2>
        <Link href="/orders" className="link">Все заказы</Link>
      </div>

      {isPending && <Loading />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {data?.length === 0 && <p className="text-gray">Новых заказов нет</p>}

      {data?.slice(0, 5).map((order) => (
        <div key={order.id} className="row">
          <span className="avatar" aria-hidden="true">{getLetters(order.wholesaler.name)}</span>
          <div className="row-name">
            <p>{order.wholesaler.name}</p>
            <p className="text-sm text-gray">{order.number} от {showDateTime(order.createdAt)}</p>
          </div>
          <p className="text-gray">{order.itemsCount} поз.</p>
          <p className="row-money">{showMoney(order.total)}</p>
          <Link href={"/orders/" + order.id} className="button-dark">Открыть</Link>
        </div>
      ))}
    </section>
  );
}

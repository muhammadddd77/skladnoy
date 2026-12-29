import { useInfiniteQuery } from "@tanstack/react-query";
import { getData } from "../../shared/api/getData";
import { queryKeys } from "../../shared/api/queryKeys";
import type { Movement } from "../../shared/api/types";
import { showDateTime, showQty } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getMovements } from "./actions";

function isPlus(item: Movement) {
  return item.type === "RECEIPT" || item.type === "RETURN";
}

function getText(item: Movement) {
  if (item.type === "RECEIPT") return "Приход, партия " + item.batchNumber;
  if (item.type === "TRANSFER") return "Передача → " + item.to;
  if (item.type === "ORDER") return "Заказ оптовика";
  if (item.type === "SALE") return "Продажа, " + item.from;
  return "Возврат, " + item.to;
}

function showChange(item: Movement) {
  if (isPlus(item)) return "+" + showQty(item.quantity);
  return "−" + showQty(item.quantity);
}

export default function ProductMovements({ id }: { id: string }) {
  const { data, error, isPending, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: [queryKeys.movements, id],
    queryFn: ({ pageParam }) => getData(getMovements(id, pageParam)),
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.nextCursor,
  });

  const movements = data?.pages.flatMap((page) => page.items) || [];

  return (
    <section className="panel">
      <div className="panel-top">
        <h2>История движения</h2>
      </div>

      {isPending && <Loading />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {data && movements.length === 0 && <p className="text-gray">Движений пока нет</p>}

      {movements.length > 0 && (
        <table className="list">
          <thead>
            <tr>
              <th>Дата</th>
              <th className="left">Что было</th>
              <th>Количество</th>
            </tr>
          </thead>
          <tbody>
            {movements.map((item) => (
              <tr key={item.id}>
                <td className="text-gray">{showDateTime(item.createdAt)}</td>
                <td className="left">{getText(item)}</td>
                <td className={isPlus(item) ? "text-plus" : ""}>{showChange(item)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {hasNextPage && <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className="button-dark mx-auto mt-5">{isFetchingNextPage ? "Загружаем..." : "Загрузить ещё"}</button>}
    </section>
  );
}

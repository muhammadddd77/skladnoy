import { Suspense } from "react";
import type { Movement } from "../../shared/api/types";
import { showDateTime, showQty } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import MoreButton from "../../shared/ui/MoreButton";
import { getMovements } from "./actions";

type Props = {
  id: string;
  pages: number;
};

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

async function MovementList({ id, pages }: Props) {
  const { data, error } = await getMovements(id, pages);

  if (!data) return <ErrorBox text={error} />;
  if (data.items.length === 0) return <p className="text-gray">Движений пока нет</p>;

  return (
    <>
      <table className="list">
        <thead>
          <tr>
            <th>Дата</th>
            <th className="left">Что было</th>
            <th>Количество</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((item) => (
            <tr key={item.id}>
              <td className="text-gray">{showDateTime(item.createdAt)}</td>
              <td className="left">{getText(item)}</td>
              <td className={isPlus(item) ? "text-plus" : ""}>{showChange(item)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.nextCursor && <MoreButton pages={pages} />}
    </>
  );
}

export default function ProductMovements({ id, pages }: Props) {
  return (
    <section className="panel">
      <div className="panel-top">
        <h2>История движения</h2>
      </div>

      <Suspense fallback={<Loading />}><MovementList id={id} pages={pages} /></Suspense>
    </section>
  );
}

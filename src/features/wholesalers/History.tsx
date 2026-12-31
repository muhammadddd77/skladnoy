import Link from "next/link";
import { showDate, showMoney } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import MoreButton from "../../shared/ui/MoreButton";
import { getPayments, getWholesalerShipments } from "./actions";
import { getHistory } from "./getHistory";

type Props = {
  id: string;
  debt: number;
  pages: number;
};

export default async function History({ id, debt, pages }: Props) {
  const { data: shipments, error } = await getWholesalerShipments(id);
  const { data: payments, error: paymentsError } = await getPayments(id);

  if (!shipments || !payments) return <ErrorBox text={error || paymentsError} />;

  const rows = getHistory(shipments, payments, debt);

  if (rows.length === 0) return <p className="text-gray">Пока пусто. Здесь появятся накладные и оплаты.</p>;

  return (
    <>
      <table className="list">
        <thead>
          <tr>
            <th>Документ</th>
            <th className="words">Дата</th>
            <th>Сумма</th>
            <th>Долг после</th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, pages * 20).map((row) => (
            <tr key={row.id}>
              <td className="left max-md:!col-span-1">{row.number ? <Link href={"/shipments/" + row.id} className="product-link">Накладная {row.number}</Link> : <span className="text-plus">Оплата</span>}</td>
              <td className="words max-md:order-2 max-md:text-sm max-md:text-gray">{showDate(row.date)}</td>
              <td className={"max-md:order-1 max-md:!text-right " + (row.number ? "" : "text-plus")}>{row.number ? "+" : "−"}{showMoney(Math.abs(row.sum))}</td>
              <td className="font-medium max-md:order-3 max-md:!text-right max-md:text-sm"><span className="font-normal text-gray md:hidden">Долг </span>{showMoney(Math.abs(row.debt))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > pages * 20 && <MoreButton pages={pages} />}
    </>
  );
}

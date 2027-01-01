import { взятьИсторию } from "../../shared/lib/getHistory";
import ErrorBox from "../../shared/ui/ErrorBox";
import MoreButton from "../../shared/ui/MoreButton";
import { взятьОплаты, взятьНакладныеОптовика } from "./actions";
import HistoryRow from "./HistoryRow";

type Props = {
  id: string;
  name: string;
  debt: number;
  pages: number;
};

export default async function History({ id, name, debt, pages }: Props) {
  const { data: shipments, error } = await взятьНакладныеОптовика(id);
  const { data: payments, error: paymentsError } = await взятьОплаты(id);

  if (!shipments || !payments) return <ErrorBox text={error || paymentsError} />;

  const rows = взятьИсторию(shipments, payments, debt);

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
            <th><span className="sr-only">Действия</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, pages * 20).map((row) => <HistoryRow key={row.id} row={row} wholesalerId={id} name={name} />)}
        </tbody>
      </table>
      {rows.length > pages * 20 && <MoreButton pages={pages} />}
    </>
  );
}

import { Suspense } from "react";
import { PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { showDate, showMoney } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getReceipts } from "./actions";

async function ReceiptTable() {
  const { data, error } = await getReceipts();

  if (!data) return <ErrorBox text={error} />;
  if (data.length === 0) return <p className="text-gray">Приходов пока нет. Запишите первый, когда приедет товар.</p>;

  return (
    <table className="list">
      <thead>
        <tr>
          <th>Приход</th>
          <th className="words">Дата</th>
          <th>Товаров</th>
          <th>Закупка</th>
          <th>Расходы</th>
          <th>Себестоимость</th>
        </tr>
      </thead>
      <tbody>
        {data.map((receipt) => (
          <tr key={receipt.id}>
            <td><Link href={"/receipts/" + receipt.id} className="product-link">{receipt.number}</Link></td>
            <td data-label="Дата" className="words">{showDate(receipt.date)}</td>
            <td data-label="Товаров">{receipt.itemsCount}</td>
            <td data-label="Закупка">{showMoney(receipt.purchaseTotal)}</td>
            <td data-label="Расходы">{showMoney(receipt.expenseTotal)}</td>
            <td data-label="Себестоимость" className="font-medium">{showMoney(receipt.total)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Receipts() {
  return (
    <>
      <div className="page-top">
        <h1 className="title">Приходы</h1>
        <Link href="/receipts/new" className="button"><PlusIcon />Приход</Link>
      </div>

      <section className="panel">
        <Suspense fallback={<Loading />}><ReceiptTable /></Suspense>
      </section>
    </>
  );
}

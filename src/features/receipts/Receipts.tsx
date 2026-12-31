import { Suspense } from "react";
import { PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { getCurrentMonth, showDate, showMoney, showPercent } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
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
            <td className="left max-md:!col-span-1"><Link href={"/receipts/" + receipt.id} className="product-link">{receipt.number}</Link></td>
            <td className="words max-md:order-2 max-md:text-sm max-md:text-gray">{showDate(receipt.date)}</td>
            <td className="max-md:hidden">{receipt.itemsCount}</td>
            <td className="max-md:hidden">{showMoney(receipt.purchaseTotal)}</td>
            <td className="max-md:order-3 max-md:!text-right max-md:text-sm max-md:text-gray">
              <span className="md:hidden">Расходы </span>
              {showMoney(receipt.expenseTotal)}
              {receipt.expenseTotal / receipt.purchaseTotal > 0.001 && <span className="road max-md:!hidden">+{showPercent(receipt.expenseTotal / receipt.purchaseTotal)} к цене</span>}
            </td>
            <td className="font-medium max-md:order-1 max-md:!text-right">{showMoney(receipt.total)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

async function ReceiptFacts() {
  const { data } = await getReceipts();

  if (!data) return;

  const now = data.filter((receipt) => receipt.date.startsWith(getCurrentMonth()));
  const total = now.reduce((sum, receipt) => sum + receipt.total, 0);

  return (
    <dl className="hall-facts">
      <div><dt>Приходов в этом месяце</dt><dd>{now.length}</dd></div>
      <div><dt>Товара на сумму</dt><dd>{showMoney(total)}</dd></div>
    </dl>
  );
}

export default function Receipts() {
  return (
    <>
      <Hall photo="dock">
        <div className="hall-bottom">
          <div>
            <h1>Приходы</h1>
            <Suspense><ReceiptFacts /></Suspense>
          </div>
          <Link href="/receipts/new" className="button"><PlusIcon />Приход</Link>
        </div>
      </Hall>

      <section className="panel">
        <Suspense fallback={<Loading />}><ReceiptTable /></Suspense>
      </section>
    </>
  );
}

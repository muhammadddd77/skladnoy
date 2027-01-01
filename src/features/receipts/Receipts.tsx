import { Suspense } from "react";
import { PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { взятьЭтотМесяц, показатьДату, показатьДеньги, показатьПроцент } from "../../shared/lib/format";
import { взятьСумму } from "../../shared/lib/getSum";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { взятьПриходы } from "./actions";

async function ReceiptTable() {
  const { data, error } = await взятьПриходы();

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
            <td className="left"><Link href={"/receipts/" + receipt.id} className="product-link">{receipt.number}</Link></td>
            <td className="words phone-2 phone-small">{показатьДату(receipt.date)}</td>
            <td className="phone-hide">{receipt.itemsCount}</td>
            <td className="phone-hide">{показатьДеньги(receipt.purchaseTotal)}</td>
            <td className="phone-3 phone-small">
              <span className="phone-only">Расходы </span>
              {показатьДеньги(receipt.expenseTotal)}
              {receipt.expenseTotal / receipt.purchaseTotal > 0.001 && <span className="road">+{показатьПроцент(receipt.expenseTotal / receipt.purchaseTotal)} к цене</span>}
            </td>
            <td className="font-medium phone-1">{показатьДеньги(receipt.total)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

async function ReceiptFacts() {
  const { data } = await взятьПриходы();

  if (!data) return;

  const now = data.filter((receipt) => receipt.date.startsWith(взятьЭтотМесяц()));
  const total = взятьСумму(now.map((receipt) => receipt.total));

  return (
    <dl className="hall-facts">
      <div><dt>Приходов в этом месяце</dt><dd>{now.length}</dd></div>
      <div><dt>Товара на сумму</dt><dd>{показатьДеньги(total)}</dd></div>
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

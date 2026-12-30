import { Suspense } from "react";
import { ArrowLeftIcon, DownloadSimpleIcon, PlusIcon, TruckIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { showDate, showMoney, showQty } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Glass from "../../shared/ui/Glass";
import Loading from "../../shared/ui/Loading";
import { getReceipt } from "./actions";
import { countBatches } from "./countReceipt";
import ReceiptBatches from "./ReceiptBatches";

async function ReceiptInfo({ id }: { id: string }) {
  const { data, error, code } = await getReceipt(id);

  if (!data) return <div className="panel"><ErrorBox text={error} code={code} /></div>;

  return (
    <>
      <section className="arrived">
        <Glass>
          <h1>Приход {data.number} зафиксирован, {showDate(data.date)}</h1>
          <p className="arrived-qty">+{showQty(countBatches(data.batches))}</p>
          <p>теперь на складе</p>
        </Glass>
        <div className="page-buttons">
          <a href={"/receipts/" + id + "/pdf"} className="button-dark"><DownloadSimpleIcon />Скачать</a>
          <Link href="/receipts/new" className="button-dark"><PlusIcon />Новый приход</Link>
          <Link href="/transfer" className="button"><TruckIcon />Выход со склада</Link>
        </div>
      </section>

      <div className="work">
        <ReceiptBatches batches={data.batches} />

        <aside className="panel total">
          <h2>Себестоимость</h2>
          <p className="total-money">{showMoney(data.total)}</p>
          <dl className="facts">
            <div><dt>Закупка</dt><dd>{showMoney(data.purchaseTotal)}</dd></div>
            {data.expenses.map((item, index) => <div key={index}><dt>{item.name}</dt><dd>{showMoney(item.amount)}</dd></div>)}
          </dl>
        </aside>
      </div>
    </>
  );
}

export default function ReceiptPage({ id }: { id: string }) {
  return (
    <>
      <Link href="/receipts" className="link back"><ArrowLeftIcon />Приходы</Link>
      <Suspense fallback={<div className="panel"><Loading /></div>}><ReceiptInfo id={id} /></Suspense>
    </>
  );
}

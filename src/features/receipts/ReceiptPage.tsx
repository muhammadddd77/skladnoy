import { Suspense } from "react";
import { ArrowLeftIcon, DownloadSimpleIcon, PlusIcon, TruckIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { показатьДату, показатьДеньги, показатьКоличество } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { взятьПриход } from "./actions";
import { посчитатьПартии } from "./countReceipt";
import ReceiptBatches from "./ReceiptBatches";

const back = <Link href="/receipts" className="link back"><ArrowLeftIcon />Приходы</Link>;

async function ReceiptInfo({ id }: { id: string }) {
  const { data, error, code } = await взятьПриход(id);

  if (!data) return <>{back}<div className="panel"><ErrorBox text={error} code={code} /></div></>;

  const quantity = посчитатьПартии(data.batches);

  return (
    <>
      <Hall photo="pallet" quantity={quantity}>
        {back}
        <div>
          <h1>+{показатьКоличество(quantity)} на складе</h1>
          <p>Приход {data.number} зафиксирован, {показатьДату(data.date)}</p>
        </div>
        <div className="page-buttons">
          <a href={"/receipts/" + id + "/pdf"} className="button-dark"><DownloadSimpleIcon />Скачать</a>
          <Link href="/receipts/new" className="button-dark"><PlusIcon />Новый приход</Link>
          <Link href="/transfer" className="button"><TruckIcon />Выход со склада</Link>
        </div>
      </Hall>

      <div className="work">
        <ReceiptBatches batches={data.batches} />

        <aside className="panel total">
          <h2>Себестоимость</h2>
          <p className="total-money">{показатьДеньги(data.total)}</p>
          <dl className="facts">
            <div><dt>Закупка</dt><dd>{показатьДеньги(data.purchaseTotal)}</dd></div>
            {data.expenses.map((item, index) => <div key={index}><dt>{item.name}</dt><dd>{показатьДеньги(item.amount)}</dd></div>)}
          </dl>
        </aside>
      </div>
    </>
  );
}

export default function ReceiptPage({ id }: { id: string }) {
  return (
    <Suspense fallback={<Hall photo="pallet">{back}<Loading /></Hall>}><ReceiptInfo id={id} /></Suspense>
  );
}

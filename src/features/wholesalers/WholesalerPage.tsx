import { Suspense } from "react";
import { ArrowLeftIcon, LinkIcon, PencilSimpleIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { показатьДеньги } from "../../shared/lib/format";
import { показатьТелефон } from "../../shared/lib/phone";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { MailButton, MessageButtons } from "../mail";
import { взятьОптовика } from "./actions";
import { взятьСообщениеОДолге } from "./getMailText";
import History from "./History";
import PaymentForm from "./PaymentForm";
import WholesalerButton from "./WholesalerButton";

const back = <Link href="/wholesalers" className="link back"><ArrowLeftIcon />Оптовики</Link>;

type Props = {
  id: string;
  pages: number;
};

async function WholesalerInfo({ id, pages }: Props) {
  const { data, error, code } = await взятьОптовика(id);

  if (!data) return <>{back}<div className="panel"><ErrorBox text={error} code={code} /></div></>;

  return (
    <>
      <Hall photo="high">
        {back}
        <div className="hall-bottom">
          <div>
            <h1>{data.name}</h1>
            <p>{[data.shopName, data.city, data.address].filter(Boolean).join(", ")}</p>
            <p><a href={"tel:" + data.phone}>{показатьТелефон(data.phone)}</a></p>
            <div className="page-buttons mt-4"><MessageButtons phone={data.phone} text={"Здравствуйте, " + data.name + "!"} /></div>
          </div>
          <div className="page-buttons">
            <Link href={"/links?new=1&wholesaler=" + id} className="button-dark"><LinkIcon />Ссылка на заказ</Link>
            <MailButton subject="Сообщение со склада" text={"Здравствуйте, " + data.name + "!"} className="button-dark" />
            <WholesalerButton wholesaler={data} className="button-dark"><PencilSimpleIcon />Изменить</WholesalerButton>
          </div>
        </div>
      </Hall>

      <div className="work">
        <section className="panel">
          <div className="panel-top"><h2>Накладные и оплаты</h2></div>
          <Suspense fallback={<Loading />}><History id={id} name={data.name} debt={data.debt} pages={pages} /></Suspense>
        </section>

        <aside className="panel total total-first">
          {data.debt > 0 && <h2>Должен</h2>}
          <p className="total-money">{data.debt > 0 ? показатьДеньги(data.debt) : "Долга нет"}</p>

          {data.shippedTotal > 0 && (
            <dl className="facts">
              <div><dt>Отгружено</dt><dd>{показатьДеньги(data.shippedTotal)}</dd></div>
              <div><dt>Оплачено</dt><dd>{показатьДеньги(data.paidTotal)}</dd></div>
              <div><dt>Заказов</dt><dd>{data.ordersCount}</dd></div>
            </dl>
          )}
          <PaymentForm wholesaler={data} />

          {data.debt > 0 && (
            <>
              <h2 className="mt-6">Напомнить о долге</h2>
              <MessageButtons phone={data.phone} text={взятьСообщениеОДолге(data.name, data.debt)} />
            </>
          )}
        </aside>
      </div>
    </>
  );
}

export default function WholesalerPage({ id, pages }: Props) {
  return (
    <Suspense fallback={<Hall photo="high">{back}<Loading /></Hall>}><WholesalerInfo id={id} pages={pages} /></Suspense>
  );
}

import { Suspense } from "react";
import { ArrowLeftIcon, FileTextIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { showDateTime, showMoney } from "../../shared/lib/format";
import { showPhone } from "../../shared/lib/phone";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { MailButton, MessageButtons } from "../mail";
import { getOrder } from "./actions";
import { getOrderText } from "./getOrderText";
import OrderActions from "./OrderActions";
import OrderBadge from "./OrderBadge";
import OrderItems from "./OrderItems";
import OrderSteps from "./OrderSteps";

const back = <Link href="/orders" className="link back"><ArrowLeftIcon />Заказы</Link>;

const hints = {
  NEW: "После отправки товар уйдёт со склада, появятся накладная и долг.",
  SHIPPED: "Завершите заказ, когда оптовик получит товар.",
  COMPLETED: "",
  CANCELLED: "Склад и долг не изменились. Сообщите оптовику об отмене.",
};

async function OrderInfo({ id }: { id: string }) {
  const { data, error, code } = await getOrder(id);

  if (!data) return <>{back}<div className="panel"><ErrorBox text={error} code={code} /></div></>;

  return (
    <>
      <Hall photo="orders">
        {back}
        <div className="mt-auto">
          <h1>Заказ {data.number}</h1>
          <p>{showDateTime(data.createdAt)}</p>
        </div>
        {data.status !== "CANCELLED" && <OrderSteps status={data.status} />}
      </Hall>

      <div className="work">
        <div className="work-main">
          <section className="panel">
            <div className="panel-top">
              <h2>{data.contactName}</h2>
              <Link href={"/wholesalers/" + data.wholesaler.id} className="link">Карточка оптовика</Link>
            </div>
            <a href={"tel:" + data.contactPhone} className="text-gray hover:text-sand">{showPhone(data.contactPhone)}</a>

            <OrderItems order={data} />
          </section>
        </div>

        <aside className="panel total">
          <div className="panel-top"><h2>Сумма заказа</h2>{data.status === "CANCELLED" && <OrderBadge status="CANCELLED" />}</div>
          <p className="total-money">{showMoney(data.total)}</p>
          <p className="mt-2 mb-4 text-sm text-gray">{hints[data.status]}</p>

          <OrderActions order={data} />
          <MessageButtons phone={data.contactPhone} text={getOrderText(data)} />
          {data.status === "CANCELLED" && <MailButton subject={"Заказ " + data.number + " отменён"} text={getOrderText(data)} className="button-dark" />}
          {data.shipment && <Link href={"/shipments/" + data.shipment.id} className="button-dark"><FileTextIcon />Накладная {data.shipment.number}</Link>}
        </aside>
      </div>
    </>
  );
}

export default function OrderPage({ id }: { id: string }) {
  return (
    <Suspense fallback={<Hall photo="orders">{back}<Loading /></Hall>}><OrderInfo id={id} /></Suspense>
  );
}

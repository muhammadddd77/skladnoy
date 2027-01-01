import { Suspense } from "react";
import { ArrowLeftIcon, FileTextIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { OrderDetails } from "../../shared/api/types";
import { показатьДатуИВремя, показатьДеньги } from "../../shared/lib/format";
import { показатьТелефон } from "../../shared/lib/phone";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import { MailButton, MessageButtons } from "../mail";
import { взятьЗаказ } from "./actions";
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

function взятьТекстЗаказа(order: OrderDetails) {
  const start = "Здравствуйте, " + order.contactName + "! Ваш заказ " + order.number + " на " + показатьДеньги(order.total);

  if (order.status === "NEW") return start + " принят. Мы напишем, когда отправим товар.";
  if (order.status === "SHIPPED") return start + " отправлен, товар в пути. Сумма записана в долг.";
  if (order.status === "COMPLETED") return start + " завершён. Спасибо за покупку!";
  return start + " отменён. Чтобы заказать снова, отправьте новый заказ по ссылке или свяжитесь с нами.";
}

async function OrderInfo({ id }: { id: string }) {
  const { data, error, code } = await взятьЗаказ(id);

  if (!data) return <>{back}<div className="panel"><ErrorBox text={error} code={code} /></div></>;

  return (
    <>
      <Hall photo="orders">
        {back}
        <div className="mt-auto">
          <h1>Заказ {data.number}</h1>
          <p>{показатьДатуИВремя(data.createdAt)}</p>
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
            <a href={"tel:" + data.contactPhone} className="text-gray hover:text-sand">{показатьТелефон(data.contactPhone)}</a>

            <OrderItems order={data} />
          </section>
        </div>

        <aside className="panel total">
          <div className="panel-top"><h2>Сумма заказа</h2>{data.status === "CANCELLED" && <OrderBadge status="CANCELLED" />}</div>
          <p className="total-money">{показатьДеньги(data.total)}</p>
          <p className="mt-2 mb-4 text-sm text-gray">{hints[data.status]}</p>

          <OrderActions order={data} />
          <MessageButtons phone={data.contactPhone} text={взятьТекстЗаказа(data)} />
          {data.status === "CANCELLED" && <MailButton subject={"Заказ " + data.number + " отменён"} text={взятьТекстЗаказа(data)} className="button-dark" />}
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

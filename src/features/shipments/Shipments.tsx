import { Suspense } from "react";
import Link from "next/link";
import { взятьСегодня, показатьДату, показатьДеньги } from "../../shared/lib/format";
import { взятьСумму } from "../../shared/lib/getSum";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import MoreButton from "../../shared/ui/MoreButton";
import Search from "../../shared/ui/Search";
import { взятьНакладные } from "./actions";
import ShipmentTable from "./ShipmentTable";

type Props = {
  type: string;
  search: string;
  pages: number;
};

const tabs = [
  { type: "", href: "/shipments", text: "Все" },
  { type: "ORDER", href: "/shipments?type=ORDER", text: "Оптовикам" },
  { type: "TRANSFER", href: "/shipments?type=TRANSFER", text: "В магазины" },
];

async function ShipmentList({ type, search, pages }: Props) {
  const { data, error } = await взятьНакладные(type);

  if (!data) return <ErrorBox text={error} />;

  const text = search.toLowerCase();
  const found = data.filter((shipment) => (shipment.number + " " + shipment.recipient.name).toLowerCase().includes(text));
  const shipments = found.slice(0, pages * 20);

  if (found.length === 0 && search) return <p className="text-gray">Ничего не нашли. Проверьте номер или имя.</p>;
  if (found.length === 0) return <p className="text-gray">Накладных пока нет. Они появятся, когда товар уедет со склада.</p>;

  return (
    <>
      <ShipmentTable shipments={shipments} />
      {found.length > shipments.length && <MoreButton pages={pages} />}
    </>
  );
}

async function ShipmentFacts() {
  const { data } = await взятьНакладные("");

  if (!data) return;

  const month = показатьДату(взятьСегодня()).slice(3);
  const now = data.filter((shipment) => показатьДату(shipment.createdAt).endsWith(month));
  const total = взятьСумму(now.map((shipment) => shipment.total));

  return (
    <dl className="hall-facts">
      <div><dt>Уехало в этом месяце</dt><dd>{now.length}</dd></div>
      <div><dt>Товара на сумму</dt><dd>{показатьДеньги(total)}</dd></div>
    </dl>
  );
}

export default function Shipments({ type, search, pages }: Props) {
  return (
    <>
      <Hall photo="road">
        <div className="hall-bottom">
          <div>
            <h1>Накладные</h1>
            <Suspense><ShipmentFacts /></Suspense>
          </div>
        </div>
      </Hall>

      <section className="panel">
        <div className="tabs-row">
          <div className="tabs">
            {tabs.map((tab) => <Link key={tab.type} href={tab.href} aria-current={tab.type === type && "page"} className="tab">{tab.text}</Link>)}
          </div>
          <Search label="Номер или получатель" />
        </div>
        <Suspense key={type + search} fallback={<Loading />}><ShipmentList type={type} search={search} pages={pages} /></Suspense>
      </section>
    </>
  );
}

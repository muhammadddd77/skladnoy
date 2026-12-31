import { Suspense } from "react";
import Link from "next/link";
import { getToday, showDate, showMoney } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import MoreButton from "../../shared/ui/MoreButton";
import Search from "../../shared/ui/Search";
import { getShipments } from "./actions";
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
  const { data, error } = await getShipments(type);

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
  const { data } = await getShipments("");

  if (!data) return;

  const month = showDate(getToday()).slice(3);
  const now = data.filter((shipment) => showDate(shipment.createdAt).endsWith(month));
  const total = now.reduce((sum, shipment) => sum + shipment.total, 0);

  return (
    <dl className="hall-facts">
      <div><dt>Уехало в этом месяце</dt><dd>{now.length}</dd></div>
      <div><dt>Товара на сумму</dt><dd>{showMoney(total)}</dd></div>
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
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 [&_.search]:!m-0 [&_.search]:w-full md:[&_.search]:w-72">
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

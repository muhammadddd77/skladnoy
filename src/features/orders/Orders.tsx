import { Suspense } from "react";
import { LinkIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { OrderStatus } from "../../shared/api/types";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import MoreButton from "../../shared/ui/MoreButton";
import Search from "../../shared/ui/Search";
import { getOrders } from "./actions";
import OrderTable from "./OrderTable";

type Props = {
  status: string;
  search: string;
  pages: number;
};

type Tab = { status?: OrderStatus; href: string; text: string; empty: string };

const tabs: Tab[] = [
  { href: "/orders", text: "Все", empty: "Заказов пока нет. Отправьте оптовику ссылку, и он закажет сам." },
  { status: "NEW", href: "/orders?status=NEW", text: "Новые", empty: "Новых заказов нет, все разобраны." },
  { status: "SHIPPED", href: "/orders?status=SHIPPED", text: "Отправленные", empty: "Сейчас ничего не в пути." },
  { status: "COMPLETED", href: "/orders?status=COMPLETED", text: "Завершённые", empty: "Завершённых заказов пока нет." },
  { status: "CANCELLED", href: "/orders?status=CANCELLED", text: "Отменённые", empty: "Отменённых заказов нет." },
];

async function OrderList({ tab, search, pages }: { tab: Tab; search: string; pages: number }) {
  const { data, error } = await getOrders(tab.status);

  if (!data) return <ErrorBox text={error} />;

  const text = search.toLowerCase();
  const found = data.filter((order) => (order.number + " " + order.wholesaler.name).toLowerCase().includes(text));
  const orders = found.slice(0, pages * 20);

  if (found.length === 0) return <p className="text-gray">{search ? "Ничего не нашли. Проверьте номер или имя." : tab.empty}</p>;

  return (
    <>
      <OrderTable orders={orders} />
      {found.length > orders.length && <MoreButton pages={pages} />}
    </>
  );
}

async function OrderFacts() {
  const { data: news } = await getOrders("NEW");
  const { data: shipped } = await getOrders("SHIPPED");

  if (!news || !shipped) return;

  return (
    <dl className="hall-facts">
      <div><dt>Ждут отправки</dt><dd>{news.length}</dd></div>
      <div><dt>В пути</dt><dd>{shipped.length}</dd></div>
    </dl>
  );
}

export default function Orders({ status, search, pages }: Props) {
  const tab = tabs.find((item) => item.status === status) || tabs[0];

  return (
    <>
      <Hall photo="orders">
        <div className="hall-bottom">
          <div>
            <h1>Заказы оптовиков</h1>
            <Suspense><OrderFacts /></Suspense>
          </div>
          <Link href="/links" className="button-dark"><LinkIcon />Ссылки на заказ</Link>
        </div>
      </Hall>

      <section className="panel">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 [&_.search]:!m-0 [&_.search]:w-full md:[&_.search]:w-72">
          <div className="tabs max-w-full overflow-x-auto [scrollbar-width:none]">
            {tabs.map((item) => <Link key={item.href} href={item.href} aria-current={item === tab && "page"} className="tab shrink-0">{item.text}</Link>)}
          </div>
          <Search label="Номер или оптовик" />
        </div>
        <Suspense key={tab.href + search} fallback={<Loading />}><OrderList tab={tab} search={search} pages={pages} /></Suspense>
      </section>
    </>
  );
}

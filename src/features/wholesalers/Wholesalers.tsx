import { Suspense } from "react";
import { LinkIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { показатьДеньги } from "../../shared/lib/format";
import { взятьСумму } from "../../shared/lib/getSum";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import Hall from "../../shared/ui/Hall";
import Search from "../../shared/ui/Search";
import { взятьОптовиков } from "./actions";
import WholesalerButton from "./WholesalerButton";
import WholesalerTable from "./WholesalerTable";

async function WholesalerFacts() {
  const { data } = await взятьОптовиков();

  if (!data) return;

  const debt = взятьСумму(data.map((item) => item.debt));

  return (
    <dl className="hall-facts">
      <div><dt>Нам должны</dt><dd>{показатьДеньги(debt)}</dd></div>
      <div><dt>С долгом</dt><dd>{data.filter((item) => item.debt > 0).length} из {data.length}</dd></div>
    </dl>
  );
}

async function WholesalerList({ search }: { search: string }) {
  const { data, error } = await взятьОптовиков(search);

  if (!data) return <div className="panel"><ErrorBox text={error} /></div>;
  if (data.length === 0 && search) return <p className="panel text-gray">Никого не нашли. Проверьте имя или телефон.</p>;
  if (data.length === 0) return <p className="panel text-gray">Оптовиков пока нет. Добавьте первого.</p>;

  const wholesalers = data.sort((a, b) => b.debt - a.debt);

  return <section className="panel"><WholesalerTable wholesalers={wholesalers} /></section>;
}

export default function Wholesalers({ search }: { search: string }) {
  return (
    <>
      <Hall photo="high">
        <div className="hall-bottom">
          <div>
            <h1>Оптовики и долги</h1>
            <Suspense><WholesalerFacts /></Suspense>
          </div>
          <div className="page-buttons">
            <Link href="/links" className="button-dark"><LinkIcon />Ссылки на заказ</Link>
            <WholesalerButton className="button"><PlusIcon />Оптовик</WholesalerButton>
          </div>
        </div>
      </Hall>

      <Search label="Имя, телефон или магазин" />
      <Suspense fallback={<div className="panel"><Loading /></div>}><WholesalerList search={search} /></Suspense>
    </>
  );
}

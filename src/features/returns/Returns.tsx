import { Suspense } from "react";
import { showMoney } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getReturns } from "./actions";
import NewReturns from "./NewReturns";
import ReturnTable from "./ReturnTable";

async function ReturnFacts() {
  const { data } = await getReturns();

  if (!data) return;

  const waiting = data.filter((item) => item.status === "PENDING");
  const approved = data.filter((item) => item.status === "APPROVED");
  const total = approved.reduce((sum, item) => sum + item.sum, 0);

  return (
    <dl className="hall-facts">
      <div><dt>Ждут решения</dt><dd>{waiting.length}</dd></div>
      <div><dt>Вернули на сумму</dt><dd>{showMoney(total)}</dd></div>
    </dl>
  );
}

async function ReturnList() {
  const { data, error } = await getReturns();

  if (!data) return <div className="panel"><ErrorBox text={error} /></div>;
  if (data.length === 0) return <p className="panel text-gray">Возвратов пока нет. Их отправляет кассир из магазина.</p>;

  const waiting = data.filter((item) => item.status === "PENDING");
  const ready = data.filter((item) => item.status !== "PENDING");

  return (
    <>
      {waiting.length > 0 && <NewReturns returns={waiting} />}
      {ready.length > 0 && (
        <section className="panel">
          <div className="panel-top"><h2>Решённые</h2></div>
          <ReturnTable returns={ready} />
        </section>
      )}
    </>
  );
}

export default function Returns() {
  return (
    <>
      <section className="hall">
        <div className="hall-photo" aria-hidden="true"><div className="hall-stage bg-[url(../3d/return.webp)]" /></div>
        <div className="hall-bottom">
          <div>
            <h1>Возвраты</h1>
            <Suspense><ReturnFacts /></Suspense>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="panel"><Loading /></div>}><ReturnList /></Suspense>
    </>
  );
}

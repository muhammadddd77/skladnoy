import { Suspense } from "react";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getSales } from "../pos";
import { getPosReturns } from "./actions";
import MyRequests from "./MyRequests";
import ReturnDate from "./ReturnDate";
import SoldItems from "./SoldItems";

async function Sales({ date }: { date: string }) {
  const { data, error } = await getSales(date);

  if (!data) return <ErrorBox text={error} />;
  if (data.length === 0) return <p className="text-gray">В этот день продаж не было. Выберите другую дату.</p>;
  return <SoldItems sales={data} />;
}

async function Requests() {
  const { data, error } = await getPosReturns();

  if (!data) return <ErrorBox text={error} />;
  if (data.length === 0) return <p className="text-gray">Запросов пока нет.</p>;
  return <MyRequests returns={data} />;
}

export default function PosReturns({ date }: { date: string }) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
      <section className="panel max-md:!p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[17px] font-semibold">Что возвращают</h2>
          <ReturnDate date={date} />
        </div>
        <Suspense key={date} fallback={<Loading />}><Sales date={date} /></Suspense>
      </section>

      <section className="panel max-md:!p-4">
        <h2 className="text-[17px] font-semibold">Мои запросы</h2>
        <p className="mb-4 text-sm text-gray">Деньги отдавайте, когда владелец разрешит возврат.</p>
        <Suspense fallback={<Loading />}><Requests /></Suspense>
      </section>
    </div>
  );
}

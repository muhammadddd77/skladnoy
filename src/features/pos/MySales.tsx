import { Suspense } from "react";
import Link from "next/link";
import { showMoney, showTime } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getSales } from "./actions";
import { showSaleItems } from "./showSaleItems";

async function SalesList() {
  const { data, error } = await getSales();

  if (!data) return <ErrorBox text={error} />;

  if (data.length === 0) {
    return (
      <>
        <p className="mb-4 text-gray">Сегодня продаж ещё нет.</p>
        <Link href="/pos" className="button w-fit">К продаже</Link>
      </>
    );
  }

  const total = data.reduce((sum, sale) => sum + sale.total, 0);

  return (
    <>
      <p className="mb-5 font-title text-[34px] leading-12 font-medium max-md:text-3xl">{showMoney(total)}</p>
      <ul className="tabular-nums">
        {data.map((sale) => (
          <li key={sale.id} className="flex gap-4 border-t border-(--line) py-3.5">
            <time dateTime={sale.createdAt} className="w-12 shrink-0 text-gray">{showTime(sale.createdAt)}</time>
            <p className="min-w-0 flex-1 wrap-anywhere">{showSaleItems(sale)}</p>
            <b className="font-semibold whitespace-nowrap">{showMoney(sale.total)}</b>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function MySales() {
  return (
    <section className="panel mx-auto max-w-190">
      <h2 className="mb-1 text-gray">Мои продажи сегодня</h2>
      <Suspense fallback={<Loading />}><SalesList /></Suspense>
    </section>
  );
}

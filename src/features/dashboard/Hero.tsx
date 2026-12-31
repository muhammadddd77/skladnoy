"use client";

import { PlusIcon, TruckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCurrentMonth, getMonthBefore, showMonth } from "../../shared/lib/format";

function getMonths() {
  const months = [getCurrentMonth()];

  for (let i = 0; i < 11; i++) {
    months.push(getMonthBefore(months[i]));
  }

  return months;
}

export default function Hero({ month }: { month: string }) {
  const router = useRouter();

  function changeMonth(newMonth: string) {
    router.push("/?month=" + newMonth, { scroll: false });
  }

  return (
    <div className="page-top">
      <h1 className="title">Главная</h1>
      <div className="page-buttons">
        <select key={month} defaultValue={month} onChange={(event) => changeMonth(event.target.value)} aria-label="Месяц" className="button-dark select">
          {getMonths().map((item) => <option key={item} value={item}>{showMonth(item)}</option>)}
        </select>
        <Link href="/transfer" className="button-dark"><TruckIcon />Выход со склада</Link>
        <Link href="/receipts/new" className="button"><PlusIcon />Приход</Link>
      </div>
    </div>
  );
}

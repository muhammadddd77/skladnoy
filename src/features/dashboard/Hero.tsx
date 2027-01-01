"use client";

import { PlusIcon, TruckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { взятьЭтотМесяц, взятьПрошлыйМесяц, показатьМесяц } from "../../shared/lib/format";

function взятьМесяцы() {
  const months = [взятьЭтотМесяц()];

  for (let i = 0; i < 11; i++) {
    months.push(взятьПрошлыйМесяц(months[i]));
  }

  return months;
}

export default function Hero({ month }: { month: string }) {
  const router = useRouter();

  function поменятьМесяц(newMonth: string) {
    router.push("/?month=" + newMonth, { scroll: false });
  }

  return (
    <div className="page-top">
      <h1 className="title">Главная</h1>
      <div className="page-buttons">
        <select key={month} defaultValue={month} onChange={(event) => поменятьМесяц(event.target.value)} aria-label="Месяц" className="button-dark select">
          {взятьМесяцы().map((item) => <option key={item} value={item}>{показатьМесяц(item)}</option>)}
        </select>
        <Link href="/transfer" className="button-dark"><TruckIcon />Выход со склада</Link>
        <Link href="/receipts/new" className="button"><PlusIcon />Приход</Link>
      </div>
    </div>
  );
}

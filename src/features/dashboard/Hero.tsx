import Link from "next/link";
import { PlusIcon, TruckIcon } from "@phosphor-icons/react";
import { getCurrentMonth, showMonth } from "../../shared/lib/format";

function getMonths() {
  const months: string[] = [];
  const date = new Date(getCurrentMonth());

  for (let i = 0; i < 12; i++) {
    months.push(date.toISOString().slice(0, 7));
    date.setUTCMonth(date.getUTCMonth() - 1);
  }

  return months;
}

type Props = {
  month: string;
  onChange: (month: string) => void;
};

export default function Hero({ month, onChange }: Props) {
  return (
    <div className="page-top">
      <h1 className="title">Главная</h1>
      <div className="page-buttons">
        <select value={month} onChange={(event) => onChange(event.target.value)} aria-label="Месяц" className="button-dark select">
          {getMonths().map((item) => <option key={item} value={item}>{showMonth(item)}</option>)}
        </select>
        <Link href="/transfer" className="button-dark"><TruckIcon />Выход со склада</Link>
        <Link href="/receipts/new" className="button"><PlusIcon />Приход</Link>
      </div>
    </div>
  );
}

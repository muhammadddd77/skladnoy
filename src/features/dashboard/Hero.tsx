import { Link } from "react-router";
import { PlusIcon, TruckIcon } from "@phosphor-icons/react";
import { getCurrentMonth } from "../../shared/lib/format";

function getMonths() {
  const [year, month] = getCurrentMonth().split("-").map(Number);
  const months: string[] = [];

  for (let i = 0; i < 12; i++) {
    const date = new Date(Date.UTC(year, month - 1 - i, 1));
    months.push(date.toISOString().slice(0, 7));
  }

  return months;
}

function showMonth(month: string) {
  const name = new Date(month).toLocaleDateString("ru-RU", { month: "long", timeZone: "UTC" });
  return name[0].toUpperCase() + name.slice(1) + " " + month.slice(0, 4);
}

export default function Hero({ month, onChange }: { month: string; onChange: (month: string) => void }) {
  return (
    <div className="page-top">
      <h1 className="title">Главная</h1>
      <div className="flex flex-wrap gap-3">
        <select value={month} onChange={(event) => onChange(event.target.value)} aria-label="Месяц" className="button-dark">
          {getMonths().map((item) => <option key={item} value={item}>{showMonth(item)}</option>)}
        </select>
        <Link to="/transfer" className="button-dark"><TruckIcon />Выход со склада</Link>
        <Link to="/receipts/new" className="button"><PlusIcon />Приход</Link>
      </div>
    </div>
  );
}

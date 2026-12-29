import { showDay, showMoney, showMonth } from "../../shared/lib/format";
import type { IncomeDay } from "./IncomeChart";

type Props = {
  data: IncomeDay[];
  day: IncomeDay;
  isYear: boolean;
};

export default function DayInfo({ data, day, isYear }: Props) {
  const index = data.indexOf(day);
  const before = isYear ? "к прошлому месяцу" : "к прошлому дню";
  let change = 0;

  if (index > 0) change = day.total - data[index - 1].total;

  return (
    <div className="chart-day">
      <p>{isYear ? showMonth(day.date) : showDay(day.date)}: <b className="font-medium">{showMoney(day.total)}</b></p>
      {change > 0 && <p className="text-plus">▲ +{showMoney(change)} {before}</p>}
      {change < 0 && <p className="text-error">▼ −{showMoney(-change)} {before}</p>}
      <p><span className="dot bg-shops" />Магазины {showMoney(day.shops)}</p>
      <p><span className="dot bg-wholesale" />Оптовики {showMoney(day.wholesale)}</p>
    </div>
  );
}

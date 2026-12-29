import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getData } from "../../shared/api/getData";
import { queryKeys } from "../../shared/api/queryKeys";
import type { Dashboard } from "../../shared/api/types";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getYear } from "./actions";
import Columns from "./Columns";
import DayInfo from "./DayInfo";
import Money from "./Money";
import Trail from "./Trail";

export type IncomeDay = { date: string; shops: number; wholesale: number; total: number };

type Props = {
  days: Dashboard["incomeByDay"];
  month: string;
};

const periods = [
  { days: 7, text: "7 дней", view: "boxes" },
  { days: 14, text: "14 дней", view: "lamps" },
  { days: 31, text: "Месяц", view: "road" },
  { days: 12, text: "Год", view: "year" },
];

export default function IncomeChart({ days, month }: Props) {
  const [period, setPeriod] = useState(periods[2]);
  const [chosenDate, setChosenDate] = useState("");

  const view = period.view;
  const isYear = view === "year";
  const year = month.slice(0, 4);
  const { data: months = [], error, isLoading, refetch } = useQuery({ queryKey: [queryKeys.dashboard, "year", year], queryFn: () => getData(getYear(year)), enabled: isYear });

  const items = isYear ? months : days.slice(-period.days);
  const data = items.map((item) => ({ ...item, total: item.shops + item.wholesale }));
  const sum = data.reduce((all, item) => all + item.total, 0);
  const day = data.find((item) => item.date === chosenDate) || data[data.length - 1];

  return (
    <section className="panel film">
      <div key={view} className={"film-back " + view + "-back"} />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2>{isYear ? "Доходы за " + year + " год" : "Доходы по дням"}</h2>
          <p className="chart-money"><Money money={sum} /></p>
        </div>
        <div className="tabs">
          {periods.map((item) => (
            <button key={item.view} onClick={() => setPeriod(item)} aria-pressed={item === period} className="tab">{item.text}</button>
          ))}
        </div>
      </div>

      {isLoading && <div className="mt-6"><Loading /></div>}
      {isYear && error && <div className="mt-6"><ErrorBox error={error} onRetry={refetch} /></div>}
      {data.length > 0 && sum === 0 && <p className="mt-6">За этот период доходов не было</p>}

      {sum > 0 && <DayInfo data={data} day={day} isYear={isYear} />}
      {sum > 0 && view === "road" && <Trail data={data} onChoose={setChosenDate} />}
      {sum > 0 && view !== "road" && <Columns data={data} day={day} view={view} onChoose={setChosenDate} />}
    </section>
  );
}

"use client";

import { useState } from "react";
import { отправить } from "../../shared/api/send";
import type { Day } from "../../shared/api/types";
import { показатьДень, показатьДоллары, показатьМесяц } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { взятьГод } from "./actions";
import { посчитатьДоход, взятьДниГрафика, взятьМесяцыГрафика } from "./countIncome";
import IncomeLine from "./IncomeLine";
import IncomeSum from "./IncomeSum";

type Props = {
  days: Day[];
  oldDays: Day[];
  month: string;
};

type Period = { count: number; text: string; ago: string };

const periods: Period[] = [
  { count: 7, text: "7 дней", ago: "неделю назад" },
  { count: 14, text: "14 дней", ago: "две недели назад" },
  { count: 31, text: "Месяц", ago: "месяц назад" },
  { count: 12, text: "Год", ago: "год назад" },
];

export default function IncomeChart({ days, oldDays, month }: Props) {
  const [period, setPeriod] = useState(periods[2]);
  const [chosenDate, setChosenDate] = useState("");
  const [months, setMonths] = useState<Day[]>([]);
  const [oldMonths, setOldMonths] = useState<Day[]>([]);
  const [errorText, setErrorText] = useState("");

  const isYear = period.text === "Год";
  const year = month.slice(0, 4);
  const data = isYear ? взятьМесяцыГрафика(months, oldMonths) : взятьДниГрафика(period.count, days, oldDays);
  const chosen = data.find((item) => item.date === chosenDate);
  const { total } = посчитатьДоход(data);
  const { before } = посчитатьДоход(chosen ? [chosen] : data);

  async function загрузитьГод() {
    setErrorText("");
    const now = await отправить(взятьГод(year));
    setMonths(now.data || []);
    setErrorText(now.error || "");

    const old = await отправить(взятьГод(String(Number(year) - 1)));
    setOldMonths(old.data || []);
  }

  function выбратьПериод(item: Period) {
    setPeriod(item);
    if (item.text === "Год" && months.length === 0) загрузитьГод();
  }

  let title = "Доходы по дням";

  if (isYear) title = "Доходы за " + year + " год";
  if (chosen && isYear) title = показатьМесяц(chosen.date);
  if (chosen && !isYear) title = показатьДень(chosen.date);

  return (
    <section className="income">
      <div className="income-top">
        <IncomeSum title={title} data={data} chosen={chosen} />
        <div>
          <div className="tabs">
            {periods.map((item) => (
              <button key={item.text} onClick={() => выбратьПериод(item)} aria-pressed={item === period} className="tab">{item.text}</button>
            ))}
          </div>
          <p className="income-names">
            <span className="income-now">Доходы</span>
            {before > 0 && <span className="income-before">{показатьДоллары(before)} {period.ago}</span>}
          </p>
        </div>
      </div>

      {isYear && months.length === 0 && !errorText && <Loading />}
      {isYear && errorText && <ErrorBox text={errorText} onRetry={загрузитьГод} />}
      {data.length > 0 && total === 0 && <p>За этот период доходов не было</p>}
      {total > 0 && <IncomeLine key={period.text} data={data} day={chosen || data[data.length - 1]} isYear={isYear} onChoose={setChosenDate} />}
    </section>
  );
}

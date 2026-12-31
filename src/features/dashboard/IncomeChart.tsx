"use client";

import { useState } from "react";
import { send } from "../../shared/api/send";
import { getCurrentMonth, getToday, showDay, showDollars, showMonth, showPercent } from "../../shared/lib/format";
import ErrorBox from "../../shared/ui/ErrorBox";
import Loading from "../../shared/ui/Loading";
import { getYear } from "./actions";
import { addBefore, countIncome } from "./countIncome";
import type { Days } from "./countIncome";
import IncomeLine from "./IncomeLine";
import Money from "./Money";

type Props = {
  days: Days;
  oldDays: Days;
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
  const [months, setMonths] = useState<Days>([]);
  const [oldMonths, setOldMonths] = useState<Days>([]);
  const [errorText, setErrorText] = useState("");

  const isYear = period.text === "Год";
  const year = month.slice(0, 4);

  async function loadYear() {
    setErrorText("");
    const now = await send(getYear(year));
    setMonths(now.data || []);
    setErrorText(now.error || "");

    const old = await send(getYear(String(Number(year) - 1)));
    setOldMonths(old.data || []);
  }

  function choosePeriod(item: Period) {
    setPeriod(item);
    if (item.text === "Год" && months.length === 0) loadYear();
  }

  const readyDays = days.filter((item) => item.date !== getToday() || item.shops + item.wholesale > 0);
  const allDays = [...oldDays, ...readyDays];

  let data = addBefore(allDays.slice(-period.count), allDays.slice(-period.count * 2, -period.count));

  if (period.text === "Месяц") data = addBefore(readyDays, oldDays);
  if (isYear) data = addBefore(months.filter((item) => item.date <= getCurrentMonth()), oldMonths);

  const chosen = data.find((item) => item.date === chosenDate);
  const day = chosen || data[data.length - 1];
  const sum = countIncome(data).total;
  const { total, before, shops, wholesale, growth } = countIncome(chosen ? [chosen] : data);

  let title = "Доходы по дням";

  if (isYear) title = "Доходы за " + year + " год";
  if (chosen) title = isYear ? showMonth(chosen.date) : showDay(chosen.date);

  return (
    <section className="income">
      <div className="income-top">
        <div>
          <h2>{title}</h2>
          <p className="income-money">
            <span hidden={Boolean(chosen)}><Money money={sum} /></span>
            {chosen && showDollars(total)}
            {before > 0 && growth >= 0 && <b className="income-growth">+{showPercent(growth)}</b>}
            {before > 0 && growth < 0 && <b className="income-growth income-fall">−{showPercent(-growth)}</b>}
          </p>
          <p className="text-gray">Магазины {showDollars(shops)}, оптовики {showDollars(wholesale)}</p>
        </div>

        <div>
          <div className="tabs">
            {periods.map((item) => (
              <button key={item.text} onClick={() => choosePeriod(item)} aria-pressed={item === period} className="tab">{item.text}</button>
            ))}
          </div>
          <p className="income-names">
            <span className="income-now">Доходы</span>
            {before > 0 && <span className="income-before">{showDollars(before)} {period.ago}</span>}
          </p>
        </div>
      </div>

      {isYear && months.length === 0 && !errorText && <Loading />}
      {isYear && errorText && <ErrorBox text={errorText} onRetry={loadYear} />}
      {data.length > 0 && sum === 0 && <p>За этот период доходов не было</p>}
      {sum > 0 && <IncomeLine key={period.text} data={data} day={day} isYear={isYear} onChoose={setChosenDate} />}
    </section>
  );
}

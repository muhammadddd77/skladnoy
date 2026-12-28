import { useState } from "react";
import { Area, Bar, ComposedChart, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Dashboard } from "../../shared/api/types";
import { showMoney } from "../../shared/lib/format";

const periods = [
  { days: 7, text: "7 дней" },
  { days: 14, text: "14 дней" },
  { days: 31, text: "Месяц" },
];

const axisText = { fill: "var(--color-gray)", fontSize: 12 };

function showDay(date: string) {
  return new Date(date).toLocaleDateString("ru-RU", { day: "numeric", month: "long", timeZone: "UTC" });
}

function showDayNumber(date: string) {
  return String(Number(date.slice(8)));
}

function showDollars(money: number) {
  return money.toLocaleString("ru-RU") + " $";
}

export default function IncomeChart({ days }: { days: Dashboard["incomeByDay"] }) {
  const [period, setPeriod] = useState(31);
  const [mouseDate, setMouseDate] = useState("");

  const data = days.slice(-period).map((item) => ({ ...item, total: item.shops + item.wholesale }));

  let sum = 0;
  data.forEach((item) => (sum += item.total));

  const lastDay = data[data.length - 1];
  const day = data.find((item) => item.date === mouseDate) || lastDay;
  const dayBefore = data[data.indexOf(day) - 1];

  return (
    <section className="panel">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-gray">Доходы по дням</h2>
          <p className="text-5xl font-extralight tabular-nums">{showMoney(sum)}</p>
        </div>
        <div className="flex rounded-xl bg-field p-1">
          {periods.map((item) => (
            <button key={item.days} onClick={() => setPeriod(item.days)} aria-pressed={period === item.days} className="tab">{item.text}</button>
          ))}
        </div>
      </div>

      {sum === 0 && <p className="mt-6 text-gray">За этот период доходов не было</p>}

      {sum > 0 && (
        <>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 tabular-nums">
            <p>{showDay(day.date)}: <b className="font-medium">{showMoney(day.total)}</b></p>
            {dayBefore && day.total >= dayBefore.total && <p className="text-plus">▲ +{showMoney(day.total - dayBefore.total)} к прошлому дню</p>}
            {dayBefore && day.total < dayBefore.total && <p className="text-error">▼ −{showMoney(dayBefore.total - day.total)} к прошлому дню</p>}
            <p><span className="dot bg-shops" />Магазины {showMoney(day.shops)}</p>
            <p><span className="dot bg-wholesale" />Оптовики {showMoney(day.wholesale)}</p>
          </div>

          <div className="mt-4 h-90">
            <ResponsiveContainer>
              <ComposedChart data={data} margin={{ top: 16, right: 12, bottom: 0, left: 0 }} onMouseMove={(chart) => setMouseDate(String(chart.activeLabel))} onMouseLeave={() => setMouseDate("")}>
                <defs>
                  <linearGradient id="light" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-sand)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--color-sand)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" tickFormatter={showDayNumber} tickLine={false} axisLine={false} tick={axisText} />
                <YAxis orientation="right" tickFormatter={showDollars} tickLine={false} axisLine={false} tick={axisText} />
                <Tooltip content={() => null} cursor={{ stroke: "var(--color-gray)", strokeDasharray: "4 4" }} />
                <Bar dataKey="shops" stackId="day" fill="var(--color-shops)" maxBarSize={14} animationDuration={400} />
                <Bar dataKey="wholesale" stackId="day" fill="var(--color-wholesale)" maxBarSize={14} animationDuration={400} />
                <Area dataKey="total" type="monotone" stroke="var(--color-sand)" strokeWidth={2.5} fill="url(#light)" animationDuration={400} zIndex={500} className="glow" activeDot={{ r: 6, fill: "var(--color-sand)", stroke: "var(--color-panel)", strokeWidth: 3 }} />
                <ReferenceDot x={lastDay.date} y={lastDay.total} r={5} fill="var(--color-sand)" stroke="none" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </section>
  );
}

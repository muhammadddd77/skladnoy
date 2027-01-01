import type { KeyboardEvent } from "react";
import { Area, CartesianGrid, ComposedChart, Line, ReferenceDot, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { показатьНомерДня, показатьДоллары, показатьМесяц } from "../../shared/lib/format";
import type { IncomeDay } from "./countIncome";

const axisText = { fill: "#c3ccd3", fontSize: 12 };

type Props = {
  data: IncomeDay[];
  day: IncomeDay;
  isYear: boolean;
  onChoose: (date: string) => void;
};

export default function IncomeLine({ data, day, isYear, onChoose }: Props) {
  const hasBefore = data.some((item) => item.before > 0);

  function показатьИмя(date: string) {
    if (isYear) return показатьМесяц(date).slice(0, 3);
    return показатьНомерДня(date);
  }

  function выбрать(date: unknown) {
    if (date) onChoose(String(date));
  }

  function нажатьКлавишу(event: KeyboardEvent) {
    let index = data.indexOf(day);

    if (event.key === "ArrowLeft") index = index - 1;
    if (event.key === "ArrowRight") index = index + 1;
    if (data[index]) onChoose(data[index].date);
  }

  return (
    <div tabIndex={0} role="group" aria-label="График доходов, день выбирают стрелки влево и вправо" onKeyDown={нажатьКлавишу} onMouseLeave={() => onChoose("")} className="income-line">
      <ResponsiveContainer>
        <ComposedChart data={data} accessibilityLayer={false} margin={{ top: 12, right: 12, bottom: 0, left: 0 }} onMouseMove={(chart) => выбрать(chart.activeLabel)}>
          <defs>
            <linearGradient id="income-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffb35c" stopOpacity={0.42} />
              <stop offset="100%" stopColor="#ffb35c" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#fff" strokeOpacity={0.07} />
          <YAxis width={70} tickCount={5} tickFormatter={показатьДоллары} tickLine={false} axisLine={false} tick={axisText} />
          <XAxis dataKey="date" interval="preserveStartEnd" minTickGap={12} tickMargin={10} tickFormatter={показатьИмя} tickLine={false} axisLine={false} tick={axisText} />
          <ReferenceLine x={day.date} stroke="#fff" strokeOpacity={0.28} />
          {hasBefore && <Line type="monotone" dataKey="before" stroke="#8b98a3" strokeWidth={1.5} strokeOpacity={0.7} strokeDasharray="4 6" dot={false} activeDot={false} animationDuration={700} />}
          <Area type="monotone" dataKey="total" stroke="none" fill="url(#income-light)" activeDot={false} animationDuration={900} />
          <Line type="monotone" dataKey="total" stroke="#ffb35c" strokeWidth={3} dot={false} activeDot={false} animationDuration={900} />
          <ReferenceDot x={day.date} y={day.total} r={13} fill="#ffb35c" fillOpacity={0.24} stroke="none" />
          <ReferenceDot x={day.date} y={day.total} r={6} fill="#ffb35c" stroke="#0b1015" strokeWidth={2} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { showDayNumber, showShort } from "../../shared/lib/format";
import type { IncomeDay } from "./IncomeChart";

const axisText = { fill: "#c3ccd3", fontSize: 12 };

type Props = {
  data: IncomeDay[];
  onChoose: (date: string) => void;
};

export default function Trail({ data, onChoose }: Props) {
  return (
    <div className="trail">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 16, right: 0, bottom: 0, left: 8 }} onMouseMove={(chart) => onChoose(String(chart.activeLabel))} onMouseLeave={() => onChoose("")}>
          <defs>
            <linearGradient id="amber" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff9a2e" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#ff9a2e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="blue" x2="0" y2="1">
              <stop offset="0%" stopColor="#3f8fd6" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#3f8fd6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="date" tickFormatter={showDayNumber} tickLine={false} axisLine={false} tick={axisText} />
          <YAxis orientation="right" width={56} tickFormatter={showShort} tickLine={false} axisLine={false} tick={axisText} />
          <Tooltip content={() => null} cursor={{ stroke: "#fff3e0", strokeOpacity: 0.5 }} />
          <Area dataKey="wholesale" type="monotone" stroke="#c4e2ff" strokeWidth={2.5} fill="url(#blue)" animationDuration={2200} className="trail-blue" activeDot={{ r: 5, fill: "#c4e2ff", stroke: "none" }} />
          <Area dataKey="shops" type="monotone" stroke="#ffe2b8" strokeWidth={2.5} fill="url(#amber)" animationDuration={2200} className="trail-amber" activeDot={{ r: 5, fill: "#ffe2b8", stroke: "none" }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

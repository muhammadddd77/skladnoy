import { showDay, showDayNumber, showMoney, showMonth, showShort } from "../../shared/lib/format";
import type { IncomeDay } from "./IncomeChart";

type Props = {
  data: IncomeDay[];
  day: IncomeDay;
  view: string;
  onChoose: (date: string) => void;
};

export default function Columns({ data, day, view, onChoose }: Props) {
  const isYear = view === "year";
  const max = Math.max(...data.map((item) => item.total));

  function getHeight(money: number, all: number) {
    return (money / all) * 100 + "%";
  }

  return (
    <div className={"columns " + view} onMouseLeave={() => onChoose("")}>
      {data.map((item, index) => (
        <button key={item.date} onMouseEnter={() => onChoose(item.date)} onFocus={() => onChoose(item.date)} aria-pressed={item === day} className="column">
          <span className="sr-only">{isYear ? showMonth(item.date) : showDay(item.date)}: {showMoney(item.total)}</span>

          <span className="column-place" aria-hidden="true">
            <span className="column-money">{showShort(item.total)}</span>
            {item.total > 0 && (
              <span className="stack" style={{ height: getHeight(item.total, max), animationDelay: index * 80 + "ms" }}>
                <span className="stack-wholesale" style={{ height: getHeight(item.wholesale, item.total) }} />
                <span className="stack-shops" style={{ height: getHeight(item.shops, item.total) }} />
              </span>
            )}
          </span>

          <span className="column-day" aria-hidden="true">{isYear ? showMonth(item.date).slice(0, 3) : showDayNumber(item.date)}</span>
        </button>
      ))}
    </div>
  );
}

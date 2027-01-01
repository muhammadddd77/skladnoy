import type { Day } from "../../shared/api/types";
import { взятьЭтотМесяц, взятьСегодня } from "../../shared/lib/format";

export type IncomeDay = Day & { total: number; before: number };

function добавитьРаньше(days: Day[], oldDays: Day[]): IncomeDay[] {
  return days.map((day, index) => {
    const old = oldDays[index] || { shops: 0, wholesale: 0 };
    return { ...day, total: day.shops + day.wholesale, before: old.shops + old.wholesale };
  });
}

export function взятьДниГрафика(count: number, days: Day[], oldDays: Day[]) {
  const readyDays = days.filter((day) => day.date !== взятьСегодня() || day.shops + day.wholesale > 0);

  if (count === 31) return добавитьРаньше(readyDays, oldDays);

  const allDays = [...oldDays, ...readyDays];
  const now = allDays.slice(-count);
  const before = allDays.slice(-count * 2, -count);

  return добавитьРаньше(now, before);
}

export function взятьМесяцыГрафика(months: Day[], oldMonths: Day[]) {
  const readyMonths = months.filter((month) => month.date <= взятьЭтотМесяц());
  return добавитьРаньше(readyMonths, oldMonths);
}

export function посчитатьДоход(days: IncomeDay[]) {
  let total = 0;
  let before = 0;
  let shops = 0;
  let wholesale = 0;

  for (const day of days) {
    total = total + day.total;
    before = before + day.before;
    shops = shops + day.shops;
    wholesale = wholesale + day.wholesale;
  }

  return { total, before, shops, wholesale, growth: total / before - 1 };
}

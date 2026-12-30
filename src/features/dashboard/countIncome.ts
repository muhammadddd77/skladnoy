import type { Dashboard } from "../../shared/api/types";

export type Days = Dashboard["incomeByDay"];
export type IncomeDay = Days[number] & { total: number; before: number };

export function addBefore(days: Days, oldDays: Days): IncomeDay[] {
  return days.map((day, index) => {
    const old = oldDays[index] || { shops: 0, wholesale: 0 };
    return { ...day, total: day.shops + day.wholesale, before: old.shops + old.wholesale };
  });
}

export function countIncome(days: IncomeDay[]) {
  let total = 0;
  let before = 0;
  let shops = 0;
  let wholesale = 0;

  days.forEach((day) => {
    total = total + day.total;
    before = before + day.before;
    shops = shops + day.shops;
    wholesale = wholesale + day.wholesale;
  });

  return { total, before, shops, wholesale, growth: total / before - 1 };
}

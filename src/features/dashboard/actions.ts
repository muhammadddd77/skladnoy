"use server";

import { api } from "../../shared/api/api";
import { взятьОшибку } from "../../shared/api/getError";
import type { Answer, Dashboard, Day } from "../../shared/api/types";

export async function взятьГлавную(month: string): Promise<Answer<Dashboard>> {
  try {
    const { data } = await api.get<Dashboard>("/reports/dashboard", { params: { month } });
    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

async function взятьМесяц(month: string): Promise<Day> {
  const { data } = await api.get<Dashboard>("/reports/dashboard", { params: { month } });
  return { date: data.month, shops: data.income.shops, wholesale: data.income.wholesale };
}

export async function взятьГод(year: string): Promise<Answer<Day[]>> {
  try {
    const numbers = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
    const months = numbers.map((number) => взятьМесяц(year + "-" + number));
    const data = await Promise.all(months);

    return { data };
  } catch (error) {
    return взятьОшибку(error);
  }
}

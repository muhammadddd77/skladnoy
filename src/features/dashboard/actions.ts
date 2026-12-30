"use server";

import { api } from "../../shared/api/api";
import { getError } from "../../shared/api/getError";
import type { Answer, Dashboard } from "../../shared/api/types";

export async function getDashboard(month: string): Promise<Answer<Dashboard>> {
  try {
    const { data } = await api.get<Dashboard>("/reports/dashboard", { params: { month } });
    return { data };
  } catch (error) {
    return getError(error);
  }
}

export async function getYear(year: string): Promise<Answer<Dashboard["incomeByDay"]>> {
  try {
    const numbers = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
    const answers = await Promise.all(numbers.map((number) => api.get<Dashboard>("/reports/dashboard", { params: { month: year + "-" + number } })));
    const data = answers.map((answer) => ({ date: answer.data.month, shops: answer.data.income.shops, wholesale: answer.data.income.wholesale }));

    return { data };
  } catch (error) {
    return getError(error);
  }
}

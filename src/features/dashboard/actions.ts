"use server";

import { request } from "../../shared/api/request";
import type { Dashboard } from "../../shared/api/types";

export async function getDashboard(month: string) {
  return request<Dashboard>("get", "/reports/dashboard", { month });
}

export async function getYear(year: string) {
  const numbers = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
  const results = await Promise.all(numbers.map((number) => getDashboard(year + "-" + number)));
  const months = [];

  for (const { data, error, status } of results) {
    if (!data) return { error, status };
    months.push({ date: data.month, shops: data.income.shops, wholesale: data.income.wholesale });
  }

  return { data: months, status: 200 };
}

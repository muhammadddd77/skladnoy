import { api } from "../../shared/api/client";
import type { Dashboard } from "../../shared/api/types";

export async function getDashboard(month?: string) {
  const { data } = await api.get<Dashboard>("/reports/dashboard", { params: { month } });
  return data;
}
